import { describe, it, expect, afterEach } from "vitest";
import { render, screen, cleanup, fireEvent, within } from "@testing-library/react";
import { MemoryRouter, Routes, Route } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import { readFileSync } from "node:fs";
import Shell from "@/enterprise/Shell";
import { Home } from "@/enterprise/Home";
import Contact from "@/enterprise/Contact";
import Newsletter from "@/enterprise/Newsletter";
import { Enterprise } from "@/enterprise/Pages";
import { TalkLink, talkMessage, whatsappHref } from "@/enterprise/Direct";
import { LocaleProvider } from "@/enterprise/locale";
import { CONTACT, PUBLIC_ROUTES } from "@/enterprise/routes";

afterEach(() => { cleanup(); window.sessionStorage.clear(); });
const WA = /^https:\/\/wa\.me\/923091617191\?text=/;
const site = (path: string) =>
  render(
    <HelmetProvider>
      <MemoryRouter initialEntries={[path]}>
        <Routes>
          <Route element={<Shell />}>
            <Route index element={<Home />} />
            <Route path="contact" element={<Contact />} />
            <Route path="newsletter" element={<Newsletter />} />
            <Route path="enterprise" element={<Enterprise />} />
          </Route>
        </Routes>
      </MemoryRouter>
    </HelmetProvider>,
  );

