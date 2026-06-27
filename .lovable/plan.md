## Round-5 researcher follow-up brief

Create a single new file at `/mnt/documents/researcher-round-5-followups.md` capturing the 12 close-out items from the prior chat reply. No code changes, no catalog edits — this round is pure spec disambiguation so the next reply is buildable as-is.

### File structure

1. **Preamble** — one paragraph: round-4 answered the business-decision gaps, but the resulting spec still can't be implemented deterministically. This round is close-out only; no new scope is being introduced.

2. **§1 Slug reconciliation table (mandatory deliverable)** — request a single table with three columns: `slug referenced in rules` / `resolution (existing catalog slug | net-new in §E | phantom – define or delete)` / `notes`. Enumerate the specific unresolved slugs: `amazon-seller-central-setup`, `ein-registration`, `us-bank-account`, `us-subsidiary-integration-audit`, `3pl-inventory-receiving`, `us-llc-formation-deferred`, `sor-core-listing` (vs `sor-core-listing-flat-fee`). State that any slug appearing in a rule but not in this table is treated as a phantom and dropped at build time.

3. **§2 Asset chip inventory expansion** — list the asset tokens referenced by §G persona leaves and §H umbrella aliases that don't appear on Screen 2 (`pk-ntn`, `alibaba-gold`, `us-bank`, `eu-oss-vat`, `eu-rp`, `uk-ltd`, `offshore-flag`). Demand either (a) Screen 2 expands to include them with exact chip labels and grouping, or (b) the affected persona leaves are removed. No middle ground.

4. **§3 Formal BNF** — request the literal production rules with operator precedence and tokenization for `:`, `⊇`, `⊉`, `!`, `&&`, `||`, `>=`, `<=`, `=`. Worked examples are not a grammar.

5. **§4 Rule-set expansion** — demand minimum 10 rules covering the gaps named in the reply: `pk-factory × domestic-b2b`, `foreign-brand × find-pk-manufacturer`, every `eu-market` path, every `payment-rails` path, and at minimum one rule per persona leaf.

6. **§5 Leaf → rule mapping table** — for each of the 12 leaves in §G, name which rules fire and in what order.

7. **§6 Mutex contradiction with round-4 business decisions** — flag the §M block on `pk-factory + revenue-share`. Ask the researcher to either reconcile with the round-4 approval or justify the override in writing.

8. **§7 Rule 2 vs §K truth-table contradiction** — ask which is authoritative when channel:amazon is selected with upfront + standard + no entity.

9. **§8 Volume-discount order of operations** — for `amazon-poa-development`, specify whether the 50% credit guarantee applies pre- or post-volume-discount. Request a worked numeric example.

10. **§9 MoR GMV display in workspace** — how is the tiered take-rate surfaced pre-checkout: line item, footnote, projected monthly bill, nothing? Provide exact UI copy.

11. **§10 UK/GCC split-cart completeness** — three sub-questions: (a) what does the locked UK module visibly contain, (b) does Screen 6 lead capture still apply when UK is the only output, (c) is GCC identical to UK or a separate flow.

12. **§11 Screen 2 zero-asset default** — specify whether a non-partner user with no assets must explicitly tick "none of the above" or can advance with all chips unchecked.

13. **§12 `is_scoping_consult=true` semantics** — define exactly what the solver does when this flag is true: bypass all seeding, inject only `custom-scoping-consult`, or coexist with other seeds.

14. **Close-out clause** — state that once §1–§12 land, implementation begins immediately; any further ambiguity will be resolved by Dignitas in-house without another round.

### Deliverable

A single markdown file under `/mnt/documents/`. No code, catalog, or wizard changes.
