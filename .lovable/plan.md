## Problem

Current discount math is too timid:

- **Volume tiers** start at 5% ($1k), only hit **15% at $6k+**. Below $1k = 0%. Sub-10% doesn't move people.
- **Preset bundle landings** advertise a flat **10%**, *only if user keeps ≥4 modules* — so the bundle page often shows the same price as à la carte.
- Atomic per-deliverable pricing only earns its keep if the bundled total is visibly, dramatically cheaper.

## Fix

Two layered discounts, both deeper.

### 1. Rebuild volume tiers (`src/data/catalog.ts`)

Lower entry, raise ceiling, bigger jumps:

```text
$500+   →  10%
$1,000+ →  18%
$2,000+ →  25%
$3,500+ →  35%
$6,000+ →  45%   (volume cap)
```

At $500 we already cross your 10% interest threshold. Pass-through fees (Amazon, Alibaba, EU rep) stay un-discounted — we never subsidize someone else's invoice.

### 2. Preset-bundle bonus stacks on top (`src/data/situations.ts`, `BundleLanding.tsx`)

Today: flat 10% gated at ≥4 modules, *replaces* volume math. Change to:

- Each landing carries a `bundleBonusPct` *applied to labor subtotal after volume discount*.
- Defaults: Trust Foundation 15%, EU Compliance Launchpad 15%, Always-On Studio 12%, Omnichannel Empire 20%, others 10%.
- Gate becomes "preset's own count minus 1" — removing one module is fine, gutting kills the bonus.
- Show both lines + combined headline: *"You save $N (NN%) vs. à la carte"*.

### 3. Hard cap: 60% off labor

Per your direction, combined volume + bundle bonus is capped at **60%** of labor subtotal. Anything that would push higher is clamped, with a small "max bundle savings reached" note so it doesn't look like a bug. Pass-through and recurring lines are never discounted.

### 4. Conversational live proposal (`src/components/Conversational.tsx`)

- Strike-through "à la carte: $X,XXX" above the discounted total.
- Single bold `You save $N (NN%)` line — the whole point of atomic pricing.
- Sharper next-tier nudge ("Add one more module → jump to 25%").
- When a preset is seeded via `?situation=...`, show the bundle bonus as its own line so removing items visibly costs the bonus.

## Files touched

- `src/data/catalog.ts` — rewrite `VOLUME_DISCOUNT_TIERS`; extend `ProposalInput` with `bundleBonusPct` + `bundleGateMet`; extend `ProposalResult` with `bundleBonusPct/Amt` and `combinedDiscountPct`; apply 60% cap.
- `src/data/situations.ts` — add per-landing `bundleBonusPct`.
- `src/pages/BundleLanding.tsx` — feed bundle bonus into `buildProposal`; show stacked discount rows + combined %.
- `src/components/Conversational.tsx` — pass bundle bonus on preset seed; show strike-through à la carte + bold savings headline; sharper next-tier nudge.

## Out of scope

Repricing atomic services, changing bundle contents, discounting pass-through or recurring retainers, backend, copy rewrites elsewhere.

## Validation

Walk three stacks in preview:

1. $400 single-service → 0% (under $500 floor) — no fake discount.
2. Trust Foundation preset (~$1.8k labor) → 18% volume + 15% bundle → headline ~**30% off**.
3. Omnichannel Empire preset (~$7k labor) → 45% volume + 20% bundle → clamped to **60% off** with cap note.
