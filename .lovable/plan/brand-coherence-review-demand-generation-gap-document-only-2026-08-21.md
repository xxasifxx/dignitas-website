> **Superseded — historical record (26 Nov 2026).** This document reflects an earlier model and does not govern current work. Where it conflicts, follow [AGENTS.md](../../AGENTS.md) and the canonical docs listed in [docs/README.md](../../docs/README.md). Disposition: [docs/source-and-claims-register.md](../../docs/source-and-claims-register.md).

# Brand Coherence Review + Demand-Generation Gap (document only)

No site code changes in this pass. The deliverable is one written review saved to the project so it can be acted on later.

## What gets produced

A single markdown document, `docs/brand-coherence-review.md`, structured as:

**1. Executive summary** — the two findings in one page: the site presents three competing identities, and it has no offer for the buyer who only wants customers.

**2. Brand coherence audit, surface by surface**
Each item names the exact surface, what it currently says, why it conflicts, and the corrective rule under the resolved decision that **Dignitas is the firm**:
- Header logo + "Just In Time Tech Services" wordmark
- Footer brand blurb, dual-entity block, trademark line
- Page titles, meta descriptions, canonical URLs, Open Graph tags (currently mixed)
- Homepage hero eyebrow and H1 voice
- Practice pages' reference-firm framing (six archetypes with no firm-level promise above them)
- `/store`, `/custom`, `/pakistan`, `/m/:slug` — where "Dignitas" is already the brand and therefore already correct
- Naming rule table: firm name, legal entity lines, product-line names, trademark attribution — where each is allowed to appear

**3. Taxonomy audit**
Inventory of the six parallel ways the site organizes the same work (ladder rungs, practices, services catalog, flat-rate offers, bundles, Work menu). For each: what job it does, who it serves, where it overlaps another, and a recommendation to keep, merge, or demote. Ends with a proposed single hierarchy — noted as a recommendation, not built here.

**4. Voice and positioning**
Where the copy swings between B2B infrastructure contractor and consumer brand, with concrete before/after lines showing the unified Dignitas voice (plain-spoken, benefit-led, jargon translated).

**5. The demand-generation gap**
The substantive section. Documents that Growth Marketing & Performance presumes a buyer who is already selling (attribution, retention rebuilds, PPC), so the factory owner with product and zero pipeline is routed into infrastructure work and asked to trust a long chain before any order appears. Traces the current journeys that strand this buyer (homepage symptom chips, ladder rungs, practice pages) and names the missing surface.

**6. Proposed offer: qualified-lead guarantee**
A written spec, not code:
- Positioning and the sentence a factory owner would recognize
- What counts as a qualified lead / accepted buyer conversation, and the disqualification list
- The stated minimum per cycle and the make-good mechanic if we miss it
- Which existing catalog items and offers the work draws on (outbound, Alibaba RFQ, expo kit, marketplace listing) versus what is genuinely new
- Prerequisites the buyer must already have, and what we install first if they don't
- Risk register: what we can honestly promise on volume, and the claims to avoid
- Where it would live in the site structure and how the homepage triage would route to it

**7. Prioritized action list**
Findings ordered by effort against impact, so the follow-up build pass can be scoped from it directly.

## Technical notes

- One new file: `docs/brand-coherence-review.md`.
- No changes to components, data files, routes, SEO metadata, or the backend.
- Claims about current copy are quoted from the actual source files so the review stays verifiable.
