/**
 * Per-SKU declarative metadata. The wizard solver reads ONLY this file plus
 * catalog.ts; no business logic lives in screen components or in hand-coded
 * recommender branches.
 *
 * Most slugs fall back to subgroup defaults (see `subgroupDefaults` below).
 * Only slugs with real prerequisites, substitutions, persona filters, or
 * liability classes get explicit entries.
 */
import type { Service } from "./catalog";
import {
  ALL_PERSONAS,
  type CatalogServiceMetadata,
  type LiabilityCategory,
  type Objective,
  type Persona,
  type Region,
} from "@/lib/catalogSchema";

// ---------- Subgroup defaults ----------

type Defaults = {
  personas_served: Persona[];
  objectives_served: Objective[];
  regions_served?: Region[];
  liability_category: LiabilityCategory;
};

const ALL: Persona[] = ALL_PERSONAS;
const NO_DIASPORA = ALL.filter((p) => p !== "diaspora" && p !== "partner");
const PK_ONLY: Persona[] = ["pk-factory", "pk-brand"];
const NEEDS_PK_OPS: Persona[] = ["pk-factory", "pk-brand", "foreign-brand", "diaspora"];

const subgroupDefaults: Record<string, Defaults> = {
  // Foundation
  discoverability:   { personas_served: ALL, objectives_served: ["first-intl-order", "domestic-b2b"], liability_category: "NONE" },
  "brand-identity":  { personas_served: ALL, objectives_served: ["first-intl-order", "us-market", "eu-market"], liability_category: "NONE" },
  "email-domain":    { personas_served: ALL, objectives_served: ["first-intl-order"], liability_category: "NONE" },
  "social-presence": { personas_served: ALL, objectives_served: ["first-intl-order", "us-market"], liability_category: "NONE" },

  // Storefront
  "owned-web":   { personas_served: ALL, objectives_served: ["us-market", "eu-market", "first-intl-order"], liability_category: "NONE" },
  "photo-video": { personas_served: ALL, objectives_served: ["us-market", "first-intl-order"], liability_category: "NONE" },
  "expo-kit":    { personas_served: NEEDS_PK_OPS, objectives_served: ["first-intl-order"], liability_category: "NONE" },

  // Market access
  "eu-compliance":  { personas_served: ALL, objectives_served: ["eu-market"], regions_served: ["EU"], liability_category: "REGULATORY" },
  "us-clean-hands": { personas_served: NO_DIASPORA, objectives_served: ["us-market", "payment-rails", "suspension-defense"], regions_served: ["US"], liability_category: "FINANCIAL" },
  marketplaces:     { personas_served: ALL, objectives_served: ["us-market"], regions_served: ["US"], liability_category: "NONE" },

  // Growth
  "launch-programs": { personas_served: ALL, objectives_served: ["us-market"], liability_category: "NONE" },
  retainers:         { personas_served: ALL, objectives_served: ["us-market"], liability_category: "NONE" },
  intelligence:      { personas_served: ALL, objectives_served: ["us-market", "eu-market"], liability_category: "NONE" },

  // Domestic / sourcing / bridges
  "domestic-b2b":    { personas_served: ["pk-factory"], objectives_served: ["domestic-b2b"], regions_served: ["PK"], liability_category: "NONE" },
};

const DEFAULT_FALLBACK: Defaults = {
  personas_served: ALL,
  objectives_served: ["us-market"],
  liability_category: "NONE",
};

// ---------- Explicit overrides ----------

/**
 * Helper to keep entries terse. Every field is optional; missing fields fall
 * back to subgroup defaults at resolve time.
 */
type Override = Partial<CatalogServiceMetadata>;

