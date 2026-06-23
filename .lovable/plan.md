## Confirmed UX issues (from Playwright at 390×588)

Each issue is reproducible — `scrollY` after the action stays mid‑page, leaving the user staring at the wrong content.

| Flow | Action | scrollY after | What user sees |
|---|---|---|---|
| Conversational `/find-your-fit` | Click answer on Q2 | 1076 | Sidebar/footer; new question is offscreen above |
| Conversational | Click answer on Q3 | 1327 | Same — new question hidden |
| Conversational | Click a transcript chip to edit | 600 | Edit lands mid‑page; the re‑opened question is at top, invisible |
| Router nav | `/bundles` → `/bundles/:slug` | 1500 | Lands deep in the service list; hero/title hidden |
| Router nav | `/services` → `/services/:slug` | 1123 | Lands mid service body |
| Router nav | `/` (scrolled) → `/services` via header | 3000 | New page renders at old scroll position |
| Advanced wizard | Next/Back | 0 | Already correct — keep as reference |

Root cause is two‑fold: (a) the app has no global `ScrollToTop` listener on route changes, so every `<Link>` navigation preserves the previous page's scroll; (b) the `Conversational` component never scrolls when the question swaps or a chip is edited.

## Fix

### 1. Global `ScrollToTop` on route change
Add `src/components/ScrollToTop.tsx`:

- Reads `useLocation()`.
- On `pathname` change, calls `window.scrollTo({ top: 0, left: 0, behavior: "auto" })`.
- Skips when the URL has a `#hash` (so anchor links still work).

Mount it once inside `BrowserRouter` in `src/App.tsx`, above `<Routes>`. This fixes every list→detail and nav→page jump (bundles, services, header nav, etc.) without touching individual pages.

### 2. Conversational scroll‑to‑question
In `src/components/Conversational.tsx`:

- After each answer (`answerSingle`, `answerYesNo`, `commitMulti`) and on `editChip` / `restart`, scroll the window to the top of the question card.
- Implementation: attach a `ref` to the wrapping `<section>` (left column) and call `ref.current?.scrollIntoView({ block: "start", behavior: "smooth" })` inside a `useEffect` keyed on `current?.id` and `log.length`. Falling back to `window.scrollTo({ top: 0, behavior: "smooth" })` if the ref offset is above the sticky header.
- Account for the fixed `SiteHeader` (`pt-24 md:pt-28`) by scrolling to `ref.current.offsetTop - 96` so the new question heading isn't tucked under the header.

### 3. Keep what already works
`AdvancedEditor` (`src/pages/FindYourFit.tsx`) already calls `window.scrollTo` inside `advance` / `back` / `retake`. Leave it. Once the global `ScrollToTop` exists, those calls remain harmless (same target).

## Files touched

- `src/components/ScrollToTop.tsx` — new, ~15 lines
- `src/App.tsx` — import + mount inside `<BrowserRouter>`
- `src/components/Conversational.tsx` — add ref + effect for scroll on question change / edit

## Out of scope

- Layout, copy, colors, discount logic, catalog data — untouched
- No changes to the advanced wizard's existing scroll calls
- No smooth‑scroll on bundle list cards (handled by the global behavior)

## Validation

Re‑run the same Playwright script and assert:
- After each conversational click: `scrollY ≤ 100`
- After `/bundles` → landing: `scrollY ≤ 50`
- After `/services` → detail: `scrollY ≤ 50`
- After header nav from a scrolled home: `scrollY ≤ 50`
- Advanced wizard Next/Back: still `scrollY === 0`