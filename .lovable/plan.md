# Rebuild the home page from the mockup

Build the home page to match the supplied mockup, using the seven supplied photographs. Replace the current home layout. The other pages stay as they are.

## What the page will contain

1. **Header** on a dark background: Dignitas wordmark, menu (Undertakings, Industries, Partnerships, About, Contact), search icon, EN / اردو switch, gold "Begin an Enquiry" button.
2. **Opening spread**: full-width salon photograph (hair being cut). Small gold label "Commercial undertakings", large serif headline "Where opportunity meets capability", one short paragraph, a gold "Explore Undertakings" button and an outlined "Discuss an Opportunity" button.
3. **Two-part band** split on a diagonal:
   - Left, dark: scissors on stone. "Market before factory — A requirement without a source", text, "See an Example".
   - Right, ivory: bottles with magnolia and drawing. "Capability before market — A capability without a market", text, "See an Example".
4. **Current Undertakings**: heading and line on the left, "View All Undertakings" link, then four photo tiles with title, one line and an arrow: Salon Growth Programme (portrait), Surgical Instruments (scissor set), Professional Beauty (amber bottles), Creative Production (studio light).
5. Existing footer.

No disclaimer captions on the page. Copy follows the mockup word for word.

## Behaviour

- Buttons and tiles go to existing pages: enquiry buttons to the contact page with the matching purpose; "See an Example" to the relevant industry section; tiles to their folio or programme.
- Subtle motion: slow image zoom on hover, fade-in on scroll, off when the visitor prefers reduced motion.
- Phone (390px): menu collapses, headline stacks over the photo, diagonal band becomes two stacked panels, tiles become a horizontal swipe row.
- Urdu: all home text in Urdu when switched, layout mirrored.

## Technical details

- Upload the seven photos with lovable-assets into `src/assets/home/`, register each in `src/enterprise/assets.ts`.
- Rewrite `src/enterprise/Home.tsx`; new `src/enterprise/home.css`. Header styling updated in `Shell.tsx` to match (dark bar, gold button). Fonts: Cormorant Garamond headings already loaded.
- Update home tests that look for removed sections; keep route, form and Shopify tests.
- Check at 390 and 1280 in English and Urdu with screenshots, then commit.
