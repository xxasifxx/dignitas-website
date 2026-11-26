# Technical redevelopment

Status: canonical. Facts from read-only production inspection, 26 Nov 2026.

## Current state
- 6 product templates, all linked to Shopify. Zero product units, verified units, first-owner records, brand applications or brand slugs. No evidence of installed NFC tags; physical tags outside the system are unverified.
- 12 typed tables in the backend.
- Contact form ignores the `intent` query parameter. Prospectus interest is written to `pipeline_leads`. Prospectus reading-path leads go to `prospectus_leads`.
- Role-specific prospectus claims contradict each other; prospectus metrics are hardcoded.
- The brand unit `verified` boolean can be set by the brand itself.
- A partner allowlist (TDAP, SCCI, SMEDA) is unverified, and no current caller of `getPartner` was found.
- Catalogue data: 132 service slugs, 17 offers, 33 practice deliverables, 3 bundles. Treated as old research.

## Shopify exit
Shopify is to be removed as an application runtime dependency (not yet done; still live) by controlled migration, not account deletion.
1. Inventory and export any real products, variants, images, handles, customers, orders, fulfilments, refunds and outstanding obligations.
2. Remove Storefront API calls, cart sync, cart state and drawer, and checkout hooks once dependencies and data disposition are verified. Preview uses fixtures.
3. Only with separate approval: disconnect the store, revoke credentials, cancel billing. No live deletion or disconnection is authorised now.
No substitute cart or payment stack is built for parity. Shopify consulting as a service capability is separate from using Shopify for Dignitas's own site.

Prototype code and sample data (passports, ESPR scoring, catalogue) are to be archived where they may be reused. Actual business records are preserved. No preservation constraint is imposed for a hypothetical installed base.

## Data domains
Required record types, to be implemented only when a journey needs them and after checking whether the selected ERP covers them:
- **Requirements** — customer needs, scope, status, quote or pre-feasibility link.
- **Participant declarations** — capabilities claimed, kept separate from independent verification.
- **Programme records** — work package, status, authority, decisions.
- **RFIs and responses** — RFI scope, circulation authorisation (separate record with approver and date), responses, conflict declarations.
- **Contacts and organisations** — with consent records.
- **Evidence** — source, date, scope, maturity, approver.
- **Agreements** — contracting entity, obligations, permissions to publish.
Reviewer roles live in a separate roles table. Self-asserted flags never stand for verification.

## Release gates
A release may be proposed for publishing only when each gate has a recorded result from an actual run.
1. **Claims traceability** — every public claim maps to the register.
2. **No stale model** — no clearing-house, consortium, guarantee or passport-platform language on public routes (text search test).
3. **CTAs** — each primary CTA opens the intended task with correct intent routing.
4. **Forms** — persistence, explicit consent, and reviewer-only access verified against RLS.
5. **Public readiness** — draft RFIs and unapproved pages not reachable.
6. **Mobile, RTL and accessibility** — checked at phone and desktop widths, Urdu RTL, keyboard and screen reader basics, reduced motion.
7. **No Shopify runtime requests** — network capture across key routes shows none.
8. **No production writes during preview testing.**
9. **No unsupported product verification** — nothing presented as verified without independent evidence.
10. **Demo labelling** — demo and illustrative content clearly marked.
11. **Route disposition** — archived routes redirect or return 410 as decided; sitemap matches.
Existing tests: `bun run test` runs `src/test/*.test.ts`. Gates 2, 3, 7 and 11 should become automated tests during implementation.
