> **Superseded — historical record (26 Nov 2026).** This document reflects an earlier model and does not govern current work. Where it conflicts, follow [AGENTS.md](../AGENTS.md) and the canonical docs listed in [docs/README.md](README.md). Disposition: [docs/source-and-claims-register.md](source-and-claims-register.md).

# Brand Coherence Review + the Demand-Generation Gap

Written review only. No code was changed in this pass. Every claim below is quoted from the current source so it can be checked line by line.

Resolved decisions this review is written against:

- **Dignitas is the firm.** "Just In Time" entities become legal-footer material only.
- **The demand-generation answer is a qualified-lead guarantee** — flat fee, stated minimum of accepted buyer conversations, make-good if we miss.

---

## 1. Executive summary

Two findings.

**Finding A — the site presents three identities and never says which one you are hiring.** The header shows the Dignitas logo with a "Just In Time / Tech Services" wordmark next to it. The homepage `<title>` says "Just In Time Tech Services". The canonical URL says `dignitas.pk`. `src/lib/seo.ts` already declares `SITE_NAME = "Dignitas"`, and the practice pages already sign off as "— Dignitas" in their meta titles. So the codebase has already half-migrated to Dignitas while the visible chrome has not. A buyer landing from search reads three different vendors in the first five seconds.

**Finding B — there is no offer for the buyer whose only ask is "bring me customers."** The Growth Marketing & Performance practice is explicitly written for brands *already selling* — "The performance-marketing service line for brands already selling." The factory owner with product and no pipeline is currently routed into the **Brand & Creative Studio**, where the answer is brand identity ($3,800), a linesheet ($1,800), and outbound ($2,400) — a $7,800 bundle that installs assets and only *then* touches a buyer. Nothing on the site carries outcome risk on our side, and nothing states plainly what we will and will not promise on volume.

Everything else in this document is detail underneath those two findings.

---

## 2. Brand coherence audit, surface by surface

### 2.1 Header — `src/components/SiteHeader.tsx`

Current:

```tsx
<img src={dignitasLogo} alt="Just In Time Tech Services" className="h-9 md:h-11" />
<span className="text-[10px] uppercase tracking-[0.18em] text-muted-foreground">Just In Time</span>
<span className="text-xs font-medium text-foreground">Tech Services</span>
```

The Dignitas logo file carries a "Just In Time" alt text and a "Just In Time" wordmark beside it. This is the single most damaging conflict on the site, because it is the first thing every visitor reads and it is present on every route.

**Rule:** the logo is Dignitas, the alt text is "Dignitas", and the wordmark next to it is either removed or replaced with a descriptor of what the firm is (e.g. "Export infrastructure, Sialkot → US / EU"). No legal entity name appears in the header.

### 2.2 Footer — `src/components/SiteFooter.tsx`

Current:

```tsx
<p className="font-serif text-lg font-semibold">Just In Time Tech Services</p>
… Infrastructure-as-a-Service for Sialkot's export manufacturers …
<span>Just In Time Tech Services</span> · Sialkot, Pakistan
<span>Just In Time Trading Company LLC</span> · Wyoming, USA
<p>Operator of the Dignitas™ trademark.</p>
…
<li>Dignitas™ is a registered trademark of Just In Time Trading Company LLC.</li>
…
© {year} Just In Time Tech Services. All rights reserved.
```

The footer names the JIT entities five times and Dignitas twice — and, critically, frames Dignitas as a *trademark the real company operates*. That is exactly backwards from the decision made. It also contradicts `SITE_NAME = "Dignitas"` two files away.

**Rule:** the footer brand line becomes "Dignitas". The two-entity block survives, but demoted into the legal column as small print: "Dignitas is operated by Just In Time Tech Services (Sialkot, Pakistan) and Just In Time Trading Company LLC (Wyoming, USA)." Copyright line reads Dignitas. Delete "Operator of the Dignitas™ trademark" — under the new frame it inverts the hierarchy.

