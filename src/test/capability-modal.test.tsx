import { describe, it, expect } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import { LocaleProvider } from "@/enterprise/locale";
import Undertakings from "@/enterprise/Undertakings";

describe("sewing machine modal", () => {
  it("opens Understanding Productive Capability with seven evidence items and closes on Escape", () => {
    const { container } = render(<HelmetProvider><MemoryRouter><LocaleProvider><Undertakings /></LocaleProvider></MemoryRouter></HelmetProvider>);
    const trigger = container.querySelector('[data-modal="mfg-sewing"]') as HTMLElement;
    fireEvent.click(trigger);
    const dialog = screen.getByRole("dialog");
    expect(dialog.textContent).toMatch(/Understanding\s*Productive\s*Capability/);
    expect(dialog.querySelectorAll(".cs-evidence li")).toHaveLength(7);
    expect(dialog.querySelectorAll(".cs-pillars li")).toHaveLength(5);
    expect(dialog.querySelector('a[data-direct="whatsapp"]')!.getAttribute("href")).toMatch(/^https:\/\/wa\.me\/923091617191\?text=/);
    fireEvent.keyDown(dialog, { key: "Escape" });
    expect(screen.queryByRole("dialog")).toBeNull();
  });
});
