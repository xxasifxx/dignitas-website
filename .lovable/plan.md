## The real problem

The catalog was written as a marketing menu: composite "packs" filed under uneven section headers, with one-time and recurring work mixed together and cross-cutting services (NFC, GS1, listings) filed arbitrarily. Driving a consultative wizard from it forced the seams open. The fix is to **rewrite the catalog as atomic deliverables** — one entry per discrete, independently-priceable work product — and organize them under **4 mega-phases** that match how a factory actually progresses from "nobody knows us" to "scaling abroad."

Bundle rework is **deferred** to a follow-up; this turn keeps `BUNDLES` in place referencing the new atomic slugs so marketing pages don't break.

## New catalog shape

Three changes to the `Service` type, applied to every entry:

1. **`phase`** — one of 4 mega-phases (the wizard's step-4 gates and `/services`' top-level grouping):
   1. **Foundation** — exist credibly online and be reachable
   2. **Storefront** — show the product the way a buyer needs to see it
   3. **Market access** — be legally and operationally allowed to sell where you want to sell
   4. **Growth** — get pulled toward demand once the above are live

2. **`subgroup`** — string label, free-form per phase, for nested grouping in both the wizard and `/services`. Renders as a sub-header inside each gate. Layout:

   ```text
   Foundation
     · Discoverability & local trust
     · Brand identity & guidelines
     · Email & domain infrastructure
     · Social presence & networking surfaces
   Storefront
     · Owned web (Shopify / one-pager / B2B matrix)
     · Photo & video production
     · Expo & buyer-meeting kit
   Market access
     · EU compliance (DPP, EORI, authorised rep, liability)
     · US Clean Hands corporate stack
     · Marketplace presence & listings  (Dignitas seller-of-record route lives here as toggleable items)
   Growth
     · Launch programs (one-time builds)
     · Always-on retainers
     · Intelligence & research
   ```

3. **`delivery`** — `"one-time" | "recurring" | "per-unit" | "pass-through"`. Replaces the implicit signal in `price.type`. The wizard auto-routes `recurring` items into step 5.

4. **`appliesTo`** — `{ situations: SituationId[], platforms: PlatformId[] }`. Drives the read-only "Included for your situation" summary at the top of step 4 (computed, not hard-coded).

`pathwayTags` and `bundles` stay. `part` and `section` are deleted along with their helpers.

## Atomic service decomposition (count goes UP)

Every composite "pack" in today's catalog is split into its constituents. Each gets its own slug, deliverable description, and price. Examples:

- **Trust Foundation Pack** → Google Business profile · WhatsApp Business catalog · Corporate domain registration · Google Workspace seats · Founder NFC card · Sales-rep NFC card
- **Dignitas Branded Fast-Track Pack** → Dignitas licensing agreement · GS1 GTIN pack (10 SKU) · Dignitas-branded listing creation (per SKU) · A+ content (per SKU) · Payment routing setup · Reverse-logistics setup
- **Studio Photo Shoot** → Studio day rate · Per-SKU shot fee · Hero retouch (per image) · Lifestyle composite (per image)
- **DPP Mapping** → ESPR data audit · DPP schema build · QR encode + print spec · NFC encode + bonding spec · Passport page hosting (recurring)
- **Always-On Social** → Content calendar build · Monthly production retainer · Community management retainer · Monthly reporting
- **US Clean Hands** → LLC formation · C-Corp formation · EIN application · Registered agent (recurring) · Siloed bank intro · US business phone line (recurring) · US virtual mailing address (recurring)
- **Marketplace Listing Creation** → Dignitas-branded listing (per SKU) · Generic seller listing (per SKU) · Listing copywriting (per SKU) · Backend keyword research (per SKU)

