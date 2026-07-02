
## The pivot

Stop selling "productized solutions." Start speaking the language of the traditional firms the buyer is already calling — corporate lawyer, tax accountant, customs broker, growth agency, brand studio, 3PL. `/solutions` becomes a directory of **six practices**, each modeled on how canonical US/UK firms present themselves. Each practice page is the whole menu; individual SKUs live inside as line items, not as their own landing pages.

## The six practices

Named in the client's own procurement language. Reference firms are what we mirror in taxonomy, section order, and tone — not what we imitate visually.

1. **Corporate & Securities Law** — *"the law firm"*
   Reference: Harbor Compliance, LegalZoom Business, Cooley GO.
   Deliverables: LLC/C-Corp formation, EIN, registered agent, operating agreement, BOI/CTA, Form 5472, USPTO trademark, Amazon Brand Registry, corporate governance stack.

2. **Tax, Accounting & Bookkeeping** — *"the CPA firm"*
   Reference: Bench, Pilot, TaxJar/Avalara advisory.
   Deliverables: Monthly books, sales-tax nexus, state registrations, 1120/5472 filings, R&D credits, M&A-ready diligence pack, Mercury/Stripe reconciliation.

3. **International Trade & Customs** — *"the customs brokerage"*
   Reference: Flexport, Kuehne+Nagel SME, Avalara Cross-Border.
   Deliverables: HTS classification, IOR/EOR, ACE filings, Section 321 planning, WeBOC liaison, FDA registration, EU EPR/DPP, UK VAT/OSS, HS-code audit.

4. **Growth Marketing & Performance** — *"the performance agency"*
   Reference: Common Thread Collective, Power Digital, Klaviyo Elite partners.
   Deliverables: Meta CAPI, GA4/Triple Whale, Klaviyo retention, TikTok Shop ops, Amazon PPC, subscription/Recharge, LinkedIn outbound.

5. **Brand & Creative Studio** — *"the branding agency"*
   Reference: Gin Lane, Red Antler, Ragged Edge.
   Deliverables: Brand identity, packaging design, photography direction, Shopify theme design, wholesale linesheet, expo booth kit, PR/press assets.

6. **E-commerce Systems & Fulfillment** — *"the Shopify + 3PL shop"*
   Reference: Shopify Plus SI directory, ShipBob, Stord.
   Deliverables: Shopify Premium/Headless/Hydrogen build, Wholesale B2B portal, Walmart/TikTok Shop onboarding, ShipBob/Flexport integration, WMS wiring, 2-day promise.

## Route/IA changes

- `/solutions` → renamed conceptually to "Practices." Renders six large tiles, each a practice with its buyer-language name, sub-headline, and 4-6 headline deliverables previewed.
- `/solutions/:practiceSlug` → **practice landing page**. Long-form, structured like a real firm's services page (see template below).
- The current 16 `/solutions/:slug` SKU pages are **deleted**. `SolutionLanding.tsx` and `SolutionsIndex.tsx` get rewritten. Every old slug 301-redirects to its parent practice URL with an anchor to the deliverable (`/solutions/tax-accounting-bookkeeping#sales-tax-nexus`).
- `/scope/:slug` **stays**, but its slug now identifies a *deliverable* (or bundle), not a top-level solution. Practice pages CTA into `/scope/:deliverableSlug`.
- Homepage ladder rungs re-route to practices, not SKUs.

## Practice page template (single component, six configs)

Structured to mirror how Harbor Compliance / Flexport / CTC present service lines:

1. **Hero** — "[Practice name] for Pakistani exporters selling into the US, EU, UK." One-line positioning + who this is for.
2. **When you need this** — 3 symptoms in buyer's voice ("your Stripe was frozen", "your goods are stuck in customs", "your Meta ROAS collapsed").
3. **Service menu** — the deliverables as a structured list. Each row: name, one-sentence description, starting-at price, "Scope this →" link to `/scope/:deliverableSlug`. Grouped by sub-practice if needed (e.g., Tax splits into Compliance / Bookkeeping / Advisory).
4. **Cross-practice bundles that lead here** — the three new bundles surfaced where relevant.
5. **How we're different from a traditional [firm type]** — 3 bullets addressing Pakistan-specific reality (WeBOC fluency, PKR pricing, timezone).
6. **Referenced/comparable firms** — a light "if you're evaluating us against X, Y, Z…" strip. Not name-dropping partners; naming the competitive set so the buyer knows the category we're in.
7. **FAQ + single CTA** — "Book a scoping call."

Per-page SEO: title/meta/canonical/OG/`ProfessionalService` JSON-LD tuned to the practice's competitive keywords.

## Nine net-new SKUs (folded into practices)