describe("direct contact", () => {
  it("composes a plain, editable opening line and never a brief", () => {
    expect(talkMessage("en", "need")).toBe("Hello Dignitas. I need help with something and would like to talk.");
    expect(talkMessage("en", "offer")).toMatch(/something to offer/);
    expect(talkMessage("en", "need", { en: "my salon business", ur: "x" })).toBe("Hello Dignitas. I'd like to talk about my salon business.");
    expect(talkMessage("ur", "need", { en: "x", ur: "اپنے سیلون کے کاروبار" })).toContain("اپنے سیلون کے کاروبار کے بارے میں");
    expect(whatsappHref("a b")).toBe(`${CONTACT.whatsapp}?text=a%20b`);
  });

  it("sends customer intents to WhatsApp and keeps professional and founding intents on their brief", () => {
    render(
      <MemoryRouter>
        <LocaleProvider>
          {(["requirement", "capability", "opportunity", "professional", "leadership", "founding"] as const).map((i) => (
            <TalkLink key={i} intent={i}>{i}</TalkLink>
          ))}
        </LocaleProvider>
      </MemoryRouter>,
    );
    for (const i of ["requirement", "capability", "opportunity"]) {
      const a = screen.getByRole("link", { name: i });
      expect(a.getAttribute("href")).toMatch(WA);
      expect(a.getAttribute("target")).toBe("_blank");
    }
    for (const i of ["professional", "leadership", "founding"])
      expect(screen.getByRole("link", { name: i }).getAttribute("href")).toBe(`/contact?intent=${i}`);
  });

  it("header and home primary actions open WhatsApp; the secondary action stays on the page", () => {
    site("/");
    const header = screen.getByRole("navigation", { name: "Primary" });
    expect(within(header).getByRole("link", { name: "Talk to us" }).getAttribute("href")).toMatch(WA);
    expect(within(header).getAllByRole("link").map((a) => a.textContent)).toEqual(["Our Work", "How We Work", "Newsletter", "Contact", "Talk to us"]);
    expect(screen.getByRole("heading", { level: 1, name: "Get the resources you need." })).toBeInTheDocument();
    const tell = screen.getAllByRole("link", { name: /Tell us what you need/ });
    expect(tell.length).toBeGreaterThanOrEqual(2);
    tell.forEach((a) => expect(a.getAttribute("href")).toMatch(WA));
    expect(screen.getByRole("link", { name: /Tell us what you offer/ }).getAttribute("href")).toMatch(/something%20to%20offer/);
    expect(screen.getByRole("link", { name: "See how we can help" }).getAttribute("href")).toBe("#possibilities");
    expect(screen.getByRole("heading", { name: "You need something done" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "You have something to offer" })).toBeInTheDocument();
  });

  it("keeps founding plans reachable from the footer, not the header", () => {
    site("/");
    const header = screen.getByRole("navigation", { name: "Primary" });
    expect(within(header).queryByRole("link", { name: "Founding Plans" })).toBeNull();
    expect(screen.getByRole("link", { name: "Founding Plans" }).getAttribute("href")).toBe("/prospectus");
  });

  it("contact leads with conversation and keeps the brief optional below", () => {
    site("/contact");
    const h1 = screen.getByRole("heading", { level: 1 });
    expect(h1).toHaveTextContent(/Tell us\s*what you need\./);
    const lead = h1.closest("section")!;
    expect(within(lead).getByRole("link", { name: /Message us on WhatsApp/ }).getAttribute("href")).toMatch(WA);
    expect(lead.querySelector(`a[href="mailto:${CONTACT.email}"]`)).not.toBeNull();
    expect(lead.querySelector(`a[href="${CONTACT.tel}"]`)).not.toBeNull();
    expect(lead.querySelector("form, input, textarea")).toBeNull();
    expect(lead).toHaveTextContent(/Starting a conversation is free.*paid study/);
    const brief = document.getElementById("write-a-brief")!;
    expect(lead.compareDocumentPosition(brief) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    expect(within(brief).getByText("Optional")).toBeInTheDocument();
    expect(brief.querySelector("#contact-brief")).not.toBeNull();
    expect(within(brief).getByRole("link", { name: "Private founding conversation" }).getAttribute("href")).toBe("/contact?intent=founding");
  });

  it("How We Work opens with what a customer can expect", () => {
    site("/enterprise");
    const h1 = screen.getByRole("heading", { level: 1, name: /What to expect/ });
    const sec = h1.closest("section")!;
    expect([...sec.querySelectorAll("ol h2")].map((h) => h.textContent)).toEqual(["Talk to us", "Agree scope and fee", "We investigate or carry it out", "You get an outcome"]);
    expect(sec).toHaveTextContent(/Diagnosis is not given free/);
    expect(sec).toHaveTextContent(/do not promise financing, availability, customer volume or returns/);
    expect(within(sec).getByRole("link", { name: "Talk to us" }).getAttribute("href")).toMatch(WA);
  });

  it("Urdu visitors get an Urdu opening line", () => {
    site("/");
    fireEvent.click(screen.getByRole("button", { name: "اردو" }));
    const a = within(screen.getByRole("navigation", { name: "Primary" })).getByRole("link", { name: "ہم سے بات کریں" });
    expect(decodeURIComponent(a.getAttribute("href")!)).toContain("السلام علیکم");
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("کاروبار کے لیے ضروری وسائل حاصل کریں۔");
  });
});

describe("newsletter", () => {
  it("is a registered, indexed public route", () => {
    expect(PUBLIC_ROUTES).toContain("/newsletter");
    expect(readFileSync("public/sitemap.xml", "utf8")).toContain("<loc>https://dignitas.pk/newsletter</loc>");
  });
  it("marks the schools feature as in development and publishes no issue", () => {
    site("/newsletter");
    expect(screen.getByRole("heading", { name: "Investing in existing schools rather than starting from scratch" })).toBeInTheDocument();
    expect(screen.getByText("In development")).toBeInTheDocument();
    expect(screen.getByText("No issue has been published yet")).toBeInTheDocument();
    const page = document.querySelector(".nl")!;
    expect(page).toHaveTextContent(/no verified results and promises no return/);
    expect(page.textContent).not.toMatch(/\d+\s*%|subscribers|subscribe now|read more/i);
  });
  it("registers interest through the visitor's own email, with no form", () => {
    site("/newsletter");
    const a = screen.getByRole("link", { name: /Open an email to register interest/ });
    expect(a.getAttribute("href")).toMatch(/^mailto:dignitas@dignitas\.pk\?subject=Newsletter%20interest&body=/);
    const page = document.querySelector(".nl")!;
    expect(page.querySelector("form, input")).toBeNull();
    expect(page).toHaveTextContent(/not an automatic subscription and there is no mailing list yet/);
  });
});
