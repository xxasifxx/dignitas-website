import { describe, it, expect, afterEach } from "vitest";
import { render, screen, cleanup, fireEvent, within, waitFor } from "@testing-library/react";
import { MemoryRouter, Routes, Route } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import { readFileSync } from "node:fs";
import Shell from "@/enterprise/Shell";
import { Home } from "@/enterprise/Home";
import Contact from "@/enterprise/Contact";
import Newsletter, { NewsletterDraft } from "@/enterprise/Newsletter";
import { Enterprise } from "@/enterprise/Pages";
import { TalkLink, talkMessage, whatsappHref } from "@/enterprise/Direct";
import { LocaleProvider } from "@/enterprise/locale";
import { CONTACT, PUBLIC_ROUTES, PREVIEW_ROUTES } from "@/enterprise/routes";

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
            <Route path="newsletter/why-build-another-school" element={<NewsletterDraft />} />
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
    expect(screen.getByRole("heading", { level: 1, name: "What would you like to accomplish?" })).toBeInTheDocument();
    const tell = screen.getAllByRole("link", { name: /Tell us what you want to do/ });
    expect(tell.length).toBeGreaterThanOrEqual(2);
    tell.forEach((a) => expect(a.getAttribute("href")).toMatch(WA));
    expect(screen.getByRole("link", { name: /Tell us what you have/ }).getAttribute("href")).toMatch(/something%20to%20offer/);
    expect(screen.getByRole("link", { name: "See what you can commission" }).getAttribute("href")).toBe("#possibilities");
    expect(screen.getByRole("heading", { name: "You need something done" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "You have something to put to use" })).toBeInTheDocument();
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
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("آپ اپنے کاروبار میں کیا کرنا چاہتے ہیں؟");
  });
});

describe("what can be commissioned", () => {
  it("each home tile has its own WhatsApp link outside the story button", () => {
    site("/");
    const tiles = [...document.querySelectorAll(".h-tile")];
    expect(tiles.map((li) => li.querySelector(".h-tile-title")!.textContent!.trim())).toEqual([
      "Grow your clientele", "Have your product made", "Bring a product idea to life", "Assemble your production team",
    ]);
    const topics = ["more customers", "product made", "product idea", "production crew"];
    tiles.forEach((li, i) => {
      const a = li.querySelector("a")!;
      expect(a.getAttribute("href")).toMatch(WA);
      expect(decodeURIComponent(a.getAttribute("href")!)).toContain(topics[i]);
      expect(a.closest("button")).toBeNull();
      expect(li.querySelector("button a, a button")).toBeNull();
    });
    expect(document.querySelectorAll(".h-starts li")).toHaveLength(3);
  });
  it("the resource-owner invitation promises no work, customers or funding", () => {
    site("/");
    const band = screen.getByRole("heading", { name: "You have something to put to use" }).closest(".h-half")!;
    expect(band).toHaveTextContent(/commissioned engagement with its own scope and fee/);
    expect(band.textContent).not.toMatch(/free|guarantee/i);
  });
  it("How We Work names six kinds of work with deliverables and no prices", () => {
    site("/enterprise");
    const sec = screen.getByRole("heading", { level: 2, name: /What you can\s*commission\./ }).closest("section")!;
    expect([...sec.querySelectorAll("dt")].map((d) => d.textContent)).toEqual([
      "Resource search and qualification", "Commercial investigation", "Procurement", "Market development", "Managed execution", "Venture development",
    ]);
    expect(sec).toHaveTextContent(/even when that decision is to stop/);
    expect(sec).toHaveTextContent(/No number of customers is promised/);
    expect(sec).toHaveTextContent(/Financing is not promised/);
    expect(sec).toHaveTextContent(/not departments, stock or fixed packages/);
    expect(sec).toHaveTextContent(/We do not sell from a standing list of suppliers/);
    expect(sec.textContent).not.toMatch(/PKR|Rs\.?\s?\d|\$\s?\d|\d+\s*%/);
    expect(within(sec as HTMLElement).getByRole("link", { name: "Ask about your case" }).getAttribute("href")).toMatch(WA);
    const bg = document.getElementById("background")!;
    expect(sec.compareDocumentPosition(bg) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    expect(bg).toHaveTextContent(/You do not need them to commission work/);
    expect(bg).toHaveTextContent(/English only/);
  });
});

describe("newsletter", () => {
  it("is a registered, indexed public route", () => {
    expect(PUBLIC_ROUTES).toContain("/newsletter");
    expect(readFileSync("public/sitemap.xml", "utf8")).toContain("<loc>https://dignitas.pk/newsletter</loc>");
  });
  it("has its own masthead and departments and publishes no issue", () => {
    site("/newsletter");
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(/Dignitas\s*A publication on productive enterprise\./);
    expect([...document.querySelectorAll(".nl-subjects h3")].map((h) => h.textContent)).toEqual(["Enterprise", "Capital", "Technology", "Institutions"]);
    expect(screen.getByText("No issue has been published yet")).toBeInTheDocument();
    expect(screen.getByText("Editorial preview")).toBeInTheDocument();
    expect(screen.getByText("Draft under review. Not a published issue.")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Why build another school?" }).getAttribute("href")).toBe("/newsletter/why-build-another-school");
    const page = document.querySelector(".nl")!;
    expect(page.textContent).not.toMatch(/\d+\s*%|subscribers|subscribe now|Gujranwala/i);
  });
  it("registers interest through the visitor's own email, with no form", () => {
    site("/newsletter");
    const a = screen.getByRole("link", { name: /Open an email to register interest/ });
    expect(a.getAttribute("href")).toMatch(/^mailto:dignitas@dignitas\.pk\?subject=Newsletter%20interest&body=/);
    const page = document.querySelector(".nl")!;
    expect(page.querySelector("form, input")).toBeNull();
    expect(page).toHaveTextContent(/not an automatic subscription and there is no mailing list yet/);
  });
  it("keeps the draft essay out of the sitemap and marks it noindex", async () => {
    expect(PREVIEW_ROUTES).toEqual(["/newsletter/why-build-another-school"]);
    expect(PUBLIC_ROUTES).not.toContain(PREVIEW_ROUTES[0]);
    expect(readFileSync("public/sitemap.xml", "utf8")).not.toContain("why-build-another-school");
    site(PREVIEW_ROUTES[0]);
    await waitFor(() => expect(document.querySelector('meta[name="robots"]')?.getAttribute("content")).toBe("noindex, follow"));
  });
  it("the draft is a flagged general argument with no figures, names or fake subscription", () => {
    site(PREVIEW_ROUTES[0]);
    expect(screen.getByRole("heading", { level: 1, name: "Why build another school?" })).toBeInTheDocument();
    const page = document.querySelector(".nl-essay")!;
    expect(page).toHaveTextContent(/Editorial preview — Draft under review\. Not a published issue\./);
    expect(page.querySelectorAll(".nl-prose section")).toHaveLength(8);
    expect(document.getElementById("delayed-reform")).not.toBeNull();
    expect(page).toHaveTextContent(/Neither outcome is guaranteed/);
    expect(page).toHaveTextContent(/describes no particular school, reports no study or result, and contains no figures/);
    expect(page.textContent).not.toMatch(/\d|Gujranwala|subscribe now|guaranteed return/i);
    expect(page.querySelector("form, input")).toBeNull();
    expect(within(page as HTMLElement).getByRole("link", { name: "Have this examined for a particular school" }).getAttribute("href")).toMatch(WA);
  });
});
