## The hybrid

Pathways die as a route. Their **marketing-page DNA** (headline, narrative, fit/not-fit, phase-anchored stages, wizard CTA) gets transplanted **into the bundle pages** — bundles are the ad-funnel landing pages with flat-rate offers in hand. Wizard + service catalog stay as the consultative path.

## Bundle lineup — revisited

Treating the existing 10 bundles as a draft. Proposed lineup, **organized by 3 rails** (these are the only navigation grouping that survives):

**Foundation rail** — local manufacturer needs to look legitimate now
1. `factory-credibility-starter` (was Trust Foundation) — GBP + WhatsApp catalog + domain/Workspace + 1-pager + social profiles + founder NFC
2. `expo-domination-kit` (kept) — full buyer-meeting kit for ISPO/Medica/Canton
3. `eu-dpp-launchpad` (was EU Compliance Launchpad) — DPP audit + schema + 100 tagged SKUs + insurance navigation
4. **NEW** `alibaba-gold-launch` — Alibaba Gold onboarding + line sheet + 5-page factory showcase + sizzle reel (a real ad-funnel landing for the "get me on Alibaba" query, currently buried inside Expo bundle)

**Sovereign rail** — own your US brand, 0% equity
5. `lean-brand-tester` (kept) — Clean Hands + Shopify base + GS1 + 10 SKU listings
6. `omnichannel-export-empire` (kept) — Clean Hands + Shopify + Amazon + Walmart + 3PL + 25 SKUs
7. **NEW** `us-clean-hands-only` — just the foundation layer (LLC + EIN + bank + telecom + digital silo) for factories that want sovereignty but aren't ready to build a storefront yet. Common ad query: "how do I open a US LLC from Pakistan."
8. `us-market-intelligence` (kept, repositioned) — competitor + margin + expansion matrix research-only engagement

**Fast-Track & Growth rail** — ship under Dignitas™ or accelerate what's already live
9. `dignitas-fast-track` (kept) — seller-of-record bypass, branded or generic, any platform
10. `always-on-social-studio` (kept) — brand kit + content engine + launch month
11. `paid-ads-ignition` (kept) — Google/Meta + Klaviyo + launch month
12. `amazon-growth-engine` (kept) — A+ + PPC + listing optimization launch month

Net: **12 bundles** (was 10). Two adds (`alibaba-gold-launch`, `us-clean-hands-only`), zero removals, four renames. Rail of each bundle drives `/bundles` grouping; `pathway` field on Bundle is dropped.

## Flat-rate pricing — re-derived

Every bundle's `investment` is recomputed as:

```
sum(price.amount of every anchorSlug + every flat deliverable) × (1 − bundleDiscount)
```

- **Discount tiers**: essentials 10%, beginner 15%, enterprise/growth 20%.
- **Round** to nearest $9 (e.g. $1,049 not $1,047) — preserves the "ends in 9" pattern already in use.
- **Recurring services** stay billed monthly outside the flat price (the launch month is the only recurring slice baked in, same as today).
- `investmentNote` is regenerated to reflect actual included counts (GTINs, SKU slots, hardware units).
- `bundleSavings()` (already exists) automatically picks up the new math because it diffs flat vs sum-of-services.

For the two new bundles, I'll compose their anchor lists from existing atomic services first, then price.

## Narrative blocks — authored for all 12

Every bundle gets the full pathway-grade narrative kit:

- `headline` — 1-line punchline (already present on most; rewritten where weak)
- `narrative` — 2 short paragraphs, senior-operator voice, name the buyer's actual pain
- `forYouIf` — 3–5 bullets
- `notForYouIf` — 2–4 bullets, send-them-elsewhere
- `stages` — 2–4 phase-anchored cards (`{ phase, label, beats[], anchorSlugs[] }`) — same shape PathwayPage uses today
- `wizardSituation` — `SituationId` for the secondary CTA into `/find-your-fit`
- `engagementNote` — one closing line above the dual CTA
- Rail-level intro copy on `/bundles` (2–3 sentences per rail, hero-grade)

The 3 dying pathway narratives are reused verbatim as raw material for the lead bundle in each rail; the other 9 are written from scratch using only facts already in the catalog (deliverables, atomic anchor descriptions, pitch/proofPoint).

## `BundleDetail.tsx` rewrite

Top-to-bottom: hero (image + name + tagline) → punchline + narrative → **flat-rate offer card** (investment / savings / 0% equity) moved above the fold → fit/not-fit grid → phase-anchored stages with atomic anchors and live `PriceTag` → flat-rate deliverables → composed-of services → payment plans → dual CTA (`Start with this bundle` → `/inquire?bundle=…` primary, `Build a custom scope` → `/find-your-fit?situation={wizardSituation}` secondary, WhatsApp tertiary).

## `/bundles` index (`Bundles.tsx`)

Three rails with rich intros. Comparison table drops the "Pathway" column → "Rail".

## Routing

- Delete `src/pages/pathways/` (4 files).
- `/pathways/foundation` → `/bundles/factory-credibility-starter`
- `/pathways/sovereign` → `/bundles/lean-brand-tester`
- `/pathways/dignitas` → `/bundles/dignitas-fast-track`

## Catalog cleanup (`src/data/catalog.ts`)

- Drop `PATHWAYS`, `PathwayDef`, `Pathway` type, `getPathway()`.
- Drop `pathway` field on Bundle (replaced by `rail`).
- Drop `pathwayTags` on every Service (77 entries) — `service.bundles` already gives back-references.
- New anchor slugs added to existing services' `bundles` arrays as needed.

## Propagation

- `SiteHeader.tsx`: nav becomes `Find your fit · Services · Bundles · About`.
- `SiteFooter.tsx`: pathway links → one lead bundle per rail.
- `Index.tsx`: "Three pathways" section → "Three flat-rate ways in" — 3 rail cards, each with its lead bundle + rail blurb.
- `Inquire.tsx`: remove Pathway radio block; keep `?bundle=` / `?services=` pre-fill.
- `ServiceDetail.tsx`: drop "Appears in pathways" badge; keep existing "Included in bundles" section.
- `Services.tsx`: remove pathway filter pills.
- `About.tsx`: "three pathways" → "three flat-rate rails".

## Files touched

`src/data/catalog.ts`, `src/App.tsx`, `src/components/SiteHeader.tsx`, `src/components/SiteFooter.tsx`, `src/pages/Index.tsx`, `src/pages/Inquire.tsx`, `src/pages/Services.tsx`, `src/pages/ServiceDetail.tsx`, `src/pages/Bundles.tsx`, `src/pages/BundleDetail.tsx`, `src/pages/About.tsx`, plus deletion of `src/pages/pathways/`.