Note also that the footer prints a second, full offers index below the main columns — six audience groups of flat-rate offers. See §3 on taxonomy load.

### 2.3 Document head — `index.html`

Current:

```html
<!-- TODO: Set the document title to the name of your application -->
<title>Just In Time Tech Services — Sialkot to Global E-Commerce</title>
<meta name="author" content="Lovable" />
<meta name="twitter:site" content="@Lovable" />
<meta property="og:image" content="https://storage.googleapis.com/gpt-engineer-file-uploads/…" />
```

Three separate problems in one file: the wrong brand in `<title>`, leftover scaffold attribution (`author = Lovable`, `twitter:site = @Lovable`), and an `og:image` pointing at a **signed Google Storage URL with an `Expires` parameter**. That link expires; when it does, every share card that falls back to the document head renders blank.

**Rule:** brand the title as Dignitas, delete the Lovable author/twitter:site tags and the TODO comments, and remove the expiring `og:image` so hosting supplies the social preview.

### 2.4 Homepage — `src/pages/Index.tsx`

Current:

```tsx
<title>Just In Time Tech Services — Sialkot to Global E-Commerce</title>
<link rel="canonical" href="https://dignitas.pk/" />
<meta property="og:title" content="Just In Time Tech Services — Sialkot to Global E-Commerce" />
…
Just In Time Tech Services · Sialkot to Global   {/* hero eyebrow */}
```

Canonical says Dignitas; the title and eyebrow say Just In Time. Meanwhile the homepage's own ladder — rung `us-now` in `src/data/rungs.ts` — sells under the Dignitas name: *"Ship under our Dignitas seller-of-record."* So the homepage introduces the brand it doesn't use as its own name.

**Rule:** title, `og:title`, and hero eyebrow all become Dignitas.

### 2.5 Other pages carrying the wrong name

| File | Current string |
|---|---|
| `src/pages/About.tsx` | `useDocumentTitle("About — Just In Time Tech Services")`; body copy "Just In Time is two companies and one consultative wizard…"; two `<h2>` entity headings |
| `src/pages/Contact.tsx` | `<title>Contact — Just In Time Tech Services</title>`, matching description and `og:title` |
| `src/pages/Services.tsx` | `useDocumentTitle("Services Catalog — Just In Time Tech Services")` |
| `src/pages/OfferLanding.tsx` | JSON-LD `seller: { "@type": "Organization", name: "Just In Time Tech Services" }` |
| `src/pages/Store.tsx` | "Dignitas is our showcase of what the Just In Time pipeline produces" |

The `OfferLanding` case matters beyond copy: it publishes the wrong organisation name into structured data, so Google is being told the seller is Just In Time while the canonical domain is dignitas.pk. Fix the JSON-LD in the same pass as the visible copy or the two will keep disagreeing in search results.

The About page copy also references "one consultative wizard" — the wizard was deleted several passes ago. Same stale reference lives in `src/data/ctas.ts`, where the exported CTA vocabulary is still built around it:

```ts
/** Primary entry into the unified scoping wizard. */
openWizard: "Build my export plan",
skipToWizard: "Not sure where to start? Build my plan",
/** @deprecated — the advanced editor was merged into the unified wizard. */
openAdvancedEditor: "Build my export plan",
```

**Rule:** rebrand all five surfaces, delete the wizard references, and prune the dead CTA constants so the shared vocabulary file stops describing a flow that no longer exists.

### 2.6 Surfaces that are already correct

`/store`, `/custom`, `/pakistan`, `/m/:slug`, and the offer set all use Dignitas natively — `dignitas-brand-licensing`, `dignitas-listing-creation`, `dignitas-launch-pad`, the First Owner passport work. Under the "Dignitas is the firm" decision these need **no rename**; they simply stop being a separate brand universe and become the firm's own product line. That is a copy-framing change, not a naming change: today `/store` explains itself as a showcase of *someone else's* pipeline ("the Just In Time pipeline"); it should explain itself as the firm's own proof of work.

### 2.7 Naming rule table

