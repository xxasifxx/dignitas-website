import { describe, it, expect } from "vitest";
import { render, screen, fireEvent, within } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { LocaleProvider } from "@/enterprise/locale";
import { ProspectusTabs } from "@/enterprise/ProspectusTabs";

const mount = () =>
  render(<MemoryRouter initialEntries={["/prospectus"]}><LocaleProvider><ProspectusTabs /></LocaleProvider></MemoryRouter>);

describe("proposition strip modals", () => {
  it("each strip photo opens its own dialog and Escape closes it", () => {
    mount();
    const btns = document.querySelectorAll<HTMLButtonElement>(".pt-strip-btn");
    expect(btns).toHaveLength(3);
    const titles = [/Who stands behind the result/, /What crosses industry boundaries/, /What are we engaged to do/];
    const links = ["/contact?intent=requirement", "/contact?intent=capability", "/contact?intent=opportunity"];
    btns.forEach((b, i) => {
      fireEvent.click(b);
      const d = screen.getByRole("dialog");
      expect(within(d).getByRole("heading", { level: 2 }).textContent).toMatch(titles[i]);
      expect([...d.querySelectorAll("a")].map((a) => a.getAttribute("href"))).toContain(links[i]);
      fireEvent.keyDown(d, { key: "Escape" });
      expect(screen.queryByRole("dialog")).toBeNull();
    });
  });
});

describe("founding capability hero modal", () => {
  it("the tab 02 hero photo opens the enterprise systems story", () => {
    render(<MemoryRouter initialEntries={["/prospectus?tab=capability"]}><LocaleProvider><ProspectusTabs /></LocaleProvider></MemoryRouter>);
    fireEvent.click(document.querySelector<HTMLButtonElement>(".pt-hero-btn")!);
    const d = screen.getByRole("dialog");
    expect(within(d).getByRole("heading", { level: 2 }).textContent).toMatch(/defining how a business works/);
    expect(within(d).getAllByRole("listitem")).toHaveLength(4);
    fireEvent.keyDown(d, { key: "Escape" });
    expect(screen.queryByRole("dialog")).toBeNull();
  });
});
