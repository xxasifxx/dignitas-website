
# Match prices, win on trust

You're right that a Lahore/Sialkot agency will quote half of most of these. The fix isn't a price war on every SKU — it's:

1. Reprice the offers that are genuinely commodity work down to within ~20% of local market rates.
2. Rewrite every offer page so the *first thing a buyer reads* is something a Pakistani competitor structurally cannot deliver (US seller-of-record, US LLC + bank, USPTO filing, ESPR/DPP, NFC unit passports, written guarantees backed by Dignitas).
3. Add a refund/results guarantee to the two most-commoditized offers — local shops won't match this because they don't have the US infrastructure to honor it.

Tripwire stays at $99 (your floor). Anchor drops. Mid stays.

## Pricing changes (`src/data/offers.ts`)

| Slug | Was | New | Why |
|---|---|---|---|
| `look-legit-starter` | $99 | **$99** | Already at floor. Add "or your $99 back" guarantee. |
| `expo-ready-kit` | $649 | **$649** | Defensible — Alibaba Gold onboarding + NFC + factory walkthrough is not a freelancer combo. |
| `factory-online-anchor` | $1,499 | **$999** | This is the exposed one. Drop $500. Strip the 15-SKU shoot down to 8 SKUs (still anchor-grade, kills the obvious "we'll do it for $700" pitch). Add a separately-priced "shoot expansion" upsell. |
| `sourcing-audit-49` | $49 | **$49** | Already a moat (foreign buyers can't get this from a PK shop). |
| `verified-supplier-pack` | $499 | **$499** | Inspection + entity vetting is moat work. Hold. |
| `us-test-listing-299` | $299 | **$299** | Pure moat (Dignitas SoR). Hold. |
| `dignitas-launch-pad` | $1,299 | **$1,299** | Pure moat. Hold. |
| `clean-hands-us-anchor` | $2,499 | **$2,499** | Pure moat. Hold. |
| `growth-engine-starter` | $899 | **$699** | Exposed — every PK agency runs Meta ads + Klaviyo. Drop $200, tighten scope to one ad account (not two). |

Net effect: the **3 offers a Sialkot shop could clone** get repriced or tightened; the **6 offers tied to US/EU infrastructure** keep premium pricing because no local competitor can deliver them.

## Copy rewrites (`src/data/offers.ts` → `heroHeadline`, `subhead`, `metaDescription`, `adHeadlines`)

Every offer page reframed so the moat is the first sentence, not buried.

- **`look-legit-starter`**
  - Hero: "Looks real to a foreign buyer — not just a Pakistani one. $99."
  - Subhead opens with: "Built by the same team that runs Dignitas™ US seller-of-record for 30+ PK brands — so the profile reads the way American and EU buyers expect, not the way local agencies build it."
  - Add guarantee line: *"If a foreign buyer who Googles you in week 2 doesn't land on a verified GBP + WhatsApp catalog, we refund the $99."*

- **`expo-ready-kit`**
  - Hero opens with Alibaba Gold + NFC: "The only expo kit that includes Alibaba Gold onboarding and NFC cards your buyer keeps in their wallet."
  - Add line: "Local studios shoot video. We ship a buyer-conversion system."

- **`factory-online-anchor`** (the exposed one)
  - Hero: "A factory site that survives a Western buyer's procurement review — $999."
  - Subhead leads with: "Domain on .com (not .com.pk), inbox that lands in Gmail's primary tab (deliverability tuned, not just configured), and identity built to the spec our Dignitas™ US brands have to meet."
  - Add line: "Sialkot agencies build sites. We build sites that pass a foreign buyer's vendor-onboarding checklist."
  - Drop shoot from 15 → 8 SKUs in `includedSlugs` (`per-sku-shot` qty 8, `hero-retouch` qty 8). Update `scopeCaps` accordingly.

- **`sourcing-audit-49`** / **`verified-supplier-pack`**
  - Lead with: "Written by an operator who lives in Sialkot and answers to your jurisdiction, not theirs."

- **`us-test-listing-299`** / **`dignitas-launch-pad`** / **`clean-hands-us-anchor`**
  - Already moat-led. Tighten one line each to name what a PK competitor cannot do: "No PK agency can list you under a US seller-of-record. We can, because Dignitas is our LLC."

- **`growth-engine-starter`**
  - Reframe from "we run ads" to "we run ads against a US-routed checkout your PK agency can't touch."
  - Tighten scope to one ad account (Meta *or* Google) in `scopeCaps`.

## New shared component on every offer page (`src/pages/OfferLanding.tsx`)

Add a small "Why not a local agency?" block above the FAQ, rendered for every offer. Three bullets pulled from a new constant `TRUST_MOAT_BULLETS` in `src/data/offers.ts`:

- "We're the only PK-based team running a US seller-of-record (Dignitas™ LLC) — your listings, bank routing, and trademarks sit under US infrastructure we already own."
- "Every deliverable is built to the spec a foreign procurement team will audit — not the spec a local shop will accept."
- "Flat-fee, written scope, refundable tripwire. Local agencies bill hourly and disappear at revision 3."

## Guarantee block (`src/pages/OfferLanding.tsx`)

For `look-legit-starter` and `growth-engine-starter` only (the two repriced/exposed offers), render a short guarantee badge below the price:

- Tripwire: "$99 back if your GBP isn't verified in 14 days."
- Growth: "Ads live in 14 days or the build is free."

Drive these from new optional fields on the `Offer` type: `guaranteeBadge?: { headline: string; detail: string }`.

## Out of scope

- No changes to `catalog.ts` à-la-carte prices (anchors stay realistic).
- No changes to the wizard (`Conversational.tsx`) — wizard is for organic, this plan is about paid-traffic offers.
- No new offer SKUs. No new pages. No analytics changes.
- Footer/header nav unchanged.

## Technical detail

- Edit `src/data/offers.ts`:
  - Update `flatPrice` on `factory-online-anchor` (1499 → 999) and `growth-engine-starter` (899 → 699).
  - Update `includedSlugs` on `factory-online-anchor`: `per-sku-shot` qty 15 → 8, `hero-retouch` qty 15 → 8.
  - Update `scopeCaps` on `factory-online-anchor` ("15-SKU shoot" → "8-SKU shoot") and `growth-engine-starter` ("one ad account each" → "Meta *or* Google, one ad account").
  - Rewrite `heroHeadline`, `subhead`, `metaDescription`, `adHeadlines` on all 9 offers per the copy section above.
  - Add `guaranteeBadge?: { headline: string; detail: string }` to the `Offer` type and populate for `look-legit-starter` and `growth-engine-starter`.
  - Export new `TRUST_MOAT_BULLETS: string[]`.
- Edit `src/pages/OfferLanding.tsx`:
  - Render guarantee badge under price when `offer.guaranteeBadge` is set.
  - Render "Why not a local agency?" three-bullet block above the FAQ section.
- No new files. No route changes. No data-layer schema beyond the optional `guaranteeBadge`.