| Element | Allowed value | Where it may appear |
|---|---|---|
| Firm name | Dignitas | Header, all titles, all `og:title`, all body copy, JSON-LD `Organization` / `seller`, copyright line |
| Legal entities | Just In Time Tech Services (Sialkot); Just In Time Trading Company LLC (Wyoming) | Footer legal small print, contracts, invoices, `/about` entity section only |
| Trademark line | "Dignitas™ is a trademark of Just In Time Trading Company LLC." | Footer legal column only, once |
| Product lines | Dignitas Showcase, Dignitas Made-to-Order, Dignitas Sialkot, Dignitas Passports, Dignitas Seller-of-Record | Their own routes and nav entries |
| Domain / canonical | `https://dignitas.pk` | Already consistent — do not change |

One additional integrity issue found while auditing names: the slug `expo-ready-kit` exists **twice** with different meanings and prices — as a $649 flat-rate offer in `src/data/offers.ts` and as a $2,400 deliverable in `src/data/deliverables.ts` (and inside the $7,800 `factory-to-faire-launch` bundle). A visitor who sees both will conclude one of the two prices is dishonest. This needs a rename or an explicit "starter vs full" distinction in copy.

---

## 3. Taxonomy audit — six ways to say the same thing

The site currently organises the same underlying work six ways.

| Surface | Organising idea | Who it's for | Overlap | Recommendation |
|---|---|---|---|---|
| Homepage ladder (`rungs.ts`, 7 rungs) | Journey stage: "Get set up without getting suspended" → "Grow what's already selling" | First-time visitor with no vocabulary | Every rung maps to a practice; `us-now` duplicates the seller-of-record offer set | **Keep** as the primary narrative. It is the only surface that sequences the work. |
| Symptom chips (`symptoms.ts`, 10) | The sentence the buyer says out loud | Same visitor, faster route | Each chip resolves to a practice + 2–3 deliverables — i.e. a compressed ladder | **Keep.** Best-performing shape on the site; it answers in one click. |
| Practices (`practices.ts`, 6) | Firm archetype: the law firm, the CPA firm, the customs brokerage… | Buyer who knows what kind of vendor they need | Full overlap with deliverables (practices *are* deliverable groupings) | **Keep** as the main service architecture. |
| Services catalog (`/services`) | Atomic SKUs | Returning client, price-checker | Pure superset of deliverables | **Demote.** Move out of primary nav; link from practice pages as "full price list". |
| Flat-rate offers (`offers.ts`, 6 audience groups) | Price point + audience: $49 audit, $99 starter, $299 test listing, $649 expo kit, $999 anchor, $1,299 launch pad | Paid traffic; closes on WhatsApp | Overlaps deliverables (see the `expo-ready-kit` collision) | **Keep, but quarantine.** These are ad landing pages, not site navigation. Remove from primary nav *and* from the footer index; the footer currently reprints all six groups. |
| Bundles (`bundles.ts`, 3) | Multi-practice engagements: European Green-Light Passport, US Clean-Hands Anchor, Factory-to-Faire Launch | Buyer ready to commit | Composed entirely of deliverables | **Keep**, surfaced from practices and symptom chips only. |
| "Work" nav dropdown | Our own commerce surfaces (`/store`, `/custom`, `/pakistan`) | Buyers of Dignitas products, not services | None with the above — different audience entirely | **Keep**, but label it as proof, not as a service. |

Header nav today is **Solutions / Services / Offers / About + Work dropdown** — four service taxonomies competing at the top level.

Proposed hierarchy:

```text
Dignitas
├─ Practices        (the six firms — main service architecture)
│   └─ Bundles      (surfaced inside practices, not top-level)
│       └─ Deliverables + /scope/:slug pricing
├─ Get customers    (NEW — the qualified-lead guarantee, §6)
├─ Work             (Showcase / Made-to-order / Sialkot / Passports)
├─ About
└─ Contact

Not in nav: /services (linked as "full price list"), /offers (paid-traffic destinations)
```

