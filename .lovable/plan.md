# The prospectus as one argument, not 18 pages

## What the slides add up to
Read together, the slides don't describe a list of businesses. They describe **one decision machine** that is used again and again:

- 06 Define → Qualify → Compare → Authorize
- 13 Define → Source → Evaluate → Contract → Verify
- 14 Evidence → Mandate → Commitment → Measured outcomes
- 15 Originate → Evaluate → Authorize → Execute → Learn
- 17 Define → Authorize → Invite → Evaluate → Award

Each is the same gate seen from a different seat: the customer's, the supplier's, the capital's, the leader's and the programme's. Dignitas is the institution that runs that gate fairly and keeps the record. The rest of the deck supplies what passes through the gate (products, people, facilities, technology) and the reason to trust it (Sialkot's history).

A second pattern: every slide says what is **not** claimed, for example "no contract awarded" or "no realized savings". That restraint is the brand. The site should make it visible rather than hide it in fine print.

## The four questions a serious reader brings
The 18 slides sort into four questions. These become the four sections of the prospectus. There are no numbered tabs.

1. **Why here?** — 01 Opening, 02 Sialkot, 03 Industry to technology, 12 Beyond export
2. **Why you?** — 04 The institution, 05 Impressions Salon, 08 Photography, plus the photographers offer
3. **How do you decide?** — 06 Discovery, 07 Lumbar belt, 13 Merit, 14 Capital, 09 Shared capability
4. **What am I joining?** — 10 Technology, 11 Professional standard, 15 Leadership, 16 Founding, 17 Programme, 18 Prosperity

Opening the prospectus shows these four questions as the entry points. Inside, the reader sees which question they are in and can move to any other.

## Show, don't tell: one undertaking travels through the whole site
The reader is not asked to read about the gate. They push a real example through it.

- The example is the **lumbar support belt** (from the new slide 07). It is the most concrete undertaking in the deck.
- A small, persistent "undertaking tracker" follows the reader. It records how far the belt has gone: requirement defined, demand qualified, manufacturer selected on merit, capital type matched, passport issued, market access authorized.
- Each chapter in "How do you decide?" moves the belt one gate further, and the reader performs the step: score suppliers blind, match the belt to the right kind of capital, choose Stop, Pilot or Full feasibility.
- Choosing Stop is allowed and is shown as capital preserved. That demonstrates the slide 06 line, "the guarantee is a process, not a positive conclusion".
- The belt ends in chapter 10 with a mock NFC tap that opens its product passport. That ties the prospectus to what dignitas.pk does today.

## A second lens: your seat
A "Read as" switch: **Capital partner / Manufacturer / Professional / Buyer**. The content stays the same. The switch changes which seat the reader sees the gate from, so each gate highlights what that seat contributes and receives. Capital sees 14 and 16, the professional sees 11 and the photographers offer, the manufacturer sees 07 and 13, and the buyer sees 10 and 05.

## The restraint made visible
Each chapter has a small "Claimed / Not claimed" toggle that lists the slide's limits in plain words. A reader who is checking can see that the institution is honest about being in formation.

## What stays
- Gold on charcoal, Instrument Serif and Work Sans.
- One chapter per address (`/prospectus/:chapter`), so links and sharing still work.
- The slide-level interactions from the previous plan become the gate steps where they fit, and stay as single interactions elsewhere.

## Build order
1. The four-question structure and entry, the "Read as" switch, and the tracker shell.
2. The "How do you decide?" chapters with the belt moving through each gate.
3. The remaining chapters, each with one interaction that shows its point.
4. The closing chapter 18 links each outcome back to the gate step that produces it.

## Technical details
- `registry.ts` gains `section` (why-here | why-you | how | joining), `gate` (optional step id) and `claims: {claimed[], notClaimed[]}`.
- The tracker state lives in a small Zustand store persisted to sessionStorage. The reader's seat is held in the `?seat=` param.
- The current pill bar is replaced by a four-section index (a rail on desktop, a sheet on phone).
- No backend.
