import { describe, it, expect } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import { LocaleProvider } from "@/enterprise/locale";
import Undertakings from "@/enterprise/Undertakings";

describe("instruments modal", () => {
  it("opens What Deserves to Be Made with three steps and closes on Escape", () => {
    const { container } = render(<HelmetProvider><MemoryRouter><LocaleProvider><Undertakings /></LocaleProvider></MemoryRouter></HelmetProvider>);
    fireEvent.click(container.querySelector('[data-modal="salon-shears"]') as HTMLElement);
    const dialog = screen.getByRole("dialog");
    expect(dialog.textContent).toMatch(/Professional\s*Instruments/);
    expect(dialog.querySelectorAll(".im-steps li")).toHaveLength(3);
    expect(dialog.querySelectorAll(".im-steps img")).toHaveLength(3);
    fireEvent.keyDown(dialog, { key: "Escape" });
    expect(screen.queryByRole("dialog")).toBeNull();
  });
});
