/**
 * Persona-first recommender — 5 layers of composition with explicit logic
 * locks for US Clean Hands, SOR liability, and regulatory hygiene.
 *
 * Layer 0 — Baseline safety guard (scoping fallback for unscopable answers).
 * Layer 1 — Persona foundation (inferred from origin + stage).
 * Layer 2 — Objective add-ons (bottleneck-driven).
 * Layer 3 — Channel seeds + US Clean Hands logic-lock.
 * Layer 4 — Timeline modifier (30d swaps long-lead items for bridges).
 * Layer 5 — Quantities.
 * Layer 6 — SOR liability lock (forces product-liability-insurance).
 * Layer 7 — Regulatory hygiene (Form 5472, USPTO maintenance, DPP refresh).
 * Layer 8 — Choice-group enforcement + catalog validation.
 */
import { enforceChoiceGroups, getService, SERVICES } from "@/data/catalog";
import type {
  BottleneckId,
  ChannelId,
  OriginId,
  StageId,
  WizardState,
} from "@/lib/wizardState";

export type WizardRecommendation = {
  serviceSlugs: string[];
  platformIds: string[];
  quantities: Record<string, number>;
  flags: WizardState["flags"];
  /** Slugs the workspace must lock (no remove button). */
  forcedSlugs: string[];
  /** True when only the diagnostic SKU was seeded. */
  scopingFallback: boolean;
  rationale: string;
};

type Persona = "pk-factory" | "pk-brand" | "foreign-buyer" | "diaspora" | "edge";

function inferPersona(origin?: OriginId): Persona {
  switch (origin) {
    case "pk-factory": return "pk-factory";
    case "pk-brand": return "pk-brand";
    case "foreign-brand": return "foreign-buyer";
    case "diaspora": return "diaspora";
    default: return "edge";
  }
}

// ---------- Layer 1: persona foundation ----------
const PERSONA_FOUNDATION: Record<Persona, string[]> = {
  "pk-factory": [
    "google-business-profile",
    "linkedin-company-page",
    "whatsapp-business-setup",
    "factory-showcase-site",
    "email-deliverability-tuning",
    "nfc-card-founder",
    "brand-identity-kit",
  ],
  "pk-brand": [
    "brand-identity-kit",
    "email-deliverability-tuning",
    "google-business-profile",
    "shopify-base-build",
  ],
  "foreign-buyer": [
    "brand-asset-migration-audit",
    "sourcing-qc-retainer",
    "pk-pre-shipment-inspection",
  ],
  diaspora: [
    // Diaspora already has US/UK entity; main need is sourcing oversight + bridge.
    "sourcing-qc-retainer",
    "pk-pre-shipment-inspection",
    "brand-asset-migration-audit",
  ],
  edge: [],
};

// Stage-tuned additions on top of the persona foundation.
const STAGE_ADD: Record<StageId, string[]> = {
  "domestic-only": ["digital-catalog-pitch-deck"],
  "b2b-export": ["digital-line-sheet", "studio-shoot-day-rate"],
  "dtc-active": ["seo-technical-audit"],
  "established-global": ["us-competitor-margin-blueprint"],
};

// Domestic-only PK factories get the local B2B matchmaking profile.
function stageOverlay(persona: Persona, stage?: StageId): string[] {
  const extra: string[] = [];
  if (persona === "pk-factory" && stage === "domestic-only") {
    extra.push("pk-local-b2b-matchmaking-profile", "pk-factory-to-factory-contract-template");
  }
  return extra;
}

// ---------- Layer 2: objective add-ons ----------
const OBJECTIVE_ADD: Record<BottleneckId, string[]> = {
  "first-intl-order": [
    "digital-catalog-pitch-deck",
    "alibaba-gold-foundation",
    "factory-walkthrough-video",
  ],
  "bypass-payment-blocks": [
    "us-llc-formation",
    "us-ein-application",
    "us-siloed-banking",
    "cross-border-payment-routing",
  ],
  "scale-without-bans": [
    "us-digital-silo",
    "us-trust-telecom",
    "us-siloed-banking",
  ],
  "find-pk-manufacturer": [
    "sourcing-qc-retainer",
    "pk-pre-shipment-inspection",
    "third-party-lab-testing-coordination",
  ],
  other: [],
};

