import { describe, it, expect } from "vitest";
import { recommendFromAnswers } from "@/lib/wizardRecommender";
import { EMPTY_WIZARD_STATE, type WizardState } from "@/lib/wizardState";
import { SERVICES } from "@/data/catalog";

/**
 * Regression locks for the persona-first recommender.
 * Each case asserts the contractually-meaningful invariants — not every
 * single slug — so the suite tolerates minor seed-list tuning without
 * needing a full rewrite.
 */

const VALID_SLUGS = new Set(SERVICES.map((s) => s.slug));

function make(overrides: Partial<WizardState> = {}): WizardState {
  return { ...EMPTY_WIZARD_STATE, ...overrides };
}

describe("recommendFromAnswers — persona-first composition", () => {
  it("[L0] origin=other + bottleneck=other + no channels → diagnostic-only fallback (never $0)", () => {
    const rec = recommendFromAnswers(make({
      origin: "other",
      bottleneck: "other",
      channels: [],
    }));
    expect(rec.scopingFallback).toBe(true);
    expect(rec.serviceSlugs).toEqual(["diagnostic-scoping-consultation"]);
    expect(rec.forcedSlugs).toContain("diagnostic-scoping-consultation");
  });

  it("[L3] pk-factory + amazon channel triggers full US Clean Hands stack", () => {
    const rec = recommendFromAnswers(make({
      origin: "pk-factory",
      stage: "domestic-only",
      bottleneck: "first-intl-order",
      channels: ["amazon"],
      timeline: "90d",
    }));
    expect(rec.serviceSlugs).toEqual(expect.arrayContaining([
      "us-llc-formation",
      "us-ein-application",
      "us-siloed-banking",
      "us-digital-silo",
      "us-trust-telecom",
      "uspto-trademark-filing",
      "amazon-walmart-approval",
      "gs1-gtin-pack",
      "brand-registry-enrollment",
    ]));
  });

  it("[L3] diaspora origin never seeds the US Clean Hands stack (they already have one)", () => {
    const rec = recommendFromAnswers(make({
      origin: "diaspora",
      stage: "established-global",
      bottleneck: "find-pk-manufacturer",
      channels: [],
      timeline: "90d",
    }));
    expect(rec.serviceSlugs).not.toContain("us-llc-formation");
    expect(rec.serviceSlugs).not.toContain("us-ein-application");
    expect(rec.serviceSlugs).toEqual(expect.arrayContaining([
      "sourcing-qc-retainer",
      "pk-pre-shipment-inspection",
    ]));
  });

  it("[L4] 30d timeline swaps the slow LLC path for the Dignitas bridge", () => {
    const rec = recommendFromAnswers(make({
      origin: "pk-brand",
      stage: "dtc-active",
      bottleneck: "bypass-payment-blocks",
      channels: ["amazon"],
      timeline: "30d",
    }));
    expect(rec.serviceSlugs).not.toContain("us-llc-formation");
    expect(rec.serviceSlugs).not.toContain("uspto-trademark-filing");
    expect(rec.serviceSlugs).toEqual(expect.arrayContaining([
      "dignitas-bridge-with-parallel-llc",
      "dignitas-brand-licensing",
      "cross-border-payment-routing",
    ]));
  });

  it("[L6] any Dignitas SOR SKU in cart forces and locks product-liability-insurance", () => {
    const rec = recommendFromAnswers(make({
      origin: "pk-brand",
      stage: "dtc-active",
      bottleneck: "bypass-payment-blocks",
      channels: ["amazon"],
      timeline: "30d",
    }));
    expect(rec.serviceSlugs).toContain("product-liability-insurance");
    expect(rec.forcedSlugs).toContain("product-liability-insurance");
  });

  it("[L7] us-llc-formation in cart appends Form 5472 annual filing (regulatory hygiene)", () => {
    const rec = recommendFromAnswers(make({
      origin: "pk-brand",
      stage: "domestic-only",
      bottleneck: "first-intl-order",
      channels: ["amazon"],
      timeline: "this-year",
    }));
    expect(rec.serviceSlugs).toContain("us-llc-formation");
    expect(rec.serviceSlugs).toContain("form-5472-annual-filing");
    expect(rec.serviceSlugs).toContain("uspto-maintenance-monitoring");
  });

  it("[L1] pk-factory + domestic-only seeds the domestic PK B2B matchmaking SKUs", () => {
    const rec = recommendFromAnswers(make({
      origin: "pk-factory",
      stage: "domestic-only",
      bottleneck: "first-intl-order",
      channels: [],
      timeline: "exploring",
    }));
    expect(rec.serviceSlugs).toEqual(expect.arrayContaining([
      "pk-local-b2b-matchmaking-profile",
      "pk-factory-to-factory-contract-template",
      "google-business-profile",
      "factory-showcase-site",
    ]));
  });

  it("[L8] every recommended slug exists in the catalog (catches typos)", () => {
    const personas = ["pk-factory", "pk-brand", "foreign-brand", "diaspora", "other"] as const;
    for (const origin of personas) {
      const rec = recommendFromAnswers(make({
        origin,
        stage: "b2b-export",
        bottleneck: "first-intl-order",
        channels: ["amazon", "shopify", "etsy", "tiktok-shop", "faire"],
        timeline: "90d",
      }));
      for (const slug of rec.serviceSlugs) {
        expect(VALID_SLUGS.has(slug), `Unknown slug ${slug} for origin=${origin}`).toBe(true);
      }
    }
  });
});
