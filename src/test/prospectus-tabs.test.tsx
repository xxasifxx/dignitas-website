import { describe, it, expect } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { LocaleProvider } from "@/enterprise/locale";
import { ProspectusTabs, TAB_IDS } from "@/enterprise/ProspectusTabs";

const mount = (q = "") =>
  render(
    <MemoryRouter initialEntries={[`/prospectus${q}`]}>
      <LocaleProvider>
        <ProspectusTabs />
      </LocaleProvider>
    </MemoryRouter>,
  );

describe("prospectus tabs", () => {
  it("has five tabs in order", () => {
    expect(TAB_IDS).toEqual(["proposition", "capability", "economics", "sialkot", "founding"]);
    mount();
    expect(screen.getAllByRole("tab")).toHaveLength(5);
  });
  it("opens the tab named in the address and advances with the call", () => {
    mount("?tab=economics");
    expect(screen.getByRole("tab", { selected: true }).textContent).toContain("Economics");
    expect(screen.getByRole("table")).toBeTruthy();
    expect(document.body.textContent).not.toMatch(/NROI|IRR|%/);
    fireEvent.click(screen.getByRole("button", { name: /with Sialkot/i }));
    expect(screen.getByRole("tab", { selected: true }).textContent).toContain("With Sialkot");
  });
  it("founding tab leads to the private founding brief", () => {
    mount("?tab=founding");
    const link = screen.getByRole("link", { name: /Begin a conversation/ });
    expect(link.getAttribute("href")).toBe("/contact?intent=founding");
    expect(document.body.textContent).toContain("not a public offering");
  });
});