// ---------- Layer 3: channel seeds ----------
const CHANNEL_TO_SEEDS: Partial<Record<ChannelId, string[]>> = {
  amazon: ["amazon-walmart-approval", "amazon-listing-creation", "gs1-gtin-pack", "brand-registry-enrollment"],
  walmart: ["amazon-walmart-approval", "amazon-listing-creation", "gs1-gtin-pack", "brand-registry-enrollment"],
  etsy: ["etsy-stealth-onboarding", "etsy-seo-listing-pack"],
  shopify: ["shopify-base-build"],
  faire: ["wholesale-syndication-faire-tundra"],
  "tiktok-shop": ["tiktok-shop-seller-setup", "tiktok-shop-compliance-defense"],
};

/** Origins that need the full US Clean Hands stack to safely operate ANY US
 *  marketplace, regardless of objective. Foreign brands and diaspora already
 *  have their own entity. */
const US_CLEAN_HANDS_ORIGINS: OriginId[] = ["pk-factory", "pk-brand"];
const US_CHANNELS: ChannelId[] = ["amazon", "walmart", "etsy", "tiktok-shop"];
const US_CLEAN_HANDS_STACK = [
  "us-llc-formation",
  "us-ein-application",
  "us-registered-agent",
  "us-virtual-mailing-address",
  "us-siloed-banking",
  "us-digital-silo",
  "us-trust-telecom",
  "uspto-trademark-filing",
];

// ---------- Layer 5: default per-unit quantities ----------
const DEFAULT_QUANTITIES: Record<string, number> = {
  "per-sku-shot": 6,
  "hero-retouch": 6,
  "nfc-card-sales-rep": 2,
  "amazon-listing-creation": 10,
  "etsy-seo-listing-pack": 10,
  "pk-pre-shipment-inspection": 1,
};

export function recommendFromAnswers(state: WizardState): WizardRecommendation {
  const persona = inferPersona(state.origin);
  const out = new Set<string>();
  const forced = new Set<string>();
  const platforms = new Set<string>();

  // ---------- Layer 0: scoping fallback ----------
  const noUsableSignal =
    persona === "edge" &&
    (!state.bottleneck || state.bottleneck === "other") &&
    state.channels.filter((c) => c !== "consult").length === 0;

  if (noUsableSignal) {
    return {
      serviceSlugs: ["diagnostic-scoping-consultation"],
      platformIds: [],
      quantities: {},
      flags: {
        edgeCaseManualScoping: true,
        scopingFallback: true,
        forcedSlugs: ["diagnostic-scoping-consultation"],
      },
      forcedSlugs: ["diagnostic-scoping-consultation"],
      scopingFallback: true,
      rationale:
        "Your situation doesn't map cleanly to a standard track. We've seeded a paid 90-minute scoping call — fully credited to any engagement you book within 30 days.",
    };
  }

  // ---------- Layer 1: persona foundation ----------
  for (const s of PERSONA_FOUNDATION[persona]) out.add(s);
  if (state.stage) for (const s of STAGE_ADD[state.stage]) out.add(s);
  for (const s of stageOverlay(persona, state.stage)) out.add(s);

  // ---------- Layer 2: objective add-ons ----------
  if (state.bottleneck) for (const s of OBJECTIVE_ADD[state.bottleneck]) out.add(s);

  // ---------- Layer 3: channels + US Clean Hands logic lock ----------
  let touchesUsMarketplace = false;
  for (const ch of state.channels) {
    if (ch === "consult") continue;
    platforms.add(ch);
    for (const s of CHANNEL_TO_SEEDS[ch] ?? []) out.add(s);
    if ((US_CHANNELS as string[]).includes(ch)) touchesUsMarketplace = true;
  }

  const needsCleanHands =
    US_CLEAN_HANDS_ORIGINS.includes(state.origin as OriginId) &&
    (touchesUsMarketplace ||
      state.bottleneck === "bypass-payment-blocks" ||
      state.bottleneck === "scale-without-bans");

  if (needsCleanHands) {
    for (const s of US_CLEAN_HANDS_STACK) out.add(s);
  }

  // Diaspora already has US/UK entity → drop any US Clean Hands stack that
  // earlier layers might have pulled in. Persona-first means we win the tie.
  if (persona === "diaspora") {
    for (const s of US_CLEAN_HANDS_STACK) out.delete(s);
  }

  // Foreign-buyer never needs PK domestic B2B matchmaking either.
  if (persona === "foreign-buyer") {
    out.delete("pk-local-b2b-matchmaking-profile");
    out.delete("pk-factory-to-factory-contract-template");
  }

  // ---------- Layer 4: timeline modifier ----------
  // 30-day rush: swap the slow Clean Hands stack for the Dignitas bridge so
  // the seller can ship inside the deadline.
  if (state.timeline === "30d" && needsCleanHands) {
    for (const s of [
      "us-llc-formation",
      "us-ein-application",
      "us-registered-agent",
      "us-virtual-mailing-address",
      "uspto-trademark-filing",
    ]) {
      out.delete(s);
    }
    out.add("dignitas-bridge-with-parallel-llc");
    out.add("dignitas-brand-licensing");
    out.add("cross-border-payment-routing");
  }

  // ---------- Layer 6: SOR liability lock ----------
  const sorPresent =
    out.has("dignitas-bridge-with-parallel-llc") ||
    out.has("dignitas-brand-licensing") ||
    out.has("dignitas-listing-creation");
  if (sorPresent) {
    out.add("product-liability-insurance");
    forced.add("product-liability-insurance");
  }

  // ---------- Layer 7: regulatory hygiene ----------
  if (out.has("us-llc-formation")) {
    out.add("form-5472-annual-filing");
  }
  if (out.has("uspto-trademark-filing")) {
    out.add("uspto-maintenance-monitoring");
  }
  // If any EU-compliance SKU has landed in the cart, append annual maintenance.
  const euInCart = Array.from(out).some((slug) => {
    const svc = getService(slug);
    return svc?.subgroup === "eu-compliance";
  });
  if (euInCart) {
    out.add("dpp-annual-maintenance");
    out.add("eu-authorised-rep-annual");
  }

  // ---------- Layer 8: validate + enforce choice groups ----------
  const validSlugs = new Set(SERVICES.map((s) => s.slug));
  const seeded = Array.from(out).filter((s) => validSlugs.has(s));
  const finalSlugs = enforceChoiceGroups(seeded);

  // Any forced slug stripped by enforceChoiceGroups should still be honoured.
  const finalSet = new Set(finalSlugs);
  for (const f of forced) finalSet.add(f);

  const quantities: Record<string, number> = {};
  for (const slug of finalSet) {
    if (DEFAULT_QUANTITIES[slug]) quantities[slug] = DEFAULT_QUANTITIES[slug];
  }

  const flags: WizardState["flags"] = {
    setupIntegrity:
      state.bottleneck === "scale-without-bans" || needsCleanHands || sorPresent,
    edgeCaseManualScoping: false,
    equityTrack: state.bottleneck === "scale-without-bans" || sorPresent,
    forcedSlugs: Array.from(forced),
    scopingFallback: false,
  };

  return {
    serviceSlugs: Array.from(finalSet),
    platformIds: Array.from(platforms),
    quantities,
    flags,
    forcedSlugs: Array.from(forced),
    scopingFallback: false,
    rationale: buildRationale(state, persona, needsCleanHands, sorPresent),
  };
}

