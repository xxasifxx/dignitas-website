# Prospectus chapters 06–18: make every point something you do

The navigation stays as it is until all the slides are in. Each chapter has one point, and the visitor gets to it by doing something on the page: dragging, choosing, toggling or building. Text is limited to the slide's headline, its closing line and its fine print. Fine print is kept word for word.

Slide 07 uses the newer **lumbar support belt** version. The USB-C version is dropped.

## Chapter by chapter

**06 The Art of Commercial Discovery** — *point: a good process is allowed to say no.*
Pick one of two real cases: the 2025 procurement inquiry or the Nov 2026 pre-feasibility. Move it through four gates (Define, Qualify, Compare, Authorize). At each gate, the facts the case passes or fails on light up. It ends at **Stop**, **Pilot** or **Full feasibility**. Stop is shown as capital saved, not as a failure.

**07 From an Idea to a Manufactured Product** — *point: Dignitas develops the product rather than picking one from a catalogue.*
A scrubber with five stops: concept sketch, materials, prototype on the sewing machine, production line, boxed belt. Dragging it changes one belt from pencil sketch to finished box. Below it, the seven-capability strip lights up the capabilities used at each stop.

**08 An Education in Photography** — *point: big jobs get done by specialists who don't belong to one company.*
Pick a brief: a wedding, a product shoot or a commercial film. A crew assembles itself from independent specialists (director, camera, lighting, edit). A cost bar compares it with a studio that owns everything year-round, and the comparison is labelled illustrative.

**Photographers and filmmakers** — *point: chapter 08, turned into an offer.*
A season calendar. Wedding months fill in, and visitors can then toggle commercial work, equipment rental and international post-production to fill the quiet months. The four benefits sit beside it. One button goes to photo-studio.online.

**09 The Economics of Shared Capabilities** — *point: share what makes sense and stay independent.*
Two demand curves, Enterprise A and Enterprise B, peak at different times. A toggle switches between two owned workshops, each idle half the year, and one shared facility that both curves fill. The gold warning bar stays on screen the whole time.

**10 Technology as a Productive Asset** — *point: build a system once and reuse it.*
Tap a mock NFC tag on a leather bag and a passport opens. It shows Product details, Manufacturer, Materials and origin, Production record and Authentication. Then follow one record through the chain: Shop-floor record, Enterprise data, Product identity, Authorized market access. A link goes to the real passport area on dignitas.pk.

**11 A New Standard of Professional Excellence** — *point: responsibility becomes verifiable and travels between industries.*
Choose a person: a machinist, a film director or a trade coordinator. They climb the same five rungs (Junior, Associate, Senior, Lead, Master). Each rung shows the evidence that earns it. Master is marked as organizational capability, not seniority.

**12 Beyond the Export Economy** — *point: move up from making to owning.*
A four-step ladder: Contract manufacturing, Original product development, Brand ownership, Technology and enterprise. Climbing it fills a "value captured" meter, from production margin to IP to customer relationships to recurring enterprise value.

**13 Business on Merit** — *point: work is won against standards, not through connections.*
A mock RFP. Three anonymous suppliers are scored against fixed criteria, and the visitor can reveal who owns each one only after the award. That shows ownership did not decide it. The five process steps check off as the visitor goes.

**14 The Architecture of Commercial Investment** — *point: different work needs different money.*
Drag an undertaking (build the institution, prototype a product, fund an order) onto one of three capital types: Founding equity, Development capital or Transaction finance. A wrong match explains why it doesn't fit. A right match runs the four allocation steps.

**15 Experienced Leadership, Expanded Possibilities** — *point: capable people get more inside the institution than alone.*
A "Build alone / Develop within" toggle for one founder's idea. The Originate, Evaluate, Authorize, Execute, Learn loop shows what the founder has to supply themselves and what the institution supplies.

**16 The Founding Proposition** — *point: how the company is formed and governed.*
Four structure roles shown as a governance diagram. Tap a role to see what it gives and what it oversees. The five-step formation roadmap shows which step is current. Fine print: no offer of shares.

**17 The Commercial Programme** — *point: an advance notice of work to prepare for.*
Six programme areas as cards. Choosing your area shows what to prepare and where it is in Define, Authorize, Invite, Evaluate, Award. Fine print: not an invitation to bid.

**18 What Prosperity Makes Possible** — *point: the closing.*
The six outcomes connect back to the chapters that produce them. Tapping one jumps to its chapter, which ties the whole prospectus together. The ambition line closes it, followed by "Talk to us".

## Kept consistent
- Gold on charcoal throughout. The slides' cream bands become charcoal panels.
- Each chapter has a new generated photo where the slide shows a scene, with no text on the images.
- Everything works by touch at phone width, and every interaction can also be done by keyboard.

## Technical details
- One component per chapter in `src/components/prospectus/chapters/`, with shared `ChapterHead`/`Count` moved to `shared.tsx`.
- Interactions use local state only, framer-motion and SVG, with no backend.
- Register 06–18 plus `photographers` in `registry.ts` in slide order, and add their sitemap entries.
- Build in three batches (06–09 + photographers, 10–13, 14–18). Check each chapter's main interaction with Playwright at desktop and 390px width.
