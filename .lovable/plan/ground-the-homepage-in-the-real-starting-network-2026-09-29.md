> **Superseded — historical record (26 Nov 2026).** This document reflects an earlier model and does not govern current work. Where it conflicts, follow [AGENTS.md](../../AGENTS.md) and the canonical docs listed in [docs/README.md](../../docs/README.md). Disposition: [docs/source-and-claims-register.md](../../docs/source-and-claims-register.md).

# Ground the homepage in the real starting network

## Goal
The homepage stops explaining abstract trust theory. It shows what exists today: one root, one events inlet, and industry sites to come. Nothing is claimed that is not yet running.

## What the visitor sees

1. **Hero.** One line saying what Dignitas is. Example: "Dignitas is the clearing house behind Pakistani trade. Agreed terms, verified delivery, and a record that lasts." One sentence below it. Two buttons: "Verify a product" (passports) and "Book through Dignitas Events."
2. **Where Dignitas operates today.** Three plain panels, each with its real domain and status:
   - **dignitas.pk.** The root. Product passports, verification, and the shared record. Status: live.
   - **dignitas-events.com / photo-studio.online.** Domestic events and photography. Bookings with held deposits, written deliverables, and payment on delivery. Status: first operating inlet.
   - **Industry sites.** Separate sites for specific industries such as leather, sports goods and surgical instruments. They carry industry search traffic and settle through dignitas.pk. Status: in preparation. No names or numbers are invented.
3. **How a transaction clears.** One short row of four steps (agree, hold, deliver, release) with one sentence each. This replaces the long commitment explainer.
4. **Product passports.** One image and one sentence. Link to a real passport example and to "Register your products."
5. **Shared services.** The six practices shrink to a single line of links titled "Services every network site uses." The six-card grid is removed.
6. **Closing.** One sentence and one button: "Bring us a requirement."

Removed from the homepage: the network windows grid, the "economic thesis" block, the four entrance cards and the trust markers strip. Their pages still exist and stay linked from the header and footer.

## Header and footer
- Header: Passports / Events / Network / About / Contact. Plus one button, "Bring a requirement."
- Footer adds an "Our sites" group with dignitas-events.com and photo-studio.online as outbound links.

## Network page
/network is rewritten to match: the root, the events inlet, planned industry sites, and one short note on how each site links back and settles through dignitas.pk. Planned sites are marked "coming," with no invented detail.

## Not in scope
- DNS or subdomain setup. That is done in the domain settings, not the code.
- Payments, escrow or backend changes.
- New colours or fonts. The locked gold-on-charcoal system stays.

## Technical details
- `src/data/network.ts`: add `NETWORK_SITES` (domain, role, status, href, external flag). Retire `NETWORK_WINDOWS` and `TRUST_MARKERS` from homepage use. Keep the exports so other pages don't break.
- `src/pages/Index.tsx`: rebuild the sections above using the existing tokens and helpers (`hairline-grid`, `ledger-number`, `btn-primary`, `link-quiet`).
- `src/components/SiteHeader.tsx` and `SiteFooter.tsx`: update the nav and add the "Our sites" group. External links use `rel="noopener"`.
- `src/pages/NetworkPage.tsx`: update the `/network` config only.
- Update the index.html and Helmet meta description to the new hero sentence.
- All legacy routes, /m/:slug, /product/:id and /template/:templateId stay unchanged.
- Update roadmap.md: add "Subdomain routing plan for satellite sites" as an open item waiting on domain decisions.
