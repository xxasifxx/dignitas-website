## Goal
Allow users to opt out of "core" (auto-included) services in the wizard. Someone doing their own foundational setup, for example, should be able to uncheck Google Business Profile or Brand Foundations and have those drop out of the proposal and pricing.

## Behavior change
- Core items in Step 3 stay **pre-checked** and visually marked as "Recommended for your situation" (replacing the current "Lock" / "non-optional" framing), but the checkbox is now interactive.
- Unchecking a core item:
  - Removes it from the final service list, proposal totals, and the recurring-opt-in surface on Step 4.
  - Persists across step navigation and across re-deriving `coreSlugs` (e.g. if the user changes platforms later, newly-added core items appear pre-checked again, but previously-opted-out items stay opted out).
- The "Included for your situation" summary panel at the top of Step 3 reflects only core items still selected; opted-out cores are listed in a second muted row labeled "You're handling yourself" with a one-click "Add back" affordance.
- Auto-enabling a phase because it contains a core service still happens, but only when at least one of that phase's core services is still selected.

## Technical details
In `src/pages/FindYourFit.tsx`:

1. Extend `Picks` with `excludedCoreSlugs: string[]` (init `[]`). Add to `EMPTY_PICKS` and to any reset path.
2. New `toggleCore(slug)` helper that adds/removes from `excludedCoreSlugs`.
3. Derive `effectiveCoreSlugs = coreSlugs.filter(s => !picks.excludedCoreSlugs.includes(s))` and use it everywhere `coreSlugs` currently drives inclusion:
   - `finalServiceSlugs` seed set
   - Phase auto-enable effect (only enable a phase if it still has at least one effective core)
   - Step 3 "Included for your situation" chip list
   - `proposalInput` / `buildProposal` core set (verify `buildProposal` doesn't re-derive cores independently; if it does, pass `effectiveCoreSlugs` or extend its input).
4. Step 3 atomic-checkbox row (lines ~528–558):
   - Remove `disabled={isCore}` and `cursor-not-allowed`.
   - `checked` = `isIn` (already correct since it'll fall out of `finalServiceSlugs` when excluded).
   - `onChange`: if `isCore`, call `toggleCore(svc.slug)`; else `toggleService(svc.slug)`.
   - Replace the `Lock` icon next to the title with a small "Recommended" pill; keep amber tint so it still reads as situation-driven.
5. Step 3 top summary panel (lines ~442–465):
   - Rename heading to "Recommended for your situation".
   - Render two groups: still-included cores (existing amber chips) and excluded cores as muted chips with an "Add back" button that clears them from `excludedCoreSlugs`.
   - Drop the "non-optional" sentence; replace with "These are pre-selected based on your situation. Uncheck anything you'll handle yourself."
6. URL-seeded entries (the bundle prefill effect): no change — seeded picks still go through `pickedServiceSlugs`, and `excludedCoreSlugs` stays empty by default.
7. Analytics: include `excludedCore: picks.excludedCoreSlugs` in the `proposal_complete` event payload so we can see how often people opt out.

## Out of scope
- Pricing formula, copy on other steps, homepage rungs, contact form, SEO/OG work from the previous turn.
- Changing what counts as a "core" service in `getCoreServiceSlugs` — only the UI gate around it changes.