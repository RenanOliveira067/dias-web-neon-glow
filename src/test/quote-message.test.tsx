import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { Contact } from "@/components/site/Sections";
import { buildQuoteMessage, projectTypes, site } from "@/config/site";

const original = site.whatsapp;
afterEach(() => {
  cleanup();
  site.whatsapp = original;
  vi.restoreAllMocks();
});

describe("WhatsApp quote message", () => {
  it("uses the professional number everywhere", () => {
    expect(site.whatsapp).toBe("5567998480402");
    render(<Contact />);
    const link = screen.getByRole("link", { name: /Solicitar orçamento pelo WhatsApp/ });
    expect(link.getAttribute("href")).toMatch(/^https:\/\/wa\.me\/5567998480402\?text=/);
  });

  it("adapts the request to each project type", () => {
    const messages = projectTypes.map((type) =>
      buildQuoteMessage({
        nome: "Ana",
        empresa: "Loja Sol",
        tipo: type.label,
        descricao: "Detalhes.",
      }),
    );
    expect(new Set(messages).size).toBe(projectTypes.length);
    messages.forEach((message, index) => {
      expect(message).toContain("Meu nome é Ana, da empresa Loja Sol.");
      expect(message).toContain(projectTypes[index]?.pedido);
    });
  });

  it("leaves the company out when it is not filled in", () => {
    const message = buildQuoteMessage({
      nome: "Ana",
      empresa: "",
      tipo: "Outro",
      descricao: "Detalhes.",
    });
    expect(message).toContain("Meu nome é Ana.");
    expect(message).not.toContain("empresa");
  });

  it("opens WhatsApp with the filled data and offers a fallback link", () => {
    site.whatsapp = "5565999999999";
    const open = vi.spyOn(window, "open").mockReturnValue(null);
    render(<Contact />);
    fireEvent.change(screen.getByLabelText("Nome"), { target: { value: "Ana" } });
    fireEvent.change(screen.getByLabelText("Tipo de site"), { target: { value: "Landing page" } });
    fireEvent.change(screen.getByLabelText("Descrição do projeto"), {
      target: { value: "Divulgar um curso & receber contatos." },
    });
    fireEvent.click(screen.getByRole("button", { name: "Enviar solicitação" }));
    const url = new URL(String(open.mock.calls[0]?.[0]));
    expect(url.origin + url.pathname).toBe("https://wa.me/5565999999999");
    expect(url.searchParams.get("text")).toContain("orçamento para uma landing page");
    expect(url.searchParams.get("text")).toContain("Divulgar um curso & receber contatos.");
    expect(screen.getByRole("link", { name: /abrir o WhatsApp/ })).toHaveAttribute(
      "href",
      url.href,
    );
  });

  it("asks for the project type in Portuguese", () => {
    render(<Contact />);
    fireEvent.click(screen.getByRole("button", { name: "Enviar solicitação" }));
    expect(screen.getByText("Escolha o tipo de site.")).toBeInTheDocument();
    expect(screen.queryByText("Required")).not.toBeInTheDocument();
  });
});
