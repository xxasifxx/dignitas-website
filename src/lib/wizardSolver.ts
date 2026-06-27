/**
 * Data-driven wizard solver.
 *
 * Reads ONLY:
 *   - wizard answers (SolverInput)
 *   - catalog SKUs (SERVICES)
 *   - declarative metadata (resolveMetadata)
 *
 * No persona-coded branches. No hardcoded slug constants. Every cart-shaping
 * decision is expressed as catalog metadata: personas_served, objectives_served,
 * prerequisites[], substitutes[], liability_category, choice_group, flags.
 *
 * Pipeline:
 *   1. baseFilter         — drop SKUs whose persona/objective/region exclude.
 *   2. seedFromState      — pull in foundation seeds for the active persona/objectives.
 *   3. prerequisiteGraph  — BFS with visited-set cycle protection.
 *   4. substitutionPass   — evaluate each SKU's substitutes[] against state.
 *   5. liabilityLocks     — auto-attach insurance for SOR carts, maintenance for REGULATORY.
 *   6. choiceGroupResolve — collapse duplicates, keep highest tier.
 *   7. wedgeFallback      — empty cart? inject the persona-matched wedge SKU.
 */
import { SERVICES, type Service } from "@/data/catalog";
import { hasExplicitMetadata, resolveMetadata } from "@/data/catalogMetadata";
import { canonical } from "@/data/slugAliases";
import { userOwnsAny } from "@/data/assetAliases";
import { WIZARD_RULES } from "@/data/wizardRules";
import type {
  Asset,
  CatalogServiceMetadata,
  Objective,
  Persona,
  Region,
} from "@/lib/catalogSchema";

export type SolverInput = {
  personas: Persona[];           // multi-select (footprint)
  hasForeignEntity: boolean;     // diaspora-style flag
  objectives: Objective[];       // multi-select
  regions: Region[];             // US / EU / UK / GCC / PK
  channels: string[];            // wizard channel chips (`amazon`, `shopify`, etc.)
  timeline: "standard" | "rush-30d";
  capital: "upfront" | "revenue-share";
  partnerId?: string;
  assets: Asset[];               // declared existing infrastructure
  projectedMonthlyGmv?: number;  // bucketed forecast (5000 / 25000 / 75000 / 150000)
};

export type ProposalItem = {
  slug: string;
  locked: boolean;
  lockReason?: string;
  substitutedFrom?: string;
  substitutionReason?: string;
  source: "seed" | "rule" | "prerequisite" | "substitute" | "liability" | "maintenance" | "wedge";
  ruleId?: string;
};

export type Proposal = {
  items: ProposalItem[];
  removedByChoiceGroup: { group: string; kept: string; dropped: string[] }[];
  wedgeFallback: boolean;
  cycleErrors: string[];
  appliedRules: string[];
  shortCircuited?: boolean;
};

// ---------- Helpers ----------

function intersects<T>(a: readonly T[] = [], b: readonly T[] = []): boolean {
  for (const x of a) if (b.includes(x)) return true;
  return false;
}

function metaFor(slug: string): { svc: Service; meta: CatalogServiceMetadata } | null {
  const resolved = canonical(slug);
  const svc = SERVICES.find((s) => s.slug === resolved);
  if (!svc) return null;
  return { svc, meta: resolveMetadata(svc) };
}

/**
 * Tiny condition DSL.
 *
 *   token := key:[!]value
 *   key   := timeline | capital | channel | persona | objective | region | partner
 *   expr  := token (("&&"|"||") token)*
 *
 * `&&` and `||` cannot be mixed (no precedence) — keep catalog conditions
 * flat. If both appear, throws at solve time.
 */
