import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { Services } from "@/components/site/Sections";

afterEach(cleanup);

describe("Services mobile accordion", () => {
  it("starts with all six services collapsed", () => {
    render(<Services />);
    const buttons = within(screen.getByTestId("services-mobile")).getAllByRole("button");
    expect(buttons).toHaveLength(6);
    buttons.forEach((b) => expect(b).toHaveAttribute("aria-expanded", "false"));
  });

  it("keeps only one card open at a time and toggles closed", () => {
    render(<Services />);
    const list = within(screen.getByTestId("services-mobile"));
    const first = list.getByRole("button", { name: "Sites institucionais" });
    const second = list.getByRole("button", { name: "Landing pages" });
    fireEvent.click(first);
    expect(first).toHaveAttribute("aria-expanded", "true");
    fireEvent.click(second);
    expect(first).toHaveAttribute("aria-expanded", "false");
    expect(second).toHaveAttribute("aria-expanded", "true");
    fireEvent.click(second);
    expect(second).toHaveAttribute("aria-expanded", "false");
  });
});

describe("Services desktop list", () => {
  it("shows the selected service in the panel", () => {
    render(<Services />);
    const desktop = within(screen.getByTestId("services-desktop"));
    expect(desktop.getAllByRole("tab")).toHaveLength(6);
    expect(desktop.getByRole("tabpanel")).toHaveTextContent("Sites institucionais");
    fireEvent.click(desktop.getByRole("tab", { name: "Catálogos digitais" }));
    expect(desktop.getByRole("tab", { name: "Catálogos digitais" })).toHaveAttribute("aria-selected", "true");
    expect(desktop.getByRole("tabpanel")).toHaveTextContent("Organize seus produtos");
  });
});
