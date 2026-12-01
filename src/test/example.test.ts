import { describe, it, expect } from "vitest";
import {
  disposition,
  PUBLIC_ROUTES,
  INTENTS,
  parseIntent,
  CONTACT,
  CHAPTER_TABS,
} from "@/enterprise/routes";
import {
  briefSchema,
  composeBrief,
  emptyDraft,
  handoffLinks,
} from "@/enterprise/brief";
import { programmes } from "@/enterprise/content";
describe("public institutional release rules", () => {
  it("only indexes the nine current public pages", () => {
    expect([...PUBLIC_ROUTES]).toEqual([
      "/",
      "/enterprise",
      "/undertakings",
      "/newsletter",
      "/prospectus",
      "/programmes",
      "/contact",
      "/participate",
      "/founding",
    ]);
  });
  it.each([
    "/offers/expo-starter-kit",
    "/store",
    "/shop/sample",
    "/product/sample",
    "/template/sample",
    "/m/sample/manage",
    "/manufacturers/apply",
    "/get-customers",
    "/network",
    "/scope/sample",
    "/prospectus/allocation",
  ])("archives %s without unrelated redirect", (path) => {
    expect(disposition(path)).toEqual({ kind: "archived" });
  });
  it("keeps administration separate from public routes", () => {
    expect(disposition("/admin").kind).toBe("admin");
    expect(PUBLIC_ROUTES).not.toContain("/admin");
  });
  it("redirects matching editorial and requirement intents", () => {
    expect(disposition("/about").to).toBe("/enterprise");
    expect(disposition("/inquire").to).toBe("/contact?intent=requirement");
    expect(disposition("/prospectus/capital").to).toBe("/prospectus?tab=founding");
  });
  it.each(Object.entries({
    sialkot: "sialkot", technology: "capability", institution: "proposition",
    "impressions-salon": "capability", "beyond-export": "economics", photography: "capability",
    photographers: "capability", "technology-asset": "capability", discovery: "proposition",
    "product-development": "proposition", merit: "founding", capital: "founding",
    "shared-capabilities": "economics", "professional-standard": "capability",
    leadership: "founding", founding: "founding", programme: "proposition", prosperity: "proposition",
  }))("historical chapter %s opens the matching current tab %s", (chapter, tab) => {
    expect(CHAPTER_TABS[chapter]).toBe(tab);
    expect(disposition(`/prospectus/${chapter}`)).toEqual({ kind: "redirect", to: `/prospectus?tab=${tab}` });
  });
  it("distinguishes six enquiry purposes without offering an RFI response", () => {
    expect(INTENTS).toEqual([
      "requirement",
      "capability",
      "opportunity",
      "professional",
      "leadership",
      "founding",
    ]);
    expect(parseIntent("rfi")).toBe("requirement");
  });
  it("includes all eight tentative work packages", () => {
    expect(programmes.map((p) => p[0])).toEqual([
      "W01",
      "W02",
      "W03",
      "W04",
      "W05",
      "W06",
      "W07",
      "W08",
    ]);
  });
});
const valid = {
  ...emptyDraft("requirement"),
  name: "Test Person",
  email: "test@example.org",
  summary: "An engineering requirement needs a scoped review.",
  consent: true,
};
describe("distinct local briefs", () => {
  it("accepts an unknown budget and optional organisation and timing", () => {
    expect(briefSchema.safeParse(valid).success).toBe(true);
    expect(composeBrief(valid)).toContain("Budget: Unknown / to be discussed");
  });
  it("requires explicit consent", () => {
    expect(briefSchema.safeParse({ ...valid, consent: false }).success).toBe(
      false,
    );
  });
  it("validates email before any external handoff", () => {
    expect(() => handoffLinks({ ...valid, email: "bad" })).toThrow();
  });
  it("rejects an empty or oversized description", () => {
    expect(briefSchema.safeParse({ ...valid, summary: "" }).success).toBe(
      false,
    );
    expect(
      briefSchema.safeParse({ ...valid, summary: "a".repeat(3001) }).success,
    ).toBe(false);
  });
  it("requires evidence for a capability declaration", () => {
    expect(
      briefSchema.safeParse({ ...valid, intent: "capability" }).success,
    ).toBe(false);
    expect(
      briefSchema.safeParse({
        ...valid,
        intent: "capability",
        evidence: "Prior technical project experience",
      }).success,
    ).toBe(true);
  });
  it("requires the arrangement sought for an opportunity", () => {
    expect(
      briefSchema.safeParse({ ...valid, intent: "opportunity" }).success,
    ).toBe(false);
    expect(
      briefSchema.safeParse({
        ...valid,
        intent: "opportunity",
        terms: "A scoped feasibility conversation",
      }).success,
    ).toBe(true);
  });
  it.each(["professional", "leadership", "founding"])(
    "requires relevant background for %s",
    (intent) => {
      expect(briefSchema.safeParse({ ...valid, intent }).success).toBe(false);
      expect(
        briefSchema.safeParse({
          ...valid,
          intent,
          background: "Relevant operating experience",
        }).success,
      ).toBe(true);
    },
  );
  it("exports only purpose-relevant fields", () => {
    const text = composeBrief({
      ...valid,
      background: "irrelevant stale data",
      evidence: "irrelevant evidence",
    });
    expect(text).not.toContain("irrelevant");
  });
  it("encodes handoff parameters for existing public contacts", () => {
    const links = handoffLinks({
      ...valid,
      summary: "Need review & scope? A specification requires work.",
    });
    expect(links.email.startsWith(`mailto:${CONTACT.email}?`)).toBe(true);
    const whats = new URL(links.whatsapp);
    expect(whats.origin + whats.pathname).toBe(CONTACT.whatsapp);
    expect(whats.searchParams.get("text")).toBe(
      composeBrief({
        ...valid,
        summary: "Need review & scope? A specification requires work.",
      }),
    );
  });
});
