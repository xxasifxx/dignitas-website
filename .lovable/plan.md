# Reformed site update — adapted, not transplanted

The researcher handed us a full code drop. We **extract the new ideas** and rebuild them in our voice:

- semantic tokens (`bg-card`, `text-primary`, `border-border`, `bg-gold-gradient`) — never `bg-neutral-950 / text-amber-500`
- serif display + sans body, not the spec's flat sans-only
- our existing `Offer` schema stays (audience: `factory`/`foreign-buyer`/`pk-brand`/`returning`, `heroHeadline`, `subhead`, `includedSlugs`, `scopeCaps`, `metaDescription`, `adHeadlines`, `guaranteeBadge`, `ogImage`, `timelineDays`) — we *extend* it, we do not rewrite it
- copy stays plain-spoken and benefit-led, not the spec's legalese ("Sandbox sandbox path", "Configure static residential proxy digital silo")
- existing `OfferLanding.tsx` and `Offers.tsx` keep their structure — we *add* the new modules into them

## Ideas worth keeping from the spec

1. **Setup Integrity Promise** — umbrella promise + per-platform guarantee dictionary with `headline / remedy / exclusions`. Stronger than our current single `guaranteeBadge`.
2. **Operational floor SOP** — the 6 "what we do that local agencies don't" bullets (IP silos, GBP agency dashboard, address gating, isolated phone, on-site Sialkot media). Belongs on About + as the moat block on offer pages.
3. **Equity-tolerant pricing toggle** — "flat upfront" vs "shared revenue: $X upfront + Y% of {gmv|export|ad-revenue} for N months, capped at $Z". Real answer to the "Pakistani exporters prefer % of profit over big upfront" insight you raised.
4. **Equity-gated retainer** — recurring services (PPC, Meta ads, Amazon PPC) priced via JV equity, not flat fees. Card routes to `/ventures#apply`.
5. **Integrity rung at top of homepage ladder** — leads with the suspension-fear hook before credibility.
6. **Address Incubation Program branch** — new diagnostic branch in the wizard for "I'm worried about suspensions" path.
7. **`/ventures` page** — equity-application surface with 12-week playbook, kill switches, and cap-table isolation copy. New route.
8. **GBP guarantee one-liner** — short form for use as a sticker on every GBP-related deliverable.

