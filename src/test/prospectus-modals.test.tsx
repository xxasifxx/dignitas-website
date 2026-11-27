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

describe("founding capability strip modals", () => {
  it("each strip photo opens its corrected editorial story", () => {
    render(<MemoryRouter initialEntries={["/prospectus?tab=capability"]}><LocaleProvider><ProspectusTabs /></LocaleProvider></MemoryRouter>);
    const buttons = document.querySelectorAll<HTMLButtonElement>(".pt-strip-btn");
    expect(buttons).toHaveLength(3);
    const titles = [/The economics of putting resources to work/, /The integrity of the result/, /From managing projects to establishing undertakings/];
    const evidence = [/2016–18/, /New Jersey Institute of Technology in 2018/, /Project Management Professional · Awarded 2024/];
    buttons.forEach((button, index) => {
      fireEvent.click(button);
      const dialog = screen.getByRole("dialog");
      expect(within(dialog).getByRole("heading", { level: 2 }).textContent).toMatch(titles[index]);
      expect(dialog.textContent).toMatch(evidence[index]);
      expect(dialog.querySelectorAll(".pxr-recordline")).toHaveLength(3);
      fireEvent.keyDown(dialog, { key: "Escape" });
      expect(screen.queryByRole("dialog")).toBeNull();
    });
  });

  it("keeps the assurance example and maturity limits explicit", () => {
    render(<MemoryRouter initialEntries={["/prospectus?tab=capability"]}><LocaleProvider><ProspectusTabs /></LocaleProvider></MemoryRouter>);
    fireEvent.click(document.querySelectorAll<HTMLButtonElement>(".pt-strip-btn")[1]);
    expect(screen.getByRole("dialog").textContent).toContain("not a claim of completed system deployment");
    expect(screen.getByRole("dialog").textContent).toContain("No independent engineering licence or product certification is asserted");
  });
});

describe("with sialkot historical precedent", () => {
  it("hero link and Trade Infrastructure open the same precedent with sources", () => {
    render(<MemoryRouter initialEntries={["/prospectus?tab=sialkot"]}><LocaleProvider><ProspectusTabs /></LocaleProvider></MemoryRouter>);
    const triggers = [screen.getByRole("button", { name: /What Sialkot has built together/ }), screen.getByRole("button", { name: /Trade Infrastructure/ })];
    for (const b of triggers) {
      fireEvent.click(b);
      const dialog = screen.getByRole("dialog");
      expect(within(dialog).getByRole("heading", { level: 2 }).textContent).toMatch(/What Sialkot has already built together/);
      expect(dialog.querySelectorAll(".sk-ms")).toHaveLength(3);
      expect(dialog.querySelector('a[href="https://www.sial.com.pk/index.php/about"]')).not.toBeNull();
      expect(dialog.textContent).toContain("not an endorsement of Dignitas");
      fireEvent.keyDown(dialog, { key: "Escape" });
      expect(screen.queryByRole("dialog")).toBeNull();
    }
    expect(document.querySelectorAll(".pt-strip-btn")).toHaveLength(0);
  });
});