1. **FDA Establishment Registration & Prior Notice** → Trade & Customs.
2. **EU EPR Registration & Reporting (DE/FR/IT/ES)** → Trade & Customs.
3. **Digital Product Passport (DPP) Data Room** → Trade & Customs.
4. **UK Responsible Person + OPSS Filing** → Trade & Customs.
5. **HTS/HS-Code Audit & Ruling Request** → Trade & Customs.
6. **Form 5472 + 1120 Foreign-Owned Filing** → Tax.
7. **Section 321 / De-Minimis-Alternative Advisory** → Trade & Customs.
8. **Amazon POA & Reinstatement (Clean-Hands)** → Corporate & Securities (Brand Registry adjacent) or a joint listing under Systems & Fulfillment — assign at scope-review.
9. **Wholesale Linesheet + Faire/Joor Onboarding** → Brand & Creative.

## Three cross-practice bundles

Bundles get their own thin landing page under `/bundles/:slug` (or reuse `/solutions/:slug` route freed up by the collapse) and route into `/scope/:bundleSlug`:

- **European Green-Light Passport** — Trade (EPR + DPP + UK RP) + Tax (VAT/OSS) + Systems (EU-compliant Shopify checkout).
- **US Clean-Hands Anchor** — Corporate (LLC + EIN + TM + Brand Registry) + Tax (5472 + nexus) + Systems (Amazon POA).
- **Factory-to-Faire Launch** — Brand (identity + linesheet) + Systems (Shopify B2B) + Growth (LinkedIn outbound to buyers).

## Data model

- `src/data/practices.ts` — 6 entries: `slug`, `firmArchetype` (e.g. "Corporate law firm"), `hero`, `symptoms`, `deliverableIds[]`, `referenceFirms[]`, `faqs`, SEO.
- `src/data/deliverables.ts` — flat list. Everything that was a `Solution` collapses into `Deliverable` rows (name, blurb, `practiceSlug`, `subPractice?`, `startingAt`, `hardCostIds[]`, optional `scopeSlug` if it has a pruner flow).
- `src/data/bundles.ts` — 3 entries: `slug`, `hero`, `deliverableIds[]` spanning multiple practices, combined starting-at.
- `src/data/hardCosts.ts` — kept, extended for FDA/EPR/UK RP fees.
- `src/data/solutions.ts` — **deleted**.
- Legacy `/solutions/:slug` → 301 mapping table (`src/data/legacyRedirects.ts`) so inbound links from ads/index still resolve.

## Files touched

**Add**
- `src/data/practices.ts`, `src/data/deliverables.ts`, `src/data/bundles.ts`, `src/data/legacyRedirects.ts`
- `src/pages/PracticesIndex.tsx` (six-tile directory, replaces old SolutionsIndex conceptually)
- `src/pages/PracticeLanding.tsx` (long-form template)
- `src/pages/BundleLanding.tsx` (thin bundle explainer)

**Rewrite**
- `src/pages/SolutionsIndex.tsx` → renders `PracticesIndex` (kept file to preserve `/solutions` route or renamed via `App.tsx`).
- `src/pages/SolutionLanding.tsx` → deleted; route rewired to redirect handler that maps old slug → practice anchor or bundle page.
- `src/pages/ScopePruner.tsx` → updated to resolve `:slug` against `deliverables.ts` + `bundles.ts` instead of `solutions.ts`.
- `src/App.tsx` → new routes: `/solutions` (practices index), `/solutions/:practiceSlug` (practice), `/bundles/:slug` (bundle). Add slug-catcher that consults `legacyRedirects.ts` before falling to NotFound.
- `src/pages/Index.tsx` → ladder rung CTAs re-pointed to practice URLs; hero copy nudged from "16 productized solutions" to "Six practices, one firm."
- `src/components/SiteHeader.tsx` / `SiteFooter.tsx` → nav label "Solutions" stays; footer link list restructured under practice names.

**Delete**
- `src/data/solutions.ts`
- `src/test/solutions.test.ts` (replaced by `practices.test.ts` covering practice/deliverable/bundle integrity + legacy redirect coverage).

## What I confirm during build (not blockers)

- Starting-at anchors per deliverable + bundle (I draft, you sign off).
- Which 2-3 reference firms to name per practice on the "comparable firms" strip (I draft from the ones listed above; you veto).
- Whether the Amazon POA SKU lives under Corporate or Systems (I'll shadow it under Systems and cross-link from Corporate).

## Technical notes

- Practice pages are static content; no solver, no DSL.
- `ScopePruner` stays a URL-param 3-screen flow; the only change is what the slug resolves to.
- SEO: `ProfessionalService` schema per practice, `Service` schema per deliverable rendered inline, `OfferBundle` schema per bundle.
- Sitemap regenerated from `practices.ts` + `bundles.ts`.
- Test: iterate practices/bundles/deliverables asserting slug uniqueness, hardCost integrity, every legacy slug in `legacyRedirects.ts` resolves to a live destination.

Reply **go** and I bulldoze.
