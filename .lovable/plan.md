# Rebuild the home page from the mockup

Build the home page to the mockup's visual composition with the seven supplied photographs. The diagonal spread, photographic scale, serif typography and dark/ivory contrast are kept exactly. Other pages stay as they are.

## Sections

1. **Header**, dark: Dignitas wordmark, menu (Undertakings, Industries, Partnerships, About, Contact), search icon, EN / اردو, gold "Begin an Enquiry".
2. **Opening spread**: full-width salon photograph. Gold label, large serif headline "Where opportunity meets capability", short paragraph, gold "Explore" button and outlined "Discuss an Opportunity" button.
3. **Diagonal band**:
   - Left, dark, single scissors on stone: "Market before factory — A requirement without a source".
   - Right, ivory, bottles with drawing: "Capability before market — A capability without a market".
4. **Commercial Possibilities** (not "Current Undertakings"): four photo tiles.
   - Salon Growth — work already done (founder's acquisition and website work for an anonymous salon), stated in its story as performed work.
   - Cosmetology Instruments (not surgical) — a possibility.
   - Professional Beauty — a possibility.
   - Creative Production — a possibility.
   Actual vs prospective is told in each tile's own short line and story, not by warning captions.
5. Existing footer.

Copy is rewritten in the mockup's voice, not copied verbatim. No disclaimer captions.

## Interaction

- Selecting any photograph (opening image, either half of the diagonal band, any tile) expands it in place into its editorial story: the image grows to a full spread, with the argument, what exists now, what would have to be true, and one action (open the matching enquiry purpose).
- The expansion animates from the clicked image's own position. Close returns it to its place. Keyboard: Enter opens, Escape closes, focus moves in and back.
- No generic hover zoom or scroll fades. Reduced-motion visitors get an instant change.

## Phone as its own composition

- Opening: tall portrait crop of the salon photograph with the headline set low over it.
- Diagonal band kept as a diagonal: the two halves split top/bottom on a slanted line, each image cropped to its subject, so the contrast between them still reads.
- Possibilities: a horizontal row of tall cards that snap, one and a bit visible.
- Stories open full-screen.
- Urdu: all home text translated, layout mirrored.

## Technical details

- Upload the seven photos with lovable-assets into `src/assets/home/`; register each in `src/enterprise/assets.ts`.
- Rewrite `src/enterprise/Home.tsx`, new `src/enterprise/home.css`, header styling in `Shell.tsx`. Shared-element expansion via measured position (FLIP) with CSS transforms; no new library.
- Update home tests for removed sections; add tests: story opens/closes with keyboard, no "Current Undertakings" or "Surgical" text. Keep route, form and Shopify tests.
- Screenshot 390 and 1280, English and Urdu, open and closed story; then commit and add this task to roadmap.md.
