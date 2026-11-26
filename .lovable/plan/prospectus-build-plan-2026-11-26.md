> **Superseded — historical record (26 Nov 2026).** This document reflects an earlier model and does not govern current work. Where it conflicts, follow [AGENTS.md](../../AGENTS.md) and the canonical docs listed in [docs/README.md](../../docs/README.md). Disposition: [docs/source-and-claims-register.md](../../docs/source-and-claims-register.md).

# Prospectus build plan

## Decisions made (common sense)
- The prospectus stays a separate document at /prospectus and is linked from the homepage and the menu. The homepage keeps describing what runs today.
- "Register interest" saves to the existing backend in the leads table that is already used. It also offers WhatsApp. Nothing is described as an investment. The capital seat says "Be informed of the founding round".
- Slide 07 uses the lumbar support belt version.
- No numbered tabs. Four sections, and the reader is free to move between them.

## The story in four sections
The reader moves through the sections in this order. Each section ends by handing off to the next.

### A. Why Sialkot (01, 02, 03, 12)
- **Entry:** the 01 headline over the hero photo, then the precedent timeline: 1984 Dry Port, 2001 Airport, 2015 AirSial. A fourth slot, **2026 · in formation**, pulses softly. Clicking it opens the rest of the prospectus.
- **03:** the existing before/after slider, manufacturing to technology.
- **12:** a four-rung ladder (contract manufacturing → own product → own brand → own technology). Climbing it fills a "value kept in Pakistan" meter.
- Hand-off: "So who builds the fourth institution, and how?"

### B. What already exists (04, 05, 08, 10)
- **04:** the six lines of work drawing into one, as built now.
- **05:** the Impressions Salon numbers counting up. Then the salon's journey is shown as a path: marketing → booking system → professional scissors spec → Sialkot workshop.
- **08:** pick a job (wedding, product shoot or commercial). A crew of independent specialists assembles around it.
- **10:** tap the NFC tag on the leather bag and the passport opens. "See a live passport" links to /store.
- Photographers offer: a season calendar where wedding months fill in, and toggling commercial work and rentals fills the quiet months. A button goes to photo-studio.online.
- Hand-off: "Here is how new work is decided."

### C. How it decides (06, 07, 13, 14, 09)
One undertaking, the **lumbar support belt**, goes through every step. A small tracker on the side shows its progress.
- **06 Discovery:** check the demand and capability facts, then choose Stop, Pilot or Full feasibility. Stop shows "capital preserved" and still lets the reader continue to see the rest.
- **07 Development:** drag a scrubber and the belt goes from sketch to materials to prototype to production to boxed.
- **13 Merit:** three anonymous workshops are scored against fixed criteria. Owners are revealed only after the award.
- **14 Capital:** drag the belt's three needs (build the team, prototype, fund the first order) onto Founding equity, Development capital or Transaction finance. A wrong match explains why.
- **09 Shared capability:** the belt's testing lab need is shared with a second enterprise that has an opposite busy season. The demand curves show it.
- Hand-off: "Who runs this, and who can join."

### D. What you would join (11, 15, 16, 17, 18)
- **11:** pick a trade (machinist, director or coordinator) and climb Junior → Master. Each rung shows its evidence.
- **15:** a "Build alone / Build within" toggle shows what the founder must supply themselves and what the institution supplies.
- **16:** tap a structure role (shareholders, board, executives, capital) to see what it gives and what it oversees. Five roadmap steps, with "Form the company" marked current.
- **17:** pick your area out of six. You see what to prepare and where the December 2026 programme stands.
- **18 Ending:** the six outcomes link back to the chapters behind them. Then "Where would you sit?" offers Capital, Leadership, Supplier, Professional or Client. Choosing one opens a short register-interest form prefilled with what the reader explored.

## Throughout
- Each chapter has a "Claimed / Not claimed" line, taken from its fine print in plain words.
- A new generated photo for each scene, in gold on charcoal, using the existing fonts.
- Every interaction works by touch at phone width and by keyboard.
- Each chapter keeps its own URL so it can be shared.

## Technical details
- `registry.ts` gains `section`, `claims`, and `gate?` for the belt step. All slides are registered in story order.
- New `src/components/prospectus/chapters/*` (one per chapter); shared helpers in `shared.tsx`.
- A `useProspectus` Zustand store persisted to sessionStorage holds the belt progress, the chapters visited and the chosen seat.
- A four-section rail (desktop) and bottom sheet (phone) replace the pill bar.
- The form inserts into the existing leads table with `source: "prospectus"` and the seat. I'll check the table and its access rules before wiring it.
- Sitemap entries are added for every chapter. Playwright checks each interaction at 1280px and 390px.
- Built in four batches, A to D, with a check after each.
