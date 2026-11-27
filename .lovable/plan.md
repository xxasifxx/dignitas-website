# Undertakings page: match the reference composition

## What the reference does
- Five full-width bands stacked edge to edge, no gaps, no boxes. Each band is one strip of about 5:1 on desktop.
- Inside each band, photos are cut into slanted panels. Thin ivory seam lines run between panels.
- Text sits on a solid surface (ivory or deep burgundy) that is also slanted. On ivory bands the surface fades into the first photo instead of ending at a hard edge.
- Bands alternate: text left (factory, buyer, photography), text centre (salon).

## Band by band
1. **Masthead** (dark). Dress-form photo fills the band, dark gradient from the left, kicker with a long gold rule, large italic serif title, short dek.
2. **Factory** (ivory). Text left, fading into the sewing photo. Then a slanted jacket-drawing panel, then the blazer at the right edge.
3. **Salon** (burgundy centre). The haircut photo fills the left 45 percent. A burgundy slanted panel holds the text. On the right, bottles and shears sit side by side in slanted panels, and the tablet is a narrow slanted strip below them.
4. **Buyer** (ivory). Text left, then the State House photo, then the RFP document as a tilted panel overlapping it. At the right edge an ivory column holds the four steps, each with a line icon (list, gears, layers, chart) and a rule between them.
5. **Photography** (dark). Text left over the bridal photo, which fills about half the band. Then the cinema-camera panel, then a stack of three on the right: drone, lighting, editing workstation.

## Copy and links
- Keep the current wording, which avoids overclaiming. Tighten each paragraph to the reference's length, about 30 words.
- Link labels follow the reference: Read the full study, Explore the opportunity, Read the case, Explore the undertaking. Until the story views exist, each one opens the matching enquiry.
- The fourth buyer step stays "Path to a bid" because the contract was not won.

## Phones
- These need their own layout, not the desktop bands shrunk. Each band becomes: the lead photo at full width with a slanted lower edge, the text on its surface, then the remaining photos in one row with slanted seams. The salon tablet and the photography stack go in a final short row.
- The buyer steps become a two-by-two grid of icons and labels.
- No empty cells, and no sideways scrolling at 320 or 390 pixels.

## Checks
- Screenshots at 1280 and 390, compared side by side with the reference.
- The Urdu view at 390, right to left.
- The existing 65 tests pass.

## Technical details
- Rewrite `Undertakings.tsx` and `undertakings.css`. Each band is a CSS grid with tuned column fractions and fixed `aspect-ratio`/`min-height`. Panels use `clip-path: polygon()`, with negative margins for overlap. Seams are a pseudo-element or a `drop-shadow` line. The ivory fade is a `linear-gradient` mask on the first photo.
- Use semantic colour tokens, with burgundy, ivory and midnight added to `index.css` if they are missing.
- Icons from lucide: ClipboardList, Cog, Layers, BarChart3.
- For RTL, mirror the panels with logical properties and a flipped clip-path set under `[dir=rtl]`.
- No new images, routes or data.