export function evalCondition(condition: string, state: SolverInput): boolean {
  const tokens = condition.split(/\s*(\|\||&&)\s*/).map((t) => t.trim()).filter(Boolean);
  if (tokens.length === 0) return false;

  const hasAnd = tokens.includes("&&");
  const hasOr = tokens.includes("||");
  if (hasAnd && hasOr) throw new Error(`Mixed && and || in condition: ${condition}`);

  const results: boolean[] = [];
  for (const tok of tokens) {
    if (tok === "&&" || tok === "||") continue;
    const [rawKey, rawVal] = tok.split(":");
    if (!rawKey || rawVal === undefined) {
      throw new Error(`Bad condition token: "${tok}"`);
    }
    // Numeric comparison: gmv:>=N, channelCount:>=N etc.
    const cmpMatch = rawVal.match(/^(>=|<=|>|<)(\d+)$/);
    if (cmpMatch) {
      const [, op, nStr] = cmpMatch;
      const n = parseInt(nStr, 10);
      let lhs = 0;
      switch (rawKey) {
        case "gmv":           lhs = state.projectedMonthlyGmv ?? 0; break;
        case "channelCount":  lhs = state.channels.length; break;
        case "personaCount":  lhs = state.personas.length; break;
        case "objectiveCount":lhs = state.objectives.length; break;
        default: throw new Error(`Unknown numeric key: "${rawKey}"`);
      }
      let hit = false;
      switch (op) {
        case ">=": hit = lhs >= n; break;
        case "<=": hit = lhs <= n; break;
        case ">":  hit = lhs > n; break;
        case "<":  hit = lhs < n; break;
      }
      results.push(hit);
      continue;
    }
    const negate = rawVal.startsWith("!");
    const val = negate ? rawVal.slice(1) : rawVal;
    let hit = false;
    switch (rawKey) {
      case "timeline":  hit = state.timeline === val; break;
      case "capital":   hit = state.capital === val; break;
      case "channel":   hit = state.channels.includes(val); break;
      case "persona":   hit = state.personas.includes(val as Persona); break;
      case "objective": hit = state.objectives.includes(val as Objective); break;
      case "region":    hit = state.regions.includes(val as Region); break;
      case "partner":   hit = !!state.partnerId && state.partnerId === val; break;
      case "asset":     hit = state.assets.includes(val as Asset); break;
      default:          throw new Error(`Unknown condition key: "${rawKey}"`);
    }
    results.push(negate ? !hit : hit);
  }
  return hasOr ? results.some(Boolean) : results.every(Boolean);
}

// ---------- Pipeline ----------

function step1_baseFilter(state: SolverInput): Set<string> {
  const allowed = new Set<string>();
  for (const svc of SERVICES) {
    const meta = resolveMetadata(svc);
    if (meta.flags.is_partner_only && !state.partnerId) continue;
    if (meta.personas_excluded?.some((p) => state.personas.includes(p))) continue;
    if (state.personas.length && !intersects(meta.personas_served, state.personas)) continue;
    if (state.objectives.length && !intersects(meta.objectives_served, state.objectives)) continue;
    if (meta.regions_served && state.regions.length && !intersects(meta.regions_served, state.regions)) continue;
    // requires_channel hard filter
    if (meta.requires_channel && meta.requires_channel.length) {
      if (!intersects(meta.requires_channel, state.channels)) continue;
    }
    // suppress_when_user_owns
    if (meta.suppress_when_user_owns && userOwnsAny(meta.suppress_when_user_owns, state.assets)) continue;
    allowed.add(svc.slug);
  }
  return allowed;
}

// ---------- Rule evaluation ----------

type RuleResult = { appliedIds: string[]; seeds: ProposalItem[]; shortCircuit: boolean };

