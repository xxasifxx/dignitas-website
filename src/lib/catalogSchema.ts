/**
 * Declarative metadata schema for the catalog. The wizard solver reads ONLY
 * this metadata — no hardcoded slug branches, no situation tables, no
 * personality-coded if/else trees in business logic.
 *
 * Every SKU in `src/data/catalog.ts` has metadata, either declared explicitly
 * in `src/data/catalogMetadata.ts` or derived from the service's phase /
 * subgroup defaults.
 */

export type Persona =
  | "pk-factory"
  | "pk-brand"
  | "foreign-brand"
  | "diaspora"
  | "partner";

export type Objective =
  | "us-market"
  | "eu-market"
  | "uk-market"
  | "gcc-market"
  | "payment-rails"
  | "suspension-defense"
  | "first-intl-order"
  | "find-pk-manufacturer"
  | "domestic-b2b";

export type Region = "US" | "EU" | "UK" | "GCC" | "PK";

export type LiabilityCategory = "SOR" | "REGULATORY" | "FINANCIAL" | "NONE";

/**
 * Asset chip vocabulary (Screen 2 of the wizard). Leaf chips the user can
 * select to declare existing infrastructure. Umbrella aliases (e.g.
 * `us-entity`, `eu-entity`) are resolved in `assetAliases.ts` at suppression
 * time so metadata can target a family rather than every leaf.
 */
export type Asset =
  | "us-llc"
  | "us-c-corp"
  | "us-ein"
  | "us-bank"
  | "eu-oss-vat"
  | "eu-rp"
  | "uk-ltd"
  | "offshore-jurisdiction"
  | "pk-ntn"
  | "alibaba-gold"
  | "amazon-sc-us"
  | "shopify-live";

export const ALL_ASSETS: Asset[] = [
  "us-llc", "us-c-corp", "us-ein", "us-bank",
  "eu-oss-vat", "eu-rp", "uk-ltd", "offshore-jurisdiction",
  "pk-ntn", "alibaba-gold", "amazon-sc-us", "shopify-live",
];

export type Prerequisite = {
  slug: string;
  /** hard = solver injects automatically; soft = solver suggests, UI shows. */
  type: "hard" | "soft";
  /** Shown verbatim in the workspace when the lock is challenged. */
  reason: string;
};

/**
 * Declarative swap rule. When `condition` evaluates true against the wizard
 * state, the solver removes this slug and adds `target_slug`.
 *
 * Conditions use a tiny DSL: dotted state path + operator + literal, joined
 * by `&&` / `||`. Example tokens:
 *
 *   timeline:rush-30d
 *   capital:revenue-share
 *   channel:tiktok-shop
 *   persona:!diaspora
 *   objective:eu-market
 *   region:US
 *
 * See `evalCondition` in wizardSolver.ts for the full grammar.
 */
export type Substitute = {
  target_slug: string;
  condition: string;
  reason: string;
};

export type CatalogServiceMetadata = {
  personas_served: Persona[];
  personas_excluded?: Persona[];
  objectives_served: Objective[];
  regions_served?: Region[];
  prerequisites: Prerequisite[];
  substitutes: Substitute[];
  liability_category: LiabilityCategory;
  /**
   * Mutually exclusive group key — solver collapses to a single member.
   * (Mirrors the existing Service.choiceGroup but loosened to a string so
   * metadata can declare ad-hoc groups without editing catalog.ts.)
   */
  choice_group?: string;
  /** Higher tier wins inside the same choice_group. */
  choice_tier?: number;
  /**
   * Suppression: if user-declared `assets[]` intersects any token here
   * (after umbrella alias expansion), the SKU is dropped during baseFilter.
   * Evaluated as OR.
   */
  suppress_when_user_owns?: string[];
  /**
   * Hard channel filter. If non-empty, SKU is dropped unless wizard
   * `channels[]` intersects this list.
   */
  requires_channel?: string[];
  /**
   * DSL string (same grammar as substitutes[].condition) evaluated at the
   * liability-locks step. If present and false, the maintenance attachment
   * is skipped. If absent, maintenance_slug attaches unconditionally
   * (legacy behaviour).
   */
  maintenance_applies_when?: string;
  /** Excluded from the volume-discount engine in buildProposal. */
  exclude_from_volume_discount?: boolean;
  /** Optional guarantee tag (e.g. "poa-best-effort"). */
  guarantee_slug?: string;
  flags: {
    is_rush_eligible: boolean;
    is_sor_only: boolean;
    is_partner_only: boolean;
    /** Wedge / seed SKU used when the solver would otherwise return empty. */
    is_wedge_fallback?: boolean;
    /** Persona this wedge maps to (if is_wedge_fallback). */
    wedge_for_persona?: Persona;
    /** Auto-attached maintenance SKU when this SKU lands in the cart. */
    maintenance_slug?: string;
  };
};

export const ALL_PERSONAS: Persona[] = [
  "pk-factory",
  "pk-brand",
  "foreign-brand",
  "diaspora",
  "partner",
];
