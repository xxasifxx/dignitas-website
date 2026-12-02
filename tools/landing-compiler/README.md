# Dignitas publishing engine — private integration test

## Open the prototype
Extract the ZIP, then open `site/index.html`. Ten structured commercial subject rows generate 20 alternative landing pages. All are private examples; no actual offer, data collection, or deployment. `noindex` is not access control. Do not publish this prototype.

## Regenerate
Python dependencies: artifact_tool, Pillow. Run `python publish.py` from the package directory. The original `Dignitas_Generation_Workbook.xlsx` supplies composition and recipe controls. `Commercial_Content_Inputs.xlsx` supplies structured facts and independently tagged photographs. The subject workbook does not contain image IDs or page-specific HTML. The `assets` folder contains source WebP files from earlier local composition work; the site/asset derivatives are width-specific and lazily loaded below the fold. The Runway assets are not yet in the local library.

Edit or append a row in Subjects (unique lowercase hyphenated ID; pipe-separated tags, resource lists, process stages and checks; alternatives use `name~capital focus~operating focus~tradeoff`). Numeric scenario inputs must all be supplied or all blank. The renderer calculates cash recovery from explicitly assumed receipts less costs; no external market or pricing data is claimed. Images are selected by theme, visual role, aspect and reuse penalties, not by manually assigned filenames. Visual catalog entries must be enabled, tagged and point to existing local files. Assets are illustrative, not evidence of actual factories or clients.

## Evidence and limitations
- `site/build_report.json`: manifests, chosen image references, gaps, payloads and per-page hashes.
- `regeneration_test.json`: deterministic rebuild; changing protected-growing monthly receipts from 2,400 to 3,000 USD changes only two subject variants; adding an eleventh row produces two new pages; renderer and styles remain unchanged. Reproduce with `python test_engine.py`.
- `static_qa.json`: static HTML links, image paths, metadata and noindex checks.
- `browser_qa.py`: optional browser checks, not passed here because navigation is blocked by the environment. No screenshot or mobile visual QA is claimed.
- Template-driven narrative, not an independent LLM research/content service. Structured facts are manually authored hypotheses. Only six of the 14 intent types are exercised in this test; 26 of the 27 component IDs are exercised, and H_DISC is untested. Some visual slots have no matching image; the renderer uses text-only fallback and records the gap. Some analytical pages deliberately do not require imagery. Image selection is subject/role based, not verified process-stage matching. Recipe scoring is not yet optimized jointly against asset availability; aesthetic quality and actual network performance are unverified. This package does not regenerate the original 30 briefs or publish to Lovable.
