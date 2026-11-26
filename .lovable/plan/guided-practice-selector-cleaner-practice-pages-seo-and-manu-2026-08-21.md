> **Superseded — historical record (26 Nov 2026).** This document reflects an earlier model and does not govern current work. Where it conflicts, follow [AGENTS.md](../../AGENTS.md) and the canonical docs listed in [docs/README.md](../../docs/README.md). Disposition: [docs/source-and-claims-register.md](../../docs/source-and-claims-register.md).

# Guided practice selector, cleaner practice pages, SEO, and manufacturer intake

Four workstreams. Each is independent and shippable.

## 1. Symptom chips on the homepage

A new section directly under the hero: one horizontally-scrolling row of
clickable pain statements in the buyer's own words — "Amazon suspended my
seat", "EU buyer wants EPR + DPP", "customs keeps holding my shipments",
"my Shopify store isn't converting", "no US entity, no W-9", "I need a
3PL that ships to Faire".

- Each chip maps to one practice (or bundle) plus the specific deliverable
  anchor.
- Clicking a chip reveals an inline result card right below the row: the
  practice name in firm language ("the law firm"), one sentence on what gets
  installed, the 2–3 deliverables that fix that symptom, and two CTAs —
  "Enter the practice" and "Get a price".
- No page navigation until they click a CTA, so nobody has to scan cards.
- Chips are keyboard-navigable and the selected chip is visually marked.

## 2. Practice page: "what you get" rewrite

On `/solutions/:practice`, the current flat menu becomes a clearer
end-to-end block:

- A "What you walk away with" band above the menu: 3–4 outcome tiles in
  client language (the thing they can now do, not the artifact we file).
- The deliverable menu stays grouped by sub-practice, but each group gets a
  short plain-language intro line and each row shows outcome bullets, the
  "from $X" price, and one primary CTA ("Get a price") with a quieter
  secondary ("What's included").
- One sticky bottom CTA bar on mobile so the ask is always reachable.
- Same treatment applied to bundle pages for consistency.

## 3. SEO, Open Graph, and structured data

- Per-route `Helmet` metadata (title, description, self-referencing
  canonical, `og:*`, `twitter:card`) on every practice, bundle, and scope
  page — sourced from existing `metaTitle`/`metaDescription`, with generated
  copy for bundles and scope pages that lack it.
- Structured data: `ProfessionalService` + `OfferCatalog` per practice
  (already present, extended to bundles), `Service` on scope pages, and
  `BreadcrumbList` on all three route families.
- Sitemap: new `scripts/generate-sitemap.ts` wired to `predev`/`prebuild`,
  emitting `public/sitemap.xml` with every static route plus one entry per
  practice, bundle, and deliverable scope page. No fabricated `lastmod`.
- `index.html` keeps the sitewide title/description/OG fallback; its
  canonical moves out since routes own theirs.

Note: social-preview crawlers don't run JavaScript, so per-page previews
from Helmet are visible to Google but not to LinkedIn/Slack. If accurate
per-page social cards matter, the app can get server rendering by
upgrading to Lovable's latest template —
[what the upgrade gives you](https://lovable.dev/blog/building-apps-using-tanstack-start).

## 4. Manufacturer intake → passport URL

New guided intake at `/manufacturers/apply` (linked from the practices and
manufacturer surfaces):

1. Company + contact details.
2. Product lines, categories, monthly volume, target markets.
3. Requested brand slug, validated live for format and uniqueness.
4. Review and submit.

On submit:
- The record is stored in the backend and a permanent brand slug is
  reserved.
- Success screen confirms receipt and shows the live passport index URL
  `https://dignitas.pk/m/<slug>` with a copy button, plus the reserved
  subdomain `<slug>.dignitas.pk` labelled "reserved — activates when your
  first units are registered".
- A confirmation email goes to the submitter with the same URLs.

New public route `/m/:slug` renders that manufacturer's passport index —
brand header and the list of their published product passports, linking
into the existing `/product/:id` and `/template/:id` pages.

## Technical notes

- New table `manufacturer_applications` (contact, company, categories,
  markets, `brand_slug` unique, status) plus a public-read
  `manufacturer_brands` view exposing only approved slugs for `/m/:slug`.
  Grants and RLS: anonymous insert for the form, no anonymous read of
  applications; public read limited to approved brand rows.
- Slug uniqueness check via a lightweight edge function so the anon client
  never reads the applications table.
- Confirmation email via an edge function using Resend; this needs a Resend
  API key and a verified sender domain — I'll request the key when I get
  there. Submission still succeeds if email delivery fails.
- Subdomain routing itself (wildcard DNS) is outside the app; the app
  reserves and displays the hostname only.
- Homepage symptom map lives in a new `src/data/symptoms.ts` referencing
  existing practice and deliverable slugs, with a test asserting every
  symptom target resolves.
