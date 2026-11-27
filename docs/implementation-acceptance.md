# Parent website — first review acceptance

26 November 2026. Implemented in the main working repository on top of `b9e535f`, not a remix. This records a review preview, not publication or founder acceptance. The previously published site remains unchanged.

## Delivered scope
The public parent site presents founder-led formation, rather than a finished institution or transaction intermediary. Seven routes are active: home, enterprise, prospectus, programmes, participate, founding and contact. The prospectus contains twelve authored sections covering the executive thesis, founder trajectory, alternatives and economics, Sialkot, anonymous casework, specification, RFI formation, professional responsibility, capital categories, technology and the immediate formation objectives. Existing imagery is explicitly conceptual; no new imagery or operational proof is invented.

The eight December work packages appear as tentative formation priorities. There is no RFI submission, tender, job application, investment solicitation, share offer or guaranteed return. Six local enquiry purposes lead directly to the same interface with purpose-specific information: requirements, capabilities, opportunities, professional interest, leadership interest and private founding conversation.

The form validates information and consent, provides review and editing, then copies/downloads a structured brief or opens a user-initiated draft using existing public email/WhatsApp details. It makes no automatic send or persistence claim. No confidential attachment upload or credential input is present. Reloading loses the draft.

## Route dispositions
| Family | Result |
|---|---|
| `/`, `/enterprise`, `/prospectus`, `/programmes`, `/participate`, `/founding`, `/contact` | Current public pages and sitemap entries |
| `/about` | Redirect to `/enterprise`, matching institutional intent |
| `/inquire`, `/custom` | Redirect directly to requirement brief |
| Historical `/prospectus/:chapter` entries with a matching subject | Redirect to the matching manuscript anchor, without old role-dependent claims |
| `/prospectus/allocation` and other unmatched chapters | Archived/unavailable, noindex |
| Services, solutions, bundles, scope, offers and pathways | Archived/unavailable, noindex; no catalogue parity |
| Store, shop, product, template, manufacturer/NFC and brand paths | Archived/unavailable, noindex; no substitute store or passport service |
| Get-customers, network, clearing/infrastructure, export, ventures, Pakistan and legacy role paths | Archived/unavailable, noindex |
| `/admin` | Existing password guard retained; lazy-loaded separately, not indexed |
| Unknown paths | Clear unavailable/not-found view with useful current navigation, noindex |

The exact disposition matcher is `src/enterprise/routes.ts`. This static SPA does not issue server-side 301/410 responses; client redirects/noindex are not a substitute for future hosting-level status configuration. No external satellite website or domain routing was changed.

## Shopify and data safeguards
The public router no longer imports cart sync, storefront code, checkout, manufacturer portals or historical public pages. Administration no longer imports the storefront client or fetches remote products; its unused storefront query was removed. Historical source and link fields remain inert and available in git. Authentication and reviewer backend behaviour were not rewritten.

No production data or schema was written, deleted or migrated. No product/customer/order export, account disconnection, billing change, credential revocation or external communication occurred. Account inventory and obligation export remain separately authorised work. No invented installed passport/customer base was used to preserve legacy routes.

## Changed files
- Public experience: `src/enterprise/routes.ts`, `brief.ts`, `content.ts`, `Shell.tsx`, `Pages.tsx`, `Contact.tsx`, `site.css`.
- Entry and retirement: `src/App.tsx`, `src/main.tsx`, `src/index.css`, `src/pages/AdminDashboard.tsx`.
- Search surface: `index.html`, `scripts/generate-sitemap.ts`, `public/sitemap.xml`. Existing generator retained; no inferred `lastmod`.
- Regression tests: `src/test/example.test.ts`, `src/test/practices.test.ts`, `src/test/public-surface.test.tsx`.
- Development-only testing peer: `package.json`, `bun.lock` (`@testing-library/dom`). No new runtime package.
- Governing implementation notes: `AGENTS.md`, `README.md`, `roadmap.md`, `docs/README.md`, `docs/website-requirements.md`, `docs/technical-redevelopment.md`, `docs/source-and-claims-register.md`, this document.

