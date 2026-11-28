import { describe, it, expect, afterEach, beforeEach, vi } from "vitest";
import { render, screen, fireEvent, cleanup, within } from "@testing-library/react";
import { MemoryRouter, Routes, Route } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import { readFileSync, readdirSync } from "node:fs";
import Shell from "@/enterprise/Shell";
import { Home } from "@/enterprise/Home";
import { Folios } from "@/enterprise/Atlas";
import Contact from "@/enterprise/Contact";
import { evaluateGate } from "@/enterprise/gate";
import { composeBrief, emptyDraft, exportBriefJson, INTENT_FIELDS } from "@/enterprise/brief";
import { INTENTS } from "@/enterprise/routes";

Object.defineProperty(window, "scrollTo", { value: () => {}, writable: true });
Element.prototype.scrollIntoView = () => {};
beforeEach(() => window.sessionStorage.clear());
afterEach(() => { cleanup(); document.documentElement.dir = "ltr"; document.documentElement.lang = "en"; });

/** Isolated cross-surface fixture; archived folios are not mounted on the public Home. */
function site(path = "/?intent=requirement") {
  return render(
    <HelmetProvider>
      <MemoryRouter initialEntries={[path]}>
        <Routes>
          <Route element={<Shell />}>
            <Route index element={<><Home /><Folios /></>} />
            <Route path="contact" element={<Contact />} />
          </Route>
        </Routes>
      </MemoryRouter>
    </HelmetProvider>,
  );
}
const desk = () => within(document.getElementById("desk")!);
function fillValid(scope: ReturnType<typeof within>, summary: string) {
  fireEvent.change(scope.getByLabelText(/Purpose and desired outcome/), { target: { value: summary } });
  fireEvent.change(scope.getByLabelText("Your name"), { target: { value: "Test Person" } });
  fireEvent.change(scope.getByLabelText("Email"), { target: { value: "t@example.org" } });
  fireEvent.click(scope.getByLabelText(/I agree to share/));
}

describe("one brief workspace across surfaces", () => {
  it("Buy reviewed on home, then edited from a folio, never hands off a stale brief", () => {
    site();
    fillValid(desk(), "Original requirement for catalogue photography.");
    fireEvent.click(desk().getByRole("button", { name: "Review brief" }));
    expect(desk().getByTestId("brief-text").textContent).toContain("Original requirement");
    // open a folio; it offers an explicit choice instead of silently relabelling
    fireEvent.click(screen.getByRole("button", { name: /Textiles and sportswear/ }));
    const folio = within(document.getElementById("desk-textiles")!);
    expect(folio.getByText(/already have a brief in progress/)).toBeInTheDocument();
    fireEvent.click(folio.getByRole("button", { name: "Continue that brief here" }));
    // same draft is in review here; editing it invalidates the review everywhere
    fireEvent.click(folio.getByRole("button", { name: "Edit brief" }));
    fireEvent.change(folio.getByLabelText(/Purpose and desired outcome/), { target: { value: "Edited requirement for knitted samples." } });
    expect(desk().queryByTestId("brief-text")).not.toBeInTheDocument();
    expect(desk().getByLabelText(/Purpose and desired outcome/)).toHaveValue("Edited requirement for knitted samples.");
    // context is never added without an explicit click
    fireEvent.click(folio.getByRole("button", { name: "Review brief" }));
    expect(folio.getByTestId("brief-text").textContent).not.toContain("folio:textiles");
  });
  it("a separate contextual brief does not touch the general draft", () => {
    site();
    fillValid(desk(), "General requirement that must stay unchanged.");
    fireEvent.click(screen.getByRole("button", { name: /Medical support/ }));
    const folio = within(document.getElementById("desk-medical")!);
    fireEvent.click(folio.getByRole("button", { name: "Start a separate brief for this context" }));
    expect(folio.getByLabelText(/Purpose and desired outcome/)).toHaveValue("");
    expect(folio.getByText("Medical support", { selector: "strong" })).toBeInTheDocument();
    fireEvent.change(folio.getByLabelText(/Purpose and desired outcome/), { target: { value: "Contextual support-product question." } });
    expect(desk().getByLabelText(/Purpose and desired outcome/)).toHaveValue("General requirement that must stay unchanged.");
  });
  it("all six intents are reachable and keep their own drafts and fields", () => {
    site();
    const pick = (tab: RegExp, radio?: string) => {
      fireEvent.click(desk().getByRole("tab", { name: tab }));
      if (radio) fireEvent.click(desk().getByRole("radio", { name: radio }));
    };
    pick(/Build/, "Offer a capability");
    expect(desk().getByLabelText(/Relevant experience or evidence/)).toBeRequired();
    fireEvent.change(desk().getByLabelText(/Purpose and desired outcome/), { target: { value: "capability draft" } });
    pick(/Build/, "Propose an opportunity");
    expect(desk().getByLabelText(/Arrangement or terms sought/)).toBeRequired();
    expect(desk().getByLabelText(/Purpose and desired outcome/)).toHaveValue("");
    for (const r of ["Professional interest", "Leadership interest", "Private founding conversation"]) {
      pick(/Establish/, r);
      expect(desk().getByRole("radio", { name: r })).toBeChecked();
      expect(desk().getByLabelText(/Relevant background/)).toBeRequired();
      expect(desk().queryByLabelText(/Budget/)).not.toBeInTheDocument();
    }
    pick(/Build/, "Offer a capability");
    expect(desk().getByLabelText(/Purpose and desired outcome/)).toHaveValue("capability draft");
  });
  it("direct contact links for each intent open the right purpose", () => {
    for (const i of INTENTS) {
      site(`/contact?intent=${i}`);
      const ws = within(document.getElementById("contact-brief")!);
      const radio = ws.queryAllByRole("radio").find((r) => (r as HTMLInputElement).checked);
      if (i === "requirement") expect(ws.getByLabelText(/Budget/)).toBeInTheDocument();
      else expect(radio).toBeDefined();
      cleanup();
    }
  });
});

