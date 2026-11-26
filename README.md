# Dignitas Prestige — dignitas.pk

The public website and working code of Dignitas, a founder-led multidisciplinary enterprise being formed in Sialkot for domestic and international markets. The site presents the enterprise and lets people act: submit a requirement, respond to an authorised programme, propose a capability or opportunity, or express leadership, professional or founding interest.

Agent and contributor rules: [AGENTS.md](AGENTS.md). Documentation index: [docs/README.md](docs/README.md).

## Current architecture (as of 26 Nov 2026)
- React 18, Vite 5, TypeScript, Tailwind CSS, shadcn/ui.
- Lovable Cloud backend (Postgres, auth, edge functions). 12 typed tables; see `src/integrations/supabase/types.ts`.
- A prospectus at `/prospectus/:chapter` with an AI reading-path function on the Lovable AI Gateway.
- Legacy prototypes still in the code: Shopify storefront, cart and checkout hooks; product passport and brand portal routes; a 132-slug service catalogue, 17 offers, practices, bundles and lead intake wizards. These are research material, not current offerings.

## Target architecture
- A parent site for the enterprise with four layout archetypes: home, long-form reading, programme detail and action, transactional forms.
- Intent-based journeys writing to separate records (requirements, declarations, programme responses, interest) with explicit consent and role-based review.
- No Shopify runtime dependency. Passport and storefront code archived unless a current requirement retains it.
- Institutional operations on an adopted open-source ERP where suitable, not a custom platform built inside the site.
Details: [docs/technical-redevelopment.md](docs/technical-redevelopment.md).

## Development
```sh
bun install
bun run dev        # regenerates sitemap, starts Vite on :8080
bun run build      # regenerates sitemap, production build
bun run build:dev  # development-mode build
bun run lint       # eslint
bun run test       # vitest run (src/test)
bun run preview    # serve the build locally
```

## Deployment safeguards
- Publishing to dignitas.pk requires explicit founder approval each time. Review and acceptance are separate from publish.
- Preview and production share one backend. Preview testing must not write to production tables; use fixtures or delete test rows under approval.
- No migration, data deletion, Shopify disconnection or credential change without approval.
- Release gates: [docs/technical-redevelopment.md#release-gates](docs/technical-redevelopment.md#release-gates).
