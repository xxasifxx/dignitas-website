import { render, screen, fireEvent } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { EnterpriseSpreads, DETAILS } from "@/enterprise/EnterpriseSpreads";

const at = (hash: string) => render(<MemoryRouter initialEntries={[`/enterprise${hash}`]}><EnterpriseSpreads /></MemoryRouter>);

describe("Enterprise spreads", () => {
  it("shows Possibility by default and the hashed spread otherwise", () => {
    at("");
    expect(screen.getByRole("heading", { level: 1, name: /Look at what people/ })).toBeVisible();
    expect(document.getElementById("practice")).not.toBeVisible();
  });
  it("switches spread from the tab nav", () => {
    at("#possibility");
    fireEvent.click(screen.getByRole("link", { name: /How we participate/ }));
    expect(document.getElementById("participation")).toBeVisible();
    expect(document.getElementById("possibility")).not.toBeVisible();
  });
  it("routes enquiries to existing intents", () => {
    at("#participation");
    expect(screen.getByRole("link", { name: /Discuss founding participation/ })).toHaveAttribute("href", "/contact?intent=founding");
  });
  it("keeps proposed rights out of offer language", () => {
    const all = JSON.stringify(DETAILS);
    expect(all).not.toMatch(/guarantee(d)? return|subscribe now|clearing ?house/i);
  });
});
