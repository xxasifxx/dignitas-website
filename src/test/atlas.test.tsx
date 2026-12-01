import { describe, it, expect, afterEach, beforeEach, vi } from "vitest";
import { render, screen, fireEvent, cleanup, act, within } from "@testing-library/react";
import { MemoryRouter, Routes, Route, Link } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import { readFileSync, readdirSync } from "node:fs";
import Shell from "@/enterprise/Shell";
import { Home } from "@/enterprise/Home";
import { Trade, Folios } from "@/enterprise/Atlas";
import { Agreement } from "@/enterprise/Agreement";
import { LocaleProvider } from "@/enterprise/locale";
import { evaluateGate } from "@/enterprise/gate";
import { composeBrief, handoffLinks } from "@/enterprise/brief";

Object.defineProperty(window, "scrollTo", { value: () => {}, writable: true });
Element.prototype.scrollIntoView = () => {};
beforeEach(() => window.sessionStorage.clear());
afterEach(() => {
  cleanup();
  document.documentElement.dir = "ltr";
});
const wrap = (ui: React.ReactNode, path = "/") =>
  render(
    <HelmetProvider>
      <MemoryRouter initialEntries={[path]}>
        <LocaleProvider>{ui}</LocaleProvider>
      </MemoryRouter>
    </HelmetProvider>,
  );

describe("trade direction", () => {
  it("reversal changes the argument, not just an arrow", () => {
    wrap(<Trade />);
    expect(screen.getByRole("heading", { name: /Pakistan → international/ })).toBeInTheDocument();
    expect(screen.getByText(/Supplier qualification and specification/)).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /Reverse the direction/ }));
    expect(screen.getByRole("heading", { name: /International → Pakistan/ })).toBeInTheDocument();
    expect(screen.getByText(/landed cost, not catalogue appeal/)).toBeInTheDocument();
    expect(screen.queryByText(/Supplier qualification/)).not.toBeInTheDocument();
  });
});

describe("industry folios", () => {
  it("opens a folio with both directions and evidence, keeps the same photo, closes on Escape and restores focus", () => {
    wrap(<Folios />);
    const trigger = screen.getByRole("button", { name: /Medical support/ });
    const img = trigger.querySelector("img");
    fireEvent.click(trigger);
    expect(trigger).toHaveAttribute("aria-expanded", "true");
    expect(screen.getByRole("button", { name: /Medical support/ }).querySelector("img")).toBe(img);
    expect(screen.getByText("Intended use, classification, applicable regulation, a qualified factory.")).toBeInTheDocument();
    expect(screen.getByText(/No sample, order or manufacturer exists/)).toBeInTheDocument();
    expect(screen.getByRole("tab", { name: /Buy/ })).toBeInTheDocument();
    expect(screen.queryByRole("tab", { name: /Establish/ })).not.toBeInTheDocument();
    fireEvent.keyDown(screen.getByRole("button", { name: "Close folio" }), { key: "Escape" });
    expect(screen.queryByText(/qualified factory\.$/)).not.toBeInTheDocument();
    expect(document.activeElement).toBe(screen.getByRole("button", { name: /Medical support/ }));
  });
});

describe("agreement document", () => {
  it("expands the same document into a dialog, switches arrangement, closes with Escape and restores focus", () => {
    wrap(<Agreement />);
    const open = screen.getByRole("button", { name: "Open the illustrative agreement" });
    const doc = open.parentElement!;
    fireEvent.click(open);
    const dialog = screen.getByRole("dialog");
    expect(dialog).toBe(doc);
    expect(document.activeElement).toBe(screen.getByRole("button", { name: "Close agreement" }));
    expect(screen.getByText(/prime contractor/)).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Direct discovery" }));
    expect(screen.getByText(/is not a party to this agreement/)).toBeInTheDocument();
    expect(screen.getByText(/implies no escrow, guarantee/)).toBeInTheDocument();
    fireEvent.keyDown(document, { key: "Escape" });
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    expect(document.activeElement).toBe(screen.getByRole("button", { name: "Open the illustrative agreement" }));
  });
});

describe("home intent desk", () => {
  it("keeps Buy and Establish drafts separate across switching", () => {
    wrap(<Home />, "/?intent=requirement");
    fireEvent.change(screen.getByLabelText(/Purpose and desired outcome/), { target: { value: "Product photography for 40 items" } });
    fireEvent.click(screen.getAllByRole("tab", { name: /Establish/ })[0]);
    expect(screen.getByLabelText(/Purpose and desired outcome/)).toHaveValue("");
    expect(screen.getByLabelText(/Relevant background/)).toBeInTheDocument();
    fireEvent.click(screen.getAllByRole("tab", { name: /Buy/ })[0]);
    expect(screen.getByLabelText(/Purpose and desired outcome/)).toHaveValue("Product photography for 40 items");
  });
  it("reaches a not-sent handoff without any network call", () => {
    const fetchSpy = vi.spyOn(globalThis, "fetch");
    wrap(<Home />, "/?intent=requirement");
    fireEvent.change(screen.getByLabelText(/Purpose and desired outcome/), { target: { value: "Post-production for a catalogue shoot." } });
    fireEvent.change(screen.getByLabelText(/Market or location/), { target: { value: "Germany" } });
    fireEvent.change(screen.getByLabelText("Your name"), { target: { value: "A Buyer" } });
    fireEvent.change(screen.getByLabelText("Email"), { target: { value: "a@example.org" } });
    fireEvent.click(screen.getByLabelText(/I agree to share/));
    fireEvent.click(screen.getByRole("button", { name: /Review brief/ }));
    expect(screen.getByTestId("brief-text").textContent).toMatch(/Market \/ location: Germany/);
    fireEvent.click(screen.getByRole("button", { name: /Choose handoff/ }));
    expect(screen.getByText(/not sent/)).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /Open email draft/ }).getAttribute("href")).toMatch(/^mailto:dignitas@dignitas\.pk\?/);
    expect(fetchSpy).not.toHaveBeenCalled();
  });
});

