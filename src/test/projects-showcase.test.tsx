import { cleanup, render, screen, within } from "@testing-library/react";
import { afterEach, beforeAll, describe, expect, it } from "vitest";
import { Projects } from "@/components/site/Sections";

class ObserverStub {
  observe() {}
  unobserve() {}
  disconnect() {}
  takeRecords() {
    return [];
  }
}

const expected = [
  ["Black Gold Barber", "https://renanoliveira067.github.io/black-gold-barber/"],
  ["Brasa Dourada", "https://brasa-dourada.leapingtiger64.chatgpt.site"],
  ["ORVÉLI", "https://orveli-essenciais.leapingtiger64.chatgpt.site/"],
  ["VAYREN", "https://vayren-em-movimento.leapingtiger64.chatgpt.site/"],
  ["Nexo Foco", "https://nexo-foco.leapingtiger64.chatgpt.site/"],
] as const;

beforeAll(() => {
  Object.assign(globalThis, { ResizeObserver: ObserverStub, IntersectionObserver: ObserverStub });
});
afterEach(cleanup);

describe("Projects showcase", () => {
  it("keeps the curated order and opens each demo in a new tab", () => {
    render(<Projects />);
    const cards = within(screen.getByTestId("projects-track")).getAllByRole("listitem");
    expect(cards).toHaveLength(expected.length);
    expected.forEach(([name, url], index) => {
      const card = within(cards[index] as HTMLElement);
      expect(card.getByRole("heading", { name })).toBeInTheDocument();
      expect(card.getByText("Projeto demonstrativo")).toBeInTheDocument();
      const link = card.getByRole("link", { name: new RegExp(`Explorar projeto ${name}`) });
      expect(link).toHaveAttribute("href", url);
      expect(link).toHaveAttribute("target", "_blank");
      expect(link).toHaveAttribute("rel", "noopener noreferrer");
    });
  });

  it("starts on the first project", () => {
    render(<Projects />);
    expect(screen.getByRole("button", { name: "Projetos anteriores" })).toBeDisabled();
    expect(screen.getByRole("button", { name: "Próximos projetos" })).toBeEnabled();
  });
});