Ideas we explicitly **drop** (the user already vetoed earlier):
- The "Clean Hands US Anchor" naming — use **US Compliant Identity Anchor** (the user's option 1).
- The "Sandbox sandbox path" copy, the legalese, and the per-platform paragraph length — we compress.

---

## Step 1 — new file `src/data/guarantees.ts`

Pure data module, no JSX, no design tokens. Export:

```ts
export type PlatformId =
  | "amazon_walmart_seller" | "brand_registry" | "tiktok_shop"
  | "alibaba_gold" | "meta_bm" | "google_ads"
  | "stripe_mercury_wise" | "deliverability"
  | "shopify_payments" | "uspto_trademark";

export interface PlatformGuarantee {
  headline: string;     // ~6 words
  remedy: string;       // 1 sentence, plain-spoken
  exclusions: string;   // 1 sentence
}

export const UMBRELLA_PROMISE = "Setup Integrity Promise: if any account we set up gets restricted in its first 90 days because of how we set it up, we appeal and restore it on our dime — or refund the setup fee.";

export const GBP_GUARANTEE = "If Google suspends the profile in its first 90 days for any reason traceable to our setup, we restore it free or refund the setup fee — written into the contract.";

export const PLATFORM_GUARANTEES: Record<PlatformId, PlatformGuarantee> = { /* 10 entries, each rewritten in our voice — shorter, plainer, no "administrative setup fee" jargon */ };

export const OPERATIONAL_FLOOR: { title: string; detail: string }[] = [
  { title: "One client, one IP", detail: "Static residential proxies per brand — we never share fingerprints between clients." },
  { title: "GBP Agency Dashboard", detail: "Your Google Business Profile is created from our agency account, not a shared personal login that can drag down half a portfolio." },
  { title: "Character-by-character verification", detail: "Every state, IRS, and bank filing is cross-audited for spelling and punctuation before submission." },
  { title: "No shared addresses", detail: "Active e-commerce brands move to dedicated premium addresses on day one — no incubator clustering risk." },
  { title: "Dedicated US phone numbers", detail: "Every setup gets a fresh, never-recycled US virtual number." },
  { title: "Sialkot-shot media", detail: "Real photography from our base proves the business is real to platform reviewers." },
];
```

## Step 2 — extend `src/data/offers.ts` (additive, not a rewrite)

Add to the existing `Offer` interface:

```ts
guaranteePlatforms?: PlatformId[];   // drives the per-platform guarantee accordion
shared?: {                            // shared-revenue alternative to flatPrice
  upfront: number;
  pct: number;
  basis: "export" | "gmv" | "ad-revenue";
  months: 12 | 24;
  cap: number;
};
equity?: { pct: number; gated: true }; // surfaces "Apply for venture setup" CTA
displayTitle?: string;                 // override heroHeadline in page chrome only
```

Keep all 9 existing offers and their current copy. **Add** new fields to the relevant ones:

| Offer slug | guaranteePlatforms | shared | equity |
|---|---|---|---|
| `look-legit-starter` | `deliverability` | — | — |
| `expo-ready-kit` | `alibaba_gold` | 399 + 2% export / 12mo, cap 1200 | — |
| `factory-online-anchor` | `deliverability` | 499 + 3% export / 12mo, cap 2500 | 10% gated |
| `sourcing-audit-49` | — | — | — |
| `verified-supplier-pack` | — | — | — |
| `us-test-listing-299` | `amazon_walmart_seller` | 149 + 5% gmv / 12mo, cap 800 | — |
| `dignitas-launch-pad` | `amazon_walmart_seller`, `brand_registry` | 649 + 3% gmv / 24mo, cap 4000 | 10% gated |
| `clean-hands-us-anchor` | `stripe_mercury_wise`, `shopify_payments`, `uspto_trademark` | 1249 + 4% gmv / 24mo, cap 6000 | 15% gated |
| `growth-engine-starter` | `meta_bm`, `google_ads` | 349 + 5% ad-revenue / 12mo, cap 2000 | — |

Rename `clean-hands-us-anchor` heroHeadline to use **"US Compliant Identity Anchor"** (slug stays for redirect stability; add `displayTitle: "US Compliant Identity Anchor"`).

`TRUST_MOAT_BULLETS` already exists — leave it; the new `OPERATIONAL_FLOOR` from `guarantees.ts` is more detailed and goes on About + as an optional moat panel.

## Step 3 — `src/pages/OfferLanding.tsx` (additive blocks, same shell)

Keep the entire current page. Insert three new sections, all using our existing tokens:

**A. Pricing toggle (only when `offer.shared` exists).** Tabs styled like our nav (`border border-border/50`, active = `bg-gold-gradient text-primary-foreground`). Two modes:
- `flat` → current price block, unchanged
- `shared` → "${upfront} upfront + {pct}% of {basis} for {months} months, capped at ${cap}"

The toggle replaces the body of the existing price card. The "Save $X · Y% off" badge only renders in flat mode.

**B. Setup Integrity panel (when `offer.guaranteePlatforms?.length`).** A `rounded-xl border border-primary/30 bg-card/40 p-6` block titled "Setup Integrity Promise". Subtitle = `UMBRELLA_PROMISE`. Then a per-platform list using shadcn `<Accordion type="multiple">` (already in `ui/accordion.tsx`) — trigger shows `headline`, content shows `remedy` + small-print `exclusions`. Replaces today's single `guaranteeBadge` card; `guaranteeBadge` falls through unchanged when `guaranteePlatforms` is absent.

**C. Equity ladder card (when `offer.equity?.gated`).** Below the secondary CTA. Card prompts "Prefer equity to upfront fees?" with a button to `/ventures#apply`. Uses `border-primary/40 bg-card/40`, serif heading, gold link arrow. Same visual language as our other cards.

No color hardcoding. No layout rewrite. `useState<"flat"|"shared">` lives at component top.

## Step 4 — `src/data/rungs.ts` — prepend an integrity rung

Insert as `RUNGS[0]`:

```ts
{
  id: "integrity",
  eyebrow: "For exporters who've watched a peer's account get torched.",
  h1: "Get set up without getting suspended.",
  sub: "One client, one IP, one bank rail, one phone number — every account isolated by design, with the Setup Integrity Promise written into the contract.",
  outcomes: [
    "Address-clustering bans on Stripe, Mercury, and Walmart designed out from day one",
    "Per-brand antidetect browser silos — no shared fingerprints",
    "Written contractual guarantee against suspensions traceable to our setup",
  ],
}
```

`Index.tsx` consumes `RUNGS` already; the new rung renders in the existing zig-zag with no component change. The CTA on this rung routes to `/find-your-fit?seed=integrity` so the wizard can pick up the branch.

## Step 5 — extend `src/data/conversation-scripts.ts` + `Conversational.tsx`

Read both files first. We're **adding** an integrity branch, not replacing the existing tree. The opener gets one more choice ("I'm worried our accounts will get suspended") that leads into a 3-question diagnostic (past suspensions → planned address → expected first-6mo volume) and outputs a recommendation between **US Compliant Identity Anchor** (`/offers/clean-hands-us-anchor`) and **Ventures application** (`/ventures#apply`).

If `Conversational.tsx` doesn't natively support `actionValue` routing, add it as a small extension to its choice handler — `actionValue` strings map to navigate paths.

`?seed=integrity` URL param (set by the homepage rung) jumps the wizard straight into the integrity branch instead of the opener.

## Step 6 — new page `src/pages/Ventures.tsx`

Built in our existing template (SiteHeader + main + SiteFooter + Helmet), not the spec's raw `bg-neutral-950` shell.

Sections, top to bottom:
1. **Hero** — serif headline "Build the brand with us. We take equity, not invoices." + sub explaining the solo-shop honesty + referral disclosure principle.
2. **The first 90 days** — 6 milestone cards (weeks 1–2 through 11–12), each with Dignitas actions / partner actions / quality gate / kill switch. Cards use `border border-border/50 bg-card/40`, monospaced week labels in `text-primary`, kill switches in `text-destructive/80`.
3. **Cap-table isolation note** — short paragraph: every JV is its own LLC, no shared banking, no shared cap tables, written NDAs.
4. **Apply form** at `#apply`. shadcn `<Form>` + react-hook-form + zod. Fields: company name, export category, annual export volume, daily production yield, certifications free-text, has-existing-US-footprint switch, corporate email (blocks gmail/yahoo/hotmail/outlook/aol/proton/icloud), WhatsApp. On `annualSales === "under_100k"`, suppress submit and show "Flat-fee path recommended → Browse offers" panel. Otherwise insert into `venture_applications`.

Route added in `src/App.tsx`. Footer gets a "Ventures" link under a new "Partnerships" column.

`@hookform/resolvers` already present (used elsewhere if `ui/form.tsx` is wired; confirm during build).

## Step 7 — `src/pages/About.tsx` — append the Operational Floor block

Read current About first, then add a new section after the existing intro:
- Heading: "How we keep your accounts alive"
- Subhead: "Why local agencies trigger suspensions and we don't."
- 6-item grid rendering `OPERATIONAL_FLOOR` from `guarantees.ts`. Two-column on md+, single column on mobile. Uses `border border-border/50 bg-card/40 p-5`, gold numbered prefixes (`01` through `06`) in `font-mono text-primary`.

Also append the referral-disclosure paragraph ("We don't pretend to be every agency you need…") as a final small-print note.

No other About content removed.

## Step 8 — `src/pages/ServiceDetail.tsx` + `catalog.ts` — equity-only flag

Add optional `equityOnly?: boolean` to the catalog Service type. Flag the three recurring management services: `google-ads-management`, `meta-ads-management`, `amazon-ppc-management` (verify exact slugs in `catalog.ts`).

In `ServiceDetail.tsx`, when `service.equityOnly` is true, replace the "Add to cart / Get quote" CTA block with a card: "This is a venture-scale retainer. We run these only under joint-venture or equity arrangements." + button to `/ventures#apply`.

## Step 9 — Supabase migration

```sql
CREATE TABLE public.venture_applications (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  created_at timestamptz NOT NULL DEFAULT now(),
  company_name text NOT NULL,
  export_category text NOT NULL,
  annual_sales text NOT NULL,
  has_footprint boolean NOT NULL DEFAULT false,
  production_capacity integer NOT NULL,
  certifications text,
  spec_assets text NOT NULL,
  email text NOT NULL,
  whatsapp text NOT NULL
);
GRANT INSERT ON public.venture_applications TO anon;
GRANT SELECT, INSERT ON public.venture_applications TO authenticated;
GRANT ALL ON public.venture_applications TO service_role;
ALTER TABLE public.venture_applications ENABLE ROW LEVEL SECURITY;
CREATE POLICY "anyone can submit a venture application"
  ON public.venture_applications FOR INSERT TO anon, authenticated WITH CHECK (true);
-- no SELECT policy for anon → reads return zero rows even with grant; admins query via service_role
```

Admin read access is via `supabase/functions/admin-data/index.ts` (existing pattern).

## Step 10 — Verification

After implementation, drive Playwright at 1280×1800 to verify:
1. `/` — integrity rung is rung #1 and clicks through to `/find-your-fit?seed=integrity`
2. `/offers/clean-hands-us-anchor` — displays "US Compliant Identity Anchor", pricing toggle renders, shared-mode math correct, integrity panel accordion expands, equity card present and routes to `/ventures#apply`
3. `/offers/expo-ready-kit` — pricing toggle works, no equity card (no `equity` field)
4. `/offers/sourcing-audit-49` — no toggle, no integrity panel (offer has neither)
5. `/ventures` — hero, 6 timeline cards, form. Submit with `annual_sales = "under_100k"` shows reroute panel; submit with `100k_500k` inserts a row.
6. `/about` — Operational Floor block renders
7. `tsgo` clean

## File touch list

- **new**: `src/data/guarantees.ts`, `src/pages/Ventures.tsx`, Supabase migration
- **extend (additive)**: `src/data/offers.ts`, `src/data/rungs.ts`, `src/data/conversation-scripts.ts`, `src/data/catalog.ts`, `src/components/Conversational.tsx`, `src/pages/OfferLanding.tsx`, `src/pages/About.tsx`, `src/pages/ServiceDetail.tsx`, `src/App.tsx`, `src/components/SiteFooter.tsx`
- **untouched**: `src/pages/Offers.tsx`, `src/pages/Index.tsx` (consume the data layer, no edits needed)

## Open questions before build

None blocking — the spec answered the naming question (option 1: "US Compliant Identity Anchor") and the GBP guarantee phrasing. Ready to implement on approval.