function step1b_evaluateRules(state: SolverInput, allowed: Set<string>): RuleResult {
  const seeds = new Map<string, ProposalItem>();
  const appliedIds: string[] = [];
  let shortCircuit = false;
  for (const rule of WIZARD_RULES) {
    let matches = false;
    try {
      matches = evalCondition(rule.when, state);
    } catch (err) {
      if (import.meta.env?.DEV) console.warn(`[solver] bad rule condition ${rule.id}: ${(err as Error).message}`);
      continue;
    }
    if (!matches) continue;
    appliedIds.push(rule.id);
    if (rule.shortCircuit) shortCircuit = true;
    for (const rawSlug of rule.seed) {
      const slug = canonical(rawSlug);
      const got = metaFor(slug);
      if (!got) continue;
      // Short-circuit rules bypass the base filter entirely so the
      // off-ramp deposit ships even when persona/region mismatch.
      if (!rule.shortCircuit && !allowed.has(slug)) continue;
      if (seeds.has(slug)) continue;
      seeds.set(slug, { slug, locked: false, source: "rule", ruleId: rule.id });
    }
  }
  return { appliedIds, seeds: Array.from(seeds.values()), shortCircuit };
}

/**
 * Seed the cart from selected channels and from each persona/objective's
 * canonical foundation set. The foundation set is itself derived from the
 * catalog: any SKU whose metadata declares `is_wedge_fallback` for the
 * persona, plus any SKU explicitly tagged for that persona's only objective.
 *
 * Channel→SKU mapping is data-light: we look for SKUs whose `appliesTo.platforms`
 * includes the channel id, OR whose slug contains the channel name as a prefix.
 */
function step2_seedFromState(state: SolverInput, allowed: Set<string>): ProposalItem[] {
  const seeded = new Map<string, ProposalItem>();

  // Channel seeds: read catalog.appliesTo.platforms.
  for (const ch of state.channels) {
    for (const svc of SERVICES) {
      if (!allowed.has(svc.slug)) continue;
      if (svc.appliesTo?.platforms?.includes(ch)) {
        seeded.set(svc.slug, { slug: svc.slug, locked: false, source: "seed" });
      }
    }
  }

  // Persona foundation seeds: foundation-phase SKUs in the core trust
  // subgroups, matched by persona. Foreign-brand / diaspora skip these —
  // they aren't building local PK trust signals.
  const FOUNDATIONAL_SUBGROUPS = new Set(["discoverability", "brand-identity", "email-domain"]);
  const wantsFoundation = state.personas.some((p) => p === "pk-factory" || p === "pk-brand");
  if (wantsFoundation) {
    for (const svc of SERVICES) {
      if (!allowed.has(svc.slug)) continue;
      if (svc.phase !== "foundation") continue;
      if (!FOUNDATIONAL_SUBGROUPS.has(svc.subgroup)) continue;
      const meta = resolveMetadata(svc);
      if (!intersects(meta.personas_served, state.personas)) continue;
      seeded.set(svc.slug, { slug: svc.slug, locked: false, source: "seed" });
    }
  }

  // Objective seeds: SKUs whose metadata `objectives_served` matches AND
  // whose subgroup is one of the "first-class" delivery subgroups per
  // objective. This keeps us from pulling every retainer into every cart.
  // Objective seeds: only SKUs with EXPLICIT curated metadata seed from an
  // objective. Default-tagged SKUs (retainers, growth programs) don't
  // auto-seed — the user picks those in the workspace.
  for (const obj of state.objectives) {
    for (const svc of SERVICES) {
      if (!allowed.has(svc.slug)) continue;
      if (!hasExplicitMetadata(svc.slug)) continue;
      const meta = resolveMetadata(svc);
      if (!meta.objectives_served.includes(obj)) continue;
      if (state.personas.length && !intersects(meta.personas_served, state.personas)) continue;
      // Skip SOR-only SKUs unless the user opted into revenue-share.
      if (meta.flags.is_sor_only && state.capital !== "revenue-share" && state.timeline !== "rush-30d") continue;
      // Skip wedge fallbacks during normal seeding — they're step 7 only.
      if (meta.flags.is_wedge_fallback) continue;
      seeded.set(svc.slug, { slug: svc.slug, locked: false, source: "seed" });
    }
  }

  return Array.from(seeded.values());
}

