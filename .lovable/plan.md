# Fix: wizard skips steps when launched from a bundle page

## The bug

`src/pages/FindYourFit.tsx` has a URL-seeding `useEffect` (lines ~80–112). When a bundle landing page links to `/find-your-fit?situation=...&services=...&platforms=...`, the effect prefills picks and then calls `setStep(TOTAL_STEPS)` — dropping the user straight onto the assembled proposal. They never see steps 0–4, so it feels like the wizard is broken / skipping.

The bundle landing CTA is labelled "Customize in wizard". The user expectation is: open the wizard with my situation's choices prefilled, and walk me through so I can adjust anything.

## Fix

In `src/pages/FindYourFit.tsx`:

1. **Remove the `setStep(TOTAL_STEPS)` jump** in the seeding effect. Leave `step` at `0` so the user starts at "What's blocking you right now?" with their situation already selected.
2. Keep all existing prefill behavior (situation, services, platforms, phase gates, open accordions) — only the auto-jump goes away.
3. Add a small `?step=proposal` escape hatch so a future link can still deep-link to the result if needed (optional, low-risk; can skip if user prefers).
4. Also: the seeded `enabledPhases` currently falls back to *all four phases* when no seeded service maps to a phase (line ~93–95). That's wrong for a `situation`-only link — it forces every accordion open. Change the fallback to "leave phases as-is and let the existing core-services auto-enable effect handle it".

## Out of scope

- Wizard step contents, copy, ordering.
- Bundle landing page CTAs / URLs.
- Proposal rendering logic.

## Verification

- Click "Customize in wizard" from a situation landing page → wizard opens on Step 1 of 5 with that situation pre-selected, Next is enabled, progress dots show step 0 active.
- Direct `/find-your-fit` (no params) → unchanged, starts at step 0 blank.
- Walk through to the end → proposal still shows the seeded services + anything the user added.
