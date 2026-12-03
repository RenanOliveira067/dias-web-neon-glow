import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { Services } from "@/components/site/Sections";

afterEach(cleanup);

describe("Services expansion", () => {
  it("starts with all six services collapsed", () => {
    render(<Services />);
    const buttons = screen.getAllByRole("button");
    expect(buttons).toHaveLength(6);
    buttons.forEach((button) => expect(button).toHaveAttribute("aria-expanded", "false"));
    expect(screen.queryAllByRole("region")).toHaveLength(0);
  });

  it("toggles a service open and closed", () => {
    render(<Services />);
    const button = screen.getByRole("button", { name: "Sites institucionais" });
    fireEvent.click(button);
    expect(button).toHaveAttribute("aria-expanded", "true");
    expect(screen.getAllByRole("region")).toHaveLength(1);
    fireEvent.click(button);
    expect(button).toHaveAttribute("aria-expanded", "false");
    expect(screen.queryAllByRole("region")).toHaveLength(0);
  });

  it("keeps services independent when another card toggles", () => {
    render(<Services />);
    const first = screen.getByRole("button", { name: "Sites institucionais" });
    const second = screen.getByRole("button", { name: "Landing pages" });
    fireEvent.click(first);
    fireEvent.click(second);
    expect(first).toHaveAttribute("aria-expanded", "true");
    expect(second).toHaveAttribute("aria-expanded", "true");
    fireEvent.click(first);
    expect(first).toHaveAttribute("aria-expanded", "false");
    expect(second).toHaveAttribute("aria-expanded", "true");
  });
});