Plus atomic entries for the gaps the wizard exposed: Alibaba Gold onboarding · TradeKey premium · TikTok Shop seller setup · Shopify B2B size-run matrix · EU EORI registration · EU authorised representative (recurring) · Product liability insurance broker setup · Multi-channel inventory sync setup · Multi-channel inventory sync (recurring) · Expo sizzle reel · WhatsApp catalog build · Digital line-sheet PDF · Klaviyo flows build · Klaviyo retainer · Negative-CAC review-funnel build · UGC seeding (recurring) · Review management (recurring) · US competitor blueprint · Product expansion matrix · SEO technical audit · SEO content retainer · Paid ads launch · Paid ads management (recurring) · Amazon engine launch · Amazon engine retainer.

**Target count: ~70–80 atomic services**, each filed in exactly one `phase` + `subgroup`, each priced independently, each individually selectable. Existing prices are distributed across constituents — no new economics.

## Wizard (step 4) shape

- 4 gates (the phases). Each gate has a one-sentence operator-voice intro.
- Expanding a gate reveals its `subgroup` sub-headers with atomic-service checkboxes underneath (typically 4–10 per sub-header).
- "Included for your situation" summary at the top, computed from `appliesTo` against steps 1–3. These items are read-only chips, not toggles.
- Step 5 (retainers) auto-populates from any selected service where `delivery === "recurring"`.
- Inter-step copy rewritten in **senior-operator voice** ("Most factories at this stage have already lost a quarter to expo prep that didn't convert. Let's not repeat that.").

## Marketing pages re-rendered from the rewritten catalog

- **`/services`** — grouped by `phase` → `subgroup`. Phase intro paragraph above each block. Stops being a flat list.
- **`ServiceDetail`** — picks up `delivery` badge and "Included automatically if you're dealing with…" line from `appliesTo`.
- **`/bundles` and `BundleDetail`** — minimal patch only this turn: each bundle's line items pulled live from the new atomic slugs so nothing 404s. Full bundle rework is the next turn.
- **Pathway pages** (`Foundation`, `Dignitas`, `Sovereign`, shared `PathwayPage`) — narrative rewrite into stage stories ending in the wizard CTA. Service grids filter by `pathwayTags` against atomic catalog.
- **`Index`** — hero/CTA pass: lead with the 5-minute consultation wizard; demote bundles to a secondary "common starting points" strip.
- **`About`, `Manufacturers`, `Pakistan`** — light tone pass only.

## File changes

- `src/data/catalog.ts` — rewrite `Service` type; decompose every composite into atomic entries (~70–80 total); add `PHASES` and `SUBGROUPS` arrays; keep `BUNDLES` array but rewire its `serviceSlugs` to atomic slugs; add missing `PLATFORMS` (Alibaba Gold, TikTok Shop); refactor `buildProposal()` to read `phase`/`subgroup`/`delivery`; delete `part`/`section` and helpers.
- `src/pages/FindYourFit.tsx` — step 4 rewrite (4 gates → sub-headers → atomic checkboxes), voice pass on inter-step copy, wire `appliesTo`-derived auto-included summary.
- `src/pages/Inquire.tsx` — render proposal grouped by `phase` then `subgroup`, flat itemized atomic deliverables.
- `src/pages/Services.tsx` — grouped by `phase` then `subgroup`.
- `src/pages/ServiceDetail.tsx` — `delivery` badge + `appliesTo` line.
- `src/pages/Bundles.tsx`, `src/pages/BundleDetail.tsx` — minimal patch: pull line items from atomic slugs, no reframe yet.
- `src/pages/Index.tsx` — hero/CTA pass.
- `src/pages/pathways/{Foundation,Dignitas,Sovereign,PathwayPage}.tsx` — narrative rewrite.
- `src/pages/{About,Manufacturers,Pakistan}.tsx` — tone pass.
- `src/components/BundleCard.tsx` — touch only if `section`/`part` references break the build.

## Out of scope (this turn)

- Full bundle redevelopment — deferred to next turn. Bundles stay functional via rewired slugs.
- No price changes.
- No backend / Supabase work.
- No design-system / palette / typography changes.
- Cart/checkout already proposal-only from prior turn; not retouched.
