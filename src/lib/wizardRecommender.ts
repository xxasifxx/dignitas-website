/**
 * Pure recommender — given the user's answers from Screens 1–5, produce
 * a seed list of service slugs + channel platform ids + flags. The
 * Proposal Workspace (Screen 7) then renders this as an editable cart.
 *
 * Keep this stupid simple — every mapping below should be defensible in
 * a single sentence. The user can always add/remove on Screen 7.
 */
import { enforceChoiceGroups, SERVICES } from "@/data/catalog";
import type {
  BottleneckId,
  ChannelId,
  OriginId,
  StageId,
  WizardState,
} from "@/lib/wizardState";

export type WizardRecommendation = {
  /** Service slugs to seed into the Proposal Workspace. */
  serviceSlugs: string[];
  /** Platform ids (matches PLATFORMS.id) to seed into the workspace. */
  platformIds: string[];
  /** Default per-unit quantities to seed. */
  quantities: Record<string, number>;
  flags: WizardState["flags"];
  /** Human-readable one-liner shown above the workspace so the user
   *  understands why the cart looks the way it does. */
  rationale: string;
};

const ORIGIN_SEED: Record<OriginId, string[]> = {
  // Pakistani factory with no foreign sales yet — start with credibility scaffolding.
  "pk-factory": [
    "google-business-profile",
    "linkedin-company-page",
    "factory-showcase-site",
    "email-deliverability-tuning",
    "nfc-card-founder",
  ],
  // Pakistani brand already selling at home — needs the US entity + storefront stack.
  "pk-brand": [
    "us-llc-formation",
    "us-ein-application",
    "us-registered-agent",
    "us-virtual-mailing-address",
    "uspto-trademark-filing",
    "brand-identity-kit",
    "shopify-base-build",
  ],
  // Foreign brand expanding INTO PK manufacturing + US fulfillment.
  "foreign-brand": [
    "brand-asset-migration-audit",
    "sourcing-qc-retainer",
    "pk-pre-shipment-inspection",
    "reverse-logistics-3pl",
  ],
  // Unlisted / specialized — don't presume; let the operator scope manually.
  other: [],
};

const STAGE_ADD: Record<StageId, string[]> = {
  "domestic-only": ["digital-catalog-pitch-deck"],
  "b2b-export": ["digital-line-sheet", "studio-shoot-day-rate"],
  "dtc-active": ["seo-technical-audit", "marketplace-listing-optimization"],
  "established-global": ["us-competitor-margin-blueprint", "klaviyo-flows-build"],
};

const BOTTLENECK_ADD: Record<BottleneckId, string[]> = {
  trust: ["us-llc-formation", "uspto-trademark-filing", "google-business-profile", "nfc-card-founder"],
  payments: ["us-llc-formation", "us-ein-application", "us-siloed-banking", "cross-border-payment-routing"],
  "suspension-risk": ["us-digital-silo", "us-trust-telecom", "us-siloed-banking"],
  sourcing: ["studio-shoot-day-rate", "product-photography-direction", "factory-walkthrough-video"],
  other: [],
};

const CHANNEL_TO_LISTING: Partial<Record<ChannelId, string[]>> = {
  amazon: ["amazon-listing-creation"],
  walmart: ["amazon-walmart-approval"],
  etsy: ["marketplace-listing-optimization"],
  shopify: ["shopify-base-build"],
  faire: ["wholesale-syndication-faire-tundra"],
  "tiktok-shop": ["tiktok-shop-seller-setup"],
};

const DEFAULT_QUANTITIES: Record<string, number> = {
  "per-sku-shot": 6,
  "hero-retouch": 6,
  "nfc-card-sales-rep": 2,
};

export function recommendFromAnswers(state: WizardState): WizardRecommendation {
  const out = new Set<string>();
  const platforms = new Set<string>();

  if (state.origin) for (const s of ORIGIN_SEED[state.origin]) out.add(s);
  if (state.stage) for (const s of STAGE_ADD[state.stage]) out.add(s);
  if (state.bottleneck) for (const s of BOTTLENECK_ADD[state.bottleneck]) out.add(s);

  for (const ch of state.channels) {
    if (ch === "consult") continue;
    platforms.add(ch);
    for (const s of CHANNEL_TO_LISTING[ch] ?? []) out.add(s);
  }

  // Filter out slugs that don't actually exist (defensive — protects against
  // catalog renames between releases).
  const validSlugs = new Set(SERVICES.map((s) => s.slug));
  const seedSlugs = Array.from(out).filter((s) => validSlugs.has(s));

  const quantities: Record<string, number> = {};
  for (const slug of seedSlugs) {
    if (DEFAULT_QUANTITIES[slug]) quantities[slug] = DEFAULT_QUANTITIES[slug];
  }

  const flags: WizardState["flags"] = {
    setupIntegrity: state.bottleneck === "suspension-risk",
    edgeCaseManualScoping: state.origin === "other" || state.bottleneck === "other",
    equityTrack: state.bottleneck === "suspension-risk",
  };

  return {
    serviceSlugs: enforceChoiceGroups(seedSlugs),
    platformIds: Array.from(platforms),
    quantities,
    flags,
    rationale: buildRationale(state),
  };
}

function buildRationale(s: WizardState): string {
  const parts: string[] = [];
  if (s.origin === "pk-factory") parts.push("Pakistani factory");
  else if (s.origin === "pk-brand") parts.push("Pakistani brand expanding abroad");
  else if (s.origin === "foreign-brand") parts.push("Foreign brand sourcing from Pakistan");
  if (s.stage === "domestic-only") parts.push("no foreign sales yet");
  else if (s.stage === "b2b-export") parts.push("active B2B exporter");
  else if (s.stage === "dtc-active") parts.push("DTC-active");
  else if (s.stage === "established-global") parts.push("established global brand");
  if (s.bottleneck === "trust") parts.push("needs buyer-side verification");
  if (s.bottleneck === "payments") parts.push("needs USD/foreign payment rail");
  if (s.bottleneck === "suspension-risk") parts.push("Setup Integrity priority");
  if (s.bottleneck === "sourcing") parts.push("sourcing/QC focus");
  if (s.channels.length) parts.push(`targeting ${s.channels.length} channel${s.channels.length === 1 ? "" : "s"}`);
  return parts.length
    ? `Seeded for: ${parts.join(" · ")}. Edit anything below before you submit.`
    : "Edit anything below before you submit.";
}
