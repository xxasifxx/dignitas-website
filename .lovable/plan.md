
## The pivot

Throw out the persona-first solver, the 12-rule engine, the 111-SKU additive cart, and the 8-screen configurator. New GTM: **search-intent → landing page → shared pruner → consultation**. Software only sets honest expectations; the human call closes scope.

## The productized solution catalogue (16, grouped into 4 families)

Each solution = its own SEO landing page. All landings funnel into one shared pruner at `/scope/:slug` that adapts via the slug.

### Family A — Legal, Payments & Compliance
1. **B2B Direct-Export Foundation** — factory escaping middlemen, opens Faire/Joor.
2. **Enterprise Vendor Stack** — agencies/SaaS needing W-9, ACH, Mercury, clean Stripe.
3. **Clean-Hands Amazon Shield** — Section 3 suspension survivors, clean identity rebuild.
4. **Sales-Tax Nexus & Bookkeeping** — Form 5472, BOI, state nexus, monthly books.
5. **USPTO Trademark + Brand Registry** — TM filing → Amazon Brand Registry unlock.

### Family B — Owned-Web & Brand
6. **Premium D2C Ecosystem** — Shopify + LLC + Stripe + theme, the flagship.
7. **Headless / Hydrogen Rebuild** — sub-second Shopify for brands at scale.
8. **Klaviyo Retention Build** — flows, segments, SMS, post-purchase.
9. **Meta CAPI + Tracking Stack** — server-side events, GA4, Triple Whale-grade attribution.
10. **Subscription / Recurring Revenue Stack** — Recharge/Skio + churn ops.

### Family C — Marketplaces
11. **Walmart Marketplace Onboarding** — approval, listings, WFS.
12. **TikTok Shop US Onboarding** — entity, catalog, creator ops.
13. **Wholesale Shopify B2B Portal** — gated catalog, net terms, reps.

### Family D — Logistics & Cross-Border
14. **US 3PL / WMS Integration** — ShipBob/Flexport, 2-day delivery, WeBOC export liaison.
15. **EU / UK Market Entry** — VAT, IOSS, EPR, RP, OSS registrations.
16. **M&A-Ready Clean-Books Package** — diligence pack for founders prepping to sell.

Roster lives in `src/data/solutions.ts` and is trivially extensible — add an entry, get a landing page automatically.

## What gets built

### 1. Homepage — keep the ladder, drop the upsell

- Keep the existing zig-zag rung layout and visual rhythm.
- Hero rewritten around the 2026 macro hook (de minimis dead, 19% tariff, Stripe bans).
- Each rung's CTA becomes **"See the solution →"** routing to a `/solutions/:slug` page.
- Remove the "Proof of pipeline" cards and trailing CTA-soup section. End on the last rung + a single quiet contact line.
- Add a compact **"Explore all 16 solutions"** link below the rungs → `/solutions` index page (grouped by the 4 families) so the breadth is visible without bloating the homepage.

### 2. Sixteen SEO landing pages — one template, sixteen configs

Routes: `/solutions/:slug` for every entry in `solutions.ts`.

Single component (`SolutionLanding.tsx`) renders:
- Hero validating the symptom from that intent group.
- Agitation block naming specific failure modes.
- "End-to-End Solution" pitch + generalized outcomes.
- Upsell tantalizer (named, not priced).
- FAQ targeting long-tail queries.
- Single CTA: **"Scope your build →"** → `/scope/:slug`.

Per-page SEO via `react-helmet-async`: title, meta description, canonical, OG, `Service` JSON-LD. Sitemap auto-generated from `solutions.ts`.

Plus `/solutions` — index page listing all 16 grouped by family for browsability + internal linking juice.

### 3. The shared Scope Pruner

Route: `/scope/:slug`. One component, slug-driven. Three screens:

- **Screen 1 — Confirm outcomes.** That solution's outcomes as checkboxes, all pre-checked. User unchecks what they already own.
- **Screen 2 — Asset declaration.** Checkboxes + free text for existing domain, EIN, bank, Amazon SC, logo, etc. Pure signal capture.
- **Screen 3 — Transparent estimate + book.**
  - ✓ Confirmed outcomes (still-checked only).
  - **3rd-Party Operational Costs** — itemized (WY filing ~$100, registered agent $50/yr, Shopify $39/mo, Stripe 2.9%+30¢, USPTO ~$350…). Pulled from `hardCosts.ts` by ID references on the solution.
  - **Dignitas Execution: Starts at $X,XXX** — flat anchor per solution. Copy: "we apply manual discounts on the consult by pruning anything you don't need."
  - Booking embed + lead form (name, email, WhatsApp, notes prefilled with the unchecked-outcome list).

State in URL params so the link is shareable into the consult.

### 4. Code to delete

- `src/components/wizard/Wizard.tsx`
- `src/lib/wizardSolver.ts`
- `src/hooks/useWizardUrlState.ts`
- `src/data/wizardRules.ts`, `catalogMetadata.ts`, `slugAliases.ts`, `assetAliases.ts`
- `src/lib/catalogSchema.ts`
- `src/test/wizardSolver.test.ts`, `src/test/catalogIntegrity.test.ts`
- `src/pages/FindYourFit.tsx` (redirect `/find-your-fit` → `/`)
- `src/data/catalog.ts` shrinks dramatically; if `/services` and `/offers` still depend on it, kept and trimmed — otherwise deleted with those pages (confirm in build).

### 5. Code to add

- `src/data/solutions.ts` — 16 entries: slug, family, hero/agitation/outcomes/upsell/FAQ copy, starting-at price, hard-cost IDs, SEO meta.
- `src/data/hardCosts.ts` — flat list (label, amount, cadence, source link).
- `src/pages/SolutionLanding.tsx` — template, reads `solutions.ts` by `:slug`.
- `src/pages/SolutionsIndex.tsx` — `/solutions`, grouped by family.
- `src/pages/ScopePruner.tsx` — shared 3-screen flow, slug-driven.
- `src/components/scope/OutcomeChecklist.tsx`, `AssetDeclaration.tsx`, `EstimateReceipt.tsx`, `ConsultBooking.tsx`.
- Routes in `src/App.tsx`; legacy `/find-your-fit*` redirects; `public/sitemap.xml` regenerated from `solutions.ts`.

## Open items I confirm during build

- Exact "Starting at" anchors per solution (I draft 16 numbers, you sign off).
- Whether `/services` and `/offers` survive or get scrapped.
- Booking provider (Calendly vs Cal.com vs plain form → WhatsApp).

## Technical notes

- No solver, no rules, no DSL. Pruner is pure UI state in URL params.
- `hardCosts.ts` flat; solutions reference cost IDs by key.
- Tests: drop wizard suites. Add one smoke test that iterates `solutions.ts` and asserts every slug renders `/solutions/:slug` and `/scope/:slug` without crashing.
- Helmet per-page; canonical and `og:url` self-reference each solution page.

Reply **go** and I bulldoze.
