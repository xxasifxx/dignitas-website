
Implementation plan — Round 3 researcher overhaul. All four open decisions confirmed by the user: new `diaspora` origin, new `eu-bound` audience, immediate bottleneck cutover, Vitest cases for the 8 scenarios.

Six workstreams, sequenced so data lands before logic lands before UI.

## WS1 — Catalog: 17 new atomic SKUs

Append to `src/data/catalog.ts`. Each gets a `slug`, `name`, `summary`, `price`, `pricingType`, `category`, and choice-group assignment where exclusive.

**Domestic PK B2B (new category: `domestic-b2b`)**
- `pk-local-b2b-matchmaking-profile` — $150 flat
- `pk-factory-to-factory-contract-template` — $120 flat

**Foreign-brand sourcing trust**
- `pk-escrow-payment-setup` — $200 admin
- `pk-legal-contract-enforcement` — $250 flat

**Etsy (new choice group: `etsy-stealth-tier`)**
- `etsy-shop-onboarding-stealth` — $350 admin
- `etsy-artisan-video-verification-prep` — $150 flat
- `etsy-seo-listing-pack` — $40/SKU

**Walmart-first (new choice group: `walmart-tier`)**
- `walmart-wfs-onboarding` — $250 admin
- `walmart-connect-advertising-launch` — $400 flat

**TikTok Shop**
- `tiktok-affiliate-outreach-setup` — $350 flat
- `tiktok-content-compliance-guard` — $150/mo recurring

**Bridge migration / remediation / monitoring**
- `sor-to-llc-asset-migration` — $450 flat
- `amazon-walmart-suspension-appeal` — $600 flat (copy: effort-based, no reinstatement guarantee)
- `stripe-payment-processor-remediation` — $350 admin
- `form-5472-annual-filing` — $250/yr (positioned as $25k IRS penalty insurance)
- `dpp-annual-maintenance` — $90/mo recurring
- `uspto-maintenance-monitoring` — $40/mo recurring

**Edge-case floor**
- `diagnostic-scoping-consultation` — $199 flat, fully credited toward any engagement >$1,000

## WS2 — Catalog: repricing & copy

In `src/data/catalog.ts`:
- `cross-border-payment-routing` — rewrite tier ladder: **3.5% ≤ $15k/mo, 2.5% $15k–$50k/mo, 1.5% > $50k/mo**; split `summary` into "routing fee" + "liability premium" lines for SOR clarity.
- Strip `[STUB — confirm pricing]` markers from composite bridges (`dignitas-bridge-with-parallel-llc`, `eu-expansion-from-us`, `rush-compliance-sprint`, `rush-expo-sprint`, `b2b-to-dtc-sprint`, `sourcing-qc-retainer`, `brand-asset-migration-audit`, `shopify-locale-expansion`).
- `qr-nfc-tag-integration` — clarify hardware is pass-through, labor is $1/SKU.

## WS3 — Wizard inputs

`src/lib/wizardState.ts`:
- `ORIGIN_IDS` adds `diaspora` (5th option).
- `BOTTLENECK_IDS` becomes objective-based: `first-intl-order`, `bypass-payment-blocks`, `scale-without-bans`, `find-pk-manufacturer`, `other`.
- `loadWizardState` migrates legacy bottleneck strings forward: `trust→first-intl-order`, `payments→bypass-payment-blocks`, `suspension-risk→scale-without-bans`, `sourcing→find-pk-manufacturer`. Bump storage key to `dignitas_wizard_v2` so stale states don't crash Zod.

`src/components/wizard/UnifiedWizard.tsx`:
- Origin screen gets the 5th card (Diaspora / NRP entrepreneur).
- Bottleneck screen label: **"What's your primary commercial objective for the next 90 days?"** with the four new option labels.

## WS4 — Recommender rewrite (Persona-First, layered)

Rewrite `src/lib/wizardRecommender.ts` end-to-end:

