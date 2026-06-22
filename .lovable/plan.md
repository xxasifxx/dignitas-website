## What I got wrong

The six situations were silently scoped to "Pakistani factory as the starting point." That excludes whole categories of real clients — established Canadian/UK/AU/EU brands crossing into the US being the obvious one, plus several others I should have surfaced without being prompted (US Amazon sellers expanding to EU, PK brands with no factory, diaspora founders, B2B-only factories adding their first DTC channel, urgent retroactive DPP/Gold requests, etc.).

The fix isn't a 7th card — it's making the conversational tree's **first real question** (after situation) be **origin**, so the same card covers every starting point and the downstream questions branch correctly.

## The change

### 1. `own-brand` — origin becomes Q1

Rewrite the card copy from "Sialkot factory launching abroad" to "Launch or relocate a brand into a new market." Then in the conversational script:

`Q1 (origin): Where are you starting from?`
- PK factory, no brand yet → current greenfield path (Clean Hands LLC + trademark filing + brand identity from scratch + Shopify build + marketplace seats)
- PK brand with local/online sales → skip brand identity, add asset migration (logo/photography audit), trademark filing in US (with priority claim if registered in PK), Shopify rebuild or migration
- **Established foreign brand (CA/UK/AU/EU) entering US** → skip brand identity entirely, skip Shopify rebuild (migrate .ca/.co.uk store or add .com locale), US trademark via Madrid Protocol extension OR fresh filing, Clean Hands LLC + EIN + US bank, marketplace seats under existing brand, **optional Dignitas-as-bridge** for 6-12mo while LLC/trademark bake so revenue starts in weeks not quarters
- US-based founder sourcing from PK → skip LLC (already have one) or upgrade structure, focus on sourcing/QC retainer + brand + Shopify + marketplaces

Each origin branches into 4-6 follow-ups. Total taps to proposal stays ≤ 6 because origin prunes the tree.

### 2. `already-selling` — current → target market becomes Q1

`Q1 (where now): Where are you selling today?` (Shopify-only, Amazon US, Amazon EU, Etsy, retail wholesale, multi-channel)
`Q2 (where next): What's the next channel?` (add Amazon, add EU, add Walmart/TikTok, add wholesale, add DTC to B2B)

The cross-product surfaces the missing real cases:
- US Amazon seller adding EU → routes through `eu-customs` paperwork stack as a sub-flow
- Shopify-only adding Amazon → A+ content + brand registry + PPC launch
- B2B factory adding first DTC → mini own-brand flow + Shopify + initial ad spend
- Multi-channel needing consolidation → audit sprint, not a launch

### 3. `us-now` (Dignitas) — surface bridge use proactively

`Q1 (intent): Is Dignitas the destination or a bridge?`
- Destination (test product, no entity ambitions) → current flow
- Bridge while own US entity is built in parallel → flags the proposal to include Clean Hands LLC stub from `own-brand` running alongside; sets expectation that listings transfer in 6-12mo
- Bridge specifically because foreign brand needs US revenue now → same as above but skips trademark-from-scratch (foreign mark exists)

### 4. Other gaps to bake in (without adding cards)

- **Urgent retroactive compliance** (buyer demanded DPP/Gold *now*) — add a top-of-tree express lane on `eu-customs` and `expo`: `Q1: Is this for a specific shipment/booth already booked?` → compresses timeline, drops nice-to-haves, prices the rush.
- **PK brand with no factory** — handled by `own-brand` origin branch ("PK brand with local sales") plus a `Q: Do you have manufacturing locked in?` → if no, add sourcing/QC retainer from catalog.
- **Diaspora founder** — handled by `own-brand` origin "US-based founder sourcing from PK."
- **Trademark already filed elsewhere** — universal sub-question on any branch that touches US trademark, so we file Madrid extension instead of fresh.

## New catalog stubs implied

`madrid-protocol-extension`, `brand-asset-migration-audit`, `shopify-locale-expansion`, `dignitas-bridge-with-parallel-llc`, `sourcing-qc-retainer`, `b2b-to-dtc-sprint`, `eu-expansion-from-us`, `rush-compliance-sprint`, `rush-expo-sprint`. Placeholder prices, marked `[STUB — confirm pricing]` in the catalog comment so they're visible during review.

## What stays the same

Six situation cards, same slugs, same SEO landings. The conversational shell from the prior plan is unchanged. `?advanced=1` editor unchanged. Bundle deep-links unchanged. The only structural addition is that two of the six scripts (`own-brand`, `already-selling`) now have a branching Q1 instead of jumping straight to budget.

## Validation

Walk these eight real client shapes end-to-end and confirm each produces a sensible proposal in ≤ 6 taps:
1. Sialkot factory, no brand, wants US — `own-brand` → PK factory greenfield
2. **Lahore brand selling on local Shopify, wants US — `own-brand` → PK brand with sales**
3. **Toronto brand on Shopify.ca, wants full US rollout — `own-brand` → foreign brand + Dignitas bridge**
4. **US-based founder sourcing in Sialkot — `own-brand` → US founder**
5. **Existing US Amazon seller adding EU — `already-selling` → US Amazon → EU**
6. **Shopify-only brand adding Amazon — `already-selling` → Shopify → Amazon**
7. **B2B factory adding first DTC channel — `already-selling` → wholesale → DTC**
8. Factory whose buyer just demanded a DPP for a shipment next month — `eu-customs` → rush lane

If any of those eight feels forced, the tree gets another branch before I claim done.

## Out of scope

LLM/free-text routing, pricing recalibration of existing services, copy rewrites on the six landing pages, new SEO pages, contact form, backend.
