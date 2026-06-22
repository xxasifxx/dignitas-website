## Pricing grounded in 2025 Pakistan / Fiverr market data

### Real benchmarks gathered this round

| Item | Market reality | Source |
|---|---|---|
| Pakistani VA, listing/admin work | $3-5/hr starting; $1-5 per Amazon listing | evirtualassistants.com, Fiverr PK |
| NTAG215 NFC sticker COGS | $0.10-$0.15 bulk; +printed patch + programming → ~$0.50 landed | Alibaba, made-in-china |
| Fiverr Amazon listing creation | $10-$50/listing (PK sellers $10-25) | Fiverr |
| Fiverr Amazon A+ content | $15-$60/product | Fiverr |
| Google Ads management PK | PKR 8-20k/mo starter (~$30-$75); growth PKR 25-50k (~$90-$180) | marketist.pk, sweninstitute.com |
| Social media management PK | PKR 30-40k basic (~$110-$150, 8 posts/2 platforms); PKR 120k elite (~$430) | seohub.pk, adigitz.pk |
| Logo / brand identity Fiverr | $50-$300 typical | Fiverr Pro |

### Per-SKU / per-asset price drops (priced at ~2-3× VA cost)

| Service | Was | **New** | Why |
|---|---|---|---|
| `dignitas-listing-creation` | $15/SKU | **$3/SKU** | VA does it for $1 |
| `qr-nfc-tag-integration` | $0.40/SKU | **$1.00/SKU** | $0.50 COGS + labor + margin |
| `nfc-smart-cards` per card | $12 | **$8** | Fiverr custom cards $10-25 |
| `gs1-gtin-pack` admin | $75 | **$50** (GS1 fees direct) | Light admin only |
| `amazon-aplus-content` | $150/product | **$60/product** | Fiverr PK midpoint |
| `brand-identity-kit` | $300 | **$120** | Fiverr Pro logo kit midpoint |
| `product-photography-direction` | $150 + $4/image | **$60 setup + $1.50/image** | Matches VA editing rates |
| `whatsapp-business-catalog` | $100 | **$40** | ~1 hr of VA work |

### Recurring monthly services (match PK agency packages)

| Service | **Price** | Comparable |
|---|---|---|
| `social-content-lite` (8 posts, 2 platforms) | **$120/mo** | Adigitz Rs 30k, SEOHUB Rs 40k |
| `social-content-pro` (16 posts + 4 reels, 3 platforms) | **$300/mo** | mid-tier PK package |
| `google-ads-management` | **$120/mo** | SWEN Growth tier |
| `meta-ads-management` | **$120/mo** | same band |
| `amazon-ppc-management` | **$150/mo** | premium for US marketplace |
| `seo-content-engine` (4 articles + on-page) | **$180/mo** | Lahore Digital Media basic Rs 20k |
| `marketplace-listing-optimization` | **$80/mo** | A/B + review monitoring |

### What stays at admin/clearance pricing (not labor-bound)

US Corporate Shell, EIN, Dignitas Brand Licensing, Product Liability, Cross-Border Payment Routing, US Trust Telecom, Reverse Logistics 3PL, Competitor & Margin Blueprint, Product Expansion Matrix — these reflect liability + relationships, not VA hours.

### Bundles recomputed (capped at 50% off)

| Bundle | Pathway | À la carte (month-1) | **Bundle** | Off | Then |
|---|---|---|---|---|---|
| Trust Foundation | foundation | $656 | $349 | 47% | — |
| Expo Domination Kit | foundation | $1,200 | $649 | 46% | — |
| EU Compliance Launchpad | foundation | $425 | $249 | 41% | — |
| **Always-On Social Studio** (new) | foundation | $677 | $399 | 41% | $300/mo |
| **Paid Ads Ignition** (new) | sovereign | $615 | $349 | 43% | $240/mo |
| **Amazon Growth Engine** (new) | sovereign | $440 | $249 | 43% | $230/mo |
| US Market Intelligence | sovereign | $650 | $399 | 39% | — |
| Lean Brand Tester | sovereign | $1,365 | $849 | 38% | — |
| Omnichannel Empire | sovereign | $2,240 | $1,299 | 42% | — |
| Dignitas Fast-Track | dignitas | $515 | $399 | 23% | — |

Final catalog: **30 services, 9 bundles** (3 new marketing bundles), all discounts under the 50% cap.

### Gaps deferred (confirm next round if wanted)

Factory walkthrough video, EU multilingual translation per SKU, cold B2B / LinkedIn lead gen recurring, review generation, influencer/UGC sourcing.

### Technical implementation

1. **`src/data/catalog.ts`**
   - Extend `Service["price"].type` union to add `"monthly"`.
   - Add 11 new `Service` entries (4 one-time + 7 recurring).
   - Add 3 new `Bundle` entries: `always-on-social-studio`, `paid-ads-ignition`, `amazon-growth-engine`.
   - Apply all per-SKU/per-asset price drops above plus 17 previously-approved admin/strategic raises.
   - Update bundle `investment` values per table.
   - Extend `bundleSavings(slug)`: (a) read an `EXTRAS` per-bundle quantity map (cards, listings, tags, photos, A+ SKUs, GTINs); (b) for `monthly` services include only month-1 in à la carte sum and accumulate `monthlyAfter`; (c) return `{ listPrice, savings, percent, monthlyAfter | null }`, percent clamped to 50.

2. **`src/components/PriceTag.tsx`** — render `$X/mo` for monthly type.

3. **`src/components/BundleCard.tsx`** — gold "Save $X — Y% off" badge + small "then $X/mo" line when recurring.

4. **`src/pages/BundleDetail.tsx`** — same badge, "vs $X à la carte" subline, "Ongoing: $X/mo after month one" callout.

5. **`src/pages/Bundles.tsx`** — three rails: Foundation · Marketing & Growth · Sovereign & Banner.

6. **`src/pages/Services.tsx`** — add "Recurring Marketing & Content" subsection.

No routing, backend, or `App.tsx` changes.
