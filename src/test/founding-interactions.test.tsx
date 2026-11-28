import { describe, it, expect } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { LocaleProvider } from "@/enterprise/locale";
import { ProspectusTabs } from "@/enterprise/ProspectusTabs";

const mount = () => render(<MemoryRouter initialEntries={["/prospectus?tab=founding"]}><LocaleProvider><ProspectusTabs /></LocaleProvider></MemoryRouter>);

describe("founding proposition interactions", () => {
  it("contribution tiles expand one at a time and collapse when clicked again", () => {
    mount();
    const tiles = document.querySelectorAll<HTMLButtonElement>(".pf-tile");
    expect(tiles).toHaveLength(3);
    fireEvent.click(tiles[0]);
    expect(screen.getByText("What is the capital intended to establish?")).toBeTruthy();
    fireEvent.click(tiles[1]);
    expect(screen.queryByText("What is the capital intended to establish?")).toBeNull();
    expect(tiles[1].getAttribute("aria-expanded")).toBe("true");
    expect(tiles[0].getAttribute("aria-expanded")).toBe("false");
    fireEvent.click(tiles[1]);
    expect(document.querySelector(".fg-detail")).toBeNull();
  });

  it("the document opens the governance story, which closes on Escape and returns focus", () => {
    mount();
    const trigger = document.querySelector<HTMLButtonElement>(".pf-doc")!;
    fireEvent.click(trigger);
    const dialog = screen.getByRole("dialog");
    expect(dialog.textContent).toContain("Authority must be established, not assumed.");
    expect(dialog.textContent).toContain("not constituted corporate organs or agreed investment terms");
    fireEvent.keyDown(dialog, { key: "Escape" });
    expect(screen.queryByRole("dialog")).toBeNull();
    expect(document.activeElement).toBe(trigger);
  });

  it("the invitation goes straight to the founding enquiry", () => {
    mount();
    expect(document.querySelector(".pf-card")!.getAttribute("href")).toBe("/contact?intent=founding");
  });
});
