# Agent instructions — Dignitas Prestige

These instructions control all agent work in this repository. They supersede every earlier architecture note, plan, memory or document that conflicts with them. Earlier material is history, not instruction; see [docs/source-and-claims-register.md](docs/source-and-claims-register.md).

## What Dignitas is
- Dignitas is a founder-led multidisciplinary enterprise in formation. Its thesis is the ability to originate, qualify, commission, acquire, integrate and govern productive activities across disciplines, independently of the founder's daily presence. It is not a clearing house, broker, transaction intermediary, export help desk, agency, passport platform or catalogue. Read [docs/institutional-model.md](docs/institutional-model.md) first.

## Precedence
1. The founder's latest explicit, dated decisions.
2. The canonical documents in [docs/](docs/README.md), in the order listed there.
3. Approved, dated source records named in the [source register](docs/source-and-claims-register.md).
4. Everything else — current code, routes, database contents, screenshots, prior plans in `.lovable/plan/`, old docs and memory notes — is an object of evaluation, never an authority.
When two sources conflict, the later approved source wins. Do not blend them silently; record the conflict in the register.

## How to work
- Start every task from the current institutional model, the actual requirement, the evidence and the maturity of what is being touched. Do not infer a requirement from existing code, and do not preserve a prototype, route or feature merely because it exists.
- Keep six statuses distinct and never promote an item to another: source fact, design proposal, requirement, approved policy, illustrative example, commercial commitment. See [docs/editorial-standard.md](docs/editorial-standard.md).
- Public claims need source, date, scope, maturity, evidence, approval and limits. Unsupported claims are omitted, not softened.
- Implement the requested deliverable. Do not restate plans or loop through further planning when the task is specified.
- Report changed files, tests actually run with their results, and what remains unverified. Never claim a test passed that was not run.

## Hard limits
- No production database writes, deletions or schema changes, no deployment or publishing, no Shopify account changes, credential revocation, billing cancellation or external outreach without explicit founder approval for that action.
- No public solicitation (RFI, RFP, EOI, share offer) without separate scope and circulation authorisation.
- No named client, partner, endorsement, staff, premises, funding or accreditation claims without documented permission and evidence.
- Private founder material stays out of the public bundle.

## Technical rules
- The current prospectus implementation (chapter registry and `/prospectus/:chapter` routes) is historical, not a mandate. Presentation, layout and route decisions come from [docs/website-requirements.md](docs/website-requirements.md).
- Shopify is being removed as a runtime dependency; do not add new Shopify calls. See [docs/technical-redevelopment.md](docs/technical-redevelopment.md).
- Route retention is decided by family disposition in [docs/website-requirements.md](docs/website-requirements.md), not by hypothetical installed users.

- Public entry points use `src/enterprise/` and its route registry; historical pages are not imported by the public shell, so retired claims cannot return through route parity.
- Enquiry preview validates and composes briefs in memory only; persistence requires separately authorised purpose-specific records and consent/reviewer controls, so legacy lead tables are never repurposed.
- Administration is lazy-loaded behind the existing password guard; its authentication is unchanged and storefront fetching is retired, so public browsing loads neither admin data nor commerce code.
- Public copy is bilingual via `{ en, ur }` text objects read through `useLocale`; locale lives in a session-scoped provider in the public shell, so language persists across routes without new storage of personal data.
- All enquiry surfaces use the one `BriefWorkspace` with a shell-level in-memory store keyed by scope and intent, and `INTENT_FIELDS` drives form and export, so drafts never leak across purposes or go stale between surfaces.
- Every displayed image is registered with provenance in `src/enterprise/assets.ts`, so illustration is never presented as operational evidence.
- Prospectus 03 economics interactions live in `src/enterprise/EconomicsInteractive.tsx` with invented, labelled-illustrative figures and a tested cost formula, so the comparison is never presented as ROI/IRR or a company projection.
- The /enterprise page is `src/enterprise/EnterpriseSpreads.tsx` with hash-addressed spreads (possibility, practice, participation) and CSS scoped under `.ent`, so its MVP styling cannot leak into other pages.

- Customer-facing actions go through `src/enterprise/Direct.tsx` (`TalkLink`, `DirectContact`): customer intents open WhatsApp with an editable opening line and nothing is auto-sent, while professional, leadership and founding intents open their optional brief, so no customer is forced through a form.
- Founder decision 1 Dec 2026: the present business is cross-industry commercial consultancy (docs/commercial-operating-model.md); institutional pages stay public but secondary, so the prospectus is never a step before contact.
- `/newsletter` publishes only verified material; unpublished pieces are labelled in development and interest is registered by mailto, so no article, figure or subscription is invented.
- Unpublished essays mount from `PREVIEW_ROUTES` with `noindex` and stay out of `PUBLIC_ROUTES`, so a draft is shareable for review without entering the sitemap or reading as a published issue.
- The five URL-selected prospectus tabs are the sole public reading surface; historical chapter URLs resolve through `CHAPTER_TABS`, so retired manuscript sections cannot compete with the current presentation.
- Generated landings: the offline compiler in `tools/landing-compiler/` and `scripts/compile-landings.ts` decide layout, copy and images and write the versioned manifest in `content/landings/draft/`; `src/landing/` only renders block props, so a new page is new data and never new page code.
- Draft landings mount at `/preview` through an `import.meta.env.DEV`-guarded lazy import and their images stay in the repository, off `public/` and the image CDN, so unapproved pages, figures and pictures never reach the published build.
- Landing images are catalogued with provenance in the landing manifest instead of `src/enterprise/assets.ts`, and every landing closes with the one `Start a conversation` WhatsApp action and neutral greeting from `src/landing/Blocks.tsx`, so generated pages cannot add forms, intents or unregistered imagery.