That takes the top level from six competing taxonomies to two service entrances — "what kind of firm do I need" and "I just want customers" — plus proof and contact.

---

## 4. Voice and positioning

The copy has two registers and they sit next to each other without a bridge.

**Register 1 — infrastructure contractor.** Homepage hero: *"De minimis is dead, the new tariff floor is 19%, and Stripe is suspending accounts on address-cluster signals."* Practice pages: HTS codes, Form 5472, EPR IDs, Section 321.

**Register 2 — consumer brand.** `/store`, `/pakistan`, First Owner, NFC passports, made-to-order.

Register 1 also carries a jargon problem that conflicts with the project's own stated copy rule (translate jargon — "ESPR" → "EU-compliant"). Current homepage subhead:

> "De minimis is dead, the new tariff floor is 19%, and Stripe is suspending accounts on address-cluster signals. Six practices — law, tax, customs, growth, brand, systems — under one roof."

A Sialkot factory owner reading that has to know three pieces of trade jargon before sentence two. Suggested rewrite in the same voice, jargon translated:

> "The duty-free window for small US parcels is closed, tariffs on your category start at 19%, and payment processors are freezing accounts that look like a Pakistani address cluster. We are the firm that handles all of it — legal, tax, customs, marketing, brand, and systems — under one roof."

Second example. Practice-page differentiator, currently:

> "PKR-friendly pricing without the $400/hour US law-firm meter."

Better as an outcome:

> "The same filings a US law firm does, at a fixed fee you can approve before we start."

Third. The About page opens with *"Just In Time is two companies and one consultative wizard…"* — wrong brand, and it leads with corporate structure instead of what the buyer gets. It should open with the firm's single promise and put the entity structure below the fold.

**The missing piece above all six practices.** Six firm archetypes with six differentiator lists and eighteen reference-firm names (Harbor Compliance, Bench, Flexport SME, Common Thread Collective, Red Antler, and so on) borrow credibility page by page, but no sentence anywhere says what *Dignitas* uniquely is. The closest thing that exists is the Setup Integrity Promise in `src/data/guarantees.ts`:

> "Setup Integrity Promise: if any account we set up gets restricted in its first 90 days because of how we set it up, we appeal and restore it on our dime — or refund the setup fee."

That is the strongest asset on the site and it is buried in offer accordions and `/about`. It should be the firm-level promise printed above the practice grid and in the footer.

---

## 5. The demand-generation gap

### 5.1 What the site does with "I just want customers"

Trace the three entrances:

1. **Symptom chip** — "I'm a factory with no buyer pipeline" resolves to the **Brand & Creative Studio** practice with `brand-identity`, `wholesale-linesheet-faire`, `linkedin-outbound` and the `factory-to-faire-launch` bundle at **$7,800**. The buyer asked for customers and was answered with a branding engagement.
2. **Ladder rung** — the nearest rungs are `expo` ("Walk into the expo with a complete buyer-facing kit") and `already-selling` ("Grow what's already selling"). One assumes a trade show on the calendar; the other assumes existing revenue. Neither serves a factory with product and no demand.
3. **Practice page** — Growth Marketing & Performance states its precondition in its own hero: *"The performance-marketing service line for brands already selling."* Its four sub-practices — attribution, retention, paid media, B2B pipeline — are three-quarters useless to someone with no traffic and no list.

So the buyer is told, correctly but unhelpfully, that they must first *become* the kind of company that can be marketed. That is true, and it is also why they leave.

### 5.2 The one thing that does address it, and its limits

`linkedin-outbound` ($2,400, Growth practice, "B2B pipeline") is the only demand-generation SKU in the catalog:

```
blurb: "Sales Nav lists targeting buyers at Faire, Joor, wholesale retailers;
        personalized outreach; meeting-booking ops."
outcomes: Sales Nav lists built · Personalized outbound sequence running ·
          Booked meetings dropped into your calendar
scopeBlurb: "For factories and B2B brands with a defined ICP."
```

