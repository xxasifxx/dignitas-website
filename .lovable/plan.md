## Greenfield wizard — demolition + rebuild

Zero-compromise rip-out of the legacy adapter and UI, followed by a clean build directly on top of `wizardSolver.ts`. No strangler-fig, no back-compat shims.

---

### Phase 1 — Demolition

Delete outright:
- `src/lib/wizardRecommender.ts` (the adapter)
- `src/components/wizard/UnifiedWizard.tsx` (the 8-screen single-select UI)
- `src/lib/wizardState.ts` (legacy `OriginId` / `StageId` / `BottleneckId` / single-select shape)
- `src/data/situations.ts` if still imported only by the above (verify during exec)

Repair fallout in:
- `src/pages/FindYourFit.tsx` — render new `<Wizard />` instead of `<UnifiedWizard />`
- `src/pages/Index.tsx`, `src/pages/OfferLanding.tsx`, `src/pages/Offers.tsx`, `src/components/SiteHeader.tsx`, `src/components/SiteFooter.tsx`, `src/data/rungs.ts`, `src/data/ctas.ts`, `src/data/offers.ts` — any link to `/find-your-fit?origin=…&stage=…&bottleneck=…` gets rewritten to the new param shape (`?personas=…&objectives=…&regions=…&channels=…`)
- `src/hooks/useCartSync.ts`, `src/stores/cartStore.ts` — drop any reference to legacy `WizardState.flags` shape; consume `Proposal` directly
- Tests: delete nothing in `wizardSolver.test.ts` / `catalogIntegrity.test.ts`. No new tests for deleted files.

---

### Phase 2 — Catalog hardening (≈30 min of data work)

In `src/data/catalog.ts` and `src/data/catalogMetadata.ts`:

1. **Assign `choice_tier` integers** to every SKU that belongs to a `choice_group`. Convention: higher = more comprehensive. Example groups to audit: website tiers, Shopify setup tiers, address tiers, listing-pack tiers, photography packs.
2. **Add three targeted wedge SKUs** (so the solver stops falling back to the generic $199 diagnostic):
   - `diaspora-launch-diagnostic` — `wedge_for_persona: "diaspora"`
   - `foreign-buyer-sourcing-diagnostic` — `wedge_for_persona: "foreign-brand"`
   - `digital-brand-rails-diagnostic` — for PK brands with no physical product (gated by objective, not persona)
   Each priced as a paid diagnostic, fully credited.
3. **Sweep `METADATA_OVERRIDES`** for any remaining references to deleted slugs from the old adapter's `DEFAULT_QUANTITIES` and `CHANNEL_TO_REGIONS` maps — none should remain authoritative; the catalog `appliesTo.platforms` is the source of truth now.

---

### Phase 3 — `useWizardUrlState` hook

New file `src/hooks/useWizardUrlState.ts`. Owns the entire `SolverInput` shape as URL-bound state.

- Reads/writes `?personas=`, `?objectives=`, `?regions=`, `?channels=`, `?timeline=`, `?capital=`, `?partner=` as comma-separated arrays (scalars for the last three).
- Validates against the union types in `catalogSchema.ts` — unknown tokens are dropped silently.
- Exposes `{ state, set<Field>, toggle<Field>, reset, shareableUrl }`.
- Debounced `history.replaceState` so typing-fast multi-selects don't spam history.
- Returns a memoised `Proposal` by calling `solve(state)` whenever state changes.

---

### Phase 4 — 7-Screen multi-select UI

New directory `src/components/wizard/`:

```text
wizard/
  Wizard.tsx                # screen router + progress rail
  screens/
    1-Footprint.tsx         # persona multi-select (PK factory, PK brand, foreign brand, diaspora)
    2-Markets.tsx           # regions multi-select (US/EU/UK/GCC/PK) + hasForeignEntity toggle
    3-Objectives.tsx        # objectives multi-select, max 3
    4-Channels.tsx          # channel chips, filtered by regions
    5-Logistics.tsx         # timeline + capital + (optional) partnerId
    6-Capture.tsx           # email/WhatsApp gate before price reveal
    7-Workspace.tsx         # live Proposal: locked items, swaps shown w/ reason, edit/remove non-locked
  components/
    ChipMultiSelect.tsx
    LockedRow.tsx
    SwapBadge.tsx
    ProgressRail.tsx
```

Workspace renders directly from `Proposal`:
- `item.locked` → grey lock chip + `lockReason` tooltip, no remove button
- `item.substitutedFrom` → "Swapped from X" badge with `substitutionReason`
- `wedgeFallback === true` → full-card empty state with the wedge SKU and "refine answers" CTA
- `removedByChoiceGroup` → small "We kept the higher tier" note under the relevant section
- `cycleErrors` → dev-only red banner

Cart sync: workspace dispatches the final slug list straight into `cartStore` — no `WizardRecommendation` intermediate type.

---

### Phase 5 — Verification

- `tsgo` clean (no dangling imports from deleted files)
- `vitest run` — existing `wizardSolver` + `catalogIntegrity` tests still green; add tests for `useWizardUrlState` round-trip parsing and for the three new wedge SKUs being reachable
- Manual smoke per persona via the new shareable URL: PK factory / PK brand / foreign brand / diaspora — each must produce a non-empty, non-wedge proposal

---

### Out of scope this round

- Analytics events on the new screens (separate pass once the UI settles)
- Lead-capture backend wiring on screen 6 — UI only; backend persistence is a follow-up
- Visual polish beyond shadcn defaults
