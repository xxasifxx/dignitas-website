# Dignitas — private Lovable handoff

Extract this directory into the root of the existing synced private project repository, preserving `tools/landing-compiler/` and `content/landings/draft/`. Do not move files into `public/`, deploy, or index. No public manifest is provided.

The original offline compiler and workbook are accompanied by a separate commercial input workbook now containing 81 assets (45 prior + 36 newly indexed Runway WebPs). Runway originals remain with the owner; only optimized derivatives are included. Asset tags/focal roles are manually assigned following contact-sheet review, not verified technical accuracy. Variant families group alternative takes. Archive filenames are truncated; the provenance table records original archive order/name rather than guessing task IDs.

Run `python publish.py` in `tools/landing-compiler/` with artifact_tool and Pillow installed. The included site is an offline reference build, not a deployable public site. `content/landings/draft/` contains the current intermediate layout manifests and image-selection report plus structured inputs. This is NOT yet Lovable's proposed versioned block-props schema. Implement a validated portable adapter and typed renderer in the project, preserve the original editorial design, keep all drafts out of production build artifacts, and use the shared commercial CTA. Do not ship provisional data or image assets to a public CDN. Existing tests and live root are to remain intact. Full browser and mobile QA remain unverified.

The earlier regeneration_test.json and static_qa.json are historical evidence from the 45-asset build; this handoff reruns the build with the expanded catalogue, not the full prior test suite.
