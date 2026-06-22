## Goal
Replace the long browse with a 3-question guided quiz: **Stage → Goal → Add-on**. Returns one primary bundle + up to one recommended add-on, mapped to the actual catalog (not invented categories).

## The Three Questions

### Q1 — Stage (where you are today)
- **Pre-export factory** — still on Gmail/WhatsApp, no real site, not selling abroad yet
- **Expo-bound** — heading to ISPO / Medica / Canton soon and need a booth-ready kit
- **Already exporting B2B** — taking wholesale orders, now shipping (or about to ship) to the EU
- **Ready to sell direct in the US** — want to reach US consumers via Walmart / Amazon / Shopify
- **Already live in the US** — accounts approved, listings up, need growth

### Q2 — Goal (what success looks like next)
Options shown depend on Q1. Each option maps 1-to-1 to a primary bundle:

| Q1 Stage | Q2 Options → Primary Bundle |
|---|---|
| Pre-export factory | Look legitimate to buyers → `trust-foundation` |
| Expo-bound | Complete booth + follow-up kit → `expo-domination-kit` |
| Already exporting B2B | Clear EU customs (ESPR/DPP) → `eu-compliance-launchpad` |
| Ready to sell direct in US | Fastest path, no LLC overhead (branded or generic) → `dignitas-fast-track` |
| Ready to sell direct in US | Own my US brand, test lean → `lean-brand-tester` |
| Ready to sell direct in US | Launch Shopify + Amazon + Walmart together → `omnichannel-empire` |
| Already live in the US | Grow on Amazon → `amazon-growth-engine` |
| Already live in the US | Spend on paid ads (Google + Meta) → `paid-ads-ignition` |
| Already live in the US | Decide what to manufacture next → `us-market-intelligence` |

### Q3 — Add-on (one optional booster)
Always offered, independent of Q1/Q2. Skippable.
- Keep social presence alive every month → `always-on-social-studio`
- Get EU-cleared on the side → `eu-compliance-launchpad` (suppressed if already primary)
- Verify margins before producing → `us-market-intelligence` (suppressed if already primary)
- None — just the primary bundle

## Result Screen
- Headline: *"Your fit: {primary.name}"*
- `BundleCard` for the primary bundle (full pricing, payment plans already wired).
- If add-on chosen: smaller "Recommended add-on" `BundleCard` underneath.
- Secondary link: *"Show me all 10 bundles instead"* → `/bundles`.
- Tertiary: *"Talk to us"* → `/inquire?bundles=primary,addon` (prefilled).

## Files Touched
- **New** `src/pages/FindYourFit.tsx` — 3-step state machine, single route `/find-your-fit`.
- **New** `src/components/QuizStep.tsx` — chip-select step (reused for all 3).
- **Edit** `src/data/catalog.ts` — append small `QUIZ_FLOW` constant (stages → goals → bundle slug map) and `recommendFromQuiz(answers)` helper. **No changes to bundle pricing, copy, or order.**
- **Edit** `src/App.tsx` — register `/find-your-fit`.
- **Edit** `src/components/SiteHeader.tsx` — add primary nav link "Find your fit"; keep "Bundles" as secondary.
- **Edit** `src/pages/Index.tsx` — replace the long bundle dump with a single hero CTA "Find your fit in 3 questions" + a compact 3-tile pathway summary (Foundation / Sovereign / Dignitas Fast-Track). Trim duplicate sections.
- **Edit** `src/pages/Bundles.tsx` — drop the long preamble; add a top banner "Not sure? Take the 3-question quiz."
- **Edit** `src/pages/Inquire.tsx` — accept `?bundles=slug1,slug2` query param to prefill the inquiry.

## Out of Scope
- No pricing changes.
- No bundle rewrites.
- No backend/analytics changes beyond existing `useAnalytics`.
- Pathway detail pages (`Sovereign.tsx`, `Dignitas.tsx`, `Foundation.tsx`) left intact for direct-link landings.

## Open Question
The quiz never asks budget on purpose — bundles already have payment plans wired. Confirm that's the right call, or say the word and I'll add a Q1.5 ("Budget comfort") that downgrades a too-expensive primary to the next-cheaper bundle on the same pathway.
