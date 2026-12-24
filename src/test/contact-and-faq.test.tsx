import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { Contact, FAQ } from "@/components/site/Sections";
import { site, whatsappLink } from "@/config/site";
const original = site.whatsapp;
afterEach(() => { cleanup(); site.whatsapp = original; });
describe("Contact honesty", () => {
  it("does not send or clear valid input when there is no configured destination", () => {
    site.whatsapp = "";
    render(<Contact />);
    fireEvent.change(screen.getByLabelText("Nome"), { target: { value: "Renan" } });
    fireEvent.change(screen.getByLabelText("Tipo de site"), { target: { value: "Site institucional" } });
    fireEvent.change(screen.getByLabelText("Descrição do projeto"), { target: { value: "Preciso de um site para minha loja." } });
    fireEvent.click(screen.getByRole("button", { name: "Enviar solicitação" }));
    expect(screen.getByText(/Sua mensagem não foi enviada/)).toBeInTheDocument();
    expect(screen.getByLabelText("Nome")).toHaveValue("Renan");
    expect(screen.queryByRole("link", { name: /WhatsApp/ })).not.toBeInTheDocument();
  });
  it("requires the existing name and project fields", () => {
    render(<Contact />);
    fireEvent.click(screen.getByRole("button", { name: "Enviar solicitação" }));
    expect(screen.getByLabelText("Nome")).toHaveAttribute("aria-invalid", "true");
    expect(screen.getByLabelText("Descrição do projeto")).toHaveAttribute("aria-invalid", "true");
  });
  it("uses international digits without symbols for WhatsApp", () => {
    site.whatsapp = "+55 65 99999-9999";
    expect(whatsappLink()).toBeNull();
    site.whatsapp = "5565999999999";
    expect(whatsappLink("Olá")).toBe("https://wa.me/5565999999999?text=Ol%C3%A1");
  });
});
describe("FAQ interaction", () => {
  it("toggles questions and keeps one answer open", () => {
    render(<FAQ />);
    const questions = within(screen.getByTestId("faq-list")).getAllByRole("button");
    const first = questions[0]; const second = questions[1];
    if (!first || !second) throw new Error("Missing FAQ controls");
    fireEvent.click(first);
    expect(first).toHaveAttribute("aria-expanded", "true");
    fireEvent.click(second);
    expect(first).toHaveAttribute("aria-expanded", "false");
    expect(second).toHaveAttribute("aria-expanded", "true");
    fireEvent.click(second);
    expect(second).toHaveAttribute("aria-expanded", "false");
  });
});
