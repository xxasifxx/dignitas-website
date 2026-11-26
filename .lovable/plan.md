# Prospectus as a connected thesis map (chapters 01–09 + photographers)

## What changes for visitors
The prospectus stops being a row of numbered pages. It opens on a map: the nine chapters are nodes grouped into four threads, with gold lines showing how they feed each other. Visitors pick a role first, and the map highlights the path that matters to them.

### Opening (/prospectus)
- Chapter 01 headline stays at the top.
- Below it, a role switch: **Capital partner / Manufacturer / Buyer / Creative professional**. Each role lights up its own route through the chapters and shows one sentence on where that role sits.
- The map: four threads, each a column of chapter cards.
  - **Precedent** — 02 Sialkot, 03 Technology
  - **Method** — 06 Commercial Discovery, 07 Idea to Product
  - **Operating model** — 04 Institution, 08 Photography, 09 Shared Capabilities
  - **Proof** — 05 Impressions Salon, Photographers programme
- Gold connector lines draw between linked chapters (e.g. 05 → 07 salon scissors become a product; 08 → 09 shared studio resources become shared facilities; 02 → 09 merchants co-funding a port become enterprises co-funding a lab).
- The four slide-01 numbers sit as a funnel: 56 → 26 → 13 → 32, each step linked to the chapter that explains it.

### Inside a chapter (/prospectus/:chapter)
- A slim side index (drawer on phone) shows the four threads, current chapter in gold.
- Each chapter ends with "Connected to" cards: the 2–3 chapters it links to, with the reason in one line. No Previous/Next as the main path; arrow keys still work.
- The pill chapter bar is removed.

### New chapters, each with its own motion
- **06 The Art of Commercial Discovery** — two cases side by side (2025 public procurement inquiry, no contract awarded; Nov 2026 manufacturing pre-feasibility, proposed). A four-step track (Define, Qualify, Compare, Authorize) that ends in a three-way fork: **Stop / Pilot / Full feasibility**. Visitors click a fork to see what it means. Closing line: "The guarantee is an independent process, not a positive conclusion."
- **07 From an Idea to a Manufactured Product** — USB-C cable case. Four stages (Define, Engineer, Qualify, Commercialize) on a scroll-driven line; the cable photo shifts from blueprint wireframe to finished product as you move through.
- **08 An Education in Photography** — "The customer buys an outcome / Independent specialists, shared resources / Professional responsibility." Five-step chevron flow (Brief → Creative direction → Production → Finishing → Delivery); each step swaps the side photo (camera crew, lighting, edit suite).
- **09 The Economics of Shared Capabilities** — Enterprise A and B on either side, shared facilities in the middle (workshop, testing lab, compute). A toggle switches between "Independent ownership" (duplicated costs) and "Qualified shared access"; the diagram redraws. Note: "Capacity, quality, access rights and total cost must be verified. No realized savings claimed."
- **Photographers & filmmakers** — the announcement as a proof chapter: "Your work establishes your standing." Four benefits (earn what your work deserves, protect your earnings, earn beyond wedding season, make earnings go further). Links out to dignitas-events.com / photo-studio.online as the place to join.

### Look
Stays on the locked gold-on-charcoal palette, Instrument Serif and Work Sans. The cream backgrounds in slides 06 and 08 are not copied; those chapters use the same charcoal panels with cream text.

### Photos
New generated photos for each new chapter (procurement papers before a capitol building, sewing machine with fabric swatches, braided USB-C cable on a blueprint, wedding shoot with gimbal, lighting setup, edit suite, CNC workshop, testing lab, shared facility hall, photographer directing a model). Slide images are used only as reference.

### All disclaimers kept
Each chapter keeps its slide's fine print word for word.

## Technical details
- `registry.ts`: add `thread`, `links: {slug, reason}[]`, and `roles` per chapter; add entries 06–09 and `photographers`.
- New chapter components in `src/components/prospectus/` (one file per new chapter to keep Chapters.tsx small).
- New `ThesisMap` component (SVG connectors measured from card positions, framer-motion pathLength draw), `RoleSwitch` (state in `?role=` search param), `ChapterIndex` side drawer, `ConnectedChapters` footer. Remove the pill bar.
- `Prospectus.tsx` opening renders map + funnel; chapter route keeps `/prospectus/:chapter`.
- Sitemap: add the five new chapter URLs.
- Images generated into `src/assets/prosp-*.jpg`.
- Check on desktop and at 390px phone width.
