# Wizard overhaul — kill competing-tier checkboxes

## The actual problem

Both wizards expose the catalog as a flat checkbox list. The catalog has multiple SKUs that are **alternatives**, not additions:

- `digital-business-card-site` ($200, 1-page) **vs** `factory-showcase-site` ($600, 5-page) **vs** `legacy-website-modernization` ($400) — pick one website, never two.
- `shopify-base-build` ($450) **vs** `shopify-locale-expansion` (a smaller follow-on) — you don't buy both on day one.
- `nfc-card-founder` ($55, includes 1 card) and `nfc-card-sales-rep` ($35/card extra) — second one is a *quantity*, not a separate choice.
- `brand-identity-kit` ($180) vs `brand-guidelines-doc` ($180) — the doc is a deepen-it option, not a parallel pick.
- Identity / photo / video tiers all repeat this shape.

The wizard happily lets a user tick "1-page site + 5-page site + Shopify base" and quotes the sum. That's why it feels insane.

## Fix in two layers

### Layer 1 — catalog: declare choice groups

Add an optional field to `Service` in `src/data/catalog.ts`:

```ts
choiceGroup?: {
  id: string;           // e.g. "owned-web", "shopify-stack", "brand-depth"
  label: string;        // "Owned website"
  kind: "one-of" | "quantity" | "upgrade";
  tier?: number;        // ordering within the group (1 = minimum viable)
};
```

Tag the obvious overlaps:

| Group id | kind | Members |
|---|---|---|
| `owned-web` | one-of | 1-page landing, 5-page showcase, legacy modernization, shopify-base |
| `brand-depth` | upgrade | identity-kit (base) → guidelines-doc (add-on, gated on kit) |
| `nfc-cards` | quantity | founder card = 1 unit; sales-rep card = +N units |
| `photo-pack` | quantity | per-SKU photography MOQ |
| `shopify-locale` | upgrade | requires `shopify-base-build` |
| `gbp-setup` | one-of | GBP setup vs GBP rescue (mutually exclusive paths) |

…and any other duplicates surfaced while tagging (audit pass on the full catalog).

Helper functions: `getChoiceGroup(groupId)`, `pickedInGroup(slugs, groupId)`, `enforceChoiceGroups(slugs)` (collapses any accidental duplicates, keeping the highest tier).

### Layer 2 — wizards: render groups, not atoms

**Advanced editor (`FindYourFit.tsx`, step 3):**

- Replace the flat checkbox list inside each subgroup with **choice-group blocks**:
  - `kind: "one-of"` → segmented control / radio (None · Tier 1 · Tier 2 · Tier 3) with prices.
  - `kind: "upgrade"` → base toggle + indented "deepen with…" toggle that disables when base is off.
  - `kind: "quantity"` → toggle + numeric stepper for additional units.
- Services without a `choiceGroup` stay as today (single checkbox).
- `toggleService` runs results through `enforceChoiceGroups` so the proposal can never contain two members of a one-of group.
- Cut step 3 visual density: collapse phases by default, only auto-open phases that have a core recommendation.

**Conversational wizard (`Conversational.tsx`):**

- When a branch maps to a service in a `one-of` group, prompt **"Which version?"** with 2–3 tier options (e.g. "Just a link to share" / "Full factory brochure" / "Full D2C store") instead of preselecting one silently.
- Recommendations rendered in `isDone` get deduped through `enforceChoiceGroups` before display, so a user who answered two related questions never sees both the 1-page and 5-page site in their proposal.

### Copy & UX guards

- Tier picker shows the **delta**, not the raw price ("+$400 vs 1-page") so the user feels the upgrade decision, not sticker shock per row.
- "What this replaces" microcopy when a higher tier is picked ("Includes everything the 1-page version does").
- Proposal page (step 5) gets a one-line "your choices" recap per group so it's obvious *which* website / *which* identity depth was chosen.

## Out of scope

- No price changes. No new services.
- Bundles/offers untouched — they already ship a curated stack.
- `/ventures` and integrity flows untouched.

## Files touched

- `src/data/catalog.ts` — add `choiceGroup` field, tag overlapping services, add helpers.
- `src/pages/FindYourFit.tsx` — step 3 renderer becomes group-aware; enforce on every toggle.
- `src/components/Conversational.tsx` — tier-aware recommendations and dedup before display.
- (Possibly) `src/pages/ServiceDetail.tsx` — small "part of the *Owned web* choice" badge so the catalog page mirrors the same grouping.

## Verification

- Manual: walk both wizards through credibility / expo / own-brand / already-selling and confirm no proposal can contain >1 owned-web SKU or both NFC card SKUs as separate line items.
- Snapshot of advanced step 3 before/after to confirm density dropped.
- Typecheck clean.