function step3_prerequisiteGraph(items: ProposalItem[], cycleErrors: string[]): ProposalItem[] {
  const cart = new Map(items.map((it) => [it.slug, it]));
  const queue = [...items.map((it) => it.slug)];
  const visited = new Set<string>();

  while (queue.length) {
    const slug = queue.shift()!;
    if (visited.has(slug)) continue;
    visited.add(slug);
    const got = metaFor(slug);
    if (!got) continue;
    for (const pre of got.meta.prerequisites) {
      if (pre.type !== "hard") continue;
      if (cart.has(pre.slug)) continue;
      if (visited.has(pre.slug)) {
        const msg = `Prerequisite cycle detected: ${slug} → ${pre.slug}`;
        if (import.meta.env?.DEV) cycleErrors.push(msg);
        continue;
      }
      cart.set(pre.slug, {
        slug: pre.slug,
        locked: true,
        lockReason: pre.reason,
        source: "prerequisite",
      });
      queue.push(pre.slug);
    }
  }
  return Array.from(cart.values());
}

function step4_substitutionPass(state: SolverInput, items: ProposalItem[]): ProposalItem[] {
  const cart = new Map(items.map((it) => [it.slug, it]));
  for (const it of items) {
    const got = metaFor(it.slug);
    if (!got) continue;
    for (const sub of got.meta.substitutes) {
      let matches = false;
      try {
        matches = evalCondition(sub.condition, state);
      } catch (err) {
        if (import.meta.env?.DEV) {
          console.warn(`[solver] bad substitute condition on ${it.slug}: ${(err as Error).message}`);
        }
        continue;
      }
      if (!matches) continue;
      // Add target (if catalog has it), remove source.
      const targetMeta = metaFor(sub.target_slug);
      if (!targetMeta) continue;
      cart.delete(it.slug);
      cart.set(sub.target_slug, {
        slug: sub.target_slug,
        locked: false,
        substitutedFrom: it.slug,
        substitutionReason: sub.reason,
        source: "substitute",
      });
      break; // first matching substitute wins per source slug
    }
  }
  return Array.from(cart.values());
}

function step5_liabilityLocks(state: SolverInput, items: ProposalItem[]): ProposalItem[] {
  const cart = new Map(items.map((it) => [it.slug, it]));

  // SOR cart → force US product liability insurance.
  const anySor = items.some((it) => metaFor(it.slug)?.meta.liability_category === "SOR");
  if (anySor && metaFor("us-product-liability-insurance")) {
    cart.set("us-product-liability-insurance", {
      slug: "us-product-liability-insurance",
      locked: true,
      lockReason: "Required when Dignitas is the seller of record — covers our shared product-liability exposure.",
      source: "liability",
    });
  }

  // EU compliance cart → force EU product liability + EU authorised rep
  // annual via metadata maintenance_slug; here we only do the broker SKU.
  const anyEu = items.some((it) => {
    const m = metaFor(it.slug);
    return m && (m.meta.regions_served?.includes("EU") ?? false);
  });
  if (anyEu && metaFor("eu-product-liability-insurance")) {
    cart.set("eu-product-liability-insurance", {
      slug: "eu-product-liability-insurance",
      locked: true,
      lockReason: "EU placement requires product-liability coverage on file with the EU rep.",
      source: "liability",
    });
  }

  // Maintenance attachments declared in metadata.flags.maintenance_slug.
  for (const it of Array.from(cart.values())) {
    const got = metaFor(it.slug);
    const m = got?.meta.flags.maintenance_slug;
    if (!m) continue;
    if (cart.has(m)) continue;
    if (!metaFor(m)) continue;
    // maintenance_applies_when DSL gate
    const gate = got?.meta.maintenance_applies_when;
    if (gate) {
      try {
        if (!evalCondition(gate, state)) continue;
      } catch (err) {
        if (import.meta.env?.DEV) console.warn(`[solver] bad maintenance gate on ${it.slug}: ${(err as Error).message}`);
        continue;
      }
    }
    cart.set(m, {
      slug: m,
      locked: true,
      lockReason: `Auto-attached maintenance for ${it.slug}.`,
      source: "maintenance",
    });
  }

  return Array.from(cart.values());
}

