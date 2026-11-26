# Dignitas Prestige — dignitas.pk

The public website and working code of Dignitas, a founder-led multidisciplinary enterprise being formed in Sialkot for domestic and international markets. The site presents the enterprise and lets people act: submit a requirement, respond to an authorised programme, propose a capability or opportunity, or express leadership, professional or founding interest.

Agent and contributor rules: [AGENTS.md](AGENTS.md). Documentation index: [docs/README.md](docs/README.md).

## Current review architecture (26 Nov 2026)
- React 18, Vite 5, TypeScript, Tailwind CSS, shadcn/ui; no added runtime packages.
- Seven public routes, one long-form prospectus, editorial parent site and six intent-led local brief paths in `src/enterprise/`.
- Preview briefs stay in memory. Copy/download and user-initiated email/WhatsApp drafts do not create backend records or receipts.
- Existing password-protected administration is retained and lazy-loaded. Public pages do not load backend, AI reading-path, analytics, storefront or cart code.
- Historical prototypes remain in source/git but are not accessible public pages. No account, billing, database or deployment changes.
- Existing static sitemap generator retained; public registry controls its seven entries, with no inferred modification dates.

Persistence and institutional operations require separately authorised domain records or an evaluated ERP. See [technical redevelopment](docs/technical-redevelopment.md) and [review acceptance](docs/implementation-acceptance.md).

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
- Preview and production share one backend. Preview testing must not write to production tables; use local fixtures only unless a separate write approval exists.
- No migration, data deletion, Shopify disconnection or credential change without approval.
- Release gates: [docs/technical-redevelopment.md#release-gates](docs/technical-redevelopment.md#release-gates).
