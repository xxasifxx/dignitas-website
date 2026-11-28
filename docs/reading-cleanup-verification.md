# Reading cleanup verification — 28 November 2026

The founder approved the preceding cleanup with one amendment: replace Undertakings, Enterprise and Prospectus with plain-language names of no more than two words. This later instruction supersedes the older manuscript presentation requirement, not the institutional model or evidence rules.

## Changed files
- `src/enterprise/Shell.tsx`: Our Work, Our Approach, Founding Plans and Contact navigation; removed header Buy/Build/Establish links. Kept the enquiry action and original uploaded brand image.
- `src/enterprise/Home.tsx`: removed the trailing folios; retained direct intent selection and local briefs. Replaced the touched non-null group lookup with a guarded default.
- `src/enterprise/Undertakings.tsx`: Our Work label and page metadata; existing editorial composition and story mappings unchanged.
- `src/enterprise/EnterpriseSpreads.tsx`: Our Approach labels; one page-level illustration/proposal note instead of repeated spread notes. Kept material qualifications inside the investigations.
- `src/enterprise/ProspectusTabs.tsx`: Founding Plans label; removed the duplicate boardroom illustration caption. Founding offer limits remain visible.
- `src/enterprise/Pages.tsx`: removed the competing manuscript from public rendering, retained historical source, updated metadata and the founding cross-link, and added the shared illustration note.
- `src/enterprise/routes.ts`: legacy chapters resolve to the nearest current tab rather than removed anchors. Public paths and sitemap entries unchanged.
- `src/enterprise/economics.css`: narrow-screen arrangement table wraps within its existing panel instead of clipping the final column.
- `src/test/example.test.ts`: concrete redirect expectations for all 18 retained historical chapter paths.
- `src/test/atlas.test.tsx`: updated the Urdu page-name expectation.
- `src/test/brief-workspace.test.tsx`: reusable folios explicitly mounted only in the isolated cross-surface fixture; not reintroduced on Home.
- `AGENTS.md`, `roadmap.md`, and this record: current presentation rule, task status and verification.

## Checks actually run
- `bunx vitest run`: **21 files passed, 121 tests passed** on the final run. Initial run found two fixture failures after Home folios were removed; corrected the fixture and reran.
- Preview build log: latest entry **build OK**, 15:36:42 UTC. No manual build or typecheck invoked.
- Playwright at 1280, 390 and 320 pixels: clicked Founding Plans from navigation, selected Economics, opened `/prospectus/capital` and verified the Founding tab, and opened the direct capability desk with its correct purpose selected.
- Checked Our Work and Our Approach at each width. Checked English and Urdu navigation and Founding Plans. No page errors reported. Final checks found no document-level horizontal overflow on these views.
- Existing compact header remained 55 pixels on desktop and 49 pixels on phones, including border; opened phone menus expand normally.
- `git diff --check`: no whitespace errors.

## Limits
- Images, including the brand, did not resolve in the sandbox browser. Their sources were not changed; image rendering in the hosted preview remains unverified.
- No native Urdu editorial review, real-phone check or full modal visual re-review performed in this cleanup. Existing English-only investigations are not newly translated.
- No database, account, billing, deployment or publishing changes. No external messages sent.