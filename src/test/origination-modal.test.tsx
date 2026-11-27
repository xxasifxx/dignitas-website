import { describe, it, expect } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import { LocaleProvider } from "@/enterprise/locale";
import Undertakings from "@/enterprise/Undertakings";

describe("origination modal", () => {
  it("opens What Deserves to Be Made with three steps and closes on Escape", () => {
    const { container } = render(<HelmetProvider><MemoryRouter><LocaleProvider><Undertakings /></LocaleProvider></MemoryRouter></HelmetProvider>);
    fireEvent.click(container.querySelector('[data-modal="proc-state-house"]') as HTMLElement);
    const dialog = screen.getByRole("dialog");
    expect(dialog.textContent).toMatch(/already\s*speaking/);
    expect(dialog.querySelectorAll(".og-layers li")).toHaveLength(4);
    expect(dialog.querySelectorAll(".og-bar li")).toHaveLength(4);
    fireEvent.keyDown(dialog, { key: "Escape" });
    expect(screen.queryByRole("dialog")).toBeNull();
  });
});
