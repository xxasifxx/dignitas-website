
# Unified Scoping Wizard — Implementation Plan

Replace both wizards (Conversational tab + Advanced atomic editor tab at `/find-your-fit`) with a **single progressive-disclosure flow**: 5 guided screens → lead gate → interactive proposal editor → confirmation. Mobile-first, single-column, card-chip driven, with localStorage resume and an "Other → free text" escape hatch on every branch.

## Architecture

```text
/find-your-fit  (one route, one component, one URL — no tabs)
 │
 ├─ Screen 1  Origin            single-select card-chips
 ├─ Screen 2  Stage              single-select card-chips
 ├─ Screen 3a Bottleneck         single-select  ──┐
 │   └─ Screen 3b "Other"        free text (20–500 chars, counter)
 ├─ Screen 4  Channels           multi-select grid with brand icons
 ├─ Screen 5  Timeline           single-select card-chips
 │
 ├─ Screen 6  LEAD GATE          company / name / email / WhatsApp(opt)
 │
 ├─ Screen 7  PROPOSAL WORKSPACE itemized table, toggles, qty,
 │                               choice-group pickers (reusing the
 │                               work from last turn), volume discount,
 │                               split-pay milestones, guarantee badges
 │
 └─ Screen 8  CONFIRMATION       WhatsApp deep-link, PDF download,
                                 "resume in browser" reassurance
```

Every screen is single-column, sticky bottom "Continue", visible step counter, ScrollToTop on advance, ESC/Back never loses state.

## Files

**New**
- `src/components/wizard/UnifiedWizard.tsx` — the state machine + screen router (one file, screens as sub-components inside or co-located).
- `src/components/wizard/screens/` — `OriginScreen.tsx`, `StageScreen.tsx`, `BottleneckScreen.tsx`, `OtherScenarioScreen.tsx`, `ChannelsScreen.tsx`, `TimelineScreen.tsx`, `LeadGateScreen.tsx`, `ProposalWorkspace.tsx`, `ConfirmationScreen.tsx`.
- `src/components/wizard/CardChip.tsx` — the reusable single-tap card (icon + label + subtext, large mobile tap target).
- `src/components/wizard/TrustBadge.tsx` — inline contextual badge ("Setup Integrity guarantee", "Your data stays private under NDA", etc.) used adjacent to friction points per researcher Q6.
- `src/lib/wizardState.ts` — Zod schema for the full wizard state + `localStorage` load/save/clear helpers (single key `dignitas_wizard_v1`, versioned).
- `src/lib/wizardRecommender.ts` — pure function `(state) → { coreSlugs, addOnSlugs, offerSlug?, flags }` that consumes Screen 1–5 answers and produces the seed for Screen 7. Reuses `enforceChoiceGroups` and `buildProposal` from `src/data/catalog.ts`.

**Edited**
- `src/pages/FindYourFit.tsx` — collapse to a thin shell that renders `<UnifiedWizard/>`. Remove the Conversational/Advanced tabs. Keep all existing URL-param pre-seeding (`?situation=`, `?services=`, `?platforms=`, `?budget=`, `?recurring=`, `?offer=`) — `UnifiedWizard` reads them on mount and skips the relevant screens (e.g., arriving from `/offers/expo-ready-kit` skips Screens 1–5 and lands the user directly on Screen 6 with Screen 7 already composed).
- `src/data/ctas.ts` — rename primary CTA copy from "Find your fit" to **"Build my export plan"** (researcher Q10).
- `src/components/SiteHeader.tsx`, `src/components/SiteFooter.tsx`, `src/pages/Index.tsx`, `src/pages/OfferLanding.tsx`, `src/pages/ServiceDetail.tsx`, `src/pages/Ventures.tsx`, `src/pages/Contact.tsx`, all rung CTAs in `src/data/rungs.ts` — adopt the new label and the existing `/find-your-fit?...` URLs continue to work unchanged.
- `src/hooks/useAnalytics.ts` — extend with the 5 metrics below as named event helpers (`trackWizardStep`, `trackWizardLeadGate`, `trackWizardProposalEdit`, `trackWizardSubmit`, `trackWizardWhatsApp`).

**Deleted**
- `src/components/Conversational.tsx` and `src/data/conversation-scripts.ts` — fully replaced by the unified flow. Nothing else imports them after `FindYourFit.tsx` is rewritten.

