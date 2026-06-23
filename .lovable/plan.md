
The researcher's findings break cleanly into four work-streams. Below is exactly what I propose to change in code and what I propose to defer for your call.

---

### Stream A — Price adjustments to existing services (`src/data/catalog.ts`)

Apply the researcher's recommended raises and MOQ rules. All are pure data edits in `SERVICES[]`. No UI work required.

| Slug | Current | New | Note added |
|---|---|---|---|
| `legacy-asset-audit-rescue` | $200 admin | **$350 admin** | — |
| `brand-identity-kit` | $120 flat | **$180 flat** | — |
| `legacy-website-modernization` | $200 flat | **$400 flat** | — |
| `factory-walkthrough-video` | $200 flat | **$350 flat** | — |
| `eu-authorised-representative` | $80/mo | **$120/mo** | (researcher said "$100+"; pick mid) |
| `amazon-walmart-approval` | $225 admin | **$350 admin** | — |
| `amazon-listing-creation` | $15/SKU | **$30/SKU** | add `note: "10-SKU minimum"` |
| `dignitas-listing-creation` | $15/SKU | **$30/SKU** | add `note: "10-SKU minimum"` |
| `paid-ads-launch-build` | $300 flat | **$500 flat** | — |
| `ugc-creator-program` | $120/mo | **$250/mo** | — |
| `product-video-pack` | $25/SKU | **$50/SKU (3 videos)** | — |
| `per-sku-shot` | $4/SKU | keep $4/SKU | add `note: "15-SKU MOQ or $150 project minimum"` |
| `hero-retouch` | $8/image | keep $8/image | add `note: "15-image MOQ or $150 project minimum"` |
| `qr-nfc-tag-integration` | $1/SKU | keep $1/SKU | add `note: "500-unit minimum; $1.50/SKU below 500"` |

`madrid-protocol-extension` stub fix: change from `$650 flat` to **`$350 admin`** and add `clientPaysDirect: "WIPO basic fee (~653 CHF / ~$730 USD) and USPTO designation fees billed by WIPO."` This is a correctness fix, not a pricing call — the current price ships at a loss.

Retainer "perceived value" bumps the researcher suggested (Google/Meta/Amazon ads +20-30%) — **deferred to your decision** (see Open questions).

### Stream B — New services to add (catalog gaps)

Append to `SERVICES[]`:

1. `uspto-trademark-filing` — Foundation/brand-identity or market-access/us-clean-hands — **$250 admin** + `clientPaysDirect: "USPTO base fee $350 per class billed by USPTO."`
2. `pk-pre-shipment-inspection` — market-access/marketplaces or a new "ops" subgroup — **$250 flat / day** (per-unit by inspection day).
3. `third-party-lab-testing-coordination` — market-access/eu-compliance — **$150 admin** + `clientPaysDirect: "CE / CPSC / OEKO-TEX / REACH lab fees billed by the lab."`

I'll slot them into the existing `Phase × subgroup` taxonomy — no schema changes.

### Stream C — Bundle composition changes (`src/data/situations.ts`)

The bundles in `situations.ts` don't currently store an item list — they only store a `bundleBonusPct` and rely on `getCoreServiceSlugs()` in `catalog.ts` to derive items from each service's `appliesTo.situations`. So bundle composition changes happen by editing each service's `appliesTo.situations` array, not by editing `situations.ts`.

Concrete edits:

- **B1 "Look legitimate online" (`credibility`)**
  - Add `credibility` to `email-deliverability-tuning.appliesTo.situations`.
  - Remove `credibility` from `digital-business-card-site.appliesTo.situations`.
  - Drop `bundleBonusPct` from `15 → 10` in `situations.ts`.
- **B2 "Win the next buyer meeting" (`expo`)**
  - Add `expo` to `b2b-size-run-matrix.appliesTo.situations`.
  - Remove `expo` from `whatsapp-business-catalog.appliesTo.situations` (note: this will also remove it from the `credibility` bundle if it was there — re-check; current code has it in both `credibility` and `expo`, so we keep `credibility` only).
- **B3 "Clear EU customs" (`eu-customs`)** — no item changes (researcher confirmed structurally sound; `dpp-schema-build` already in).
- **B4 "Sell into US this quarter" (`us-now`)**
  - Add `us-now` to `multichannel-sync-retainer.appliesTo.situations`.
- **B5 "Launch your own brand" (`own-brand`)**
  - Add `own-brand` to `us-ein-application.appliesTo.situations` (it's currently only flagged for `own-brand` — verify; if already present, no-op).
- **B6 "Grow what's already selling" (`already-selling`)**
  - Add `already-selling` to `marketplace-listing-optimization.appliesTo.situations`.
  - Remove `already-selling` from `social-content-calendar-build.appliesTo.situations`.

### Stream D — Dignitas seller-of-record rev-share

Researcher recommends widening from **1.5–2.5%** to **3–5%** depending on GMV. This is copy + price-display-only — it lives in:
- `dignitas-brand-licensing.description` and `summary` (catalog.ts ~line 768)
- `cross-border-payment-routing.description` and `summary` (catalog.ts ~line 779)
- `situations.ts` "us-now" intro paragraph
- Any mention on Manufacturers page / About page

I'll grep and update all occurrences in one pass.

---

### What I will NOT touch without your explicit OK

1. **Retainer "perceived value" bumps** (Google Ads $250→$350 etc.). Researcher said "raise 20-30%". This affects every recurring relationship — your call.
2. **`us-digital-silo` policy change.** Researcher recommends enforcing "1 profile = 1 dedicated residential IP" or refusing the engagement. This is a policy decision, not a code edit. I can add a `note` to the service description if you want.
3. **60% combined-discount cap.** Researcher confirmed survivable; recommends no change. I'll leave `MAX_COMBINED_LABOR_DISCOUNT_PCT = 60` alone.
4. **B1 bundle bonus reduction (15→10).** Listed under Stream C above but flagging it here — this lowers conversion incentive on your highest-volume entry bundle. Confirm.

### Open questions for you (one batch)

1. Apply retainer +25% across `google-ads-management`, `meta-ads-management`, `amazon-ppc-management`?
2. Widen Dignitas rev-share to a stated 3–5% range (or pick a flat number like 3.5%)?
3. Reduce B1 "Look legitimate online" bonus from 15% to 10% as researcher suggests?
4. For the three new services in Stream B — keep my proposed subgroup placement, or move? (`uspto-trademark-filing` could live in either Foundation/brand-identity or Market-access/us-clean-hands; I'd put it in us-clean-hands.)

### Execution order once approved

1. Stream A price edits (single patch on `catalog.ts`).
2. Stream B new services appended (same patch).
3. Stream C `appliesTo` flips + `bundleBonusPct` edits (two files).
4. Stream D Dignitas rev-share copy sweep (grep + patch).
5. Quick Playwright pass on `/bundles/*` to confirm preset stacks render correctly.

No new components, no routing changes, no migrations. Everything is data and copy.
