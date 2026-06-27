import { describe, expect, it } from "vitest";
import { SERVICES } from "@/data/catalog";
import { resolveMetadata } from "@/data/catalogMetadata";

describe("catalog integrity", () => {
  it("has no duplicate slugs", () => {
    const slugs = SERVICES.map((s) => s.slug);
    const dupes = slugs.filter((s, i) => slugs.indexOf(s) !== i);
    expect(dupes).toEqual([]);
  });

  it("every SKU resolves to valid metadata", () => {
    for (const svc of SERVICES) {
      const m = resolveMetadata(svc);
      expect(m.personas_served.length, `${svc.slug} has no personas`).toBeGreaterThan(0);
      expect(m.objectives_served.length, `${svc.slug} has no objectives`).toBeGreaterThan(0);
    }
  });

  it("all prerequisite and substitute slugs reference real SKUs", () => {
    const validSlugs = new Set(SERVICES.map((s) => s.slug));
    for (const svc of SERVICES) {
      const m = resolveMetadata(svc);
      for (const pre of m.prerequisites) {
        expect(validSlugs.has(pre.slug), `${svc.slug} prereq ${pre.slug} missing from catalog`).toBe(true);
      }
      for (const sub of m.substitutes) {
        expect(validSlugs.has(sub.target_slug), `${svc.slug} substitute target ${sub.target_slug} missing from catalog`).toBe(true);
      }
      if (m.flags.maintenance_slug) {
        expect(validSlugs.has(m.flags.maintenance_slug), `${svc.slug} maintenance_slug ${m.flags.maintenance_slug} missing`).toBe(true);
      }
    }
  });

  it("every choice_group has at least one member", () => {
    const byGroup = new Map<string, string[]>();
    for (const svc of SERVICES) {
      const m = resolveMetadata(svc);
      if (!m.choice_group) continue;
      (byGroup.get(m.choice_group) ?? byGroup.set(m.choice_group, []).get(m.choice_group)!).push(svc.slug);
    }
    for (const [group, members] of byGroup) {
      expect(members.length, `choice_group ${group} has only ${members.length} member`).toBeGreaterThanOrEqual(1);
    }
  });
});