## Data model

```ts
type WizardState = {
  step: 1|2|"3a"|"3b"|4|5|6|7|8;
  origin?: "pk-factory" | "pk-brand" | "foreign-brand" | "other";
  stage?: "domestic-only" | "b2b-export" | "dtc-active" | "established-global";
  bottleneck?: "trust" | "payments" | "suspension-risk" | "sourcing" | "other";
  otherScenario?: string;          // 20–500 chars
  channels: string[];              // ["amazon","walmart","etsy","shopify","faire","consult"]
  timeline?: "30d" | "90d" | "this-year" | "exploring";
  lead?: { company: string; name: string; email: string; whatsapp?: string };
  proposal: {
    serviceSlugs: string[];        // editable on Screen 7, run through enforceChoiceGroups
    quantities: Record<string, number>;
    offerSlug?: string;            // if seeded from /offers/[slug]
    pricingMode: "flat" | "shared";
  };
  flags: {
    setupIntegrity?: boolean;      // true when bottleneck=suspension-risk
    edgeCaseManualScoping?: boolean; // true when origin|bottleneck="other"
    equityTrack?: boolean;         // true if any equityOnly retainer selected
  };
};
```

Persisted to `localStorage` under `dignitas_wizard_v1` on every state change. On mount: if a saved state exists AND no fresh URL params override it, show a non-blocking "Resume where you left off?" banner. Cleared on successful submit.

## Pricing transparency

Per researcher Q3 & Q7: keep prices **hidden on Screens 1–5** (single-tap chips only), reveal full itemized table on Screen 7 immediately after the gate. No explicit budget question — budget posture is inferred from `stage` + selected tiers, used only to default Screen 7's "Pricing mode" toggle between Flat and Shared (rev-share).

## Submit path

On Screen 7 "Submit proposal":
1. Validate state with the Zod schema.
2. Run `serviceSlugs` through `enforceChoiceGroups`.
3. Insert into existing `proposals` table (same shape Wizard B used) with `flags` jsonb column extended for `edgeCaseManualScoping`, `setupIntegrity`, `equityTrack`.
4. Open WhatsApp deep-link (`wa.me/<biz>?text=...`) seeded with proposal ID + top 3 line items.
5. Trigger PDF download via existing jsPDF helper (or stub the button for a follow-up turn if the helper doesn't exist yet — check at implementation time).
6. Advance to Screen 8.

## Analytics events (instrument from day one)

| Event | Fires when | Payload |
|---|---|---|
| `wizard_step_view` | each screen mounts | `{ step, origin?, stage?, source }` |
| `wizard_step_advance` | "Continue" tapped | `{ from, to, dwell_ms }` |
| `wizard_lead_gate_submit` | Screen 6 valid submit | `{ has_whatsapp, channels_count }` |
| `wizard_proposal_edit` | toggle / qty change on Screen 7 | `{ slug, action, total_before, total_after }` |
| `wizard_submit` | proposal sent | `{ total, item_count, offer_slug?, flags }` |
| `wizard_whatsapp_open` | WhatsApp CTA on Screen 8 | `{ proposal_id }` |
| `wizard_resume_shown` / `wizard_resume_accepted` | localStorage banner | `{ saved_step }` |

These plug into the existing `page_events` table via `useAnalytics.trackEvent` — no schema change required.

## Out of scope this turn

- The PDF generation helper (will check at implementation time; stub the button if missing).
- Exit-intent email-capture overlay (Phase 5 in researcher's plan — punt to a follow-up turn so this one stays reviewable).
- Reverse-engineering Mayple/Toptal/Qwilr specifics — researcher gave us enough to ship v1.

## Verification

After implementation:
1. Drive Playwright through all four origin branches (pk-factory, pk-brand, foreign-brand, other) on a 390px viewport, screenshotting each screen.
2. Verify URL pre-seeding from `/offers/expo-ready-kit` skips to Screen 6 with Screen 7 pre-composed.
3. Reload mid-flow to confirm the localStorage resume banner appears and restores state.
4. Confirm `enforceChoiceGroups` still prevents the "1-page + 5-page site both selected" bug on Screen 7.
5. Confirm `tsgo` typechecks clean.
