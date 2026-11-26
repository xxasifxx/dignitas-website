# Website requirements

Status: canonical requirements. First review preview implemented on 26 November 2026; not published. The previously published site remains unchanged. See [implementation acceptance](implementation-acceptance.md).

## Purpose
dignitas.pk is the site of the enterprise. It is not a catalogue, a marketplace for every vertical, a passport showcase or an educational funnel. It makes one coherent proposition that holds for NIC Sialkot, experienced industrialists, customers and professionals alike. There is no separate NIC pitch with a different identity.

## Prospectus manuscript outline
Ungated: no email or forced sequence is needed to read it. Each section states its argument, its evidence and its open gaps.
1. **Founder trajectory.** Argument: integration across engineering, software, operations and trade is the founding capability. Evidence: dated work history, PMP (Dec 2024). Gap: which engagements may be named; dossier is private.
2. **The commercial problem and its alternatives.** Argument: firms needing multidisciplinary work today carry interface risk themselves or pay integrators. Evidence: BATNA study. Gap: anonymised worked comparisons.
3. **Economic rationale.** Argument: Dignitas must improve incremental economics, not undercut fees. Evidence: comparison method. Gap: reconciled NROI methodology; no return promises.
4. **Why Sialkot.** Argument: a proven industrial base and a precedent of self-built infrastructure. Evidence: dry port, airport, AirSial; existing facilities, universities and suppliers. Gap: precedent audit findings for publication; no endorsement implied; OEM success respected.
5. **Formation.** Argument: founding by negotiated arrangement, governed awards by RFP. Evidence: stated policy. Gap: terms, entity, board — all unsettled.
6. **Technology as productive capability.** Argument: owned systems and open-source ERP as assets. Evidence: W05 scope. Gap: evaluation results.
7. **Evidence and maturity.** Argument: what exists, what is proposed. Evidence: register. Gap: permissions for named cases.
8. **Commercial economics.** Argument: arrangement types and who carries which obligation. Evidence: operating model. Gap: approved prices.
9. **How programmes are established.** Argument: RFI discovery before commitment. Evidence: lifecycle. Gap: first authorised RFI.
10. **Next objectives.** The December work packages, labelled tentative.

## Journeys
Primary calls to action start a task; they do not lead to another explanation page.
| Journey | Required input | Output | Follow-up | Record |
|---|---|---|---|---|
| Understand the enterprise | none | prospectus, ungated | optional contact | none |
| Submit a customer requirement | contact, organisation, need, timing, budget range, consent | acknowledgement with reference | quote, paid pre-feasibility or decline | requirement |
| Respond to an authorised RFI | contact, organisation, RFI reference, response, attachments, consent | submission receipt | evaluation under that RFI's rules | RFI response |
| Propose a capability or opportunity | contact, capability or opportunity, evidence, terms sought, consent | acknowledgement | qualification review | participant declaration |
| Express leadership, professional or founding interest | contact, interest type, background, consent | acknowledgement | private conversation | interest record |

Each record has draft / submitted / under review / closed statuses, visible only to authorised reviewers. RFIs have draft / open / closed states; only open RFIs appear publicly, and only after circulation authorisation. Before then the RFI journey is not shown. Disclosure is progressive; one site serves all journeys unless a requirement justifies another.

## Route dispositions by family
| Family | Disposition | Reason |
|---|---|---|
| Home, About, Founding, Contact | Rewrite | Enterprise proposition; contact must honour intent |
| Prospectus `/prospectus/:chapter` | Rewrite to manuscript | Remove unsupported metrics and role claims |
| Practices, services (132 slugs), bundles, scope pages, solutions | Archive; redirect to home or requirement journey | Old research, not stock |
| Offers, expo kits, `/get-customers` guarantee | Remove from public; archive | Unapproved promises |
| Store, cart, checkout, product pages | Archive with Shopify exit | Checkout paused; no parity requirement |
| Passports, NFC, brand portal, manufacturer portal | Archive; return 410 or redirect after review | No units, slugs or brands registered |
| Network, trust standard, clearing ledger, governance pages | Remove or rewrite | Clearing-house model superseded |
| Admin dashboard | Retain internally, re-scope to new records | Operational review |
| Sitemap, SEO | Regenerate from retained routes | Avoid indexing archived pages |

## Quality
Responsive desktop and mobile, RTL for Urdu, WCAG 2.2 AA keyboard and screen-reader access, reduced-motion support, fast loading on mobile networks.

## First review preview — 26 November 2026
The founder's explicit build instruction authorises local brief preparation instead of persistence for this release. The six intents are requirement, capability, opportunity, professional, leadership and private founding conversation. No RFI response interface is exposed. Budget, organisation and timing can be unknown or omitted; consent, name, email and a meaningful purpose are required. Evidence, arrangement sought or relevant background is requested according to purpose.

The manuscript is a single ungated page with contents and anchors, not role-dependent chapter claims. Primary actions open `/contact?intent=…` directly. `/enterprise`, `/programmes`, `/participate` and `/founding` complete the public surface. Historical chapter URLs redirect only to matching manuscript sections; allocation is archived. Other retired commercial and prototype families display an unavailable page with useful navigation and noindex. No claim of server-side HTTP 410 is made by this static preview.
