# Make the ladder rungs actually visual

## What's wrong now
Each of the 6 zig-zag rows currently shows a huge gold "01"–"06" inside an empty dark frame. That was the placeholder "option A" from the previous plan. On a real screen it reads as: half the page is empty boxes. The argument the page is trying to make — *look at all the different concrete things we do* — gets undercut by a column of identical voids.

## Fix: generate one real, situation-specific image per rung

Each rung gets a purpose-built visual that shows the **outcome of that rung** in something physical the eye can latch onto. Photographic, cinematic, on-brand (dark backdrop, gold accents, premium product-shot lighting). No fake UI mocks of competitor platforms, no fabricated logos or screenshots — concrete physical objects and environments only.

| # | Situation | Image direction |
|---|---|---|
| 01 | credibility — look legitimate online | An iPhone on a desk showing a clean Google business listing for a Sialkot factory; warm desk lamp, leather notebook, espresso cup. Tight, intimate. |
| 02 | expo — win the next buyer meeting | A trade-show booth at night after closing: branded backdrop, NFC business cards fanned on the counter, a tablet showing a digital catalog cover. |
| 03 | eu-customs — clear EU customs | A folded textile product on dark wood with an NFC hangtag visible, EU customs paperwork stack and a passport-style document beside it. |
| 04 | us-now — sell into the US this quarter | A brown shipping carton with US warehouse aisle bokeh behind it, "Dignitas" wordmark stencil on the box (allowed — our own brand), forklift silhouette. |
| 05 | own-brand — launch your own brand | A flat-lay brand kit: logo card, business card, leather product sample, brass keychain (representing "every login transferred"), all on dark slate. |
| 06 | already-selling — grow what's already selling | A laptop on a worktable angled away from camera, screen glow only (no readable UI), notebook with handwritten growth metrics, coffee, morning light. |

All six rendered with the same lighting language so the page reads as one series, not six stock photos. `imagegen` with `model: "standard"`, `1280x1600` (4:5, matches the current aspect frame), `.jpg`, dark moody palette to sit in the page's existing charcoal/gold system.

## Layout tweak per row

- Replace the giant-number frame with the new image, same `aspect-[4/5] md:aspect-square` slot, `object-cover`, `rounded-2xl border border-primary/30`.
- Keep the small "Rung 01 / 06" pill in the top-left corner of the image, over a subtle gradient scrim so it stays readable.
- Move the eyebrow chip *out* of the image overlay (currently bottom-right corner) — it's already shown in the copy column, so the image stays clean.
- Subtle scroll-parallax on the image (translate-y on scroll, 8–12px range) using `framer-motion`'s `useScroll` + `useTransform` for the cinematic feel — no per-row complexity, one shared hook.

## Files

- **Create** `src/assets/rung-01-credibility.jpg` … `src/assets/rung-06-growth.jpg` via `imagegen--generate_image`.
- **Edit** `src/pages/Index.tsx` — import the 6 assets, map them onto `LADDER`, swap the number-frame block for an `<img>` block, add parallax wrapper.

## Out of scope
- Hero image, proof tiles, macro strip, final CTA — unchanged.
- Copy on each rung — unchanged.
- Wizard, bundle pages, header/footer.

## Verification
- `/` shows 6 distinct, photo-real rungs alternating left/right on desktop, stacked image-above-copy on mobile.
- Each image loads (`network 200`), no broken imports.
- Mobile (390px) renders without horizontal scroll; images don't dominate the fold.
- The "Rung 0X / 06" marker remains visible on each image.
