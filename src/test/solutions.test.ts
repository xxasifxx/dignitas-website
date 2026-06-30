import { describe, it, expect } from "vitest";
import { SOLUTIONS, SOLUTION_FAMILIES, getSolution } from "@/data/solutions";
import { HARD_COSTS } from "@/data/hardCosts";

describe("solutions catalog integrity", () => {
  it("has at least 16 solutions", () => {
    expect(SOLUTIONS.length).toBeGreaterThanOrEqual(16);
  });

  it("has unique slugs", () => {
    const slugs = SOLUTIONS.map((s) => s.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
  });

  it("every solution belongs to a defined family", () => {
    for (const s of SOLUTIONS) {
      expect(SOLUTION_FAMILIES[s.family]).toBeDefined();
    }
  });

  it("every solution has price > 0, outcomes, failure modes, and FAQs", () => {
    for (const s of SOLUTIONS) {
      expect(s.startingAt).toBeGreaterThan(0);
      expect(s.outcomes.length).toBeGreaterThan(0);
      expect(s.failureModes.length).toBeGreaterThan(0);
      expect(s.faqs.length).toBeGreaterThan(0);
    }
  });

  it("every hardCostId resolves to a real HARD_COSTS entry", () => {
    for (const s of SOLUTIONS) {
      for (const id of s.hardCostIds) {
        expect(HARD_COSTS[id], `unknown hard-cost id "${id}" on ${s.slug}`).toBeDefined();
      }
    }
  });

  it("getSolution returns the right entry", () => {
    expect(getSolution("premium-d2c-ecosystem")?.shortLabel).toMatch(/Premium D2C/);
    expect(getSolution("nonexistent")).toBeUndefined();
  });
});
