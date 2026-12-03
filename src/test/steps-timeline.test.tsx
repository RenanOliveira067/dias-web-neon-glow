import { cleanup, fireEvent, render } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { Steps } from "@/components/site/Sections";

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

function rect(top: number, height: number, width = 500): DOMRect {
  return {
    x: 0,
    y: top,
    top,
    height,
    width,
    left: 0,
    right: width,
    bottom: top + height,
    toJSON: () => ({}),
  } as DOMRect;
}

describe("Steps scroll timeline", () => {
  it("moves the active step from the first to the last with real scroll progress", () => {
    let sectionTop = 576;
    vi.spyOn(window, "innerHeight", "get").mockReturnValue(800);
    vi.spyOn(window, "requestAnimationFrame").mockImplementation((callback) => {
      callback(0);
      return 1;
    });
    vi.spyOn(HTMLElement.prototype, "getBoundingClientRect").mockImplementation(function (this: HTMLElement) {
      const element = this;
      if (element.classList.contains("process-timeline")) return rect(sectionTop, 1000);
      if (element.classList.contains("process-timeline-steps")) return rect(0, 800);
      if (element.classList.contains("process-timeline-node")) {
        const index = Number(element.closest("[data-step]")?.getAttribute("data-step") ?? 0);
        return rect(index * 200, 12, 12);
      }
      return rect(0, 0);
    });

    const { container } = render(<Steps />);
    const section = container.querySelector(".process-timeline");
    expect(section).toHaveAttribute("data-active-step", "0");
    expect(container.querySelector('[data-step="0"]')).toHaveAttribute("aria-current", "step");

    sectionTop = -800;
    fireEvent.scroll(window);

    expect(section).toHaveAttribute("data-active-step", "3");
    expect(container.querySelector('[data-step="3"]')).toHaveAttribute("aria-current", "step");
    expect(container.querySelector('[data-step="0"]')).not.toHaveAttribute("aria-current");
  });
});