export const METADATA_OVERRIDES: Record<string, Override> = {
  // ====== US Clean Hands stack ======
  "us-llc-formation": {
    personas_served: NO_DIASPORA,
    objectives_served: ["us-market", "payment-rails", "suspension-defense"],
    liability_category: "FINANCIAL",
    choice_group: "us-entity",
    choice_tier: 1,
    substitutes: [
      {
        target_slug: "dignitas-bridge-with-parallel-llc",
        condition: "timeline:rush-30d",
        reason: "30-day rush — bridge ships in days while your own LLC bakes in parallel.",
      },
      {
        target_slug: "dignitas-bridge-with-parallel-llc",
        condition: "capital:revenue-share",
        reason: "Revenue-share path — Dignitas seller-of-record removes upfront entity cost.",
      },
      {
        target_slug: "us-ccorp-formation",
        condition: "objective:raise-capital",
        reason: "C-Corp required for US VC fundraising.",
      },
    ],
    flags: { is_rush_eligible: false, is_sor_only: false, is_partner_only: false, maintenance_slug: "form-5472-annual-filing" },
  },
  "us-ccorp-formation": {
    personas_served: NO_DIASPORA,
    objectives_served: ["us-market"],
    liability_category: "FINANCIAL",
    choice_group: "us-entity",
    choice_tier: 2,
  },
  "us-ein-application": {
    personas_served: NO_DIASPORA,
    prerequisites: [{ slug: "us-llc-formation", type: "hard", reason: "EIN is filed against a US entity." }],
    liability_category: "FINANCIAL",
  },
  "us-address-lifecycle": {
    personas_served: NO_DIASPORA,
    prerequisites: [{ slug: "us-llc-formation", type: "hard", reason: "Registered agent and mailing address are filed against your LLC." }],
    liability_category: "REGULATORY",
  },
  "us-siloed-banking": {
    personas_served: NO_DIASPORA,
    prerequisites: [
      { slug: "us-ein-application", type: "hard", reason: "Banks require an EIN to open the account." },
      { slug: "us-address-lifecycle", type: "hard", reason: "Banking KYC requires a verifiable US street address." },
    ],
    liability_category: "FINANCIAL",
  },
  "us-digital-silo": {
    personas_served: NO_DIASPORA,
    liability_category: "REGULATORY",
  },
  "us-trust-telecom": {
    personas_served: NO_DIASPORA,
    liability_category: "REGULATORY",
  },
  "uspto-trademark-filing": {
    personas_served: NO_DIASPORA,
    liability_category: "REGULATORY",
    flags: { is_rush_eligible: false, is_sor_only: false, is_partner_only: false, maintenance_slug: "uspto-maintenance-monitoring" },
  },
  "madrid-protocol-extension": {
    personas_served: ALL,
    liability_category: "REGULATORY",
  },
  "form-5472-annual-filing": {
    personas_served: NO_DIASPORA,
    prerequisites: [{ slug: "us-llc-formation", type: "hard", reason: "Form 5472 is filed against a foreign-owned US LLC." }],
    liability_category: "FINANCIAL",
  },
  "uspto-maintenance-monitoring": {
    personas_served: NO_DIASPORA,
    prerequisites: [{ slug: "uspto-trademark-filing", type: "hard", reason: "Maintenance is only meaningful after a USPTO filing." }],
    liability_category: "REGULATORY",
  },

  // ====== EU compliance ======
  "eu-eori-registration":       { regions_served: ["EU"], liability_category: "REGULATORY" },
  "eu-authorised-representative": { regions_served: ["EU"], liability_category: "REGULATORY" },
  "eu-authorised-rep-annual": {
    regions_served: ["EU"],
    prerequisites: [{ slug: "eu-authorised-representative", type: "hard", reason: "Annual retainer continues the same EU rep relationship." }],
    liability_category: "REGULATORY",
  },
  "eu-product-liability-insurance": {
    regions_served: ["EU"],
    liability_category: "REGULATORY",
  },
  "dpp-schema-build": {
    regions_served: ["EU"],
    liability_category: "REGULATORY",
    flags: { is_rush_eligible: false, is_sor_only: false, is_partner_only: false, maintenance_slug: "dpp-annual-maintenance" },
  },
  "dpp-passport-hosting": {
    regions_served: ["EU"],
    prerequisites: [{ slug: "dpp-schema-build", type: "hard", reason: "Hosting needs a built schema to host." }],
    liability_category: "REGULATORY",
  },
  "dpp-annual-maintenance": {
    regions_served: ["EU"],
    prerequisites: [{ slug: "dpp-schema-build", type: "hard", reason: "Maintenance is for an existing DPP." }],
    liability_category: "REGULATORY",
  },

  // ====== Marketplaces ======
  "amazon-listing-creation": {
    objectives_served: ["us-market"],
    regions_served: ["US"],
    prerequisites: [{ slug: "amazon-walmart-approval", type: "hard", reason: "Listings require an approved seller account first." }],
    liability_category: "NONE",
    choice_group: "marketplace-listing",
    choice_tier: 1,
  },
  "dignitas-listing-creation": {
    objectives_served: ["us-market"],
    regions_served: ["US"],
    liability_category: "SOR",
    choice_group: "marketplace-listing",
    choice_tier: 2,
    flags: { is_rush_eligible: true, is_sor_only: true, is_partner_only: false },
  },
  "dignitas-bridge-with-parallel-llc": {
    objectives_served: ["us-market", "payment-rails"],
    regions_served: ["US"],
    liability_category: "SOR",
    flags: { is_rush_eligible: true, is_sor_only: true, is_partner_only: false },
  },
  "dignitas-brand-licensing": {
    objectives_served: ["us-market"],
    regions_served: ["US"],
    liability_category: "SOR",
    flags: { is_rush_eligible: true, is_sor_only: true, is_partner_only: false },
  },
  "dignitas-to-own-llc-graduation": {
    prerequisites: [{ slug: "dignitas-bridge-with-parallel-llc", type: "hard", reason: "Graduation only applies to existing bridge engagements." }],
    liability_category: "FINANCIAL",
  },

  "brand-registry-enrollment": {
    prerequisites: [{ slug: "uspto-trademark-filing", type: "hard", reason: "Amazon Brand Registry requires a registered trademark." }],
    liability_category: "REGULATORY",
  },
  "gs1-gtin-pack":          { objectives_served: ["us-market"], liability_category: "REGULATORY" },

  // ====== TikTok Shop ======
  "tiktok-shop-seller-setup": {
    objectives_served: ["us-market"],
    regions_served: ["US"],
    substitutes: [
      {
        target_slug: "tiktok-shop-us-business-representative",
        condition: "persona:!diaspora && persona:!partner",
        reason: "TikTok's INFORM Act requires a verified US Business Representative for foreign-owned shops.",
      },
    ],
    liability_category: "REGULATORY",
  },
  "tiktok-shop-us-business-representative": {
    objectives_served: ["us-market"],
    regions_served: ["US"],
    prerequisites: [{ slug: "tiktok-shop-seller-setup", type: "hard", reason: "The US rep retainer attaches to your TikTok Shop seller account." }],
    liability_category: "REGULATORY",
  },
  "tiktok-shop-compliance-defense": {
    prerequisites: [{ slug: "tiktok-shop-seller-setup", type: "hard", reason: "Compliance defense is for an active TikTok Shop account." }],
    liability_category: "REGULATORY",
  },

  // ====== Etsy ======
  "etsy-stealth-onboarding": {
    objectives_served: ["us-market"],
    regions_served: ["US"],
    liability_category: "REGULATORY",
  },

  // ====== Sourcing / PK ops (foreign-brand only) ======
  "sourcing-qc-retainer":              { personas_served: ["foreign-brand", "diaspora", "pk-brand"], objectives_served: ["find-pk-manufacturer"], regions_served: ["PK", "US", "EU", "UK", "GCC"], liability_category: "NONE" },
  "pk-pre-shipment-inspection":        { personas_served: ["foreign-brand", "diaspora", "pk-brand"], objectives_served: ["find-pk-manufacturer"], regions_served: ["PK", "US", "EU", "UK", "GCC"], liability_category: "NONE" },
  "third-party-lab-testing-coordination": { personas_served: ["foreign-brand", "diaspora", "pk-brand"], objectives_served: ["find-pk-manufacturer", "eu-market"], regions_served: ["PK", "US", "EU", "UK", "GCC"], liability_category: "REGULATORY" },
  "factory-walkthrough-video":         { personas_served: ["pk-factory", "pk-brand"], objectives_served: ["first-intl-order", "find-pk-manufacturer"], liability_category: "NONE" },
  "brand-asset-migration-audit":       { personas_served: ["foreign-brand", "diaspora"], objectives_served: ["us-market", "eu-market"], liability_category: "NONE" },

  // ====== PK domestic B2B ======
  "pk-local-b2b-matchmaking-profile": {
    personas_served: ["pk-factory"],
    objectives_served: ["domestic-b2b"],
    regions_served: ["PK"],
    liability_category: "NONE",
    flags: { is_rush_eligible: false, is_sor_only: false, is_partner_only: false, is_wedge_fallback: true, wedge_for_persona: "pk-factory" },
  },
  "pk-factory-to-factory-contract-template": {
    personas_served: ["pk-factory"],
    objectives_served: ["domestic-b2b"],
    regions_served: ["PK"],
    liability_category: "NONE",
  },

  // ====== Bridges & rescue ======
  "platform-reinstatement-appeal": {
    objectives_served: ["suspension-defense"],
    regions_served: ["US"],
    liability_category: "NONE",
  },
  "export-readiness-dpp-gap-analysis": {
    objectives_served: ["eu-market"],
    regions_served: ["EU"],
    liability_category: "REGULATORY",
  },
  "us-product-liability-insurance": {
    regions_served: ["US"],
    liability_category: "REGULATORY",
  },

  // ====== Wedge fallbacks per persona ======
  "diagnostic-scoping-consultation": {
    personas_served: ALL,
    objectives_served: ["us-market", "eu-market", "first-intl-order", "find-pk-manufacturer", "payment-rails", "suspension-defense", "domestic-b2b"],
    liability_category: "NONE",
    flags: { is_rush_eligible: true, is_sor_only: false, is_partner_only: false, is_wedge_fallback: true },
  },
  "alibaba-gold-onboarding": {
    personas_served: ["pk-factory", "pk-brand"],
    objectives_served: ["first-intl-order"],
    liability_category: "NONE",
  },

  // ====== Per-persona wedge fallbacks ======
  "diaspora-launch-diagnostic": {
    personas_served: ["diaspora"],
    objectives_served: ["us-market", "eu-market", "first-intl-order", "find-pk-manufacturer"],
    liability_category: "NONE",
    flags: { is_rush_eligible: true, is_sor_only: false, is_partner_only: false, is_wedge_fallback: true, wedge_for_persona: "diaspora" },
  },
  "foreign-buyer-sourcing-diagnostic": {
    personas_served: ["foreign-brand"],
    objectives_served: ["find-pk-manufacturer", "first-intl-order"],
    liability_category: "NONE",
    flags: { is_rush_eligible: true, is_sor_only: false, is_partner_only: false, is_wedge_fallback: true, wedge_for_persona: "foreign-brand" },
  },
  "digital-brand-rails-diagnostic": {
    personas_served: ["pk-brand"],
    objectives_served: ["us-market", "payment-rails", "suspension-defense"],
    liability_category: "NONE",
    flags: { is_rush_eligible: true, is_sor_only: false, is_partner_only: false, is_wedge_fallback: true, wedge_for_persona: "pk-brand" },
  },

  // ====== Choice groups already declared in catalog.ts get mirrored here ======
  "brand-identity-kit":          { choice_group: "brand-depth", choice_tier: 1 },
  "brand-guidelines-doc":        { choice_group: "brand-depth", choice_tier: 2 },
  "nfc-card-founder":            { choice_group: "nfc-cards", choice_tier: 1 },
  "nfc-card-sales-rep":          { choice_group: "nfc-cards", choice_tier: 1 },
};

