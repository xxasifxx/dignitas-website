> **Superseded — historical record (26 Nov 2026).** This document reflects an earlier model and does not govern current work. Where it conflicts, follow [AGENTS.md](../../AGENTS.md) and the canonical docs listed in [docs/README.md](../../docs/README.md). Disposition: [docs/source-and-claims-register.md](../../docs/source-and-claims-register.md).

# Visual reset: from word soup to a readable firm

The screenshots confirm the problem. Every page is dark grey text on dark grey, six identical boxes with thirty equal-weight bullets, and the only calls to action are small gold links that look like footnotes. Nothing is bigger, brighter, or first. On a phone the homepage is four straight paragraphs before anything happens.

The fix is a design system with rules, applied to the pages people actually land on. Chosen direction: **Numbered ledger** — a hairline grid, big numbers, short summaries, and one clear button per screen.

## Locked look

- Colours: charcoal base `#0D0D0D`, panels `#141414`, gold `#C9A54A`, cream text `#F2E6C8`. No new colours.
- Type: Instrument Serif for headings, Work Sans for everything else.
- Structure: split view — a fixed panel on one side, the detail scrolling on the other.
- Rules applied everywhere: one heading per screen, max three lines of body text before a break, one primary button, everything else a quiet link.

## What changes, page by page

**Homepage**
- Hero: headline cut to one line, one sentence beneath it, one gold button ("Get customers") plus one quiet link. The photo behind it gets brighter and is cropped so you can see the factory.
- The paragraph about State Bank rules becomes three short stat blocks with numbers, not prose.
- "Choose your situation" chips get bigger touch targets and sit directly under the hero, so the first choice happens above the fold.
- The seven ladder rows stay but lose their bullet lists — each keeps a number, a heading, one sentence, and a link.

**Practices page (the six-box dump)**
- Becomes the numbered ledger: a hairline grid, each practice showing `01`–`06` in large gold serif, its name, one sentence, and at most three short items in small caps.
- Long deliverable lists move behind a "See everything included" toggle instead of being printed on the card.
- A fixed left panel lists all six so you can jump between them without scrolling back.

**Each practice page**
- Same treatment: a sticky summary panel (what it is, who it's for, price from, one button) with grouped detail scrolling alongside.
- Deliverables grouped under three or four plain headings rather than one long list.

**Get customers page**
- The guarantee becomes a numbered five-point block, visually the loudest thing on the page. Prerequisites become two small cards. One button.

**Mobile**
- Larger base text, more space between blocks, buttons at thumb height, and the split view stacking with the summary panel collapsing to a sticky bar at the bottom.

## Technical notes

- Update `src/index.css` and `tailwind.config.ts` with the locked tokens: swap the Playfair/Inter import for Instrument Serif + Work Sans, add surface/hairline/number-ghost tokens, and add spacing and type scale utilities so sections stop hand-rolling sizes.
- New shared components: `PracticeLedger` (the numbered hairline grid), `SplitPanel` (sticky side panel + scrolling detail), `StatRow`, and `SectionRule` (the left-bar section header). Reused across `SolutionsIndex`, `PracticeLanding`, `BundleLanding`, `GetCustomers`, and `Index`.
- Content stays in `src/data/*` untouched — deliverables are read and truncated for display, with the full list behind a disclosure. No services added, removed, or renamed.
- Homepage ladder keeps its existing analytics calls and structured data; only markup and classes change.
- No backend changes.
