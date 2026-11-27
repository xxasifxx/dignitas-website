import { describe, it, expect } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import { LocaleProvider } from "@/enterprise/locale";
import Undertakings from "@/enterprise/Undertakings";

const cases: [string, RegExp, number][] = [
  ["photo-bridal", /image you/, 4],
  ["photo-camera", /couldn't take on/, 5],
  ["photo-drone", /Own less/, 5],
  ["photo-lighting", /deserves a/, 3],
  ["photo-workstation", /production/, 5],
];

describe("photography modals", () => {
  for (const [id, title, n] of cases) {
    it(`${id} opens its own view and closes on Escape`, () => {
      const { container } = render(<HelmetProvider><MemoryRouter><LocaleProvider><Undertakings /></LocaleProvider></MemoryRouter></HelmetProvider>);
      fireEvent.click(container.querySelector(`[data-modal="${id}"]`) as HTMLElement);
      const dialogs = screen.getAllByRole("dialog");
      expect(dialogs).toHaveLength(1);
      expect(dialogs[0].querySelector("h2")?.textContent).toMatch(title);
      expect(dialogs[0].querySelectorAll(".ph-labels li")).toHaveLength(n);
      expect(dialogs[0].textContent).not.toMatch(/PKR|ROI|world-class|~\d+%/);
      fireEvent.keyDown(dialogs[0], { key: "Escape" });
      expect(screen.queryByRole("dialog")).toBeNull();
    });
  }
  it("labels the career ladder as proposed, not conferred", () => {
    const { container } = render(<HelmetProvider><MemoryRouter><LocaleProvider><Undertakings /></LocaleProvider></MemoryRouter></HelmetProvider>);
    fireEvent.click(container.querySelector('[data-modal="photo-lighting"]') as HTMLElement);
    expect(screen.getByRole("dialog").querySelectorAll(".ph-ladder li")).toHaveLength(5);
    expect(screen.getByRole("dialog").textContent).toMatch(/No credentials are currently conferred/);
  });
});
