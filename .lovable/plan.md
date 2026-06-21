## Revised plan: JITTS strategic capability catalog site

This catalog is the real product. The site becomes a structured, browsable services menu for Sialkot manufacturers — with three pathways, four bundles, ~25 itemized services, and transparent flat-fee pricing. Dignitas and AHISAS become proof exhibits beneath the catalog, not the headline.

### 1. Information architecture

```text
/                            JITTS hub — hero, three pathways, four bundles, proof.
/about                       NEW — JITTS (PK) + Just In Time Trading Company (USA) + 0% equity stance.
/services                    NEW — Full catalog index (Parts 1–4 with anchors).
  #foundation                Part 1: Pre-Export Foundation
  #compliance                Part 2: Global Supply Chain & Compliance
  #intelligence              Part 4: Intelligence & Growth
/services/:slug              NEW — Individual service detail (one route, ~25 items, MDX-free).
/bundles                     NEW — Bundle comparison table (0, 1, 2, 3).
/bundles/:slug               NEW — Individual bundle detail page.
/pathways/foundation         NEW — Pathway 0 overview, ties to relevant services + Bundle 0.
/pathways/sovereign          NEW — Pathway 1 overview, ties to Sovereign services + Bundles 2 & 3.
/pathways/ahisas             NEW — Pathway 2 overview, ties to Bundle 1.
/inquire                     NEW — Unified inquiry form (pathway + bundle + services + contact).
/store                       Dignitas display-only showcase (no Add to Cart).
/shop/:handle                Display-only product detail (Notify / Inquire CTAs).
/manufacturers               Redirect → /services (legacy URL).
/ahisas                      Redirect → /pathways/ahisas.
/custom                      Unchanged (Made to Order).
/pakistan                    Unchanged (Sialkot launch event).
/product, /template, /admin  Unchanged.
```

### 2. Data model for the catalog

A single TypeScript source of truth at `src/data/catalog.ts` (no Supabase content tables — pricing changes are code edits, fine for an IaaS catalog).

```ts
type Service = {
  slug: string; part: "foundation" | "compliance" | "intelligence";
  section: string;        // e.g. "Digital Rescue & Local Authority"
  title: string; summary: string; description: string;
  price: { type: "flat" | "admin" | "perUnit" | "base"; amount: number; unit?: string; note?: string };
  pathwayTags: ("foundation" | "sovereign" | "ahisas")[];
  bundles: string[];      // bundle slugs this service appears in
  icon: LucideIcon;
};

type Bundle = {
  slug: "trust-foundation" | "ahisas-fast-track" | "lean-brand-tester" | "omnichannel-empire";
  tier: "essentials" | "beginner" | "enterprise";
  pathway: "foundation" | "ahisas" | "sovereign";
  name: string; profile: string;
  deliverables: string[]; investment: number; investmentNote: string;
};

type Pathway = { slug; number: 0 | 1 | 2; name; tagline; whoItsFor; whatYouGet; bundleSlug; serviceSlugs };
```

All copy and prices come straight from the catalog text you sent. One file, easy to edit later.

### 3. Page-by-page content

**/ (Home)** — full rewrite of `Index.tsx`:
- Eyebrow: "Just In Time Tech Services · Sialkot to Global E-Commerce".
- H1: "We engineer the e-commerce pipeline for Sialkot's manufacturers."
- Sub: 0% equity, flat transparent fees, 100% brand sovereignty.
- Macro-hook strip: SBP/WeBOC E-Form abolition note (where it fits — likely on /services and /pathways/sovereign rather than home, given home is positioning).
- **Three pathway cards** (0 Foundation / 1 Sovereign / 2 AHISAS) with one-line "for whom".
- **Four bundle cards** below pathways with price + tier color (Essentials ⚪, Beginner 🟢, Enterprise 🔴).
- Proof strip: Dignitas showcase link, Example DPP link, Made-to-Order.
- Footer corporate attribution + WhatsApp.

**/services** — catalog index:
- Three accordion/anchor sections (Part 1 Foundation, Part 2 Compliance, Part 4 Intelligence) using shadcn `Accordion`.
- Inside each, sub-sections (e.g. "Digital Rescue & Local Authority") with a clean two-column row per service: title + price chip on the left, one-line summary + "Details →" link on the right.
- Filter chip row at top: All · Foundation · Sovereign · AHISAS (filters by `pathwayTags`).
- Sticky "Build my package" CTA → /inquire pre-selecting visible services (out of scope for v1: just deep-link with `?services=…`).

**/services/:slug** — service detail:
- Hero: title, price block, pathway tags, "Add to inquiry" button.
- Body: long description, what's included, what client pays directly (e.g. domain/Google fees), typical timeline.
- Cross-links: "Appears in bundles: …" and "Pathway: …".

**/bundles** — comparison table:
- Four cards (Trust Foundation $280, AHISAS Fast-Track $550, Lean Brand Tester $1,090, Omnichannel Empire $2,300).
- Side-by-side deliverables matrix on desktop; stacked on mobile.

