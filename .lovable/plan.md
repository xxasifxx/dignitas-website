## Goal

Use the drafted advertising copy to make each of the four bundle pages feel like a real sales page — without redesigning the catalog architecture you've already approved.

## Scope

Edit only:
- `src/data/catalog.ts` — extend the `Bundle` type with optional marketing fields (`headline`, `pitch`, `proofPoint`, `ctaLabel`).
- `src/pages/BundleDetail.tsx` — render the new fields above the existing "Who it's for" / deliverables blocks.
- `src/components/BundleCard.tsx` — surface the one-line `headline` on the index card if it's short enough.

No new routes, no new components, no schema changes.

## What gets added per bundle

For each of the 4 bundles, the catalog will carry:

- **headline** — the agent's H2 line ("Transform Your Legacy Factory…", "Immediate US Walmart & Amazon Volume…", "Own Your US Brand…", "Dominate Shopify, Amazon, and Walmart Simultaneously")
- **pitch** — the 1–2 sentence "stakes" paragraph that follows (e.g. "International buyers do not wire $50,000 to a Gmail address…", "Over 80% of international Walmart applicants are rejected…")
- **proofPoint** — a single highlighted stat/fact pulled from the copy, shown as a callout strip (e.g. "80%+ of international Walmart applicants are rejected", "USPTO trademark wait: 8+ months", "EU ESPR mandate now blocks non-compliant goods at customs")
- **ctaLabel** — the agent's button text ("Start Your Digital Rescue Today", "Launch on Walmart US Today", "Build Your Sovereign US Brand", "Scale Your Export Empire") used in place of the generic "Start with this bundle"

Deliverables lists stay as-is (they already match the agent's bullets). The Dignitas Fast-Track `investmentNote` will be tightened to mention the "1.5%–2.5% routing fee on cleared US volume" callout that was missing.

## New BundleDetail.tsx layout

```text
[ Bundle N · tier ]
[ H1: bundle.name ]
[ Headline serif subtitle (NEW) ]
[ Pitch paragraph (NEW) ]

[ Proof-point strip — gold-bordered, single line (NEW) ]

[ 3-up: Investment | 0% Equity | Pathway ]   ← unchanged

[ Who it's for ]                              ← unchanged
[ Flat-rate deliverables ]                    ← unchanged
[ Composed of these services ]                ← unchanged

[ CTA row using ctaLabel + WhatsApp ]         ← label change only
```

## Out of scope

- Rewriting the à la carte / intelligence sections — those already live on `/services` and don't need bundle-page treatment.
- Touching pathway pages, the home page, or `/inquire`.
- Any copy the agent wrote that conflicts with the UX you've already approved (e.g. emoji bullets, separate "A La Carte Menu" page).
