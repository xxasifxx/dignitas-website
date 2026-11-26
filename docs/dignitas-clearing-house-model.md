> **Superseded — historical record (26 Nov 2026).** This document reflects an earlier model and does not govern current work. Where it conflicts, follow [AGENTS.md](../AGENTS.md) and the canonical docs listed in [docs/README.md](README.md). Disposition: [docs/source-and-claims-register.md](source-and-claims-register.md).

# Dignitas as an extensible clearing house — conceptual model

Planning document. Defines the model the website and product architecture must express. Not copy, not a nav spec, not a fixed vertical list. Written against the current codebase state: six practices, a qualified-lead guarantee (`/get-customers`), a Shopify showcase (`/store`), a physical/First-Owner retail concept (`/pakistan`), NFC/DPP passports, and an expo/trade-show motion already present in the ladder (`rungs.ts`) and deliverables (`expo-ready-kit`, `packaging-photography`).

The brand-coherence review (§3) already flagged the risk this document exists to prevent: "six practices" and "three identities" were treated as the architecture, when they are two of many possible *surface groupings* over one underlying mechanism. This document names that mechanism.

---

## 1. The core claim: what kind of thing Dignitas is

Dignitas is not a services firm that also sells products, and not three businesses (JIT Tech Services, JIT Trading LLC, Dignitas-the-brand) that happen to share a website. It is a **clearing house**: an entity that sits between two sides of a trade who cannot yet transact directly, absorbs the risk and paperwork of that gap, and gets paid for making the transaction settle.

A clearing house has four properties that a "services firm" does not, and the site/product architecture should be judged against all four:

1. **It stands in the middle of every transaction, not beside it.** Dignitas is the seller-of-record, the appealer of the suspended account, the guarantor of the qualified lead, the name on the NFC passport. It is not an agency advising a client from the sidelines — it is counterparty of record on the thing that has to clear.
2. **It is domain-agnostic; the domains are wedges into it.** A law firm has one specialty. A clearing house's specialty is *clearing* — the specific asset class (legal filings, buyer leads, photography, physical goods, brand equity) is a wedge chosen because it is where friction is highest today, not a boundary on what the firm is.
3. **It profits from throughput and repetition, not from bespoke hours.** Every one-off engagement should be shaped so it strengthens a reusable instrument (a guarantee, a ledger, a passport schema, a proof asset) rather than terminate in a single delivered artifact.
4. **Its credibility compounds across verticals instead of resetting.** Trust established by "Dignitas restored my Amazon seat" should transfer to "Dignitas will get my Faire buyers" and to "Dignitas is the name on my product's NFC tag" — one ledger of kept promises, not six separate reputations.

The architecture question is therefore never "how many verticals do we show" or "which of the six practices is primary." It is: **what is the clearing mechanism, who are the sides it clears between, and which wedge is the cheapest entry point today into a system designed to hold arbitrarily many wedges tomorrow.**

---

## 2. Actors — the sides being cleared

Keep this list open-ended by function, not by industry. Four recurring roles appear across every existing surface; new verticals will populate the same roles rather than invent new ones.

- **The Maker.** Has a real capability to produce (a Sialkot factory, an artisan, eventually a maker in another geography or category) but lacks one or more of: a compliant Western legal/financial identity, buyer-facing credibility, distribution, or proof of authenticity.
- **The Counterparty.** The Western buyer, platform, regulator, or bank that will transact with the Maker only if risk is pre-cleared: a procurement officer who needs a W-9 and US LLC, a marketplace that needs a clean seller identity, a customs authority that needs a Digital Product Passport, an end consumer who wants to know a product is real and who made it.
- **Dignitas (the clearing house).** Holds the instruments that let the first two sides trust each other without doing the diligence themselves: entities, guarantees, ledgers, passports, seller-of-record status, verified proof-of-work.
- **The Proof Node.** A physical or digital place where the clearing becomes visible and repeatable to a *new* Maker or Counterparty who hasn't transacted yet — an expo booth, a retail concept like Brands Village, a showcase storefront, a case study, a passport a consumer scans. Proof Nodes are not a fifth business; they are the demand-generation layer of the same clearing house, and every vertical needs one.

Design implication: every new page, product, or vertical should be answerable in these four roles before it gets a taxonomy slot. If a proposed feature can't say who the Maker is, who the Counterparty is, and what instrument Dignitas is clearing between them, it is not yet a wedge — it is a feature idea.

---

## 3. Transaction types — what actually moves through the clearing house

