

# ESPR Bottleneck Scoring + Regulatory Content for Manufacturers

## Overview

Two changes: (1) update how the ESPR compliance tier is calculated and displayed on product passports to use the EU's non-compensatory "bottleneck" methodology, and (2) add a comprehensive ESPR regulatory explainer section to the Manufacturers page using the provided copy.

---

## 1. Bottleneck Scoring Logic

**Current behavior:** The `espr_overall_score` stored in the database is a pre-calculated value (appears to be a weighted average). For example, the Redken product has individual scores of 84/90/95/12 but shows an overall of 70.

**New behavior:** The overall compliance tier is determined by the **lowest** individual score across the four categories (Durability, Repairability, Energy Efficiency, Recyclability). A product cannot compensate for weakness in one area with strength in another.

### Tier Labels (based on the minimum score)

| Min Score | Tier    |
|-----------|---------|
| 80+       | Prime   |
| 60-79     | Good    |
| 40-59     | Fair    |
| Below 40  | Start   |

### Changes in ProductPassport.tsx

- Compute `bottleneckScore = Math.min(durability, repairability, energy_efficiency, recyclability)` in the component instead of reading `espr_overall_score`
- Update the ScoreRing to display the bottleneck score
- Update the tier label to use the new tier names (Start/Fair/Good/Prime)
- Add a small note explaining the bottleneck methodology: "Tier is set by the lowest-scoring category, per EU ESPR non-compensatory rules"
- Visually highlight the lowest-scoring metric (e.g., a subtle amber border) so the user can see which category is the bottleneck

### Database Update

- Update the three existing templates' `espr_overall_score` to match their minimum individual score, so the stored value stays consistent:
  - `dignitas-001`: min(92, 88, 75, 81) = 75
  - `dignitas-002`: min(96, 90, 88, 72) = 72
  - `redken-scalp-healer`: min(84, 12, 90, 95) = 12

---

## 2. ESPR Regulatory Explainer on Manufacturers Page

A new section will be added between the existing "Trust & Compliance" section and the "Example Product Template" link. It uses the provided copy almost verbatim.

### Section structure

- **Header:** "Understanding the ESPR: The Future of Compliance"
- **Subsections** presented as clean text blocks with section headers:
  - The Regulatory Shift (what ESPR is, performance vs information requirements)
  - The Digital Product Passport (what a DPP is and why it matters)
  - Implementation Timeline (phased rollout from 2026 to 2030, presented as a vertical timeline with year markers)
  - Closing CTA tying back to the Dignitas partnership

### Timeline will use a vertical step layout

Each milestone (2026, 2027, 2028, 2029, 2030) shown as a step with a date badge and description, using the same card/border styling as the rest of the page.

---

## Technical Details

### Files modified

- **`src/pages/ProductPassport.tsx`** -- replace `espr_overall_score` usage with `Math.min()` of the four scores; update tier labels; add bottleneck explainer text; highlight the limiting metric
- **`src/pages/Manufacturers.tsx`** -- add new ESPR regulatory section with timeline between Trust section and Example Template link
- **Database** -- update `espr_overall_score` for all 3 templates to match their min score

### No schema changes needed

The `espr_overall_score` column remains; we just update its values and compute the display score client-side from the individual metrics going forward. This ensures backward compatibility.
