# Website requirements

Status: canonical requirements. First review preview implemented on 26 November 2026; commercial repositioning implemented in preview on 1 December 2026 (see the last section, which governs where earlier sections differ); not published. The previously published site remains unchanged. See [implementation acceptance](implementation-acceptance.md).

## Purpose
dignitas.pk is the site of the enterprise. Its commercial entry is the consultancy described in [commercial-operating-model.md](commercial-operating-model.md): a visitor can say what they need and reach a person directly. It is not a catalogue, a marketplace for every vertical, a passport showcase or an educational funnel. It makes one coherent proposition that holds for NIC Sialkot, experienced industrialists, customers and professionals alike. There is no separate NIC pitch with a different identity.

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
| Talk to Dignitas about a need or an offer (primary) | none; the visitor writes in their own words | WhatsApp, email or phone opened on the visitor's device with an editable opening line; nothing is sent for them | conversation, then quote, paid pre-feasibility or decline | none on the site |
| Prepare a written customer brief (optional) | contact, need, consent; organisation, timing and budget optional | local brief the visitor sends themselves | quote, paid pre-feasibility or decline | none on the site in this release |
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

## Commercial repositioning — founder decision, 1 December 2026
This section records a later founder decision and governs where earlier sections differ. It is an in-place editorial change. Design, imagery, routes and institutional content are kept.

**Navigation.** Header: Our Work (`/undertakings`), How We Work (`/enterprise`), Newsletter (`/newsletter`), Contact (`/contact`), and a "Talk to us" action that opens WhatsApp. Founding Plans (`/prospectus`), formation priorities, participation and the founding conversation stay public and are reached from the footer and contextual links. The prospectus is secondary; it is never a step a customer must take.

**Direct contact.** Every primary customer action opens WhatsApp at the verified number with a short, plain, editable opening line in the visitor's language. Nothing is sent automatically. Email and the existing phone number are offered beside it. Image stories remain optional exploration; their action opens WhatsApp with the story's subject as context. Professional, leadership and founding actions continue to open their optional brief.

**Home.** (Second editorial pass, 2 Dec 2026.) Kicker "Commercial consultancy"; headline "What would you like to accomplish?"; primary action "Tell us what you want to do" (WhatsApp); secondary "See what you can commission" (anchor to the examples). The two bands address a customer who wants something done and a resource owner who wants skills, facilities or capacity put to use; the second promises neither customers nor funded work. The four photographic examples are invitations to commission ("Grow your clientele", "Have your product made", "Bring a product idea to life", "Assemble your production team"), each labelled as drawn from work performed or as a possible engagement, each with its own WhatsApp link beside the optional story. One short line states the three starting points: the resource is known, only the objective is known, or resources exist and could be used better. The brief workspace follows a conversation band and is marked optional.

**Contact.** Leads with conversation: WhatsApp, email, phone, and the statement that starting a conversation is free while investigation is a paid study with scope and fee agreed first. The brief workspace is below, marked optional. A link that names an intent lands on the brief.

**Our Work.** Commercial examples. Each is labelled as performed work, analysis performed or a worked example, says what can be commissioned, and carries a contextual WhatsApp link. No research overload.

**How We Work.** Opens with what a customer can expect, then six kinds of work that can be commissioned: resource search and qualification, commercial investigation, procurement, market development, managed execution and venture development. They are kinds of work, not departments, stock or packages; fees and deliverables are agreed per engagement and no prices are published. No supplier roster is implied; finding and qualifying unknown resources is itself commissionable. The participation and ownership material follows as background reading and is marked English-only.

**Newsletter (`/newsletter`).** "Dignitas — a publication on productive enterprise", with four editorial departments: enterprise, capital, technology, institutions. It is not a service catalogue and not evidence of completed mandates. No article, figure, archive or subscriber count is invented, and no issue has been published. One essay, "Why build another school?", is readable at `/newsletter/why-build-another-school` as an editorial preview: a general argument about financing improvements in existing schools, with no school, figure, citation or case claim. The preview is labelled as a draft under review, carries `noindex` and is excluded from the sitemap (`PREVIEW_ROUTES`). Release gap: no consent-based subscription mechanism exists, so the page offers "Register interest by email", a mailto link stated to be not an automatic subscription.

**Data.** The site stores no enquiry, message or subscription. Engagement data held outside the site is retained with permission and confidentiality as set out in the commercial operating model. No marketplace or directory is a requirement of this site.

**Limits kept.** No claim of an established network, guaranteed access, financing, availability, customer volume or returns. No named client. photo-studio.online is a separate preview, not proof of operation.