Three limits:

- **It sells activity, not outcome.** "Sequence running" is an input. The buyer cannot tell whether $2,400 buys two meetings or twenty.
- **It is buried.** One SKU inside one sub-practice of a practice explicitly framed for companies already selling.
- **It carries a precondition most of the audience fails** — "a defined ICP." A Sialkot glove factory does not have one, and nothing on the site offers to build one.

### 5.3 The structural gap

Every other practice sells a **fact**: the LLC exists, the EPR ID is issued, the 5472 is filed, the store is live. Those are verifiable and we can guarantee them — hence the Setup Integrity Promise. Demand generation is the only category where the buyer wants a **probability**, and we currently respond by selling them more facts.

That is why the ladder over-scopes. Buying customers looks, from inside the catalog, like buying identity + linesheet + listing + outbound, because those are the facts adjacent to the outcome. The buyer reads it as being sold everything they are eligible for.

**The site needs one surface where Dignitas takes the risk instead of transferring it.**

---

## 6. Proposed offer — the qualified-lead guarantee

Written spec. Not built in this pass.

### 6.1 Positioning

Working name: **Buyer Pipeline** (a seventh practice, or a flagship offer sitting above the Growth practice).

The sentence a factory owner should recognise:

> "You make the product. We put real Western buyers in front of you — a set number of them, in writing, or you don't pay for the ones we miss."

Nav label: **"Get customers."** Deliberately the plainest string on the site.

### 6.2 What counts as a qualified lead

A conversation only counts when **all five** are true:

1. The contact is a decision-maker or direct gatekeeper for sourcing at the target company (buyer, category manager, owner, head of procurement).
2. The company sells in the buyer's target market and category.
3. The company clears a minimum size floor, stated at signing.
4. The contact has replied expressing interest — a real reply, not an open or a click.
5. The contact has agreed to a call, a sample request, a quote request, or a linesheet review.

Explicitly **does not count**: an accepted connection request, a "not now, circle back", an out-of-office, a competitor, an agency or reseller unless the buyer's ICP includes them, a contact the buyer already had a live relationship with, or any lead the buyer fails to respond to within five business days.

### 6.3 The guarantee mechanic

- Stated minimum of accepted buyer conversations per 90-day cycle, set at signing based on category and price point. Tiered — the number is not universal and should never be printed as a single site-wide figure.
- Both sides mark leads accepted or rejected in a shared sheet within five business days; unmarked leads default to accepted.
- **Make-good, not refund:** if we miss the minimum, we run additional cycle weeks at no fee until the number is met. This keeps us working rather than writing cheques, and it is honest — the input we control is effort, so the remedy should be more effort.
- Hard cap on the make-good period, stated in the contract, so the obligation is finite.
- **The buyer's obligations are part of the guarantee.** If they don't respond to leads within five business days, don't take booked calls, or can't supply samples and pricing, the minimum is suspended. Print this in the offer, not in the fine print — it is the single biggest reason such guarantees fail.

### 6.4 What it is built from

Existing, reusable:

- `linkedin-outbound` ($2,400) — the engine.
- `wholesale-linesheet-faire` ($1,800) — the asset a buyer asks for on reply.
- `expo-ready-kit` — follow-up material when the pipeline runs through a show.
- The `factory-to-faire-launch` bundle ($7,800) is the closest existing shape and should be repositioned as the **installed-assets prerequisite**, not as the answer to "get me customers."
- Marketplace and RFQ surfaces from the offer set — `alibaba-gold-onboarding`, `dignitas-listing-creation`, `us-test-listing-299`.

Genuinely new and needs building:

- **ICP definition sprint.** Removes the `linkedin-outbound` precondition. Category, target market, buyer titles, size floor, price positioning — one week, fixed fee, and it produces the numbers the guarantee is written against.
- **Lead ledger.** The shared accept/reject record. Without it the guarantee is unenforceable and unarguable. This is the real product; the outreach is the commodity.
- **Multi-channel pipeline retainer.** Outbound is one channel. Faire/Joor inbound, Alibaba RFQ response, and expo follow-up belong in the same engagement.
- **Reply-handling and quote support.** A factory that gets ten buyer replies and answers them in three days loses most of them.

