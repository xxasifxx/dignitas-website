import { describe, it, expect, afterEach } from "vitest";
import { render, screen, fireEvent, cleanup, act } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import Undertakings from "@/enterprise/Undertakings";
import { LocaleProvider } from "@/enterprise/locale";

afterEach(cleanup);
const wrap = () =>
  render(
    <HelmetProvider>
      <MemoryRouter initialEntries={["/undertakings"]}>
        <LocaleProvider><Undertakings /></LocaleProvider>
      </MemoryRouter>
    </HelmetProvider>,
  );
const raf = () => act(() => new Promise((r) => requestAnimationFrame(() => r(null))));

describe("undertakings stories", () => {
  // Customer stories open WhatsApp with a relevant opening line; nothing is sent for the visitor.
  const cases: [RegExp, RegExp, string][] = [
    [/Read the full study/, /a factory make\?/, "factory or workshop"],
    [/Explore the opportunity/, /appointment\./, "salon business"],
    [/Read the case/, /comes first\./, "commercial opportunity"],
    [/Explore the undertaking/, /beyond its studios\./, "photography or production"],
  ];
  it.each(cases)("%s opens its own story with a direct WhatsApp action", (link, title, topic) => {
    wrap();
    fireEvent.click(screen.getByRole("button", { name: link }));
    const dialog = screen.getByRole("dialog");
    expect(dialog).toHaveTextContent(title);
    const a = dialog.querySelector('a[data-direct="whatsapp"]') as HTMLAnchorElement;
    expect(a.getAttribute("href")).toMatch(/^https:\/\/wa\.me\/923091617191\?text=/);
    expect(decodeURIComponent(a.getAttribute("href")!)).toContain(topic);
    expect(dialog.querySelector('a[href^="/contact"]')).toBeNull();
  });

  it("a photograph opens its story and Escape returns focus to it", async () => {
    wrap();
    const photo = screen.getByRole("button", { name: /Cosmetology shears/ });
    photo.focus();
    fireEvent.click(photo);
    expect(screen.getByRole("dialog")).toHaveTextContent(/Professional\s*Instruments/);
    fireEvent.keyDown(screen.getByRole("dialog"), { key: "Escape" });
    await raf();
    expect(screen.queryByRole("dialog")).toBeNull();
    expect(document.activeElement).toBe(photo);
  });

  it("the buyer case never claims an award", () => {
    wrap();
    fireEvent.click(screen.getByRole("button", { name: /Read the case/ }));
    expect(document.body.textContent).not.toMatch(/Path to award|awarded|won the/i);
  });
  it("each example states its standing and has its own WhatsApp link on the page", () => {
    const { container } = wrap();
    const copies = [...container.querySelectorAll(".u-copy")];
    expect(copies).toHaveLength(4);
    const standing = [/Worked example\. No factory is engaged/, /Performed: client acquisition/, /No bid has been made/, /wider undertaking is proposed/];
    copies.forEach((c, i) => {
      expect(c.querySelector(".u-standing")!.textContent).toMatch(standing[i]);
      expect(c.querySelector(".u-standing")!.textContent).toContain("You can commission:");
      const a = c.querySelector("a.u-talk")!;
      expect(a.getAttribute("href")).toMatch(/^https:\/\/wa\.me\/923091617191\?text=/);
      expect(a.closest("button")).toBeNull();
    });
  });
});
