import { describe, it, expect } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import { LocaleProvider } from "@/enterprise/locale";
import Undertakings from "@/enterprise/Undertakings";

describe("products modal", () => {
  it("opens What Deserves to Be Made with three steps and closes on Escape", () => {
    const { container } = render(<HelmetProvider><MemoryRouter><LocaleProvider><Undertakings /></LocaleProvider></MemoryRouter></HelmetProvider>);
    fireEvent.click(container.querySelector('[data-modal="salon-cosmetics"]') as HTMLElement);
    const dialog = screen.getByRole("dialog");
    expect(dialog.textContent).toMatch(/From the Salon\s*to the Shelf/);
    expect(dialog.querySelectorAll(".pm-group")).toHaveLength(3);
    expect(dialog.querySelectorAll(".pm-group li")).toHaveLength(13);
    fireEvent.keyDown(dialog, { key: "Escape" });
    expect(screen.queryByRole("dialog")).toBeNull();
  });
});
