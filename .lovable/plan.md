## What's wrong
Picking a situation on Step 1 silently mutates Step 2: `pickSituation` writes `s.suggestedPlatforms` straight into `picks.platformIds`. So "I'm about to attend an international expo" auto-adds `alibaba-gold` to platforms, and `getCoreServiceSlugs` then pre-selects `alibaba-gold-onboarding` on Step 3 — none of which the user actually clicked.

Same problem hides behind "US revenue fast" (auto-adds Walmart + Amazon), "Own brand" (Shopify), "Already selling" (Amazon + Shopify).

## Fix
Earlier steps stop pre-checking choices on later steps. They only *suggest*.

1. **Stop auto-filling `platformIds`.** Remove the `s.suggestedPlatforms` spread inside `pickSituation`. Picking a situation only sets `situationId`.
2. **Show recommendations on Step 2 instead.** Compute `recommendedPlatformIds` from the chosen situation's `suggestedPlatforms`. In the Step 2 platform list:
   - Sort recommended platforms to the top.
   - Add a small "Recommended for [situation label]" pill next to the label and a subtle amber left border, matching the Step 3 "Recommended" treatment for visual consistency.
   - Show a one-line helper at the top of Step 2: *"Based on Step 1, I'd suggest Alibaba Gold Supplier — but it's your call."* (dynamic to the recommended list; hidden if none).
3. **Step 3 becomes honest by consequence.** Because nothing is silently in `platformIds`, no platform-derived service ends up in `coreSlugs` unless the user actually picked the platform. The situation-derived cores (those keyed off `appliesTo.situations`) still appear and remain opt-out-able from the previous turn's work.
4. **URL-seed path (bundle landing pages) unchanged.** That flow explicitly seeds platforms via `?platforms=` and is the user's intent from clicking a bundle CTA — it's not silent.

## Technical details
File: `src/pages/FindYourFit.tsx`

- `pickSituation`: drop the `platformIds: p.platformIds.length ? p.platformIds : [...s.suggestedPlatforms]` line; keep only `situationId: id`. Leaves existing `platformIds` untouched (so going back to Step 1 and changing situation doesn't wipe a manual pick).
- Add `const recommendedPlatformIds = useMemo(() => { const s = SITUATIONS.find(x => x.id === picks.situationId); return s?.suggestedPlatforms ?? []; }, [picks.situationId]);`
- Step 2 render:
  - Helper line above the list, only if `recommendedPlatformIds.length > 0`, listing the recommended platform labels.
  - When mapping `PLATFORMS`, partition into `recommended` and `rest` and render recommended first.
  - On the recommended cards add `border-amber-500/40` accent and a `Recommended` pill (reuse the Step 3 pill markup for consistency).
- No changes to `getCoreServiceSlugs`, `buildProposal`, or Step 3 logic.

## Out of scope
- Step 4 (recurring opt-ins) — already opt-in only, nothing pre-checks there from earlier steps.
- Visual redesign of the platforms step beyond the recommended affordance.
- Bundle-landing seeded flow.