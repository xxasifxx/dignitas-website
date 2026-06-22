## Cheaper photo/video, honest review services, payment plans

### A. PK 2025 benchmarks gathered this round

| Item | Market reality | Source |
|---|---|---|
| Product photo editing | PKR 50-200/image (~$0.20-0.75) | Pak Web Creator |
| Product photo shoot | PKR 300-1,000/image (~$1-4) | HOOP, Delenzo (Lahore) |
| Short-form reel editing | $5-15/reel (Fiverr PK) | Fiverr |
| Factory / corporate video | PKR 50-300k (~$180-1,100) | Kenneyz, Hamza's Production |
| Amazon review services (compliant) | $50-200/mo | SupplyKick, Fiverr PK |

### B. Photo & video price drops (PK-grounded)

| Service | Was | **New** |
|---|---|---|
| `product-photography-direction` (editing only) | $60 setup + $1.50/image | **$40 setup + $0.75/image** |
| `product-photo-shoot` | $120 setup + $6/SKU | **$80 setup + $2/SKU** |
| `product-video-pack` (3 vids/SKU) | $60/SKU | **$25/SKU** |
| `factory-walkthrough-video` | $350 flat | **$200 flat** |
| `expo-promo-reel` | $250 flat | **$120 flat** |
| `ugc-creator-sourcing` | $200 admin | **$120 admin** (creator fees pass-through) |

### C. Honest review service (no generation)

- Do NOT add any "review generation" / "tester network" service \u2014 account-ending under Amazon TOS.
- Add `review-management-consulting`: **$80/mo** (sovereign, recurring). Scope: automated "Request a Review" sends on shipped orders, negative-review monitoring + drafted public responses, monthly sentiment report, escalation on policy-violating reviews. Pure white-hat.

### D. Bundle recompute (capped at 50% off)

| Bundle | À la carte (month-1) | **Investment** | Off | Tail |
|---|---|---|---|---|
| Expo Domination Kit | $1,520 | **$799** | 47% | — |
| Always-On Social Studio | $770 | **$449** | 42% | $300/mo |
| Amazon Growth Engine | $515 | **$299** | 42% | $230/mo |

Others unchanged.

### E. Flexible payment plans (presentation only this round)

| Investment | Plans offered (interest-free unless noted) |
|---|---|
| $0-$299 | Single payment |
| $300-$799 | 3\u00d7 monthly split |
| $800-$1,499 | 3\u00d7 or 6\u00d7 monthly split |
| $1,500+ | 3\u00d7, 6\u00d7, or 12\u00d7 (12\u00d7 adds +5% admin fee) |

Recurring monthly services keep month-by-month billing. No Stripe/Paddle wiring this round \u2014 plans are displayed and captured in inquiries; we wire real billing in a follow-up.

### F. Technical changes

1. **`src/data/catalog.ts`**
   - Update 5 photo/video service prices.
   - Lower `ugc-creator-sourcing` to $120 admin.
   - Add `review-management-consulting` ($80 monthly, sovereign).
   - Update `BUNDLE_EXTRAS` math: `product-photo-shoot` becomes ($80 + $2 \u00d7 qty); `product-video-pack` covered by existing perUnit branch ($25 \u00d7 qty); `product-photography-direction` extras lowered to $0.75/image.
   - Update bundle `investment` and `investmentNote` for the 3 affected bundles.
   - Add `paymentPlans(investment)` helper returning `Array<{ months, perMonth, feePercent }>` per tier above.

2. **`src/components/BundleCard.tsx`** \u2014 under price line, compact "or 3\u00d7 $X/mo" when eligible.

3. **`src/pages/BundleDetail.tsx`** \u2014 dedicated "Payment plans" section listing all eligible splits with no-interest / +5% admin notes.

4. **`src/pages/Inquire.tsx`** \u2014 "Preferred payment plan" select populated from the chosen bundle's eligibility.

No backend, no payment provider wiring.

### G. Still deferred

EU multilingual translation per SKU, cold B2B / LinkedIn outreach recurring.

### H. Open question

Should `ugc-creator-sourcing` be surfaced for **Dignitas banner** clients too (we'd source US creators on their behalf to drive Walmart/Amazon traffic), or stay sovereign-only? Quick yes/no and I'll bake it into the same build.
