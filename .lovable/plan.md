
# Greenfield rebuild — declarative catalog + constraint-solver wizard

Nothing is shown to customers yet, so this is a clean rewrite. No aliasing, no legacy slugs, no migration helpers. We delete the current recommender, retag the catalog, and rebuild the wizard as a thin UI over a data-driven solver.

## 1. Catalog: typed metadata on every SKU

Rewrite `src/data/catalog.ts` so every SKU is built through a factory that enforces the schema. Add to the existing fields:

```ts
type LiabilityCategory = "SOR" | "REGULATORY" | "FINANCIAL" | "NONE";
type Persona = "pk-factory" | "pk-brand" | "foreign-brand" | "diaspora" | "partner";
type Objective =
  | "us-market" | "eu-market" | "uk-market" | "gcc-market"
  | "payment-rails" | "suspension-defense" | "first-intl-order"
  | "find-pk-manufacturer" | "domestic-b2b";
type Region = "US" | "EU" | "UK" | "GCC" | "PK";

type Prerequisite = { slug: string; type: "hard" | "soft"; reason: string };
type Substitute  = { target_slug: string; condition: string }; // condition = serialized predicate id

type CatalogServiceMetadata = {
  personas_served: Persona[];
  personas_excluded?: Persona[];
  objectives_served: Objective[];
  regions_served?: Region[];
  prerequisites: Prerequisite[];
  substitutes: Substitute[];
  liability_category: LiabilityCategory;
  choice_group?: string;
  flags: {
    is_rush_eligible: boolean;
    is_sor_only: boolean;
    is_partner_only: boolean;
    is_wedge_fallback?: boolean;
  };
};
```

`createService({...})` validates at module load: unknown slug refs in `prerequisites`/`substitutes` throw immediately. A Vitest case (`catalog.integrity.test.ts`) iterates every SKU, checks no orphan refs, no duplicate slugs, every `choice_group` has ≥2 members.

### Catalog fixes done in the same pass

- **Duplicate slug split:** `product-liability-insurance` → `eu-product-liability-insurance` ($120 admin) and `us-product-liability-insurance` ($850 recurring).
- **Reprice Form 5472:** `form-5472-annual-filing` → $1,500/yr, copy reframed as "$25k IRS penalty protection."
- **New SKU:** `tiktok-shop-us-business-representative` — recurring retainer; hard prerequisite of `tiktok-shop-seller-setup` for any non-US persona.
- **New SKU:** `platform-reinstatement-appeal` (researcher-flagged gap).
- **New SKU:** `export-readiness-dpp-gap-analysis`.
- **Merge:** `us-registered-agent` + `us-virtual-mailing-address` → single `us-address-lifecycle` SKU (banking compliance requires both, splitting them is a footgun).
- **Wedge fallback flags:** one SKU per persona gets `is_wedge_fallback: true` (`diagnostic-scoping-consultation` for `edge`, `pk-local-b2b-matchmaking-profile` for `pk-factory`, etc.).
- **Strip every `[STUB — confirm pricing]`** from composite bridges.

## 2. Wizard state — multi-select, URL-bound

Rewrite `src/lib/wizardState.ts`:

```ts
type WizardState = {
  footprint: { personas: Persona[]; hasForeignEntity: boolean };
  objectives: Objective[];           // multi-select
  regions: Region[];                  // US/EU/UK/GCC
  channels: ChannelId[];              // multi-select
  timeline: "standard" | "rush-30d";
  capital:  "upfront" | "revenue-share";
  lead?:    { name: string; email: string; company?: string };
  partnerId?: string;
  screen: 1|2|3|4|5|6;
};
```

State serializes to URL params (`?footprint=…&objectives=…&channels=…&t=rush-30d&cap=equity&step=4`) via a `useWizardUrlState` hook. Browser back/forward and shareable links work natively. `localStorage` is a fallback only.

Returning users: `?returning=true` (or a recognised `partner_id`) skips screens 1–3 by hydrating from URL/localStorage, jumping to screen 4 (Timeline & Capital).

## 3. Wizard UI — 6 screens, thin shell

Rewrite `src/components/wizard/UnifiedWizard.tsx` into 6 screen components under `src/components/wizard/screens/`. Each is a presentation component reading/writing the URL-bound state hook. No business logic in screens.