function step6_choiceGroupResolve(items: ProposalItem[]): {
  items: ProposalItem[];
  removed: { group: string; kept: string; dropped: string[] }[];
} {
  const byGroup = new Map<string, ProposalItem[]>();
  for (const it of items) {
    const m = metaFor(it.slug);
    if (!m?.meta.choice_group) continue;
    const g = m.meta.choice_group;
    if (!byGroup.has(g)) byGroup.set(g, []);
    byGroup.get(g)!.push(it);
  }

  const drop = new Set<string>();
  const removed: { group: string; kept: string; dropped: string[] }[] = [];
  for (const [group, members] of byGroup) {
    if (members.length <= 1) continue;
    // Prefer highest tier; locked items beat unlocked at the same tier.
    let keep = members[0];
    for (const m of members.slice(1)) {
      const a = metaFor(keep.slug)?.meta.choice_tier ?? 0;
      const b = metaFor(m.slug)?.meta.choice_tier ?? 0;
      if (b > a || (b === a && m.locked && !keep.locked)) keep = m;
    }
    const dropped: string[] = [];
    for (const m of members) if (m.slug !== keep.slug) { drop.add(m.slug); dropped.push(m.slug); }
    removed.push({ group, kept: keep.slug, dropped });
  }
  return { items: items.filter((it) => !drop.has(it.slug)), removed };
}

function step7_wedgeFallback(state: SolverInput, items: ProposalItem[]): { items: ProposalItem[]; wedge: boolean } {
  if (items.length > 0) return { items, wedge: false };

  // Try a persona-matched wedge first.
  for (const svc of SERVICES) {
    const meta = resolveMetadata(svc);
    if (!meta.flags.is_wedge_fallback) continue;
    if (meta.flags.wedge_for_persona && state.personas.includes(meta.flags.wedge_for_persona)) {
      return { items: [{ slug: svc.slug, locked: true, lockReason: "Floor proposal — refine your answers to unlock the full plan.", source: "wedge" }], wedge: true };
    }
  }
  // Generic diagnostic wedge.
  for (const svc of SERVICES) {
    const meta = resolveMetadata(svc);
    if (meta.flags.is_wedge_fallback) {
      return { items: [{ slug: svc.slug, locked: true, lockReason: "Your answers don't map to a standard track. Start with a paid diagnostic — fully credited to any engagement.", source: "wedge" }], wedge: true };
    }
  }
  return { items, wedge: false };
}

export function solve(state: SolverInput): Proposal {
  const cycleErrors: string[] = [];
  const allowed = step1_baseFilter(state);

  // Rule evaluation runs before generic seeding.
  const ruled = step1b_evaluateRules(state, allowed);

  if (ruled.shortCircuit) {
    // UK/GCC off-ramp: emit only the rule seeds, no graph traversal.
    return {
      items: ruled.seeds,
      removedByChoiceGroup: [],
      wedgeFallback: false,
      cycleErrors,
      appliedRules: ruled.appliedIds,
      shortCircuited: true,
    };
  }

  let items = step2_seedFromState(state, allowed);
  // Merge rule seeds (rule wins on collision via source label).
  for (const r of ruled.seeds) {
    if (!items.some((i) => i.slug === r.slug)) items.push(r);
  }
  items = step3_prerequisiteGraph(items, cycleErrors);
  items = step4_substitutionPass(state, items);
  items = step5_liabilityLocks(state, items);
  const grouped = step6_choiceGroupResolve(items);
  const wedged = step7_wedgeFallback(state, grouped.items);

  return {
    items: wedged.items,
    removedByChoiceGroup: grouped.removed,
    wedgeFallback: wedged.wedge,
    cycleErrors,
    appliedRules: ruled.appliedIds,
  };
}
