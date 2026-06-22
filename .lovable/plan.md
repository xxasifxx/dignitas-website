## Goal
Rebuild `/find-your-fit` as a **needs checklist** that recommends real services, then surfaces the best-fitting bundle (if any) plus the leftover services as add-ons. No more forcing one bundle per stage.

## UX

One screen. User checks any combination of ~14 plain-English needs (multi-select chips, grouped into 3 columns: *Get found / Sell abroad / Grow*). "Show my fit" button at the bottom.

```text
                  Needs Checklist (1 screen)
                            │
                            ▼
              expand needs → set of services
                            │
                            ▼
   score every bundle by coverage of selected services
                            │
                  ┌─────────┴──────────┐
       coverage ≥ 50%               otherwise
       AND ≥ 3 services
              │                         │
              ▼                         ▼
   "Best-fit bundle" card +    Plain service list,
   "Plus add these"            grouped by section,
   leftover services           with running total
```

## The 14 Needs → Service Map

| # | Need (user-facing) | Services |
|---|---|---|
| 1 | Get a basic professional web presence | `google-maps-verification`, `corporate-domain-workspace`, `social-media-foundation`, `digital-business-card-site` |
| 2 | Build a serious factory showcase site | `factory-showcase-site`, `brand-identity-kit` |
| 3 | Recover lost domains, hosting, or social accounts | `legacy-asset-audit-rescue`, `legacy-website-modernization` |
| 4 | Prep for an upcoming expo (ISPO / Medica / Canton) | `alibaba-tradekey-optimization`, `digital-catalog-pitch-deck`, `nfc-smart-cards`, `whatsapp-business-catalog`, `factory-walkthrough-video`, `expo-promo-reel` |
| 5 | Get product photos and short-form videos | `product-photo-shoot`, `product-video-pack`, `product-photography-direction` |
| 6 | Clear EU customs (ESPR / Digital Product Passport) | `dpp-supply-chain-mapping`, `qr-nfc-tag-integration`, `product-liability-insurance` |
| 7 | Sell on US Walmart / Amazon **fast** without setting up a US LLC | `dignitas-brand-licensing`, `gs1-gtin-pack`, `cross-border-payment-routing`, `dignitas-listing-creation` |
| 8 | Stand up my **own** US brand (LLC, EIN, banking, Shopify, trademark) | `us-corporate-shell`, `us-ein`, `us-digital-silo`, `us-siloed-banking`, `us-trust-telecom`, `shopify-use-in-commerce-build` |
| 9 | Get approved on Amazon / Walmart under my own brand | `amazon-walmart-approval`, `brand-registry-enrollment` |
| 10 | B2B wholesale tools + multichannel inventory sync | `b2b-size-run-matrix`, `multichannel-integration`, `reverse-logistics-3pl`, `wholesale-syndication-faire-tundra` |
| 11 | Keep social content running every month | `social-content-pro`, `brand-identity-kit` |
| 12 | Run paid ads (Google + Meta) with retention flows | `negative-cac-ads-setup`, `google-ads-management`, `meta-ads-management`, `klaviyo-retention-flows` |
| 13 | Grow on Amazon (A+, PPC, listing optimization) | `amazon-aplus-content`, `amazon-ppc-management`, `marketplace-listing-optimization`, `product-video-pack` |
| 14 | Research what to manufacture next (margins + demand) | `us-competitor-margin-blueprint`, `product-expansion-matrix` |
| 15 | US UGC creators + review management | `ugc-creator-sourcing`, `review-management-consulting` |

Groupings on the page:
- **Get found & credible:** 1, 2, 3, 5, 11
- **Ship & sell abroad:** 4, 6, 7, 8, 9, 10
- **Grow & optimize:** 12, 13, 14, 15

## Matching Algorithm (`src/data/catalog.ts`)

```text
selectedServices = union(needs[].services)

for each bundle b in BUNDLES:
  bundleServices = servicesByBundle(b.slug)
  coverage = |bundleServices ∩ selectedServices| / |bundleServices|
  hits     = |bundleServices ∩ selectedServices|
  score    = coverage * 0.7 + (hits / |selectedServices|) * 0.3

bestBundle = bundle with max score WHERE coverage ≥ 0.5 AND hits ≥ 3
extras     = selectedServices − servicesByBundle(bestBundle.slug)
```

If no bundle qualifies, `bestBundle = null` and the full list is rendered à la carte.

## Result Screen

- **If bestBundle:**
  - `BundleCard` (featured) for the recommended bundle.
  - Mini "Why this fits" list: which of the user's checked needs the bundle already covers.
  - Below: *"Add these to your scope"* — a checkbox list of `extras` services (pre-checked, user can uncheck). Running total updates live.
  - CTA: "Start an inquiry" → `/inquire?bundle={slug}&services={extras csv}`.
- **If no bestBundle:**
  - Plain service list grouped by `Service.section`, with prices and running total.
  - CTA: `/inquire?services={all csv}`.
- Secondary: "Retake quiz" + "See all bundles".

## Files Touched

- **Edit** `src/data/catalog.ts`
  - Replace `QUIZ_STAGES` / `QUIZ_ADDONS` / `recommendFromQuiz` with:
    - `QUIZ_NEEDS: { id, label, group, serviceSlugs[] }[]` (15 entries).
    - `recommendFromNeeds(needIds): { bundle: Bundle|null, hits: number, coverage: number, extras: Service[], allServices: Service[] }`.
  - Confirm `paymentPlans`, `bundleSavings`, etc. untouched.
- **Rewrite** `src/pages/FindYourFit.tsx` — single-screen checklist + result panel. Drop the 3-step state machine and `QuizStep` import.
- **Delete** `src/components/QuizStep.tsx` (no longer used).
- **Inquire** already handles `?bundle=` and `?services=` — no change needed. The `?addon=` notes prefill from the previous quiz becomes dead code; leave it (still works if someone bookmarks an old URL) **or** remove it. Default: leave it.
- `SiteHeader`, `Bundles.tsx`, `Index.tsx` quiz CTAs already point to `/find-your-fit` — no change.

## Out of Scope
- No pricing changes.
- No service/bundle copy edits.
- No backend changes.

## Open Question
The matching threshold (`coverage ≥ 50% AND ≥ 3 hits`) is the dial. Default feels right for the 7-service bundles like Expo Domination Kit and Omnichannel Empire. If you'd rather **always** suggest a bundle (even on weak overlap), say so and I'll drop the threshold to "≥ 2 hits, no coverage minimum."
