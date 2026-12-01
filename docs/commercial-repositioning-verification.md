# Commercial repositioning verification — 1 December 2026

Founder decision of 1 December 2026: present Dignitas as a cross-industry commercial consultancy with direct contact, keep the existing design, and add a newsletter. Implemented in the editor preview only. Not published. No database, schema, domain, account or credential change.

## Changed
- `src/enterprise/Direct.tsx`, `direct.css` (new): WhatsApp opening lines in English and Urdu, the shared `TalkLink`, and the WhatsApp / email / phone block.
- `src/enterprise/routes.ts`: `/newsletter` added to public routes; `tel:` link for the existing phone number.
- `src/enterprise/stories.ts`, `Home.tsx`: new kicker, headline, subhead and actions; "You need something done" / "You have something to offer"; "What can we help you accomplish?"; conversation band; brief marked optional.
- `src/enterprise/Contact.tsx`: leads with conversation; optional brief below; professional, leadership and founding links.
- `src/enterprise/Shell.tsx`: header Our Work, How We Work, Newsletter, Contact, Talk to us (WhatsApp); founding pages in the footer.
- `src/enterprise/Pages.tsx`, `EnterpriseSpreads.tsx`: "What to expect" opening on How We Work; customer actions open WhatsApp.
- `src/enterprise/Undertakings.tsx` and the story dialogs (`CapabilityModal`, `MakingModal`, `ModelsModal`, `SalonModal`, `InstrumentsModal`, `ProductsModal`, `OperationsModal`, `OriginationModal`, `PrefeasibilityModal`, `PhotoModals`): intro reworded as commercial examples; story actions open WhatsApp with the subject as context. Professional interest still opens its brief.
- `src/enterprise/Newsletter.tsx` (new), `src/App.tsx`, `public/sitemap.xml`, `index.html`: newsletter page, route, sitemap entry, site metadata.
- Docs: `commercial-operating-model.md`, `website-requirements.md`, `institutional-model.md`, `README.md`, `source-and-claims-register.md`, `AGENTS.md`.

## Not changed
Images, typography, colours, band compositions, story animation, locale and RTL handling, the brief workspace, the prospectus tabs and their dialogs, formation pages, admin, routes other than the new one.

## Checks run
See the results recorded at the end of this file.

### Results, 1 December 2026
- Tests: `bunx vitest run` — 22 files, 131 tests passed. New `src/test/direct-contact.test.tsx` covers the WhatsApp opening lines, customer versus professional/founding actions, header order, home headline and actions, contact order, the How We Work opening, Urdu opening line, and the newsletter route, status labels and mailto.
- Build and typecheck: preview build entry `build OK`.
- Browser, 1280 and 390 wide, English and Urdu: home, contact, newsletter, How We Work, Our Work and Founding Plans load with no page errors and no horizontal overflow. Home primary action carries the `wa.me/923091617191?text=` link. A home photo opens its story, the story action is the WhatsApp link, Escape closes it. `/contact?intent=founding` lands on the brief.

### Not verified
- Photographs do not load in the test browser (hosted asset limitation), so band and masthead compositions with images were not seen in this pass; no image, crop or layout rule for them was changed.
- 320-wide layouts and the Urdu story dialogs were not re-inspected.
- Urdu copy is agent-written and has not had native review.
- The WhatsApp, email and phone links were checked as links; no message was sent.
- How We Work's three spreads below the new opening remain English only, as before.
