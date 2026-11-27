# Undertakings page: exact layout, sharp photos, story views

The work runs in three stages, in order. Each stage ends with a side-by-side comparison against the reference before the next one starts.

## Stage 1. Photo quality (before any layout)
Thirteen of the 15 photos are small crops (about 380 to 765 pixels wide). A full-width band needs about 2,400 pixels. Only the new sewing and State House photos (1,672 wide) are close.
1. **Best option:** you send the full-size originals the crops came from. I'll ask for these in one message, listed by name.
2. **Fallback, for any you don't have:** AI upscale each photo to about 2x without changing its content. That means no new objects, the same colours and the same text on the RFP document. Where a crop is too tight for its panel, extend the edges (outpaint). This applies to the masthead, the haircut strip and the tablet.
3. I'll check each result next to its source before using it. I'll reject any that changed the subject, a face or the printed text.
4. Each finished photo replaces its current file under the same name, so the page picks it up automatically.

## Stage 2. Exact layout
Measured from the reference (1,199 by 1,312 pixels), the page is five bands edge to edge with no gaps:

```text
masthead     y 0-300     dark, header sits over it
factory      y 300-552   ivory text | sewing | slanted drawing | blazer
salon        y 552-805   haircut | burgundy slanted text | bottles + shears, tablet strip below
buyer        y 805-1045  ivory text | State House | tilted RFP sheet | steps column with icons
photography  y 1045-1312 text over bridal | camera panel | drone / lighting / workstation stack
```

- Every panel edge is recorded as a percentage of its band, taken from the reference. This covers the slanted seams, the overlaps and the thin ivory seam lines. Bands keep the reference proportions (about 4.75 to 1) on desktop.
- The ivory text surfaces fade into the photo next to them. The salon and photography text sit on solid burgundy or dark surfaces, as in the reference.
- Type matches the reference: kicker with a long gold rule, large italic serif headline in two lines, a short paragraph of about 30 words, and an underlined link with an arrow.
- The buyer steps column uses four line icons with rules between them.
- **Header:** on this page it sits over the masthead with no background, and Begin an enquiry becomes the gold button shown. The menu keeps its current pages. The reference's Industries and Partnerships menus and search are not added, because nothing is behind them yet.
- **Check:** the reference is laid over a 1,199-pixel screenshot at 50 percent opacity. Seams and text blocks must line up within a few pixels, band by band.

### Phones (separate composition)
- Masthead: photo on top, title below on the dark surface.
- Each band: the lead photo at full width with one slanted lower edge, then the text, then the remaining photos in one row with slanted seams between them. Photography ends with its three-photo stack as a single row.
- The buyer steps become a two-by-two grid.
- **Check:** screenshots at 320, 390 and 768, in English and Urdu (right to left, with the panels mirrored). No sideways scrolling and no empty cells.

## Stage 3. Story views
- Selecting any photo or the band's link opens that band's story. The photo grows from where it sat into a full-screen view, the same behaviour as the homepage stories.
- Each story contains:
  - the selected photo plus the band's other photos as a small strip
  - the argument, in a few short paragraphs
  - a short facts list that keeps what was done separate from what is proposed
  - one link to the matching enquiry
- Story wording comes only from the current page text and the project docs:
  - **Factory:** a proposed pre-feasibility study.
  - **Salon:** the acquisition and website work that was done, then the questions that are still open.
  - **New Jersey:** a public tender used as a precedent, with the 23 bill-audit checks. "Path to a bid" stays, because nothing was awarded.
  - **Photography:** an operating development, described as something being developed.
- The links read Read the full study, Explore the opportunity, Read the case and Explore the undertaking, as in the reference. They open the story, not the form.
- Accessibility: each photo is a button. Escape closes the story and focus returns to the photo. Reduced-motion settings skip the grow animation. On phones the story opens as a full-screen page with a close button at the top.

## Technical details
- Stage 1 uses `lovable image generate --image <src>` for edits. Outputs go to `/tmp`, then `lovable-assets create` overwrites the existing pointers in `src/assets/und/`. The `ar` values are updated to match.
- Stage 2 rewrites `Undertakings.tsx` and `undertakings.css`. Each band is a positioned container with `aspect-ratio`. Panels are absolutely placed with `clip-path: polygon()` in percentages, seams are an ivory `drop-shadow`/outline layer, and the ivory fade is a `mask-image` gradient. RTL uses a mirrored polygon set under `[dir=rtl]`. The header gets an `overlay` variant used only by this route. The phone layout is a separate `@media` block replacing the three stacked ones.
- Stage 3 moves `StoryView` out of `Home.tsx` into a shared component, and adds four Undertakings entries to `stories.ts`. Every image stays registered in `assets.ts`.
- Tests: add a test that each band's link and photo opens the right story and that Escape returns focus. The existing 65 tests keep passing.