These are the *asset classes* the clearing mechanism operates on. A vertical is a bet about which asset class is highest-friction for a given Maker/Counterparty pair right now; the same four asset classes recur under every practice, product, and vertical the site currently has or could add.

1. **Identity clearing** — establishing that the Maker is a real, compliant, addressable legal/financial counterparty (LLC, EIN, trademark, bank rail, tax filings, platform seller account). Today's law/tax/systems practices.
2. **Demand clearing** — establishing that a real buyer exists and is willing to transact (qualified leads, RFQ response, marketplace listings, expo introductions). Today's Growth practice and the `/get-customers` guarantee.
3. **Provenance clearing** — establishing that a specific physical good is what it claims to be, from whom it claims to be from (photography, packaging, NFC passports, First Owner marks, ESPR Digital Product Passports, Brand Registry). This is the asset class photography, passports, and the Pakistan/First-Owner concept all belong to — it is one wedge, not incidental decoration on the others.
4. **Distribution clearing** — establishing that the good can physically and commercially reach the counterparty (customs, seller-of-record, marketplace operations, retail/showcase placement, `/store`).

The reason "photography" must not be modeled as its own vertical business, and also must not be buried as a line-item deliverable under Brand & Creative, is that it is the *primitive instrument of provenance clearing* — the same instrument that also makes expo kits credible, makes marketplace listings convert, and makes a passport scan resolve to something real. Treat it as shared infrastructure (§4) that every vertical wedge draws on, not as a vertical of its own and not as a sub-line of one existing practice.

---

## 4. Shared infrastructure — the common DNA every vertical is built from

This is the layer that must be engineered once, generically, so that a new vertical is an act of *configuration*, not a rebuild. If a wedge needs a bespoke version of any of these, the DNA is leaking and the platform is reverting to bespoke-services mode.

- **Entity and identity rails** — the pool of legal entities, EINs, bank rails, marketplace seller accounts, and the isolation discipline (one client, one IP, one bank rail) that keeps them from cross-contaminating. Reusable across any Maker, any category.
- **The guarantee/ledger primitive** — the pattern behind the Setup Integrity Promise and the qualified-lead ledger: a plainly stated commitment, a shared record of what counts, a make-good mechanic, and disclosed exclusions. This primitive should be extractable and re-instantiable for *any* future clearing claim (a provenance guarantee, a distribution SLA, a financing guarantee) without new contract language being invented from scratch each time.
- **The proof/passport schema** — a generic "this thing is real and here is its chain of custody" object (photography, NFC tag, DPP, First Owner record, case-study writeup) that can attach to a product, a factory, a shipment, or a deal. Build it once as data, not once per vertical as a one-off feature.
- **The pricing/packaging grammar** — flat-fee, fixed-scope, guarantee-backed offers structured the same way regardless of category (see the offers/deliverables/bundles layering already in the codebase). New verticals should slot into this grammar, not invent a new pricing shape.
- **The routing/diagnosis layer** — symptom → prerequisite → offer, already proven on the homepage ladder and symptom chips. This is the generic "figure out what a stranger needs" engine; a new vertical adds symptoms and prerequisites to the same engine rather than a parallel funnel.
- **The trust ledger (reputation layer)** — a single, cross-vertical record of engagements delivered, guarantees kept, and proof produced, so that credibility earned in one wedge (legal) visibly reduces perceived risk in another (buyer pipeline, or a brand-new vertical) instead of resetting to zero.

The architectural discipline this implies: **no vertical should be allowed to ship its own bespoke version of an entity rail, a guarantee, a proof schema, a pricing shape, or a routing funnel.** Every new vertical is a thin layer of category-specific symptoms, deliverables, and proof content sitting on the six shared primitives above.

---

## 5. Vertical wedges — a pattern, not a list

Do not fix the count or the names. Model verticals as instances of a repeatable pattern so the architecture can absorb a seventh, eighth, or twentieth wedge without a redesign.

A wedge is defined by three coordinates, all of which can vary independently:

- **Which asset class** (identity / demand / provenance / distribution — §3) it clears predominantly.
- **Which Maker segment and geography** it currently serves (Sialkot export manufacturers today; nothing in the model restricts this to Pakistan or to manufacturing specifically — the same clearing mechanism generalizes to any maker who needs a Western-facing identity, buyer, provenance, or distribution instrument).
- **Which Counterparty and channel** it clears into (a US marketplace, an EU customs regime, a wholesale buyer, an individual consumer, a bank).

