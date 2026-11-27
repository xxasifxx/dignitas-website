import { describe, it, expect } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import { LocaleProvider } from "@/enterprise/locale";
import Undertakings from "@/enterprise/Undertakings";

describe("blazer modal", () => {
  it("opens What Deserves to Be Made with six matrix rows and closes on Escape", () => {
    const { container } = render(<HelmetProvider><MemoryRouter><LocaleProvider><Undertakings /></LocaleProvider></MemoryRouter></HelmetProvider>);
    fireEvent.click(container.querySelector('[data-modal="mfg-blazer"]') as HTMLElement);
    const dialog = screen.getByRole("dialog");
    expect(dialog.textContent).toMatch(/The Same Product\.\s*A Different Business\./);
    expect(dialog.querySelectorAll(".bm-table tbody tr")).toHaveLength(6);
    expect(dialog.querySelectorAll(".bm-models li")).toHaveLength(4);
    fireEvent.keyDown(dialog, { key: "Escape" });
    expect(screen.queryByRole("dialog")).toBeNull();
  });
});