## Checks actually performed
| Check | Actual outcome |
|---|---|
| `bun run test` | **39 tests passed across 3 files**. Route dispositions, all intent-specific validation rules, explicit consent, encoded brief handoffs, field exclusion, form review/edit controls, import isolation, prohibited claims and exact sitemap entries. Two non-failing React Router future warnings. |
| Automatic preview build/typecheck log | Latest relevant entry `2026-11-26T19:03:06Z`: **build OK**. Earlier missing test-library peer errors resolved by installing its required development peer. No separate manual production build was run because the environment performs builds automatically. |
| Browser: 1440×1100 and 390×844, reduced motion | All seven pages opened; one main and H1, a single self-referencing canonical, no horizontal overflow, images decoded, internal main links confined to current routes. Screenshots inspected for home, prospectus, contact and founding. |
| Browser: six intents at both sizes | All 12 flows rejected missing consent, then reviewed with heading focus, copied and downloaded identical structured briefs, opened handoff choices and returned to edit without losing data. Messages were not sent. |
| Browser: phone navigation | Menu opens, follows Programmes and closes. |
| Browser: legacy paths/admin | Store, old guarantee, manufacturer, allocation and network paths expose noindex unavailable views. Admin opens its existing password screen. No credentials entered or authenticated mutation exercised. |
| Browser console/network | No page errors; no Shopify request or POST/PUT/PATCH/DELETE observed through tested journeys. |
| Served compiled public JavaScript | 18 unique Vite source modules inspected: no `myshopify.com`, `storefrontApiRequest`, `useCartSync` or `CartSyncWrapper` matches. This is served-preview inspection, not a production `dist` audit. |
| Prospectus anchor | `#formation` opens the programme-versus-inquiry section; section screenshot inspected. |

The source exclusions are targeted assertions, not proof that every possible claim has been independently substantiated. Founder review remains necessary. Keyboard labels, error focus, review focus, skip link, semantic table and mobile menu controls are implemented; no claim of a full WCAG audit is made.

## Remaining gates and limits
1. Founder editorial/design acceptance, including original evidence permissions and native Urdu review. Only supplied summaries and current repository sources were read; private originals were not independently inspected.
2. Separate publishing approval. The live site does not acquire these changes by waiting.
3. Purpose-specific receiving records or evaluated ERP, server-side validation, consent/retention policy, reviewer authority and authenticated receipt/readback tests before claiming stored submissions. None is implemented or authorised here.
4. Real email/WhatsApp delivery was deliberately not exercised. Draft URLs use existing public contacts; current ownership/deliverability is not independently verified.
5. Shopify account inventory/export and any disconnection/billing action require separate approval. Runtime retirement does not assert that there are no external obligations.
6. Accurate per-page social previews and server-level archive statuses are not proved by this client-rendered site. Static social fallback is accurate at the institutional level; per-page head tags update in the browser.
7. Authenticated admin workflow was not tested; its guard was preserved and checked signed-out only. No production bundle `dist` audit, full accessibility audit or all-device/browser certification is claimed.

These are explicit boundaries, not tasks running after this turn.

## Iteration 2 — editorial atlas (27 Nov 2026)

Built on `4c58e7c`. Not published.

**Decisions**
- Home leads with "Business begins with an undertaking." and three direct purposes in the first viewport: Buy (requirement), Build (opportunity or capability), Establish (founding). Each opens a working brief in place; drafts are kept separately per purpose. Header navigation goes straight to those briefs.
- The agreement is a typeset illustrative heads-of-terms document placed on a table scene. The same element expands into a dialog (FLIP motion) with readable clauses for parties, scope, acceptance, payment milestones and responsibility, switchable between direct discovery and managed engagement. It states that it is not an executed contract and implies no escrow or guarantee.
- "Business in both directions" reverses emphasis and argument between Pakistan → international markets and International → Pakistan.
- Five illustrative folios (creative production, textiles and sportswear, medical support, specialist goods, commerce and systems) recompose around the selected photograph, show both directions and the evidence required before commitment, and carry an in-context Buy/Build brief. The belt sequence appears in medical support as a conceptual case.
- Prospectus gains two explainers: contract topology (direct vs managed) and a simulated pre-feasibility dossier with a non-compensatory gate (any adverse = STOP, any unverified = HOLD, all accepted = eligible for separate authorised review only).
- English/Urdu switch persists across public routes for the session (`sessionStorage`), sets `lang`/`dir`, uses Nastaliq/Naskh fonts and logical CSS properties, and never uppercases Urdu.
- Type direction: Cormorant Garamond display, Inter utility; ivory/petrol/ink/gold tokens.