The current six practices, the buyer-pipeline guarantee, the Showcase/Store, First Owner/Pakistan, and expo/events are all legible as points in this same three-axis space — not as a fixed taxonomy that happened to reach six. The corollary for planning: **resist any request to "finalize" the vertical list.** The site and product should expose a wedge-creation pattern (symptom set + prerequisite deliverables + proof node + guarantee instance, all built from shared DNA) so that adding a new wedge is a content and configuration exercise, never a re-architecture. New wedges are validated by evidence of friction (a repeatable symptom a Maker states, a Counterparty who won't transact without a specific instrument), not by planning-time ambition.

---

## 6. Trust mechanisms — why a stranger transacts through the middle

Every clearing house lives or dies on why either side trusts the middle more than they trust each other. Name the mechanisms explicitly so the site architecture always has somewhere to put them, rather than letting each vertical invent its own credibility story (the current "eighteen reference-firm names, no house-level promise" problem):

- **Contractual guarantees with a stated remedy** — the Setup Integrity Promise, the qualified-lead make-good. Generalize this as the default trust primitive for every wedge (§4).
- **Physical/verifiable provenance** — photography, NFC passports, First Owner marks, ESPR DPPs: trust anchored in an artifact a Counterparty or consumer can independently check, not in Dignitas's word alone.
- **Reference-set borrowing** — naming the canonical firm a wedge mirrors (Harbor Compliance, Bench, Flexport). Useful for orientation, but subordinate: it should never be the only credibility signal on a page, and it must never substitute for the house-level promise.
- **Repeat-transaction ledger transparency** — the shared accept/reject sheet pattern in the buyer-pipeline guarantee is itself a trust mechanism (both sides can see the record), and should be treated as a template for any future wedge that involves a probabilistic outcome.
- **Isolation discipline as a trust signal** — one client/one IP/one bank rail is not just an operational safeguard, it is marketed *as* a reason to trust the house with identity clearing. Every wedge should ask whether it has an equivalent "we designed the failure mode out" story to tell.

Site implication: a single, house-level trust layer (promise + proof + ledger + isolation story) should appear once, prominently, above any per-wedge trust content — not be re-derived per practice page as differentiator bullets.

---

## 7. Liquidity loops — how the clearing house compounds instead of resetting per deal

A clearing house becomes more valuable as it clears more transactions, because each cleared transaction produces reusable liquidity for the next one. Name the loops explicitly so product decisions are evaluated on whether they *feed* a loop, not just whether they close a deal:

- **Proof loop:** every engagement (a filed 5472, a restored seller account, a booked buyer meeting, a shipped First Owner product) produces a case study / passport / ledger entry that becomes acquisition content and trust collateral for the *next* Maker or Counterparty — including in wedges it wasn't produced in.
- **Instrument loop:** every entity, bank rail, or seller account set up for identity clearing is itself an asset that can be reused, cloned, or offered as a seller-of-record shortcut to the next Maker who isn't ready to own their own (the `us-now` rung pattern) — a liquidity pool of "ready-made clearing capacity," not a one-off setup.
- **Demand loop:** every qualified buyer conversation, RFQ, or marketplace listing produced for one Maker builds category-level buyer/channel knowledge (which buyers exist at ISPO, which Faire categories convert) that lowers the cost of the *next* Maker's demand clearing in the same category.
- **Supply loop:** every proof node (expo booth, Store listing, Brands Village presence) that gets in front of Counterparties also gets in front of *new Makers* who see Dignitas operating in the wild and want to be cleared next — the wedge markets the house, and the house recruits the wedge's next customer.

Design implication: product surfaces should be built to *emit* structured data into these loops (a completed engagement becomes a taggable proof object; a buyer conversation becomes a reusable category signal) rather than being modeled as terminal, one-off transactions recorded only in an invoice.

---

## 8. Global proof nodes — events, export, and physical presence as the front door, not a vertical

Trade shows (ISPO, Medica, Canton, MAGIC), the physical retail concept (Brands Village / First Owner), and the export "look credible before the buyer Googles you" motion already in the ladder are not a fourth business alongside services/products/passports. They are **the physical instantiation of the Proof Node role (§2)** — the place a stranger first encounters evidence that the clearing house works, before they need any specific wedge.

Model proof nodes on two axes:

- **Digital proof nodes** — `/store`, `/pakistan`, `/m/:slug` passport pages, case studies, the guarantee/ledger pages themselves. Low-cost, always-on, infinitely repeatable.
- **Physical proof nodes** — expo booths, Brands Village, any future showroom or pop-up. High-cost, occasional, but disproportionately trust-building because they are unfakeable in person.

Both kinds do the same job for the architecture: they are **the first impression of the Dignitas product line to the world**, not a sales channel for one vertical. This has two direct implications for planning:

1. Every physical/event presence should be built to generate proof objects (photography, passports, case studies, buyer contacts) that feed straight back into the shared infrastructure (§4) and the loops (§7) — an expo booth that doesn't produce reusable proof assets is a missed instrumentation opportunity, not just a trade-show cost.
2. Proof nodes should be positioned in the architecture as the *entry layer above all wedges* — the equivalent of "Work" in the current nav, but understood structurally as the demand-generation and trust layer for the whole house, not as one more item competing with Practices/Get customers for top billing.

---

## 9. Phased surface — how the website/product should express this without premature narrowing

Sequence what gets built, not what gets claimed. The conceptual model above should govern every phase; only the *visible surface area* should change.

**Phase 1 — one clearing house, few wedges, infrastructure invisible.**
Ship what exists today (identity, demand, provenance-lite via photography/passports, distribution) as 2-4 legible entry points, each clearly an instance of the shared primitives even if the primitives aren't named on the page yet. Do not publish a "how many verticals" number anywhere in copy, IA, or nav — the brand-coherence review's six-taxonomy problem was caused by exactly this kind of premature enumeration. Nav and IA should express *roles* (get identity-cleared, get customers, get proof, see proof) rather than a fixed practice count.

**Phase 2 — name the shared infrastructure internally; start reusing it visibly.**
Once two or more wedges lean on the same guarantee/ledger/proof-schema pattern, expose that reuse to the buyer as a single house-level trust layer (§6) rather than duplicating differentiator lists per wedge. This is the point at which "Dignitas" as a house-level promise should outrank any individual practice or product line in the hierarchy — a structural echo of the "Dignitas is the firm" decision already made for branding.

**Phase 3 — externalize the wedge-creation pattern.**
Once three-plus wedges exist cleanly on the shared DNA, the IA should be able to add a new wedge (new asset-class emphasis, new Maker segment, new geography, new Counterparty channel) as a configuration exercise: new symptoms, new prerequisite deliverables, a proof node, an instance of the guarantee primitive — without new information architecture, new pricing grammar, or a new trust story being invented. This is the signal that the platform, not just the brand, has become extensible.

**Phase 4 — proof nodes become the primary acquisition surface across wedges.**
Once the loops (§7) are producing enough proof volume, the digital and physical proof nodes (Store, passports, Brands Village, expo presence, case studies) should carry more new-Maker and new-Counterparty acquisition weight than direct wedge marketing — because the strongest evidence that the clearing house works is other transactions already visibly clearing through it.

At no phase should the site claim, structurally or in copy, that the wedge list is closed. The IA primitive to protect across all four phases is: **a wedge is data (symptoms, prerequisites, proof, guarantee instance) configured onto shared infrastructure, never a new section of the site invented from scratch.**

---

## 10. Anti-patterns to hold the line against

Named because each has already appeared in the codebase or in adjacent planning documents, and each would re-introduce the "three identities" / "six fixed practices" problem this model is built to prevent:

- **Treating the practice count as the architecture.** Six is today's count of wedges instantiated on the shared DNA; it is not a design constraint. Nothing in the nav, the data model, or the marketing should imply the number is fixed or complete.
- **Modeling photography (or any single proof instrument) as its own vertical business.** It is shared provenance-clearing infrastructure used by every wedge; giving it a standalone business identity fragments the same trust asset the way "three identities" fragmented the brand.
- **Letting Store/Pakistan/expo read as a separate business from the services practices.** They are the proof-node layer of the same clearing house and should be framed, sequenced, and cross-linked as such — visibly built from the same guarantee/proof/entity primitives as every wedge, not as a stylistically distinct consumer-brand universe bolted onto a B2B services site.
- **Selling facts where the buyer wants a probability, without a guarantee instrument.** The demand-generation gap already diagnosed (brand-coherence review §5) is the general failure mode of any wedge that skips the guarantee/ledger primitive; every new wedge needs an instance of it before launch, not a "buy activity" SKU as a stand-in.
- **Borrowing credibility per-wedge (reference-firm lists) instead of building the house-level trust layer once.** Eighteen reference firms and no Dignitas-level promise is a symptom of vertical-first thinking; the fix generalizes beyond the six current practices to every future wedge.
- **Building a bespoke pricing, guarantee, or routing mechanism for a new wedge instead of instantiating the shared grammar.** The moment a wedge needs its own funnel shape, the platform has quietly become "three businesses" again.