```text
recommend(state):
  L0  Baseline Safety Guard
      if origin=other AND bottleneck=other AND channels has no marketplace
        return [diagnostic-scoping-consultation]   // $199, never empty cart

  L1  Foundation (origin × stage)
      pk-factory + domestic-only      → GBP, WhatsApp, showcase-site, NFC, brand-kit, pk-local-b2b-matchmaking-profile
      pk-factory + b2b-export         → + line-sheet, walkthrough video, studio-day
      pk-brand                        → brand-kit, email infra, social presence
      foreign-brand                   → brand-asset-migration-audit, sourcing-qc-retainer, pk-pre-shipment-inspection, factory-walkthrough-video
      diaspora                        → us-llc-formation (if missing), brand-kit, shopify-base, sourcing-qc-retainer, pk-pre-shipment-inspection

  L2  Storefront & Creative (channels × stage)
      shopify     → shopify-base-build; quantities['per-sku-shot'] = max(8, current)
      amazon      → amazon-listing-creation; quantities['per-sku-shot'] = max(6, current)
      walmart     → walmart-wfs-onboarding (the new one — NOT just amazon-walmart-approval)
      faire       → wholesale-syndication-faire-tundra, b2b-size-run-matrix
      etsy        → etsy-shop-onboarding-stealth, etsy-artisan-video-verification-prep
      tiktok-shop → tiktok-shop-seller-setup, tiktok-affiliate-outreach-setup, tiktok-content-compliance-guard

  L3  Market Access — the Logic Lock (US Clean Hands)
      Inject {us-llc-formation, us-ein-application, us-virtual-mailing-address, us-siloed-banking, us-digital-silo} IFF:
            origin = pk-brand
         OR origin = diaspora
         OR (origin = pk-factory AND channels ∩ {amazon, walmart, tiktok-shop} ≠ ∅)
         OR bottleneck ∈ {bypass-payment-blocks, scale-without-bans}
      Add brand-registry-enrollment IFF (amazon ∨ walmart) ∈ channels
      Add uspto-trademark-filing IFF brand-registry-enrollment was injected
      Add gs1-gtin-pack IFF (amazon ∨ walmart) ∈ channels
      foreign-brand path: skip entire US block; if bottleneck = first-intl-order, add pk-escrow-payment-setup, pk-legal-contract-enforcement

  L4  Growth (stage × bottleneck)
      dtc-active            → seo-technical-audit, marketplace-listing-optimization
      established-global    → us-competitor-margin-blueprint, klaviyo-flows-build, product-expansion-matrix
      scale-without-bans    → us-digital-silo, us-trust-telecom, stripe-payment-processor-remediation, amazon-walmart-suspension-appeal

  L5  Timeline Modifier
      30d        → strip slow atomic entity SKUs (us-llc-formation, uspto-trademark-filing); swap in dignitas-bridge-with-parallel-llc
      exploring  → strip every recurring/monthly SKU from cart; keep one-times only

  L6  SOR Safety
      if cart contains dignitas-brand-licensing OR dignitas-bridge-with-parallel-llc:
        force-add product-liability-insurance; mark in forcedSlugs

  L7  Always-append regulatory hygiene
      if us-llc-formation in cart → append form-5472-annual-filing
      if dpp-schema-build  in cart → append dpp-annual-maintenance
      if uspto-trademark-filing in cart → append uspto-maintenance-monitoring

  L8  enforceChoiceGroups(slugs)   // existing resolver runs LAST
```

Extend `WizardRecommendation`:
```ts
type WizardRecommendation = {
  serviceSlugs: string[];
  forcedSlugs: string[];     // NEW — can't be removed in workspace UI
  platformIds: string[];
  quantities: Record<string, number>;
  flags: WizardState["flags"];
  rationale: string;
  scopingFallback?: boolean; // NEW — true when L0 fires
};
```

## WS5 — Offers (8 new bundles) + UI

`src/data/offers.ts` — append 8 bundles per researcher table, mapping to the existing `Offer` shape (`audience`, `scopeCaps`, `excludes`, `timelineDays`, `guaranteePlatforms`, `pricingMode`). Add `eu-bound` to `OfferAudience` and `OFFER_AUDIENCE_LABELS`:

| Slug | Flat | Anchor | Off | Audience |
|---|---|---|---|---|
| `amazon-clean-hands-launchpad` | $1,050 | $1,505 | 30% | pk-brand |
| `sialkot-b2b-sprint` | $1,390 | $1,970 | 29% | factory |
| `suspended-exporter-rescue` | $850 | $1,190 | 28% | returning |
| `eu-espr-first-sku` | $850 | $1,190 | 28% | eu-bound |
| `foreign-brand-sourcing-engine` | $950 | $1,330 | 28% | foreign-buyer |
| `tiktok-shop-arbitrage-hub` | $1,025 | $1,395 | 26% | pk-brand |
| `etsy-artisan-stealth-build` | $590 | $825 | 28% | pk-brand |
| `walmart-first-expansion` | $795 | $1,100 | 27% | pk-brand |

`SiteFooter.tsx` — extend the `audiences` array to include `"eu-bound"` so the new column appears.

`UnifiedWizard.tsx` workspace screen:
- Render `forcedSlugs` items as locked rows with a tooltip: *"Required when Dignitas is the seller of record — covers our shared product-liability exposure."*
- When `scopingFallback` is true, render a single diagnostic card with $199 CTA instead of an empty cart.

## WS6 — Guarantees tightening

`src/data/guarantees.ts`:
- Demote `tiktok_shop` from 90-day restore to **30-day setup-only** guarantee per researcher (suspension rates too high to underwrite).
- Add `exclusions` line on every platform entry: *"Does not cover suspensions traceable to product compliance, IP claims, or buyer complaints."*

## WS7 — Tests

`src/test/wizardRecommender.test.ts` — 8 Vitest cases matching the researcher's table verbatim. Each asserts: (a) the expected slugs are present, (b) explicitly-excluded slugs are absent, (c) `forcedSlugs` is populated where SOR triggers, (d) Case 6 returns `scopingFallback: true` with only the diagnostic SKU.

`src/test/wizardState.migration.test.ts` — verify legacy `trust|payments|suspension-risk|sourcing` strings in stored state migrate to the new objective-based ids on load.

## Order of operations

1. WS1 + WS2 (catalog) — pure data, no consumer breakage.
2. WS3 (state schema + UI labels) — bump storage key, add migration.
3. WS4 (recommender) — depends on WS1 & WS3.
4. WS7 (tests) — written against WS4; run `bunx vitest run` to confirm green.
5. WS5 (offers + footer + workspace UI) — depends on WS1.
6. WS6 (guarantees) — independent, can land anytime.
7. Final: `tsgo` typecheck + Playwright smoke of one wizard path per origin (5 paths).

## Risk notes

- Bumping `dignitas_wizard_v1` → `_v2` will reset any in-flight saved states. Acceptable: the bottleneck IDs literally changed, so old states are invalid by definition. The migration helper will best-effort recover anything written under v1.
- The "always-append regulatory hygiene" layer (L7) materially increases cart totals for US-entity paths. That is intentional per the researcher — Form 5472 non-filing is a $25k IRS penalty and we should not let people walk away thinking the LLC is a one-time fee.