```text
1. Operational Footprint   (multi-select personas + "already have foreign entity" toggle)
2. Objectives & Bottlenecks (multi-select, ≤3)
3. Target Markets & Channels (region-grouped channel chips)
4. Timeline & Capital       (rush vs standard, upfront vs revenue-share)
5. Value Gate               (lead capture — name/email/company)
6. Proposal Workspace       (solver output, locked SOR rows, substitution explanations)
```

Loading overlay between 5 and 6 uses `Promise.all([solverPromise, new Promise(r => setTimeout(r, 2500))])` — solver is sync today but the contract is async-ready.

## 4. Recommender as constraint solver

Delete the entire current `src/lib/wizardRecommender.ts`. Replace with a 6-step pipeline that reads only catalog metadata + wizard state:

```text
solve(state, catalog):
  1. baseFilter         — drop SKUs whose personas_excluded matches, or whose
                          personas_served / objectives_served don't intersect state.
  2. seedFromObjectives — for each selected objective, add SKUs flagged as
                          wedge/foundation for that objective+persona pair.
  3. prerequisiteGraph  — BFS over cart; for each item, add hard prereqs;
                          maintain visited Set; throw CycleError in dev, break in prod.
  4. substitutionPass   — evaluate each cart item's substitutes[] against a
                          predicate registry keyed by condition string
                          (e.g. "timeline:rush-30d", "capital:equity",
                          "channel:tiktok-shop && persona:!us-resident").
  5. liabilityLocks     — scan liability_category; if ANY === "SOR",
                          force-add us-product-liability-insurance (locked).
                          If any REGULATORY item present, append its required
                          maintenance SKU (declared in catalog, not hardcoded).
  6. choiceGroupResolve — collapse duplicates per choice_group, preferring
                          higher tier or the item favored by timeline/capital.
  7. wedgeFallback      — if cart is empty, output the wedge SKU whose
                          metadata matches the dominant persona.
```

Returns:

```ts
type Proposal = {
  items: { slug: string; locked: boolean; lockReason?: string;
           substitutedFrom?: string; substitutionReason?: string }[];
  removedByChoiceGroup: { kept: string; dropped: string[] }[];
  wedgeFallback: boolean;
  cycleErrors: string[]; // dev only
};
```

Workspace UI consumes `Proposal` directly — locked rows show `lockReason` in a tooltip; substituted rows show "Swapped from X because Y."

## 5. Tests

- `src/test/catalog.integrity.test.ts` — schema + ref + duplicate slug checks.
- `src/test/solver.cycle.test.ts` — synthetic A↔B cycle throws in dev.
- `src/test/solver.scenarios.test.ts` — 10 named scenarios covering:
  PK-factory domestic-only, PK-brand US Clean Hands, PK-brand rush 30d (bridge swap),
  diaspora w/ existing US entity (Clean Hands suppressed), foreign-brand sourcing,
  TikTok-shop non-US (US-rep injected), SOR path (insurance locked),
  empty-cart wedge fallback per persona (×3).
- `src/test/urlState.test.ts` — round-trip serialize/deserialize.

## 6. Order of operations

1. Catalog schema + factory + integrity test (no consumer code touched yet).
2. Apply catalog fixes (split insurance, reprice 5472, new SKUs, merge address-lifecycle, wedge flags).
3. New `wizardState.ts` + `useWizardUrlState` hook.
4. New solver + scenario tests (must go green before UI work).
5. New 6-screen wizard wired to URL state and solver.
6. Decoupled loading overlay between screen 5 and 6.
7. `tsgo` typecheck, full Vitest run, Playwright smoke of one path per persona.

## Things explicitly NOT in this plan

- Backwards-compatible slug aliasing (everything renames cleanly — no users yet).
- `localStorage` migration helpers beyond a one-line "if shape mismatch, drop."
- Offer bundles (`src/data/offers.ts`) — handled in a follow-up once the solver is stable, since several offer SKU lists will need to be regenerated against the new metadata.

## Technical notes for reviewers

- Substitution conditions are stored as small string DSL tokens (`"timeline:rush-30d"`, `"capital:equity"`, `"channel:tiktok-shop && persona:!us-resident"`) parsed by a registry. Keeps catalog data JSON-clean while letting us version the predicate language.
- Cycle detection uses iterative BFS, not recursive DFS, to avoid blowing the stack on a corrupted catalog.
- Loading overlay uses `Promise.all([work, minTime])`, never `setTimeout` alone.
- URL state cap: ~1.5KB. If exceeded, fall back to a hash with localStorage payload.
