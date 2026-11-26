# Prospectus chapters 06–09 and the photographers page

The navigation stays as it is for now. More slides are coming, so a navigation redesign can wait until the full set exists. This plan builds each new section around the single point it makes. Its motion is there to show that point.

## What each section says, and how the page shows it

### 06 The Art of Commercial Discovery
**Point:** Dignitas does not start from a business plan. It starts with a test that is allowed to say no.
- Two real starting points side by side. In the first, the customer defines the problem (2025 public procurement inquiry, no contract awarded). In the second, capability comes before the market (Nov 2026 manufacturing pre-feasibility, a proposal only).
- Four steps run along a line: Define, Qualify, Compare, Authorize. The line ends in three branches: **Stop** (preserve capital), **Pilot** (test a bounded proposition), **Full feasibility** (commission deeper study). Clicking a branch explains it. Stop is shown as a good result too.
- Closing line: "The guarantee is an independent process, not a positive conclusion."

### 07 From an Idea to a Manufactured Product
**Point:** Dignitas owns the product idea and hires the factory. It does not pick from a factory's catalogue.
- USB-C cable case. Headline: "Own the proposition. Commission the capability."
- As the visitor scrolls through Define, Engineer, Qualify and Commercialize, the cable image changes from a wireframe drawing into a finished cable.
- A short note says who owns what at each step: Dignitas owns the requirement and the rights, and the factory supplies production.
- Closing line: "Not merely sourcing what exists — developing what deserves to exist."

### 08 An Education in Photography
**Point:** A studio can deliver large jobs without owning everything. Specialists are brought in under clear roles. This is the working model for the whole consortium.
- Three ideas: the customer buys an outcome, independent specialists do the work, and each party has a stated professional responsibility.
- A five-step flow: Brief, Creative direction, Production, Finishing, Delivery. Each step shows who does it and swaps the photo.
- Closing line: "The lesson extends far beyond photography."

### 09 The Economics of Shared Capabilities
**Point:** Two businesses with different busy seasons can share one workshop, lab or compute setup and stay independent.
- Enterprise A and Enterprise B sit either side of the shared facilities (specialist workshop, testing lab, compute infrastructure).
- A toggle switches between **Independent ownership** and **Qualified shared access**. In the first, the diagram shows duplicated costs and idle capacity. In the second, it shows one facility serving both businesses' demand peaks.
- Two panels: economies of scope and complementary capabilities.
- A gold warning bar: "Capacity, quality, access rights and total cost must be verified."
- Fine print kept: "No realized savings claimed."

### Photographers and filmmakers (announcement)
**Point:** This is where chapter 08 turns into a real offer, aimed at the creative professionals who supply photo-studio.online.
- "Your work establishes your standing." Four benefits: earn what your work deserves, protect your earnings, earn beyond wedding season, make your earnings go further.
- One button links to dignitas-events.com / photo-studio.online.
- It is placed after chapter 08 so the idea and its working form sit next to each other.

## Kept consistent
- Same chapter header, gold closing line and word-for-word fine print on every section.
- Gold on charcoal throughout. The cream slides are rendered in the dark palette.
- A new generated photo for each section, used only where the slide has a picture.
- Each new chapter is added to the chapter bar, the opening page cards and the sitemap.

## Technical details
- One file per new chapter in `src/components/prospectus/`, reusing `ChapterHead` and `Count` (moved to a shared helper file).
- Register `discovery`, `product-development`, `photography`, `photographers` and `shared-capabilities` in `registry.ts`, in slide order.
- Add five sitemap entries. Generate photos into `src/assets/prosp-*.jpg`.
- Check each chapter on desktop and at 390px phone width. This includes the branch clicks, the toggle and the scroll-driven image.
