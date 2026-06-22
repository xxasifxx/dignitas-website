# Wizard-first site, bundles as ad landing pages

## The mental model

- **The wizard is the product.** Site-wide, accessible from the header on every page. Its output is an assembled, editable proposal built from atomic services in `catalog.ts`.
- **Bundles are not a catalogue.** Each bundle page is a **prefilled, frozen wizard output** designed as a Google Ads landing page for one keyword cluster. Hitting "Customize this" drops the user into the wizard pre-seeded with that bundle's modules.
- **No tiers, no rails, no pathways.** Those were a UI invention to organize a list that shouldn't have been a list. We organize by *search intent* instead.

## Where the 6 bundles come from

You already paired the 12 visions down to 6 `SituationId`s in `src/data/catalog.ts`:

| Situation | Ad-intent keyword cluster (what a buyer Googles) | Landing-page title |
| --- | --- | --- |
| `credibility` | "sialkot manufacturer website", "make my factory look legit online", "google my business pakistan exporter" | **Look like a real company online** |
| `expo` | "expo kit manufacturer", "alibaba gold supplier setup", "buyer meeting collateral", "trade show pakistan" | **Win the next buyer meeting** |
| `eu-customs` | "EU DPP compliance", "ESPR digital product passport", "EORI authorised representative pakistan", "EU import compliance for textile factory" | **Clear EU customs without surprises** |
| `us-now` | "amazon seller of record pakistan", "sell on amazon without US LLC", "ship to US amazon FBA from pakistan" | **Sell into the US this quarter** |
| `own-brand` | "launch own brand pakistan factory", "private label to DTC", "US LLC EIN bank for foreign founder" | **Launch your own brand abroad** |
| `already-selling` | "amazon PPC management", "shopify growth retainer", "paid ads agency for DTC brand" | **Grow what's already selling** |

Six pages, one per intent. Each is one ad group. Done.

## What each bundle page looks like (educate-first, wizard-led)

Per your "Educate first, wizard-led" choice:

1. **H1 + sub** keyed to the search intent (matches ad copy — quality score, conversion clarity).
2. **3-paragraph educational read** — the problem, the gotchas, what "done right" looks like. This is SEO body copy; it's the reason the page ranks and the reason a cold visitor trusts you.
3. **"What most people in your situation buy"** — the prefilled stack: list of selected `Service` rows from `catalog.ts` with prices, grouped by phase, subtotal, bundle discount, total. Each line links to the service detail.
4. **Primary CTA: "Customize in the wizard"** (gold) — opens the wizard with this bundle's services pre-checked.
5. **Secondary CTA: "Talk to us on WhatsApp"** — for buyers who don't want to self-serve.
6. **FAQ block** — 4-6 questions targeting long-tail variants of the keyword cluster (more SEO surface).
7. **Cross-links** to the other 5 bundles at the bottom as "Not quite you? See…"

No tier chips, no rail colors, no comparison table. Each page stands alone as an ad destination.

## The wizard (site-wide)

Accessible from the header `Find your fit` link on every page. Five steps:

1. **Situation** — picks one of the 6 above (also auto-set when entering from a bundle page).
2. **Market** — US / EU / Alibaba-global / Expo-led / "recommend"
3. **Marketing** — multi-select: brand identity, social, paid, Amazon, outreach, none
4. **Legal** — multi-select: EU DPP, US seller-of-record, own US LLC, trademark, none
5. **Technical** — multi-select: production, packaging, 3PL, photo, DPP/NFC, none

After step 5: **live editable proposal** — every `Service` whose `appliesTo.situations` or selected axis matches gets added; user can toggle any line; price recalculates; bundle discount applied at 4+ modules.

Output actions: **Send to WhatsApp** (URL-encoded summary), **Save as PDF** (stub for now), **Book a call**, **Copy share link** (proposal state lives in the URL so it's shareable and revisitable).

## Files

**New / rewritten**
- `src/data/situations.ts` — 6 situation entries with `{ id, slug, h1, metaTitle, metaDesc, intro[], faq[], serviceSlugs[], discountPct }`. This is the single source of truth for the 6 bundle landing pages.
- `src/pages/BundleLanding.tsx` — one component, renders any situation by slug. Replaces the old `BundleDetail`.
- `src/pages/Bundles.tsx` — rewritten as an index of the 6 landing pages (cards = situation + 1-line + CTA), plus a prominent "Open the wizard" CTA at top.
- `src/pages/FindYourFit.tsx` — rewritten as the 5-step wizard with the live proposal output, URL-encoded state, WhatsApp/PDF/share/book CTAs.

**Deleted**
- All 12 hand-written bundle entries in `src/data/catalog.ts` (the `BUNDLES` array, `Bundle` type, `BundleRail`, tier fields).
- `BundleCard` variants (`featured`, `slim`) — page no longer uses them; replaced by a simple `SituationCard`.
- Comparison-table sheet on `/bundles`.
- Any rail/tier color logic, "Most popular" badges, etc.

**Kept untouched**
- `SERVICES` array, `PHASES`, `SituationId` — these are the atoms the wizard composes from. Solid.
- `/services` and `/services/:slug` — already the right shape.

**Routing**
- `/bundles` → index of 6
- `/bundles/:situationSlug` → `BundleLanding`
- `/find-your-fit` → wizard
- Old `/bundles/:oldSlug` URLs 301 to the closest matching situation (mapping table in the router).

## SEO baked in

Each `BundleLanding` sets `<title>`, `<meta description>`, canonical, OG, and emits JSON-LD `Service` schema. The educational intro is real H2/H3-structured prose, not card noise. This is the whole point of having bundle pages at all.

## Out of scope this round

- Actual ad copy / Google Ads campaign setup (just keyword *targets* per page).
- PDF generation (stub button only).
- Persisting proposals to backend (URL-encoded is enough for v1).
- Pricing changes to individual `Service` entries.

## Open question — one only

The 6 situation slugs are already in code. I'll author all 6 landing pages' educational copy (intro + FAQ) myself in your existing plain-spoken, benefit-led tone — **unless you'd rather hand me the copy for one or more.** Default = I draft all 6, you edit. OK to proceed on that basis?
