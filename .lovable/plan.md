
# Replace `/bundles` with `/offers` — flat-rate ad funnel

You're right: the six `/bundles/*` situation landings were trying to be both a soft-sell catalog AND a paid-traffic destination, and they convert as neither. We rip them out and replace them with the 9 flat-rate ad offers from the previous plan, mounted at `/offers/*`.

## What gets cut

- `src/pages/Bundles.tsx` (index) and `src/pages/BundleLanding.tsx` — delete.
- `src/data/situations.ts` `SITUATION_LANDINGS[]` array, `LEGACY_BUNDLE_REDIRECTS`, and the `legacySlugs` field — delete. Keep the `SituationId` type and the `pickSituation` service-prefill logic, because the **wizard** still uses them to seed answers from a `?situation=` URL param.
- `src/data/situations.ts` `bundleBonusPct` field — delete, plus the matching "preset bonus" stack in `catalog.ts` discount engine. Wizard discounts revert to pure volume tiers (cleaner story: wizard = volume discount, offers = flat promo).
- All `/bundles` and `/pathways` routes in `src/App.tsx` (incl. the `LegacyBundleRedirect`).
- Footer "bundle links" block in `SiteFooter.tsx` — replaced with offer links.
- Homepage "rung" CTAs in `Index.tsx` currently pointing at `/bundles/*` — re-pointed at the wizard (`/find-your-fit?situation=...`), since rungs are an organic-traffic narrative, not a paid-funnel one.

## What gets built

(Same shape as the prior plan, condensed.)

1. **`src/data/offers.ts`** — 9 typed `Offer` records. Each references `catalog.ts` service slugs (no price duplication). Fields: `slug`, `audience` (`factory` | `foreign-buyer` | `pk-brand` | `returning`), `rung` (`tripwire` | `mid` | `anchor`), `flatPrice`, `anchorPrice` (computed from included slugs), `includedSlugs`, `scopeCaps`, `timelineDays`, `heroHeadline`, `subhead`, `whatsappPrefill`, `ogImage`, `adHeadlines[]` (for ad ops reference).
2. **`src/pages/OfferLanding.tsx`** at `/offers/:slug` — single-promise template: hero with flat price + strikethrough anchor, "What's included" pulled live from `SERVICES`, "What's not", timeline pill, FAQ accordion, single WhatsApp CTA. Per-page Helmet (title/desc/og + `noindex` by default).
3. **`src/pages/Offers.tsx`** at `/offers` — grid segmented by audience. Footer-linked only, not in header nav.
4. **301 redirects** in `src/App.tsx` from each old `/bundles/<slug>` to the closest new `/offers/<slug>` (mapping table below). `/bundles` and `/bundles/:slug` themselves stop existing.
5. **`offerWhatsAppLink(offer)`** added to `src/data/ctas.ts` — prefills "Hi — I want to claim the [Offer Name] for $[price]."
6. **Analytics** via existing `useAnalytics`: `offer_view`, `offer_cta_click` with `{ slug, audience, rung, price }`.
7. **`SiteFooter.tsx`** — swap bundle links for offer links grouped by audience.
8. **`Index.tsx` rungs** — repoint CTAs to `/find-your-fit?situation=<id>` (the wizard already handles that param).

## The 9 offers (recap)

| Slug | Audience | Rung | Flat | Anchor |
|---|---|---|---|---|
| `look-legit-starter` | Factory | Tripwire | $99 | ~$235 |
| `expo-ready-kit` | Factory | Mid | $599 | ~$1,140 |
| `factory-online-anchor` | Factory | Anchor | $1,499 | ~$2,600 |
| `sourcing-audit-49` | Foreign buyer | Tripwire | $49 | — (new SKU) |
| `verified-supplier-pack` | Foreign buyer | Mid | $499 | ~$950 |
| `us-test-listing-299` | PK brand | Tripwire | $299 | ~$680 |
| `dignitas-launch-pad` | PK brand | Mid | $1,299 | ~$2,400 |
| `clean-hands-us-anchor` | PK brand | Anchor | $2,499 | ~$4,200 |
| `growth-engine-starter` | Returning | Upsell | $899 | ~$1,500 |

All ~35–50% below à la carte. Cannot stack with wizard discounts. Hard scope caps shown on each page.

## Old → new redirect map

```text
/bundles/look-legitimate-online      → /offers/look-legit-starter
/bundles/factory-expo-ready          → /offers/expo-ready-kit
/bundles/eu-customs-compliant        → /offers/verified-supplier-pack
/bundles/sell-into-us-this-quarter   → /offers/us-test-listing-299
/bundles/launch-your-own-brand       → /offers/clean-hands-us-anchor
/bundles/grow-what-already-sells     → /offers/growth-engine-starter
/bundles                              → /offers
```

(Adjust slugs in the final patch if any differ — I'll verify against `situations.ts` before writing redirects.)

## Out of scope this round

- Stripe checkout (WhatsApp lead capture, per your earlier call).
- Ad creative, pixel install, audience building.
- Per-offer OG image generation — flag the 3 offers that need a unique one; reuse existing audience hero images for the other 6.

## Open questions

1. **Wizder narrative**: drop "preset bonus" entirely (wizard = pure volume discount) or keep it as a "complete the recommended stack" bonus for organic visitors?
2. **`sourcing-audit-49` price**: $49 or $99? Lower = more leads, higher = filters tire-kickers.
3. **OG images**: OK to reuse existing rung photos for 6 of 9, and only generate 3 new ones (factory tripwire, US test listing, growth engine)?
