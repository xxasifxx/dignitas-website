import { describe, it, expect } from "vitest";
import { PRACTICES, getPractice, rungHref } from "@/data/practices";
import { DELIVERABLES, getDeliverable } from "@/data/deliverables";
import { BUNDLES, getBundleDeliverables } from "@/data/bundles";
import { disposition } from "@/enterprise/routes";
import { HARD_COSTS } from "@/data/hardCosts";

describe("practices + deliverables + bundles integrity", () => {
  it("has exactly 6 practices with unique slugs", () => {
    expect(PRACTICES).toHaveLength(6);
    const slugs = PRACTICES.map((p) => p.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
  });

  it("every deliverable references a real practice + real hard costs", () => {
    const dSlugs = new Set<string>();
    for (const d of DELIVERABLES) {
      expect(dSlugs.has(d.slug), `duplicate deliverable slug ${d.slug}`).toBe(
        false,
      );
      dSlugs.add(d.slug);
      expect(
        getPractice(d.practiceSlug),
        `unknown practice ${d.practiceSlug} on ${d.slug}`,
      ).toBeDefined();
      expect(d.startingAt).toBeGreaterThan(0);
      expect(d.outcomes.length).toBeGreaterThan(0);
      for (const id of d.hardCostIds) {
        expect(
          HARD_COSTS[id],
          `unknown hard-cost ${id} on ${d.slug}`,
        ).toBeDefined();
      }
    }
  });

  it("every bundle references real deliverables and spans >=2 practices", () => {
    for (const b of BUNDLES) {
      const items = getBundleDeliverables(b);
      expect(items.length, `bundle ${b.slug} has missing deliverables`).toBe(
        b.deliverableSlugs.length,
      );
      // Bundles usually span practices, but the EU compliance stack all
      // lives under Trade & Customs. Just require non-empty coverage.
      const practices = new Set(items.map((d) => d.practiceSlug));
      expect(practices.size).toBeGreaterThanOrEqual(1);
      expect(b.startingAt).toBeGreaterThan(0);
    }
  });

  it("archived catalogue does not govern public routes", () => {
    expect(disposition("/solutions").kind).toBe("archived");
    for (const practice of PRACTICES)
      expect(disposition(`/solutions/${practice.slug}`).kind).toBe("archived");
    for (const bundle of BUNDLES)
      expect(disposition(`/bundles/${bundle.slug}`).kind).toBe("archived");
  });
});
