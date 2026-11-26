# Roadmap — redevelopment deliverables

Supersedes the earlier page-by-page roadmap (consortium/clearing-house era, retained in git history and summarised in [docs/source-and-claims-register.md](docs/source-and-claims-register.md)). Each deliverable lists dependencies, the gate it must pass and the acceptance outcome.

| # | Deliverable | Depends on | Gate | Acceptance outcome |
|---|---|---|---|---|
| D1 | Canonical documentation and traceability | Founder brief 26 Nov | Founder review | Docs set in `docs/`; old docs marked superseded; register lists every source with disposition. **Done in this commit, pending review.** |
| D2 | Claims audit of live site | D1 | Claims register sign-off | Every public claim mapped to keep / revise / remove with source; unsupported metrics, prices, partners and guarantees listed for removal. |
| D3 | Route disposition | D1, D2 | Founder approval of dispositions | Each route family has retain / rewrite / archive / redirect decision; redirects specified; no route kept for parity alone. |
| D4 | Shopify exit, stage 1 (code) | Inventory of real Shopify data and obligations | Approval that no orders or obligations block removal | No storefront, cart or checkout calls at runtime; tests confirm no Shopify network requests. Account untouched. |
| D5 | Shopify exit, stage 2 (account) | D4, exported records | Separate founder approval | Data exported and archived; disconnect/cancel only if approved. |
| D6 | Editorial and visual system | D1 | Design review against reference artwork | Tokens, type, four layout archetypes, imagery labelling, EN/UR with RTL. |
| D7 | Home and prospectus rewrite | D2, D6, manuscript evidence | Claims and permissions check | Prospectus follows the manuscript outline in [website-requirements](docs/website-requirements.md); no slide-as-image; evidence gaps shown as gaps. |
| D8 | Intent journeys and records | D3, data-domain decisions | Consent, permission and persistence tests | Five journeys write to separate records with statuses and review roles; contact honours intent. |
| D9 | Programme/RFI publication capability | D8, approved governance | Per-RFI scope and circulation authorisation | Draft/open/closed states; nothing public until authorised. |
| D10 | Operations system selection | W05 evaluation | Founder decision | Open-source ERP evaluated against actual requirements before any custom build. |
| D11 | Release | D2–D8 | All release gates | Founder approves publish separately. |

Open decisions are listed in [docs/source-and-claims-register.md#unresolved-decisions](docs/source-and-claims-register.md#unresolved-decisions).
