## What's broken on /bundles today

Looking at the page on mobile (390px) and desktop:

1. **Wall of 12 cards.** Three rails × four bundles, each card crammed with: tier chip, "Bundle N · Label" badge, savings chip, name, headline, price, à-la-carte strikethrough, "launch month included" line, "or 3× $X/mo 0% interest" line, hover arrow. Six pieces of metadata before the user has decided they care. On mobile they stack vertically into one endless column.
2. **Redundant comparison table.** Right below the 12 cards we render a 12-row "What's included" table that repeats Bundle / Rail / Best for / Investment — the same info the cards already showed, with worse scannability on mobile (horizontal scroll).
3. **No triage.** Every bundle has equal visual weight. Nothing tells a first-time visitor "start here" or which 2–3 are the most-requested. The wizard CTA is a thin outline button in the hero that's easy to skip.
4. **Rail intros are long.** 2–3 sentences of dense prose before you reach the cards of that rail. Combined with 12 cards, the scroll-to-first-decision is enormous.
5. **Tier color system fights the rail system.** Cards are grouped by rail but ringed/chipped by tier (essentials/beginner/enterprise/growth) — two overlapping taxonomies with no legend, so the colors read as noise.

## Plan: rebuild /bundles as a decision page, not a catalog dump

### A. Hero becomes a real decision prompt
- Keep eyebrow + H1, tighten subhead to one line.
- Promote the wizard from a thin outline link to a **primary gold CTA** ("Find my bundle in 4 questions") with a secondary ghost link ("Or browse all 12 below"). This is the actual right answer for most visitors and we should say so.
- Add 3 small "rail jump" pills under the CTAs (`Foundation` · `Sovereign` · `Fast-Track & Growth`) anchoring to each rail section, so the page has a built-in TOC on mobile.

### B. Rails get a featured + rest treatment
For each rail:
- Compact rail header: label + a single-sentence intro (current intros trimmed to ~20 words). Full intro moves to the rail's "featured" bundle card as a quote-style aside, or to a `<details>` "Why this rail" expander.
- **One featured bundle per rail** rendered as a wider, taller card (spans 2 cols on desktop, full-width on mobile) — the one we'd recommend most often. Shows headline, 3 bullet outcomes, price, savings, single CTA.
- **Remaining 3 bundles** in a slim card variant: name, one-line tagline, price, savings chip, arrow. No tier badge, no monthly split line, no "launch month included" line — those live on the detail page.

This collapses ~6 metadata lines per card down to ~2 for the non-featured bundles and uses size/density to triage attention.

### C. Kill the comparison table, replace with a compact "compare all" drawer
- Remove the always-rendered table.
- Replace with a single button: "Compare all 12 side-by-side" that opens a Sheet/Drawer containing the table. Power-users get it; everyone else stops scrolling sooner.

### D. Resolve the tier-vs-rail color clash
- Cards on /bundles drop the tier chip and tier-colored ring. Rail grouping carries the taxonomy.
- Tier label moves to the detail page where it can be explained.
- A subtle accent (primary border on featured, muted border on slim) replaces the four-color tier ring.

### E. Footer CTA simplification
- Replace the standalone "Start an inquiry" gold button with a two-up: "Take the wizard" (primary) + "Talk to us on WhatsApp" (ghost). Inquiry form is still reachable from header; it's not the right next step from a browsing state.

## Files to touch

- `src/pages/Bundles.tsx` — full layout rewrite per above
- `src/components/BundleCard.tsx` — add a `variant: "featured" | "slim" | "default"` prop; slim drops tier chip, monthly/split lines, à-la-carte strikethrough; featured adds 3-bullet outcomes slot
- `src/data/catalog.ts` — add an optional `featured?: boolean` flag on Bundle and mark one per rail; add optional `outcomes?: string[]` (3 short bullets) for featured cards. No pricing/lineup changes.
- Use existing `Sheet` from `@/components/ui/sheet` for the compare drawer — no new deps.

## Out of scope

- BundleDetail.tsx stays as-is (separate page, working well).
- No changes to bundle lineup, pricing, narratives, or wizard logic.
- No changes to /find-your-fit.

## Open question for you

Which bundle should be **featured** in each rail? My default picks based on the catalog would be:
- Foundation → `eu-dpp-launchpad` (broadest applicability)
- Sovereign → `lean-brand-tester` (entry point of the rail)
- Fast-Track & Growth → `dignitas-fast-track` (the namesake offer)

If you'd rather feature different ones, tell me and I'll swap before building.
