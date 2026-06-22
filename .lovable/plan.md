
## Part 1 — Smart slot-based quiz (final)

Replace the overlap-scoring quiz with a 4-step wizard that mirrors the real bundle architecture. Only one hard rule (the US-route trichotomy); everything else stacks freely with soft affinity hints.

### Steps
1. **Foundation** (checkbox group, 0–2 picks): Trust Foundation · Expo Domination Kit. Not mutually exclusive.
2. **US route** (radio, the only hard mutex): Not selling US yet · Dignitas Fast-Track · Lean Brand Tester · Omnichannel Empire. Each card spells out the trade-off so picking is informed.
3. **Add-ons** (checkboxes, all five always visible): EU Compliance Launchpad · Always-On Social Studio · US Market Intelligence · Paid Ads Ignition · Amazon Growth Engine. Paid Ads + Amazon Growth show a one-line "pairs well with…" affinity note when the Step-2 route doesn't naturally supply a destination — never disabled, never hidden.
4. **Anything else?** (optional, skippable): orphan à-la-carte services with no bundle home (Legacy Asset Audit, Legacy Website Modernization, B2B Size Run Matrix).

### Result screen
- Vertical stack of `BundleCard`s in dependency order + orphan service list + totals (one-time and monthly).
- Per-bundle savings line where the bundled price beats the à-la-carte sum: `Bundle $849 · à la carte $1,420 · save ~$570`.
- CTA: `/inquire?bundles=a,b,c&services=x,y`.

### Files
- `src/data/catalog.ts`: add `QUIZ_SLOTS` config + `buildStack()` helper; delete `QUIZ_NEEDS`, `QUIZ_NEED_GROUPS`, `recommendFromNeeds`, `NeedsRecommendation`.
- `src/pages/FindYourFit.tsx`: rewrite as 4-step wizard with progress dots and back/next nav.
- `src/pages/Inquire.tsx`: parse `?bundles=` (CSV) alongside `?bundle=` for back-compat.

## Part 2 — Image pass to break up the text wall

Audit reveals the heaviest text-only surfaces are: home (`Index.tsx`), `Bundles`, `BundleDetail`, `Services`, `ServiceDetail`, `Manufacturers`, `Pakistan`, and the three pathway pages (`Foundation`, `Sovereign`, `Dignitas`). Most rely on icons + serif headlines on flat charcoal backgrounds — no imagery.

Per memory rules: luxury dark/gold aesthetic, never alter product colors, never hallucinate packaging text. So images will be **atmosphere / context shots**, not product photos: factory floors, leather goods in production, expo halls, US warehouses, EU customs, port logistics, hands-on craftsmanship. Stylized, moody, gold-rim lighting — not stock-photo bright.

### Image plan (8 generated assets, `src/assets/`)

| Slot | Use | Prompt direction |
|---|---|---|
| `hero-factory-night.jpg` | Home hero background | Sialkot leather factory at dusk, warm interior light spilling out, moody, cinematic |
| `expo-booth.jpg` | Bundles "Expo Domination Kit" + Foundation pathway | International trade expo hall, brand booth lit gold, blurred crowd, dusk lighting |
| `eu-customs.jpg` | Bundles "EU Compliance" + Foundation pathway | EU customs checkpoint at port, container ship at golden hour, official feel |
| `us-warehouse.jpg` | Bundles "Omnichannel/Lean/Dignitas" + Sovereign/Dignitas pathways | US fulfillment warehouse interior, rows of branded boxes, warm overhead light |
| `craftsman-hands.jpg` | Manufacturers page hero + Services page header | Close-up of hands stitching premium leather, gold thread, shallow DOF |
| `social-studio.jpg` | Always-On Social Studio bundle | Product on minimalist set, ring-light reflection, behind-camera frame |
| `paid-ads-dashboard.jpg` | Paid Ads Ignition bundle | Moody dark dashboard screens with gold accent graphs, over-the-shoulder angle |
| `sialkot-skyline.jpg` | Pakistan page hero | Sialkot rooftop golden hour, minarets and industrial chimneys, warm haze |

All generated at `model: standard`, JPG, 1536×1024 (≈3:2). Imported as ES6 image imports; no `lovable-assets` migration (keeps the migration commit reversible separately).

### Where they land
- **Home (`Index.tsx`)**: hero gets `hero-factory-night.jpg` as a darkened backdrop with gradient overlay so existing serif headline + gold CTA stay legible.
- **Bundles (`Bundles.tsx` + `BundleCard`)**: extend `BundleCard` to optionally render a top image strip (~h-32) when a bundle has an associated image. Add an `image` field on `Bundle` and wire the 5 mapped bundles above.
- **Services (`Services.tsx`)**: thin banner image (`craftsman-hands.jpg`) at top of the page header.
- **Manufacturers (`Manufacturers.tsx`)**: hero swap to `craftsman-hands.jpg` with overlay.
- **Pakistan (`Pakistan.tsx`)**: hero swap to `sialkot-skyline.jpg`.
- **Pathway pages**: each pathway's hero gets the matching image (`expo-booth` for Foundation, `us-warehouse` for Sovereign + Dignitas).

All overlays use existing gold-gradient + charcoal tokens — no new colors. Text stays the primary visual; images are atmosphere, not decoration competing with copy.

### What I'm not touching
- Product passport, product detail, custom-order, admin, store, shop-product — these are functional surfaces, not marketing pages.
- No images on the quiz itself — keeping cognitive load low is the point.
- No video, no Lottie, no carousels.

## Order of operations
1. Refactor `catalog.ts` (data + helper).
2. Rewrite `FindYourFit.tsx` wizard.
3. Patch `Inquire.tsx` for `?bundles=` CSV.
4. Generate 8 images in parallel.
5. Wire images into the listed pages and extend `BundleCard` with optional image.