### 6.5 Prerequisites, and what we install if they're missing

| Prerequisite | If missing |
|---|---|
| Product photography a Western buyer will accept | `packaging-photography` ($3,200) — non-negotiable; outbound without it fails |
| A linesheet with real MOQs and prices | `wholesale-linesheet-faire` ($1,800) |
| A domain and mailbox that survives spam filters | Deliverability tuning from the offer catalog — required before any sending |
| Something to send buyers to | Factory showcase site (in `factory-online-anchor`, $999). Full brand identity ($3,800) is **not** a prerequisite; today's routing implies it is |
| A US entity | **Not** a prerequisite for conversations. Only becomes one at PO stage — and the seller-of-record route (`us-now` rung) exists precisely so it never blocks a first order |

That last row is the fix for the over-scoping complaint: the current path front-loads legal and brand work that is not needed to get a buyer on a call.

### 6.6 Risk register — what we may and may not say

Safe to promise: a defined number of qualified conversations; named target accounts before we start; a written accept/reject ledger; make-good weeks; the buyer keeps every list, sequence, and contact.

Never promise: revenue, orders, POs, a conversion rate, a specific named retailer, or "customers" as a unit. The nav label may say "Get customers"; the contract must say conversations.

Disclose plainly: results depend on category and price competitiveness; a factory 30% above market will get meetings and no orders, and we will say so during the ICP sprint rather than after taking the fee. Reserve the right to decline an engagement on that basis — declining is itself a credibility asset.

### 6.7 Where it lives

- Nav: top-level **"Get customers."**
- Its own page, structured as a practice page but leading with the guarantee, the definition of a qualified lead, the buyer's obligations, and a sample lead ledger — the mechanic *is* the marketing.
- Symptom chip "I'm a factory with no buyer pipeline" re-routes here instead of to Brand & Creative Studio.
- New chip: "I have product but nobody to sell it to."
- Ladder: sits between `expo` and `already-selling` — after you look credible, before you have revenue to optimise. This is currently the gap in the ladder.
- Growth Marketing & Performance keeps its "already selling" framing and links here for everyone who isn't.

---

## 7. Prioritized action list

**Tier 1 — high impact, low effort**

1. Header logo alt + wordmark → Dignitas. One file, every route.
2. `index.html`: Dignitas title, delete Lovable author/twitter:site, delete the expiring `og:image`, delete TODO comments.
3. Homepage title / `og:title` / hero eyebrow → Dignitas.
4. `OfferLanding.tsx` JSON-LD `seller` → Dignitas (structured-data correctness).
5. Footer: Dignitas brand line and copyright; entities demoted to legal small print; drop "Operator of the Dignitas™ trademark".
6. About / Contact / Services titles → Dignitas; delete the "consultative wizard" sentence.

**Tier 2 — medium effort, high impact**

7. Print the Setup Integrity Promise above the practice grid and in the footer — the firm-level promise that is currently missing.
8. Rewrite the homepage subhead with jargon translated; apply the same pass to the six practice differentiator lists.
9. Resolve the `expo-ready-kit` slug and price collision ($649 offer vs $2,400 deliverable).
10. Prune dead wizard vocabulary from `src/data/ctas.ts`.
11. Reframe `/store` as the firm's own proof of work rather than "the Just In Time pipeline".

**Tier 3 — structural, plan separately**

12. Build the qualified-lead guarantee surface per §6, including the ICP sprint and lead ledger.
13. Re-route the "no buyer pipeline" symptom chip and add the "product but nobody to sell it to" chip.
14. Collapse the nav to Practices / Get customers / Work / About / Contact; demote `/services` and remove `/offers` from nav and the footer index.
15. Insert the pipeline rung into the ladder between `expo` and `already-selling`.
