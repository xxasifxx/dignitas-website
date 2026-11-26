> **Superseded — historical record (26 Nov 2026).** This document reflects an earlier model and does not govern current work. Where it conflicts, follow [AGENTS.md](../../AGENTS.md) and the canonical docs listed in [docs/README.md](../../docs/README.md). Disposition: [docs/source-and-claims-register.md](../../docs/source-and-claims-register.md).

# Dignitas identity cleanup, pipeline routing, and taxonomy debt

Most of item 2 already ships: `/get-customers` exists with the 5-point qualified-lead standard, the 90-day minimum, the shared ledger with a five-business-day marking rule, and the make-good. It is already in the header nav. So this pass is mainly enforcing the brand decision, tightening the pipeline routing/prerequisites, and clearing codebase debt.

## 1. Enforce "Dignitas is the firm"

Verified leaks (header, `index.html` and the hero eyebrow are already Dignitas; no `author="Lovable"` or Google Storage URLs remain):

- `src/pages/OfferLanding.tsx` — JSON-LD `seller` says "Just In Time Tech Services"; change to Dignitas.
- `src/pages/Contact.tsx` — title, description and `og:title` say "Just In Time Tech Services"; rebrand.
- `src/pages/Services.tsx` — document title "Services Catalog — Just In Time Tech Services"; rebrand.
- `src/pages/About.tsx` — rewrite so Dignitas is the firm and the two JIT companies are described as the operating/legal entities in a small-print block; drop "Operator of the Dignitas™ trademark" phrasing and the "consultative wizard" sentence.
- `src/pages/Store.tsx` — "Dignitas is our showcase of what the Just In Time pipeline produces" becomes Dignitas-first phrasing.
- `src/components/SiteFooter.tsx` — keep the Dignitas brand line primary; move the JIT trademark/entity sentence into a smaller legal line and drop the "operator of the trademark" framing.
- Header descriptor: change "Export infrastructure" to "Export infrastructure · Sialkot → US / EU".

## 2. Buyer pipeline routing and prerequisites

- `src/data/symptoms.ts` — the "factory with no buyer pipeline" chip currently leads to the brand studio practice with `/get-customers` as the secondary link. Flip it: `/get-customers` becomes the primary destination, and the branding/linesheet path becomes the alternate.
- Reduce that chip's implied scope: prerequisites become product photography (`packaging-photography`) and a wholesale linesheet (`wholesale-linesheet-faire`) only — no full brand-identity package.
- On `/get-customers`, state those two prerequisites explicitly (with links) and say a brand identity or US LLC is not required to start conversations.

## 3. Codebase debt and taxonomy load

- Slug collision: rename the $649 offer `expo-ready-kit` in `src/data/offers.ts` to `expo-starter-kit` (the $2,400 deliverable of the same slug in `src/data/deliverables.ts` keeps the original). Add a legacy redirect entry so `/offers/expo-ready-kit` still resolves, and re-run the sitemap generator.
- Prune dead wizard vocabulary from `src/data/ctas.ts`: `openWizard`, `openWizardShort`, `skipToWizard`, `openAdvancedEditor`, and fix any call sites.
- Nav consolidation in `src/components/SiteHeader.tsx`: top level becomes Practices / Get customers / Work / About / Contact. `/services` moves to an in-page link from Practices and the footer; `/offers` stays live for paid traffic but leaves the header (footer keeps its offer index).

## Technical notes

- No database or edge-function changes.
- Route set unchanged except the added legacy redirect for the renamed offer slug.
- Verification: run the existing vitest suite (`solutions`/`practices` tests), a typecheck, and a browser pass over `/`, `/get-customers`, `/offers/expo-starter-kit`, and `/about`.