function buildRationale(
  s: WizardState,
  persona: Persona,
  cleanHands: boolean,
  sor: boolean,
): string {
  const parts: string[] = [];
  switch (persona) {
    case "pk-factory": parts.push("Pakistani factory"); break;
    case "pk-brand": parts.push("Pakistani brand expanding abroad"); break;
    case "foreign-buyer": parts.push("Foreign brand sourcing from Pakistan"); break;
    case "diaspora": parts.push("Diaspora operator with existing foreign entity"); break;
    case "edge": parts.push("Custom situation"); break;
  }
  if (s.stage === "domestic-only") parts.push("no foreign sales yet");
  else if (s.stage === "b2b-export") parts.push("active B2B exporter");
  else if (s.stage === "dtc-active") parts.push("DTC-active");
  else if (s.stage === "established-global") parts.push("established global");
  if (s.bottleneck === "first-intl-order") parts.push("first international order");
  if (s.bottleneck === "bypass-payment-blocks") parts.push("USD payment rail needed");
  if (s.bottleneck === "scale-without-bans") parts.push("Setup Integrity priority");
  if (s.bottleneck === "find-pk-manufacturer") parts.push("sourcing & QC focus");
  if (cleanHands && s.timeline !== "30d") parts.push("US Clean Hands stack locked in");
  if (sor) parts.push("Dignitas SOR route — liability cover required");
  if (s.timeline === "30d") parts.push("30-day rush — bridge path");
  if (s.channels.length) parts.push(`${s.channels.length} channel${s.channels.length === 1 ? "" : "s"}`);
  return `Seeded for: ${parts.join(" · ")}. Edit anything below before you submit.`;
}
