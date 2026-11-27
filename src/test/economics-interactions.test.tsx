import { describe, it, expect } from "vitest";
import { render, screen, fireEvent, within } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { LocaleProvider } from "@/enterprise/locale";
import { ProspectusTabs } from "@/enterprise/ProspectusTabs";
import { ARRS, firstYearCost, lowestAt } from "@/enterprise/EconomicsInteractive";

const mount = () => render(<MemoryRouter initialEntries={["/prospectus?tab=economics"]}><LocaleProvider><ProspectusTabs /></LocaleProvider></MemoryRouter>);
const row = (name: string) => screen.getByRole("button", { name: new RegExp(`^\\W*${name}$`) });

describe("economics cost model", () => {
  it("first-year outlay = initial + fixed + variable × lots", () => {
    expect(ARRS.map((a) => firstYearCost(a, 240))).toEqual([3000, 3120, 1920, 2280, 3880]);
    expect(lowestAt(240)).toEqual(["Share"]);
    expect(lowestAt(60)).toEqual(["Commission"]);
  });
});

describe("economics interactions", () => {
  it("rows share one panel, volume persists, reselect collapses", () => {
    mount();
    fireEvent.click(row("Share"));
    const panel = () => document.getElementById("econ-comparison")!;
    expect(panel().textContent).toContain("Combine demand without duplicating resources.");
    expect(screen.getByTestId("econ-total").textContent).toBe("PKR 1.92m");
    fireEvent.change(screen.getByLabelText(/Accepted inspection lots/), { target: { value: "600" } });
    fireEvent.click(row("Acquire"));
    expect(within(panel()).getByLabelText(/Accepted inspection lots/)).toHaveProperty("value", "600");
    expect(screen.getByTestId("econ-total").textContent).toBe("PKR 4.78m");
    expect(panel().textContent).not.toMatch(/ROI|IRR/);
    fireEvent.click(row("Acquire"));
    expect(document.getElementById("econ-comparison")).toBeNull();
  });

  it("only one driver exhibit at a time; risk opens a dialog that closes on Escape", () => {
    mount();
    const util = screen.getByRole("button", { name: /Higher Utilisation/ });
    fireEvent.click(util);
    expect(document.getElementById("econ-drivers")!.textContent).toContain("Idle capacity is an economic cost.");
    fireEvent.click(screen.getByRole("button", { name: /Reusable Capability/ }));
    expect(document.querySelectorAll("#econ-drivers")).toHaveLength(1);
    expect(util.getAttribute("aria-expanded")).toBe("false");
    const riskBtn = screen.getByRole("button", { name: /Controlled Risk/ });
    fireEvent.click(riskBtn);
    const dialog = screen.getByRole("dialog");
    expect(dialog.textContent).toContain("Full feasibility is not itself approval to invest.");
    fireEvent.keyDown(dialog, { key: "Escape" });
    expect(screen.queryByRole("dialog")).toBeNull();
    expect(document.activeElement).toBe(riskBtn);
  });
});
