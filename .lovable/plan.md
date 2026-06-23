## UX/IA audit — what the sweep actually surfaced

I drove Playwright through all 13 primary pages on both mobile (390×844) and desktop (1440×900), opened the mobile menu, and inspected every chrome surface. Issues below are ranked by harm to the four audiences you named (factory owner, foreign buyer, returning client, crawler). Each comes with 2–3 options + my recommendation — you pick before I build.

---

### 1. Header nav vocabulary is incoherent

Today: `Find your fit | Services | Bundles | Dignitas | About | [Contact]`. Four discovery surfaces compete and "Dignitas" reads as the company name, not "the showcase storefront." Foreign buyers can't tell what's a tool, what's a catalog, what's a portfolio.

- **A. Outcome-led nav** — `Start here (wizard) | What we do (services) | Packages (bundles) | Work (Dignitas + Made-to-Order) | About`. Groups the two portfolio surfaces under one label, makes the wizard the obvious entry point.
- **B. Audience-led nav** — `For factories | For brands/buyers | Packages | About`. Front-loads who each path is for; demotes the catalog to a sub-page.
- **C. Minimal nav** — `Wizard | Services | Bundles | About` + a persistent right-side `WhatsApp` chip alongside `Contact`. Cuts the Dignitas item entirely; the showcase becomes a section on the home page instead of a top-level route.

**Recommend A.** Lowest disruption, fixes the "Dignitas" confusion, gives the wizard the prominence it earns.

---

### 2. Footer is a sitemap masquerading as branding (your "rails" complaint)

Today: two columns of mixed links, "Find your fit (wizard)" listed twice, three dead "rail" labels, no legal/trust block, no social proof, no address. Buyers doing due diligence bounce off a footer that says nothing they can verify.

- **A. Three-column trust footer** — Brand+blurb / **Explore** (Services, Bundles, Wizard, Showcase, Made-to-Order) / **Company** (About, Contact, WhatsApp, LinkedIn) / **Legal & entities** (PK + USA legal names, trademark notice, Privacy, Terms, address). Drops the rail labels; surfaces the two-entity structure as a credibility asset.
- **B. Two-column lean footer** — Brand+blurb on the left, a single column of essentials on the right (Services, Bundles, Wizard, About, Contact, WhatsApp, Privacy). Anything else lives on the About page.
- **C. Editorial mega-footer** — Four columns where each bundle's friendly label gets its own link, plus a "Why us" mini-blurb above the columns. Heavier, better for SEO internal linking.

**Recommend A.** Trust block addresses the buyer audience; SEO crawler still gets primary internal links; no duplicate wizard entries.

---

### 3. Three competing discovery surfaces, no "start here"

`/services` (60+ atomic) vs `/bundles` (6 curated) vs `/find-your-fit` (wizard) all link sideways to each other with no precedence. New visitors don't know where to begin.

- **A. Wizard-first IA** — Home + nav promote the wizard as the default entry. `/bundles` and `/services` become "browse modes" for users who already know what they want. Add a one-line "Not sure? Try the wizard →" banner on both list pages.
- **B. Bundles-first IA** — Promote the 6 bundles as the front door; demote the wizard to "Don't see your situation? Build a custom stack." Atomic services become an expandable detail on each bundle page.
- **C. Keep three peers, add a single chooser strip** — A persistent 3-card "How do you want to explore?" block at the top of each discovery page so the choice is always visible.

**Recommend A.** Matches the conversational tone of the brand; bundles still discoverable; reduces decision fatigue for the factory-owner audience.

---

### 4. "Contact us" has four front doors

`/contact` (form), `/inquire` (wizard-prefilled form), header `Contact` button, footer `WhatsApp`, plus per-page WhatsApp CTAs. Same intent, four URLs, no consistent label.

- **A. Merge `/inquire` into `/contact`** — Single page that reads the same query params. Header CTA stays "Contact." WhatsApp is a secondary button on that page + a persistent floating action button site-wide.
- **B. Keep both, rename for intent** — `/contact` → "General contact", `/inquire` → "Send me a proposal." Linked from different surfaces (wizard sends to `/inquire`, header sends to `/contact`).
- **C. Status quo + glossary fix** — Just align the labels everywhere ("Talk to us" on WhatsApp, "Send proposal" for `/inquire`, "Contact" for `/contact`) without merging.

**Recommend A.** Returning clients won't need to relearn; the prefilled-vs-blank distinction is invisible UX value.

