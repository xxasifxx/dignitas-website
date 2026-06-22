# Home page redo: 6-situation zig-zag SPA that proves range

## The shift in framing
Previous version put 3 situation cards as a "pick what fits you" menu — redundant with the wizard. New version uses **all 6 situations as a marketing zig-zag** down the page. They are not a chooser. They are a **scrolling argument** that says: *we do everything from the smallest setup to full end-to-end management of your global brand.*

Order matters — it's a capability ladder, lightest to heaviest:

```
1. credibility      (left)   — "look legitimate online"           [the smallest possible engagement]
2. expo             (right)  — "win the next buyer meeting"
3. eu-customs       (left)   — "clear EU customs"
4. us-now           (right)  — "sell into the US this quarter"     [we become your seller-of-record]
5. own-brand        (left)   — "launch your own brand abroad"      [we build the whole company]
6. already-selling  (right)  — "grow what's already selling"       [we run it forever]
```

The story the page tells without saying it: *whichever rung of the ladder you're on, we step in there and we can carry you all the way up.*

## Full section order

```
1. Hero                                    → primary CTA: Find your fit (wizard)
2. Macro moment strip                      (SBP / WeBOC — keep as-is)
3. "From a Google listing to a global brand"  — section intro (1 line)
4. Situation 1  — left image / right copy
5. Situation 2  — right image / left copy
6. Situation 3  — left image / right copy
7. Situation 4  — right image / left copy
8. Situation 5  — left image / right copy
9. Situation 6  — right image / left copy
10. Proof of pipeline                      (Dignitas · DPP · Made-to-order — keep)
11. Final CTA                              (Inquire / WhatsApp — keep)
```

Removed: standalone "Pick the page that matches what you're trying to do" grid, and the "Not sure which route fits?" quiz nudge. Both were redundant CTAs to the wizard.

## How each zig-zag row looks

Each row is a full-width band with a two-column grid on md+, stacked on mobile. Image always appears above copy on mobile (regardless of left/right desktop alignment).

Per row:
- **Eyebrow** — `s.eyebrow` (e.g. "For Sialkot factories with no foreign sales yet")
- **Headline** — `s.h1` in `font-serif`, gold-gradient on a key phrase
- **Sub** — `s.sub`
- **3-bullet outcomes** — `s.outcomes` rendered as checkmark list (uses existing `ShieldCheck` / `Check` icon)
- **Two links, no big CTA buttons**:
  - "See the full breakdown →" → `/bundles/${s.slug}`
  - "Or start here in the wizard →" → `/find-your-fit?situation=${s.id}`
  
  These read as quiet, in-flow links — not duplicate primary CTAs.
- **Image** — see imagery section below
- A faint numeric marker ("01" … "06") in a corner of each row to reinforce the ladder feeling.

The first and last rows get a thin "rung" label above the eyebrow: row 1 reads *"Start here →"*, row 6 reads *"…all the way to here."* — making the ladder explicit without spelling out the whole metaphor.

## Imagery

Six situations, only two existing assets (`heroFactoryImg`, `craftsmanImg`). Two options:

- **A (recommended for first pass):** Use a stylized abstract treatment per row — a large numeric "01"–"06" inside a gold-bordered frame, with the eyebrow rendered as a vertical caption. No new image generation in this pass. Looks intentional, ships fast, all-token styling.
- **B:** Generate 4 new hero images (one per missing situation). Heavier; punt unless requested.

Default to **A**. If user wants B, that's a follow-up turn.

## Files

- **Edit** `src/pages/Index.tsx` — replace the existing situation-grid section and quiz-nudge section with the 6-row zig-zag. Keep hero, macro strip, proof, final CTA.
- **No edits** to `src/data/situations.ts` (data already has everything we need: `eyebrow`, `h1`, `sub`, `outcomes`, `slug`, `id`).
- **No edits** to `BundleLanding`, `Bundles`, `FindYourFit`, header, footer, routes.

## Design rules (carried from existing tokens)
- Backgrounds alternate `bg-background` / `bg-card/40` between rows for visual rhythm.
- Headlines `font-serif`, gold-gradient accents via existing `text-gold-gradient` class.
- No new colors, no new fonts, no new image files (under option A).
- Animate each row in on scroll with the existing `fadeUp` variant.

## Verification
- `/` renders hero → macro → 6 zig-zag rows alternating left/right on md+ → proof → CTA.
- Row 1 image-left, row 2 image-right, … row 6 image-right.
- On mobile (390px): all rows stack image-above-copy, single column, readable.
- Each row's "See the full breakdown" link lands on the correct `/bundles/:slug`.
- Each row's "Or start here in the wizard" link lands on `/find-your-fit?situation=<id>` and the wizard prefills correctly (already fixed in the prior turn).
- No console errors; no broken imports after removing `FEATURED_SITUATIONS`.

## Out of scope
- New imagery generation (option B above)
- Wizard internals
- Bundle landing page copy
- Header/footer
