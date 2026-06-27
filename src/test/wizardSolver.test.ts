import { describe, expect, it } from "vitest";
import { SERVICES } from "@/data/catalog";
import { solve, type SolverInput } from "@/lib/wizardSolver";

const VALID_SLUGS = new Set(SERVICES.map((s) => s.slug));
const baseInput: SolverInput = {
  personas: [],
  hasForeignEntity: false,
  objectives: [],
  regions: [],
  channels: [],
  timeline: "standard",
  capital: "upfront",
  assets: [],
};

function run(overrides: Partial<SolverInput>) {
  return solve({ ...baseInput, ...overrides });
}

describe("wizardSolver — declarative constraint engine", () => {
  it("empty input → wedge fallback (never returns nothing)", () => {
    const p = run({});
    expect(p.wedgeFallback).toBe(true);
    expect(p.items).toHaveLength(1);
    expect(p.items[0].source).toBe("wedge");
  });

  it("pk-factory + domestic-b2b seeds the matchmaking profile", () => {
    const p = run({
      personas: ["pk-factory"],
      objectives: ["domestic-b2b"],
      regions: ["PK"],
    });
    expect(p.wedgeFallback).toBe(false);
    expect(p.items.map((i) => i.slug)).toContain("pk-local-b2b-matchmaking-profile");
  });

  it("amazon channel pulls amazon-walmart-approval via prerequisite graph", () => {
    const p = run({
      personas: ["pk-brand"],
      objectives: ["us-market"],
      regions: ["US"],
      channels: ["amazon"],
    });
    const slugs = p.items.map((i) => i.slug);
    if (slugs.includes("amazon-listing-creation")) {
      expect(slugs).toContain("amazon-walmart-approval");
    }
  });

  it("rush-30d never lands the slow LLC formation in the cart", () => {
    const p = run({
      personas: ["pk-brand"],
      objectives: ["us-market", "payment-rails"],
      regions: ["US"],
      timeline: "rush-30d",
    });
    expect(p.items.map((i) => i.slug)).not.toContain("us-llc-formation");
  });

  it("any SOR item triggers locked us-product-liability-insurance", () => {
    const p = run({
      personas: ["pk-brand"],
      objectives: ["us-market", "payment-rails"],
      regions: ["US"],
      timeline: "rush-30d",
    });
    const hasSorish = p.items.some((i) =>
      ["dignitas-bridge-with-parallel-llc", "dignitas-brand-licensing", "dignitas-listing-creation"].includes(i.slug),
    );
    if (hasSorish) {
      const ins = p.items.find((i) => i.slug === "us-product-liability-insurance");
      expect(ins).toBeDefined();
      expect(ins!.locked).toBe(true);
    }
  });

  it("foreign-brand sourcing seeds the QC retainer and skips US entity stack", () => {
    const p = run({
      personas: ["foreign-brand"],
      objectives: ["find-pk-manufacturer"],
      regions: ["PK"],
    });
    const slugs = p.items.map((i) => i.slug);
    expect(slugs).toContain("sourcing-qc-retainer");
    expect(slugs).not.toContain("us-llc-formation");
  });

  it("tiktok-shop substitutes the seller setup with the US Business Representative", () => {
    const p = run({
      personas: ["pk-brand"],
      objectives: ["us-market"],
      regions: ["US"],
      channels: ["tiktok-shop"],
    });
    const slugs = p.items.map((i) => i.slug);
    expect(slugs).toContain("tiktok-shop-us-business-representative");
    expect(slugs).not.toContain("tiktok-shop-seller-setup");
  });

  it("every emitted slug exists in the catalog", () => {
    const scenarios: Partial<SolverInput>[] = [
      { personas: ["pk-factory"], objectives: ["domestic-b2b"], regions: ["PK"] },
      { personas: ["pk-brand"], objectives: ["us-market"], regions: ["US"], channels: ["amazon", "tiktok-shop"] },
      { personas: ["foreign-brand"], objectives: ["find-pk-manufacturer", "eu-market"], regions: ["EU", "PK"] },
      { personas: ["diaspora"], objectives: ["us-market"], regions: ["US"], timeline: "rush-30d" },
    ];
    for (const s of scenarios) {
      const p = run(s);
      for (const item of p.items) {
        expect(VALID_SLUGS.has(item.slug), `unknown slug ${item.slug}`).toBe(true);
      }
    }
  });

  it("reports no cycle errors on production scenarios", () => {
    const p = run({
      personas: ["pk-brand"],
      objectives: ["us-market", "payment-rails"],
      regions: ["US"],
      channels: ["amazon"],
    });
    expect(p.cycleErrors).toEqual([]);
  });

  it("diaspora with no objectives hits the diaspora wedge, not the generic diagnostic", () => {
    const p = run({ personas: ["diaspora"] });
    expect(p.wedgeFallback).toBe(true);
    expect(p.items[0].slug).toBe("diaspora-launch-diagnostic");
  });

  it("foreign-brand with no objectives hits the sourcing wedge", () => {
    const p = run({ personas: ["foreign-brand"] });
    expect(p.wedgeFallback).toBe(true);
    expect(p.items[0].slug).toBe("foreign-buyer-sourcing-diagnostic");
  });

  it("pk-brand + payment-rails seeds the digital-brand rails diagnostic", () => {
    const p = run({ personas: ["pk-brand"], objectives: ["payment-rails"], regions: ["US"] });
    expect(p.items.map((i) => i.slug)).toContain("digital-brand-rails-diagnostic");
  });
});