describe("locale", () => {
  it("persists Urdu and RTL across public routes", () => {
    render(
      <HelmetProvider>
        <MemoryRouter initialEntries={["/enterprise"]}>
          <Routes>
            <Route element={<Shell />}>
              <Route path="enterprise" element={<Link to="/founding">next</Link>} />
              <Route path="founding" element={<p>founding</p>} />
            </Route>
          </Routes>
        </MemoryRouter>
      </HelmetProvider>,
    );
    fireEvent.click(screen.getByRole("button", { name: "اردو" }));
    expect(document.documentElement.dir).toBe("rtl");
    expect(document.documentElement.lang).toBe("ur");
    act(() => fireEvent.click(screen.getByText("next")));
    expect(screen.getByText("founding")).toBeInTheDocument();
    expect(document.documentElement.dir).toBe("rtl");
    expect(screen.getAllByRole("link", { name: "تشکیلی منصوبے" }).length).toBeGreaterThan(0);
    expect(window.sessionStorage.getItem("dignitas.locale")).toBe("ur");
  });
});

describe("pre-feasibility gate", () => {
  const base = { demand: "accepted", capability: "accepted", compliance: "accepted", economics: "accepted" } as const;
  it("one adverse finding stops regardless of other strengths", () => {
    expect(evaluateGate({ ...base, economics: "adverse" })).toBe("STOP");
    expect(evaluateGate({ ...base, demand: "unverified", compliance: "adverse" })).toBe("STOP");
  });
  it("an unknown finding holds", () => {
    expect(evaluateGate({ ...base, compliance: "unverified" })).toBe("HOLD");
  });
  it("all accepted is only eligible for separate review", () => {
    expect(evaluateGate(base)).toBe("ELIGIBLE_FOR_REVIEW");
  });
});

describe("truthful surface", () => {
  it("briefs record locale and hand off only to confirmed contacts", () => {
    const b = { intent: "requirement", name: "N", email: "n@example.org", organisation: "", summary: "A scoped requirement of enough length.", timing: "", budget: "", evidence: "", terms: "", background: "", market: "UK", context: "folio:textiles", locale: "ur", consent: true };
    expect(composeBrief(b)).toMatch(/پسندیدہ زبان: اردو/);
    const l = handoffLinks(b);
    expect(l.email.startsWith("mailto:dignitas@dignitas.pk?")).toBe(true);
    expect(l.whatsapp.startsWith("https://wa.me/923091617191?")).toBe(true);
  });
  it("new public modules carry no legacy claims, passports, Shopify or network writes", () => {
    const dir = "src/enterprise";
    for (const f of readdirSync(dir).filter((f) => /\.(tsx?|css)$/.test(f))) {
      const text = readFileSync(`${dir}/${f}`, "utf8");
      expect(text, f).not.toMatch(/shopify|storefront|\bfetch\s*\(|\.insert\(|functions\.invoke/i);
      if (f.endsWith(".css")) continue;
      expect(text, f).not.toMatch(/\b(56|26|13|32)\s*(%|brands|factories)|30\+ brands|guarantee(d)? (meetings|leads|results)|ESPR[- ]compliant|clearing ?house|product passport/i);
    }
  });
});

describe("home stories", () => {
  it("opens a photograph's story and returns focus on Escape", () => {
    wrap(<Home />, "/");
    const trigger = screen.getByRole("button", { name: "Open story: You need something done" });
    fireEvent.click(trigger);
    const dialog = screen.getByRole("dialog");
    expect(dialog).toHaveTextContent("What would have to be true");
    expect(within(dialog).getByRole("link", { name: /Tell us what you need/ }).getAttribute("href")).toMatch(/^https:\/\/wa\.me\/923091617191\?text=/);
    fireEvent.keyDown(dialog, { key: "Escape" });
    expect(screen.queryByRole("dialog")).toBeNull();
    expect(document.activeElement).toBe(trigger);
  });
  it("labels possibilities without maturity or wrong-category claims", () => {
    wrap(<Home />, "/");
    expect(screen.getByRole("heading", { name: "What can we help you accomplish?" })).toBeInTheDocument();
    expect(document.body.textContent).not.toMatch(/Current Undertakings|Surgical/i);
    expect(screen.getByText(/cosmetology instruments/)).toBeInTheDocument();
  });
});