---

### 5. Mobile menu has no active state and no WhatsApp

Active route on mobile uses `bg-primary/10` which reads as nothing on the dark theme. WhatsApp — the most-used buyer channel — is absent from the open menu.

- **A. Add gold underline + WhatsApp row** — Active item gets a 2px gold underline (matches desktop hover). Append a WhatsApp row with the green icon below the Contact CTA.
- **B. Full-screen menu redesign** — Replace the dropdown panel with a full-screen sheet, large tap targets, sectioned by Explore / Company / Talk to us.

**Recommend A.** Tiny change, big legibility win; B is overkill given current item count.

---

### 6. Conversational wizard hides its live proposal on mobile

On 390px viewport the proposal sidebar drops below the question card with no indicator. Users finish the entire flow before realizing pricing was forming live.

- **A. Sticky "view proposal" pill** — Bottom-right floating pill on mobile only, shows running total + service count, taps to scroll/peek the proposal panel.
- **B. Inline proposal summary above each question** — One-line "Proposal so far: $X / N services" right under the chips strip.
- **C. Auto-open proposal as a bottom sheet on mobile** — A persistent collapsed drawer that the user can drag up.

**Recommend A.** Doesn't compete with the question for attention but makes the live-pricing promise visible.

---

### 7. Stale taxonomy still in copy + dead data

- Footer "Foundation/Sovereign/Fast-Track rail" → handled by issue 2.
- `service.bundles[]` field on 4 services in `src/data/catalog.ts` references deleted bundle slugs and has zero consumers — delete the field.
- "Rails that route US marketplace payouts" copy in `catalog.ts` line 837 + About page "run on the same rails" → reword to remove the abandoned metaphor.
- `Conversational.tsx`'s `chipPrefixFor` switch leaks internal IDs (`ob-marketplaces`, `cred-stack`) — move human labels onto the question definitions in `conversation-scripts.ts` and drop the switch.
- `/pathways/*` 301 redirects in `App.tsx` — keep (external SEO insurance) but add a one-line comment so the next reader doesn't delete them.

No options needed here — straight cleanup if you greenlight it.

---

### 8. Two "portfolio" surfaces buried (`/store`, `/custom`, `/pakistan`)

`/store` (Dignitas showcase), `/custom` (Made-to-Order), and `/pakistan` (Sialkot storefront) are only discoverable via the footer. The returning-client and brand-buyer audiences need them in nav.

- **A. Group under "Work" in header** (per option 1A) — Dropdown reveals Showcase / Made-to-Order / Sialkot storefront.
- **B. Promote `/store` only, demote the other two to About page** — Treats the showcase as the public-facing proof and the other two as deep links.
- **C. Status quo + Pakistan in footer** — Add `/pakistan` to the footer Company column, leave the rest.

**Recommend A** if you pick header option 1A; otherwise C.

---

### 9. CTA vocabulary varies per page

Same destination, four labels: "Find your fit" / "Skip ahead — open the wizard" / "Take the wizard" / "Open in advanced editor." Same for "Talk to us on WhatsApp" vs "WhatsApp us" vs footer raw phone.

- **A. Glossary pass** — Single string per intent, used everywhere: "Open the wizard" / "Message on WhatsApp" / "Send proposal." Pull from a small `src/data/ctas.ts` constants file so future drift is impossible.
- **B. Leave the variety** — Different voices on different pages can feel hand-written.

**Recommend A.** The factory-owner audience parses labels literally; consistency reads as trustworthy.

---

## How I'd sequence this

If you approve every item, build order minimizes rework:

1. Glossary (#9) + dead-data cleanup (#7) — foundation, no UI risk
2. Footer rebuild (#2) — uses the new glossary
3. Header nav (#1) + portfolio surfaces (#8) — coupled decision
4. IA precedence on discovery pages (#3)
5. Contact consolidation (#4)
6. Mobile menu (#5) + Conversational mobile proposal (#6)

## What I will NOT do without your go-ahead

- Touch page bodies beyond the chrome decisions you approve
- Redesign visual style (palette/type/motion) — that's a separate ask
- Restructure data models or routes you didn't approve
- Rewrite copy beyond the stale-metaphor sweep in #7

---

**Pick per issue** — reply with the letters (e.g. `1A, 2A, 3A, 4A, 5A, 6A, 7 yes, 8A, 9A`) and I'll build in the sequence above. Or tell me which items to drop entirely.