// ---------- Resolver ----------

const DEFAULT_FLAGS: CatalogServiceMetadata["flags"] = {
  is_rush_eligible: false,
  is_sor_only: false,
  is_partner_only: false,
};

export function resolveMetadata(service: Service): CatalogServiceMetadata {
  const base = subgroupDefaults[service.subgroup] ?? DEFAULT_FALLBACK;
  const override = METADATA_OVERRIDES[service.slug] ?? {};
  return {
    personas_served: override.personas_served ?? base.personas_served,
    personas_excluded: override.personas_excluded,
    objectives_served: override.objectives_served ?? base.objectives_served,
    regions_served: override.regions_served ?? base.regions_served,
    prerequisites: override.prerequisites ?? [],
    substitutes: override.substitutes ?? [],
    liability_category: override.liability_category ?? base.liability_category,
    choice_group: override.choice_group ?? service.choiceGroup,
    choice_tier: override.choice_tier ?? service.choiceTier,
    flags: { ...DEFAULT_FLAGS, ...(override.flags ?? {}) },
  };
}

/** True if a SKU has explicit (curated) metadata, not just subgroup defaults.
 *  The solver uses this to gate objective-driven seeding so default-tagged
 *  growth/retainer SKUs don't auto-seed every cart. */
export function hasExplicitMetadata(slug: string): boolean {
  return Object.prototype.hasOwnProperty.call(METADATA_OVERRIDES, slug);
}
