/**
 * Thin adapter — translates the legacy single-select `WizardState` into a
 * multi-select `SolverInput` and returns the legacy `WizardRecommendation`
 * shape that the current UI consumes. All real logic lives in `wizardSolver`.
 *
 * Will be deleted once the 6-screen multi-select wizard ships and consumers
 * call `solve()` directly.
 */
import { SERVICES } from "@/data/catalog";
import { resolveMetadata } from "@/data/catalogMetadata";
import type { Objective, Persona, Region } from "@/lib/catalogSchema";
import { solve, type Proposal, type SolverInput } from "@/lib/wizardSolver";
import type { ChannelId, WizardState } from "@/lib/wizardState";

export type WizardRecommendation = {
  serviceSlugs: string[];
  platformIds: string[];
  quantities: Record<string, number>;
  flags: WizardState["flags"];
  forcedSlugs: string[];
  scopingFallback: boolean;
  rationale: string;
  /** Full proposal (locks, substitution reasons) — UI may use as it migrates. */
  proposal: Proposal;
};

const ORIGIN_TO_PERSONAS: Record<string, Persona[]> = {
  "pk-factory":    ["pk-factory"],
  "pk-brand":      ["pk-brand"],
  "foreign-brand": ["foreign-brand"],
  diaspora:        ["diaspora"],
  other:           [],
};

const BOTTLENECK_TO_OBJECTIVES: Record<string, Objective[]> = {
  "first-intl-order":      ["first-intl-order"],
  "bypass-payment-blocks": ["payment-rails", "us-market"],
  "scale-without-bans":    ["suspension-defense", "us-market"],
  "find-pk-manufacturer":  ["find-pk-manufacturer"],
  other:                   [],
};

const STAGE_TO_OBJECTIVES: Record<string, Objective[]> = {
  "domestic-only":       ["domestic-b2b"],
  "b2b-export":          ["first-intl-order"],
  "dtc-active":          ["us-market"],
  "established-global":  ["us-market"],
};

const CHANNEL_TO_REGIONS: Partial<Record<ChannelId, Region>> = {
  amazon: "US",
  walmart: "US",
  etsy: "US",
  shopify: "US",
  faire: "US",
  "tiktok-shop": "US",
};

const DEFAULT_QUANTITIES: Record<string, number> = {
  "per-sku-shot": 6,
  "hero-retouch": 6,
  "nfc-card-sales-rep": 2,
  "amazon-listing-creation": 10,
  "etsy-seo-listing-pack": 10,
  "pk-pre-shipment-inspection": 1,
};

export function toSolverInput(state: WizardState): SolverInput {
  const personas = state.origin ? ORIGIN_TO_PERSONAS[state.origin] ?? [] : [];
  const objectives: Objective[] = [];
  if (state.bottleneck) objectives.push(...(BOTTLENECK_TO_OBJECTIVES[state.bottleneck] ?? []));
  if (state.stage) objectives.push(...(STAGE_TO_OBJECTIVES[state.stage] ?? []));
  // Dedupe while preserving order.
  const seenObj = new Set<string>();
  const dedupObjectives = objectives.filter((o) => (seenObj.has(o) ? false : seenObj.add(o)));

  const channels = state.channels.filter((c) => c !== "consult");
  const regionSet = new Set<Region>();
  for (const c of channels) {
    const r = CHANNEL_TO_REGIONS[c];
    if (r) regionSet.add(r);
  }
  // Default to US if nothing else implied — keeps US Clean Hands gates from
  // being silently bypassed when the user picked a US-market objective but
  // no specific channel yet.
  if (regionSet.size === 0 && dedupObjectives.some((o) => o === "us-market" || o === "payment-rails" || o === "suspension-defense")) {
    regionSet.add("US");
  }

  return {
    personas,
    hasForeignEntity: state.origin === "diaspora" || state.origin === "foreign-brand",
    objectives: dedupObjectives,
    regions: Array.from(regionSet),
    channels,
    timeline: state.timeline === "30d" ? "rush-30d" : "standard",
    capital: state.flags?.equityTrack ? "revenue-share" : "upfront",
  };
}

export function recommendFromAnswers(state: WizardState): WizardRecommendation {
  const input = toSolverInput(state);
  const proposal = solve(input);

  const serviceSlugs = proposal.items.map((it) => it.slug);
  const forcedSlugs = proposal.items.filter((it) => it.locked).map((it) => it.slug);

  const quantities: Record<string, number> = {};
  for (const slug of serviceSlugs) {
    if (DEFAULT_QUANTITIES[slug]) quantities[slug] = DEFAULT_QUANTITIES[slug];
  }

  const flags: WizardState["flags"] = {
    setupIntegrity: proposal.items.some((it) => {
      const svc = SERVICES.find((s) => s.slug === it.slug);
      return svc ? resolveMetadata(svc).liability_category !== "NONE" : false;
    }),
    edgeCaseManualScoping: proposal.wedgeFallback,
    equityTrack: state.flags?.equityTrack ?? false,
    forcedSlugs,
    scopingFallback: proposal.wedgeFallback,
  };

  return {
    serviceSlugs,
    platformIds: input.channels,
    quantities,
    flags,
    forcedSlugs,
    scopingFallback: proposal.wedgeFallback,
    rationale: buildRationale(input, proposal),
    proposal,
  };
}

function buildRationale(input: SolverInput, p: Proposal): string {
  if (p.wedgeFallback) {
    return "Your answers don't map cleanly to a standard track yet. We've seeded a diagnostic — fully credited toward any engagement.";
  }
  const bits: string[] = [];
  if (input.personas.length) bits.push(input.personas.join(" + "));
  if (input.objectives.length) bits.push(input.objectives.join(", "));
  if (input.timeline === "rush-30d") bits.push("30-day rush");
  if (input.capital === "revenue-share") bits.push("revenue-share path");
  if (input.channels.length) bits.push(`${input.channels.length} channel${input.channels.length === 1 ? "" : "s"}`);
  const subs = p.items.filter((it) => it.substitutedFrom).length;
  const locks = p.items.filter((it) => it.locked).length;
  const tail: string[] = [];
  if (subs) tail.push(`${subs} swap${subs === 1 ? "" : "s"}`);
  if (locks) tail.push(`${locks} locked item${locks === 1 ? "" : "s"}`);
  const tailStr = tail.length ? ` · ${tail.join(", ")}` : "";
  return `Seeded for: ${bits.join(" · ")}${tailStr}. Edit anything below before you submit.`;
}