**Asset provenance** — register in `src/enterprise/assets.ts`. Every image shown is an AI-generated illustration already in the repository and is captioned as such. Gaps: no photographed Dignitas work, premises or Sialkot producers with publication permission; the boardroom scene shows generated people and should be replaced by a commissioned or permissioned photograph before publication.

**Translation gaps** — Home, navigation, footer, briefs on Home, folios, trade, agreement and both explainers are fully bilingual. Enterprise, Prospectus, Programmes, Participate and Contact show an authored Urdu summary; their full long-form text and form validation messages remain English. Native Urdu editorial review has not been done.

**Checks run**
- Vitest: 4 files, 50 tests passed (new `src/test/atlas.test.tsx`: direction reversal, folio open/Escape/focus restore and same image, agreement dialog open/mode/Escape/focus restore, separate drafts, not-sent handoff with no fetch, locale persistence + RTL across routes, gate STOP/HOLD/REVIEW, confirmed contacts only, no legacy claims or Shopify/network writes in `src/enterprise`).
- Typecheck clean.
- Playwright at 1280, 390 and 320 wide: opening, desk, agreement closed/open, trade both directions, folio grid and open folio, Urdu home and dossier, prospectus topology; header "Build" link from /prospectus lands on the Build brief with focus; no horizontal overflow at 320. Console showed only pre-existing dev-wrapper ref warnings.
- Not checked: real screen-reader pass, Safari/iOS, slow-device motion performance.

## Iteration 3 — brief workspace, Urdu journey, case treatments (27 Nov 2026)

Built on `9fc20d5`. Not published.

**Decisions**
- One brief workspace (`src/enterprise/Workspace.tsx`) serves Home, each folio and `/contact?intent=…`. Buy, Build and Establish are display groups. All six intents are selectable at once: Build holds opportunity and capability; Establish holds professional, leadership and founding.
- Drafts live in memory in a store in the public shell, keyed by scope and intent. Each draft carries a version. Review stores a snapshot tied to that version; any edit on any surface returns it to compose, so a stale brief cannot be handed off.
- A folio never relabels an existing brief. If a general brief exists for the purpose, the visitor chooses to continue it (context is added only on an explicit click) or to start a separate brief for that folio.
- `INTENT_FIELDS` in `brief.ts` is the single map of fields per intent. The form, the plain-text brief and the optional JSON file all read it. Timing for opportunity and capability is now exported.
- Optional JSON file `dignitas.brief/1` (state `prepared`, consent purpose/text version, `acceptedAt` captured when the box is ticked). It is not a database record, receipt or verified status. No import UI.
- The pre-feasibility gate fails closed: missing, unknown or invalid findings give HOLD; any adverse finding gives STOP. Its result is marked as illustrative, not an authorisation.
- Case treatments: creative production (contact sheet showing scope and acceptance, direct vs managed responsibility); commerce and systems (anonymous salon: performed work vs conditional undertakings not commenced); medical support (requirement stages, no sample, order or manufacturer); Programmes W04 (contracted / shared / owned capacity, no figures, links only to a capability enquiry).
- Enquiry operations: W05 evaluates existing open-source ERP as the future system for handling enquiries. The website keeps no shadow CRM.

**Translation** — the brief journey is fully bilingual: labels, help text, validation messages, stage headings, handoff buttons and the brief itself. Contact page is bilingual. Typed text uses `dir="auto"`; email fields are LTR; the brief preview uses plain-text bidi per line. Long-form Enterprise, Prospectus, Programmes and Participate text stays English with Urdu summaries. Native Urdu review still pending.

**Checks run**
- Vitest: 5 files, 63 tests passed. New `src/test/brief-workspace.test.tsx` covers: review on Home then edit from a folio with no stale review; explicit context choice; separate contextual draft not touching the general one; all six intents and their required fields; direct contact links per intent; all entered fields in text and JSON; cross-intent fields omitted; Urdu labels/errors with RTL and LTR email; no personal data in storage; gate fail-closed; no network/storage writes; no automatic handoff.
- Earlier tests kept; three assertions updated to the new controls (capability radio instead of a select, summary label, Urdu brief text).
- Typecheck clean.
- Playwright at 1280, 390 and 320 wide: Buy brief filled and reviewed with focus on the review heading; folio choice prompt; Urdu leadership brief on Contact with Urdu validation; Programmes W04 table in Urdu. No page errors and no horizontal page overflow. The W04 table scrolls sideways on phones by design.
- Not checked: screen reader, Safari/iOS, actual email/WhatsApp app opening.
