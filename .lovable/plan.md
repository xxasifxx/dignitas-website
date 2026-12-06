# Research publishing: hosting and branch review

Review only. No implementation or publishing is authorized. Commit `3ac34ae3344fb4db8de4964c16092708431a501e` is not present in this checkout, so its code and test results have not been inspected.

## 1. Directory indexes and HTTP 404

**Directory-index precedence: unknown.** Lovable’s documentation says real static files are served and browser navigations otherwise receive SPA fallback. It does not specify whether `/research/<slug>/` resolves `dist/research/<slug>/index.html` before that fallback. A successful local `vite preview` does not prove Lovable’s edge behavior.

**True 404: not supported by the currently observed fallback.** On 6 December 2026, `GET https://dignitas.pk/research/__hosting_acceptance_missing__/` returned `200 text/html`, with the same 3,111-byte response size as `/`. The documentation describes no custom `404.html` or per-route HTTP-status mechanism. `_redirects`, `_headers`, `netlify.toml`, `vercel.json` and similar rewrite files are explicitly unsupported.

Evidence: [Hosting](https://docs.lovable.dev/features/hosting), [deployment and hosting compatibility](https://docs.lovable.dev/tips-tricks/deployment-hosting-ownership#lovable-platform-compatibility).

## 2. Safe non-main branch review

**GitHub code review:** push `research-publishing-integration`, open a pull request into `main`, and review without merging. This does not change Lovable or the published site.

**Rendered Lovable review:** after the push, select `research-publishing-integration` in **Project Settings → Git → branch picker**. Git sync has one active branch. Switching it updates the project preview; it does not merge into `main` or publish the live site. Any subsequent Lovable edits would commit to that selected branch, so keep the session read-only and switch back afterward. Do not use draft acceptance as a branch-review substitute: accepting a draft changes the main project version.

Local evidence: this checkout is clean at base `58b63727fe3b926545aec78131f013742b1efb5c` on `edit/ast-NEIB7SEL`; the requested commit object is absent. No fetch or branch operation was performed.

Evidence: [Git sync overview](https://docs.lovable.dev/integrations/git-sync-overview), [GitHub sync](https://docs.lovable.dev/integrations/github), [drafts](https://docs.lovable.dev/features/drafts).

## 3. Minimal hosting acceptance after the branch is pushed

Test the actual `dist` artifact on an isolated Lovable-hosted preview built with `VITE_DIGNITAS_RESEARCH_PREVIEW=1`; a dev-server preview is not sufficient.

1. **All 14 known URLs:** `/research/` and every `/research/<slug>/` return 200. The first-response HTML contains that page’s article title and body, not the root SPA shell; every candidate page contains `noindex`.
2. **Slash behavior:** each no-slash URL either redirects to the trailing-slash URL with 301/308 or serves the same article directly. It must not return the root SPA shell.
3. **Unknown URL:** a fresh `/research/__missing__/` URL returns an actual HTTP 404, not the root app with 200.
4. **Links and assets:** article assets, related links, existing contact links and representative existing commercial URLs return their expected results.
5. **Publication gates:** preview output adds no sitemap entries; the default build emits no research pages; release output requires both approved manifest status and `VITE_DIGNITAS_RESEARCH_RELEASE=1`, then adds canonical/indexable pages and sitemap entries.

**Adapter changes:** make none before this probe. If known trailing-slash URLs return the SPA shell, Lovable did not resolve the directory indexes; the pretty-URL static strategy then needs a different output/URL strategy or hosting support—unsupported rewrite files will not fix it. If known articles serve correctly but unknown URLs still return 200, the article deployment passes but true-404 acceptance fails; no documented static-adapter change can override that fallback. If only no-slash URLs fail, standardize internal, canonical and sitemap links on trailing slashes; a host redirect remains unguaranteed.

A true 404 as a hard requirement therefore remains a hosting capability question, not something to claim from the current adapter or local preview tests.