describe("export matches what was entered", () => {
  const base = { ...emptyDraft("capability"), name: "N", email: "n@example.org", organisation: "Org", summary: "A capability worth twenty chars.", consent: true };
  it("every optional field entered for capability appears in text and JSON", () => {
    const b = { ...base, market: "Sialkot", timing: "Q1", evidence: "Ten years of editing", terms: "Paid pilot" };
    const text = composeBrief(b);
    for (const v of ["Sialkot", "Q1", "Ten years of editing", "Paid pilot", "Org"]) expect(text).toContain(v);
    const json = exportBriefJson(b, { preparedAt: "2026-11-27T00:00:00Z", acceptedAt: "2026-11-27T00:00:00Z" });
    expect(json).toMatchObject({ schema: "dignitas.brief/1", state: "prepared", intent: "capability", details: { market: "Sialkot", timing: "Q1", evidence: "Ten years of editing", terms: "Paid pilot" }, consent: { purpose: "this-enquiry-only", accepted: true } });
    expect(JSON.stringify(json)).not.toMatch(/receipt|verified|submitted|rfi/i);
  });
  it("cross-intent stale fields are omitted", () => {
    const json = exportBriefJson({ ...base, intent: "founding", background: "Operating experience", budget: "stale", evidence: "stale" }, { preparedAt: "x" });
    expect(Object.keys(json.details)).toEqual(["background"]);
    expect(composeBrief({ ...base, intent: "founding", background: "Operating experience", budget: "stale" })).not.toContain("stale");
  });
  it("every intent's declared fields are exported when filled", () => {
    for (const i of INTENTS) {
      const d: Record<string, unknown> = { ...base, intent: i };
      for (const { field } of INTENT_FIELDS[i]) d[field] = `value-${field}`;
      const text = composeBrief(d);
      for (const { field } of INTENT_FIELDS[i]) expect(text, `${i}.${field}`).toContain(`value-${field}`);
    }
  });
});

describe("Urdu journey", () => {
  it("shows Urdu labels and validation messages in RTL, and keeps email LTR", () => {
    site("/contact?intent=requirement");
    fireEvent.click(screen.getByRole("button", { name: "اردو" }));
    expect(document.documentElement.dir).toBe("rtl");
    const ws = within(document.getElementById("contact-brief")!);
    fireEvent.click(ws.getByRole("button", { name: "خلاصہ دیکھیں" }));
    expect(ws.getByText("درست ای میل پتہ لکھیں۔")).toBeInTheDocument();
    expect(ws.getByLabelText("ای میل")).toHaveAttribute("dir", "ltr");
    expect(ws.getByLabelText(/مقصد اور مطلوبہ نتیجہ/)).toHaveAttribute("dir", "auto");
    expect(window.sessionStorage.length).toBe(1);
    expect(window.sessionStorage.getItem("dignitas.locale")).toBe("ur");
  });
  it("no personal data is placed in storage or the URL", () => {
    site();
    fillValid(desk(), "Private requirement text that stays in memory.");
    const stored = Object.values({ ...window.sessionStorage }).join(" ") + JSON.stringify(window.localStorage);
    expect(stored).not.toContain("Private requirement");
    expect(stored).not.toContain("t@example.org");
  });
});

describe("gate fails closed", () => {
  const ok = { demand: "accepted", capability: "accepted", compliance: "accepted", economics: "accepted" };
  it("missing, unknown or invalid findings hold", () => {
    expect(evaluateGate({})).toBe("HOLD");
    expect(evaluateGate(null)).toBe("HOLD");
    expect(evaluateGate({ ...ok, economics: undefined })).toBe("HOLD");
    expect(evaluateGate({ ...ok, compliance: "approved" })).toBe("HOLD");
  });
  it("adverse dominates missing or invalid", () => {
    expect(evaluateGate({ demand: "adverse" })).toBe("STOP");
    expect(evaluateGate({ ...ok, capability: "bogus", demand: "adverse" })).toBe("STOP");
  });
});

describe("no backend writes from the public workspace", () => {
  it("public modules never call network or storage write APIs for briefs", () => {
    for (const f of readdirSync("src/enterprise").filter((f) => /\.tsx?$/.test(f))) {
      const text = readFileSync(`src/enterprise/${f}`, "utf8");
      expect(text, f).not.toMatch(/\bfetch\s*\(|XMLHttpRequest|sendBeacon|localStorage\.setItem|supabase/);
      if (f !== "locale.tsx") expect(text, f).not.toMatch(/sessionStorage/);
    }
  });
  it("handoff happens only by user action", () => {
    const open = vi.spyOn(window, "open");
    site();
    fillValid(desk(), "Requirement that is only handed off by the visitor.");
    fireEvent.click(desk().getByRole("button", { name: "Review brief" }));
    fireEvent.click(desk().getByRole("button", { name: "Choose handoff" }));
    expect(open).not.toHaveBeenCalled();
    expect(desk().getByText(/No receipt or reference exists/)).toBeInTheDocument();
  });
});