**/bundles/:slug** — bundle detail:
- Profile, full deliverables list, investment, fine print, "Start with this bundle" → /inquire?bundle=…
- Lists composed services with prices for transparency (so the bundle savings are visible).

**/pathways/foundation | /sovereign | /ahisas** — pathway pages:
- Shared `PathwayLayout` component.
- Hero: pathway number + name + tagline + who it's for.
- "What you get" prose section.
- "Recommended bundle" featured card.
- "Services in this pathway" — filtered catalog list.
- Pathway-specific notes (e.g. Sovereign mentions Clean Hands / Antidetect Browser / Wise/Mercury; AHISAS mentions the liability firewall and 1.5–2.5% routing fee).
- CTA → /inquire?pathway=…

**/inquire** — unified form:
- Fields: name, company, email, WhatsApp, country (PK default), pathway (radio), bundle (optional select), services of interest (multi-checkbox pre-filled from query params), notes.
- On submit, insert into `manufacturer_leads` (existing). We'll repurpose the `message` field to embed pathway/bundle/services as JSON or a structured string — no schema change required this pass. (If you'd prefer first-class columns, that's a one-migration follow-up.)
- WhatsApp deep-link fallback button.

**/about** — JITTS Pakistan + Just In Time Trading Company USA, mission, 0% equity stance, contact.

**/store + /shop/:handle** — convert to display-only Dignitas showcase:
- Remove Add to Cart, hide cart drawer from nav, add "checkout paused" banner, replace cart CTAs with "Notify me" (waitlist_signups) + "Inquire on WhatsApp".
- Add a banner linking back: "Dignitas is JITTS's premium proof-of-pipeline → see how we build it for your factory" → /services.

### 4. Visual system

Keep the existing dark + gold tokens, serif/sans pairing, framer-motion patterns. Two additions:

- **Tier color accents** for bundle cards: Essentials (neutral/silver), Beginner (a restrained green), Enterprise (a controlled crimson) — all derived as new HSL tokens in `index.css`, no hard-coded hex in components.
- **Price chip** component (`src/components/PriceTag.tsx`) reused everywhere: handles "$X Flat Fee", "$X Admin Fee", "$X.XX per SKU", "+ client pays X directly" footnote.

### 5. Copy + SEO

- `index.html` title: "Just In Time Tech Services — Sialkot to Global E-Commerce".
- Meta description: macro-hook + 0% equity, <160 chars.
- Per-page in-document `<title>` updates via a tiny `useDocumentTitle` hook.
- Footer: "Just In Time Tech Services (Pakistan) · Just In Time Trading Company (USA) — Operator of the AHISAS™ banner."

### 6. Out of scope for this pass (called out)

- Real engagement letters, MSAs, or actual liability-firewall legal copy — pages show plain-language summaries with a "request the full agreement" CTA.
- Stripe/Paddle checkout for services — inquiry-only.
- CMS-driven catalog — content lives in `src/data/catalog.ts` and is edited in code.
- Splitting `manufacturer_leads` into structured pathway/bundle/services columns — deferred unless you ask now.
- Re-enabling Shopify checkout or building a separate AHISAS storefront.

### Technical details

- New files:
  - `src/data/catalog.ts` (services, bundles, pathways)
  - `src/components/PriceTag.tsx`, `src/components/ServiceCard.tsx`, `src/components/BundleCard.tsx`, `src/components/PathwayLayout.tsx`
  - `src/pages/About.tsx`, `src/pages/Services.tsx`, `src/pages/ServiceDetail.tsx`, `src/pages/Bundles.tsx`, `src/pages/BundleDetail.tsx`, `src/pages/Inquire.tsx`
  - `src/pages/pathways/Foundation.tsx`, `Sovereign.tsx`, `Ahisas.tsx`
  - `src/hooks/useDocumentTitle.ts`
- Edits: `src/pages/Index.tsx` (full rewrite), `src/pages/Store.tsx` + `src/pages/ShopProduct.tsx` (display-only), `src/App.tsx` (new routes + two redirects), `src/index.css` (tier tokens), `index.html` (title/description/OG).
- Backend: no schema changes; reuse `manufacturer_leads` (message field carries structured intent) and `waitlist_signups`. RLS unchanged.
- No new deps. Reuse shadcn (Accordion, Card, Tabs, Dialog), framer-motion, lucide-react.
- `CartDrawer` and `useCartSync` stay in the codebase but unmounted from any nav.
- Analytics events: `view_service`, `view_bundle`, `view_pathway`, `inquiry_submit` with `{ pathway, bundle, services[] }`.

### Build order (so you can review in waves)

1. Catalog data file + price/bundle/service components + /services index + /services/:slug.
2. /bundles + /bundles/:slug + three /pathways pages.
3. New home + /about + /inquire + redirects.
4. /store + /shop/:handle display-only conversion + SEO/head tags + footer attribution.
