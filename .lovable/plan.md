## What changed from the prior plan

Reframing only — no new mechanics. Everything the quiz produces is a **proposal/estimate** that kicks off a free consultation. Nothing is auto-charged. The "flag for human review" language is dropped because *every* line is human-reviewed before any invoice is issued.

Everything else from the prior plan stands (platform-first quiz, multi-select platforms, labor + pass-through split, mirrored growth retainers, 5-tier volume discount on labor subtotal, situation-first flow, launch-month-included bundles).

---

## Language and UI changes

**Throughout `FindYourFit.tsx` and `Inquire.tsx`:**

| Before | After |
|---|---|
| "Cart" / "Checkout" / "Buy" | "Your proposal" / "Request consultation" / "Send to JITTS" |
| "One-time total" | "Estimated one-time investment" |
| "Monthly recurring" | "Estimated monthly (post-launch, optional)" |
| "12-month projection" | "Estimated year-one investment" |
| "Add to cart" | "Add to proposal" |
| Result-screen CTA "Checkout" | "Book free consultation" |

**Result-screen header copy:**

```text
Your draft proposal

Nothing here is final. Send it over and we'll walk through every line
on a free 30-min call — adjust platforms, swap services, change the
launch timing. You only see an invoice after we both agree.
```

**Each line item shows a small "Editable on the call" hint** rather than appearing locked.

**Pass-through line items** keep their "billed by Alibaba directly" / "billed by Shopify directly" sub-labels — that distinction is *more* important now because the user understands JITTS isn't collecting those.

**"Other platform" free-text** is no longer "Flagged for human review" — it's just "We'll price this on the call." Same treatment everywhere — no special flag, because the consultation handles all line items the same way.

---

## Inquiry submission

`Inquire.tsx` form CTA changes from "Submit inquiry" to **"Send proposal & book consultation"**. Submitted payload still includes the structured stack (`platforms`, `bundles`, `services`, `recurring`, `customPlatform`, computed `laborSubtotal`, `volumeDiscount`, `passThroughs`, `monthlyEstimate`) so the human reviewing it has the same breakdown the client saw.

Confirmation screen copy:

```text
Proposal received.

We'll reply within one business day to schedule your free
30-minute walkthrough. No invoice is issued until after that call
and your written go-ahead.
```

---

## Files affected

Same set as prior plan — only string changes plus the confirmation copy. No additional components, no state changes.

- **`src/pages/FindYourFit.tsx`** — copy swap, header reframe, CTA rename, "Editable on the call" hints.
- **`src/pages/Inquire.tsx`** — CTA rename, confirmation copy, drop any "needs review" badge logic.
- **`src/data/catalog.ts`** — no schema changes from this revision; drop the `requiresReview` boolean if I'd added one in earlier drafts (it isn't needed).
- **`src/components/BundleCard.tsx`** — change any "Add to cart" → "Add to proposal" if present.
- **`src/components/CartDrawer.tsx`** — verify nothing in the drawer says "checkout"; if it does, swap to "Review proposal" / "Send to JITTS".

---

## Order of operations

Unchanged from prior plan, with the copy swap folded into each file edit as it's touched. No extra step.
