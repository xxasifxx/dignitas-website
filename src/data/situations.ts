import type { SituationId } from "./catalog";

export type SituationLanding = {
  id: SituationId;
  slug: string;                  // URL slug under /bundles/:slug
  legacySlugs: string[];         // old bundle slugs that should 301 here
  eyebrow: string;
  h1: string;
  sub: string;                   // short subhead under H1
  metaTitle: string;
  metaDesc: string;
  /** Keywords this page targets — internal docs, not rendered. */
  keywords: string[];
  /** 2-4 paragraphs of educational SEO body copy. */
  intro: string[];
  /** Long-tail FAQ for SEO surface + buyer reassurance. */
  faq: { q: string; a: string }[];
  /**
   * Extra % off LABOR applied on top of the auto volume tier, when the user
   * is still on this preset's curated stack (gate: keep at least
   * presetCount - 1 modules). Stacks with volume discount and is clamped by
   * MAX_COMBINED_LABOR_DISCOUNT_PCT.
   */
  bundleBonusPct: number;
  /** What the buyer walks away with — used in proposal card. */
  outcomes: string[];
};

export const SITUATION_LANDINGS: SituationLanding[] = [
  {
    id: "credibility",
    slug: "look-legitimate-online",
    legacySlugs: ["trust-foundation"],
    eyebrow: "For Sialkot factories with no foreign sales yet",
    h1: "Look like a real company online — before the buyer Googles you.",
    sub: "Every international buyer does a quiet check between meeting you and wiring you money. Pass that check.",
    metaTitle: "Look legitimate to international buyers — Sialkot factory setup | JITTS",
    metaDesc: "Google Business, .com inbox, WhatsApp catalog, one-page factory site, NFC card. Flat fee. Built for Sialkot exporters.",
    keywords: [
      "sialkot manufacturer website",
      "make my factory look legit online",
      "google my business pakistan exporter",
      "whatsapp business catalog pakistan",
      "company email setup pakistan exporter",
    ],
    intro: [
      "Most Sialkot factories lose deals in the ninety seconds between a business-card exchange and the buyer quietly Googling your company name. The phone works. The Gmail address replies. But the search results say workshop, not exporter — and the wire never arrives.",
      "The fix is not a fancy website. It's a coherent digital footprint: a verified Google listing on the right pin, a WhatsApp Business catalog the sales team can actually share, an inbox at your own .com that lands in foreign inboxes instead of spam, and a one-pager a buyer can open from your NFC card mid-meeting. Five surfaces. One consistent answer: this is a real exporter we can write a PO to.",
      "We build all five from the ground up in roughly two weeks, flat-fee, and hand you every login. Nothing is on our infrastructure. You own it.",
    ],
    faq: [
      { q: "I already have a website. Do I need this?", a: "If your inbox is @gmail.com or your WhatsApp profile is a personal one, the website isn't the bottleneck. The credibility leak is in the surfaces buyers actually touch first." },
      { q: "How long does it take?", a: "Roughly two weeks from kickoff. Google verification by mail is the slow step; we work in parallel on everything else." },
      { q: "Do I pay you for the domain and email seats?", a: "No. You pay Google, Namecheap, and Microsoft directly for the recurring infrastructure. We only charge our flat labor fee." },
      { q: "What if I'm headed to an expo soon?", a: "Then add the Expo kit on top — branded catalog, factory video, sales-rep NFC cards. See the 'Win the next buyer meeting' page." },
    ],
    bundleBonusPct: 10,
    outcomes: [
      "A buyer's pre-meeting Google search returns the same answer everywhere: real exporter.",
      "Your sales emails stop landing in spam.",
      "Your factory has one tap-to-share contact card for every meeting.",
    ],
  },

  {
    id: "expo",
    slug: "win-the-next-buyer-meeting",
    legacySlugs: ["expo-domination-kit", "alibaba-gold-launch"],
    eyebrow: "For factories about to attend ISPO, Medica, Canton, MAGIC",
    h1: "Walk into the expo with a complete buyer-facing kit.",
    sub: "Branded catalog, factory sizzle reel, NFC cards for every sales rep, and a Gold Supplier badge ready to back you up online.",
    metaTitle: "Expo kit for Pakistani manufacturers — Alibaba Gold + catalog + NFC | JITTS",
    metaDesc: "Everything that travels in the suitcase: catalog, line sheet, video, NFC cards, Alibaba Gold profile. Flat-fee, expo-ready in 3 weeks.",
    keywords: [
      "expo kit manufacturer pakistan",
      "alibaba gold supplier setup",
      "buyer meeting collateral",
      "trade show pakistan exporter",
      "ispo medica canton fair preparation",
    ],
    intro: [
      "An expo booth gets you forty seconds with each serious buyer. Forty seconds to demonstrate that you are a real exporter, not a workshop, and that you can ship the catalog the buyer is holding. Most factories walk in armed with a stack of printed brochures and a phone full of WhatsApp photos. That isn't a kit.",
      "A real kit is a branded digital catalog the buyer keeps on their phone, a short factory sizzle reel that plays on the booth TV, an NFC business card for every sales rep that drops the right contact into the buyer's iPhone, and a credible Alibaba Gold or Verified profile they can pull up the moment they sit down in the hotel that night.",
      "We build all of it before you fly. No printer-quality artwork that breaks online. No mismatched product names between the catalog and the website. One coherent presentation across the suitcase, the booth, the buyer's phone, and the follow-up email.",
    ],
    faq: [
      { q: "How far out should I start?", a: "Three weeks is comfortable. Two is tight but possible. Less than two, and the Alibaba verification window won't close in time." },
      { q: "Do I need Alibaba Gold?", a: "If the expo audience is B2B sourcing — yes. Buyers will check Alibaba from the booth. A blank or unverified profile costs you the meeting." },
      { q: "Will the NFC cards work on every phone?", a: "Yes — iPhones since XR and almost every Android. We test each card before handing it over." },
      { q: "Can you handle the printed booth graphics too?", a: "We hand off print-ready files. Local print partner of your choice runs production." },
    ],
    bundleBonusPct: 10,
    outcomes: [
      "Every booth meeting ends with the buyer's phone holding your catalog and your contact.",
      "Your Alibaba profile passes the hotel-room sanity check.",
      "Every sales rep on the booth carries the same kit.",
    ],
  },

  {
    id: "eu-customs",
    slug: "clear-eu-customs",
    legacySlugs: ["eu-compliance-launchpad", "eu-dpp-launchpad"],
    eyebrow: "For factories shipping to EU customers — wholesale or DTC",
    h1: "Clear EU customs without surprises.",
    sub: "ESPR Digital Product Passports, EORI, authorised representative, product liability — the full paperwork stack EU border control now expects.",
    metaTitle: "EU DPP & ESPR compliance for Pakistani exporters | JITTS",
    metaDesc: "Digital Product Passport, EORI number, EU authorised rep, product liability cover. Done correctly the first time, flat fee.",
    keywords: [
      "EU DPP compliance pakistan",
      "ESPR digital product passport",
      "EORI number pakistan exporter",
      "EU authorised representative",
      "EU import compliance for textile factory",
    ],
    intro: [
      "ESPR enforcement is already biting. Shipments without a valid Digital Product Passport — and the EU-side paperwork that backs it up — are being held at the border, returned, or quietly black-listed by retail buyers who don't want the audit risk. This isn't a future problem.",
      "The stack that clears customs is bigger than a QR code on the hangtag. You need an EORI number registered to a real EU entity, an authorised representative inside the union, product-liability insurance, a DPP data spine your factory can actually maintain, and physical NFC or QR tags integrated into the product. Miss any one of them and the shipment gets flagged.",
      "We assemble the whole stack — paperwork, partners, on-product tags — and we maintain the DPP data model so adding new SKUs later is a form, not a panic.",
    ],
    faq: [
      { q: "Do I need a DPP for every category?", a: "Phased rollout — textiles, electronics, batteries first, with more categories landing through 2027. If your category isn't in scope yet, build it anyway; retailers are already asking." },
      { q: "Can I use a Pakistani EORI?", a: "No. EORI is an EU customs identifier and requires an EU establishment or representative." },
      { q: "Who issues the authorised rep?", a: "A regulated EU partner. We arrange and contract it; you don't have to find one." },
      { q: "How many NFC tags do I get?", a: "100 included by default. Reorders are per-unit at cost." },
    ],
    bundleBonusPct: 15,
    outcomes: [
      "Every shipment leaves Sialkot with a valid DPP scannable at the EU border.",
      "Your EU-side identity (EORI + rep + liability) is in place and renewable.",
      "New SKUs slot into the DPP system without re-engineering.",
    ],
  },

  {
    id: "us-now",
    slug: "sell-into-us-this-quarter",
    legacySlugs: ["dignitas-fast-track"],
    eyebrow: "For factories that want US revenue without setting up a US LLC",
    h1: "Sell into the US this quarter — without an LLC, EIN, or trademark.",
    sub: "Ship under our Dignitas seller-of-record. You produce; we are the US company on the invoice, the Amazon seat, the customs broker, and the tax registration.",
    metaTitle: "Sell on Amazon and Walmart from Pakistan — no US LLC needed | JITTS",
    metaDesc: "Dignitas is the seller-of-record. We hold the Amazon, Walmart, TikTok Shop, and Faire seats and ship your product under our trademark.",
    keywords: [
      "amazon seller of record pakistan",
      "sell on amazon without US LLC",
      "ship to US amazon FBA from pakistan",
      "walmart seller pakistan",
      "tiktok shop US for foreign seller",
    ],
    intro: [
      "Standing up a US LLC, EIN, trademark, bank account, and Amazon Brand Registry from scratch takes nine to eighteen months and a lawyer who actually returns calls. Most factories don't have that runway, and most don't want to learn US tax law to test whether a product even sells.",
      "Dignitas is the shortcut. We are an established US company with cleared seats on Amazon, Walmart, eBay, Etsy, TikTok Shop, and Faire. We list your product under our brand or yours-licensed-to-us, we are the merchant of record on the invoice, and we handle the US tax registration the marketplaces now require. You ship to our warehouse; we ship to the customer.",
      "This is not a partnership and we take no equity. It's a flat-fee service. When you're ready to graduate to your own US entity, every listing, review, and ranking we built transfers to your account.",
    ],
    faq: [
      { q: "Whose brand is on the product?", a: "Your call. Sell under our Dignitas mark for speed, or license your own mark to us. Both routes are common." },
      { q: "Who keeps the customer reviews when I graduate?", a: "You do. Listings and review histories transfer when you move to your own US entity." },
      { q: "How does payment work?", a: "Marketplaces pay us; we remit to you on a clear schedule, net of marketplace fees and a transparent 3–5% technical routing fee (tiered by monthly GMV — 5% under $25k, 4% to $100k, 3% above)." },
      { q: "What if my product gets a recall?", a: "We carry US product liability cover and we are the US-side respondent. That's part of what you're paying for." },
    ],
    bundleBonusPct: 10,
    outcomes: [
      "Your product is live on a US marketplace within weeks, not quarters.",
      "No US LLC, EIN, trademark, or bank account required.",
      "Clean exit path: graduate to your own entity with listings intact.",
    ],
  },

  {
    id: "own-brand",
    slug: "launch-your-own-brand",
    legacySlugs: ["lean-brand-tester", "omnichannel-empire", "us-clean-hands-only"],
    eyebrow: "For factories and PK brands ready to own a US brand outright",
    h1: "Launch your own brand abroad — own every login.",
    sub: "Clean Hands US LLC, EIN, trademark, isolated digital footprint, banking, Shopify, marketplace listings. Zero equity. Every credential transferred to you.",
    metaTitle: "Launch your own US brand from Pakistan — LLC, trademark, Shopify | JITTS",
    metaDesc: "The proper way in: Clean Hands LLC, EIN, US bank, trademark, Shopify storefront, marketplace listings. Done once. You own it all.",
    keywords: [
      "launch own brand pakistan factory",
      "private label to DTC",
      "US LLC EIN bank for foreign founder",
      "shopify store pakistan exporter",
      "trademark for pakistani brand in US",
    ],
    intro: [
      "Going to the US under your own brand is the right answer eventually. It means you keep the customer relationship, the email list, the reviews, the ranking, and the brand equity — none of which transfer when you sell under someone else's seat. But it has to be done right the first time, because the cost of unwinding a sloppy LLC or a contested trademark is much higher than the cost of doing it cleanly up front.",
      "Clean Hands is the operational stack: a US LLC structured for a non-resident founder, an EIN, a US bank account that won't freeze, a registered trademark, an isolated digital footprint (your own email, phone, address — none of it shared with another seller), and the platform seats themselves: Shopify, Amazon under your own Seller Central, and whichever marketplaces fit the category.",
      "We build it, you own it. Every login transferred. Zero equity, no recurring revenue share, no claim on your brand. When we're done, we are vendors, not partners.",
    ],
    faq: [
      { q: "Why not just use Dignitas as the seller-of-record?", a: "Faster to launch but you don't accumulate brand equity in your own name. Use the US-now route to test a product. Use this route when the answer is yes." },
      { q: "How long does the LLC + trademark take?", a: "LLC and EIN in two to four weeks. Trademark filing immediately; registration in nine to twelve months. You can sell during examination." },
      { q: "Do I have to fly to the US?", a: "No. The entire stack can be built without you setting foot in the country." },
      { q: "What ongoing US-side maintenance do I need?", a: "Annual LLC franchise tax, registered-agent renewal, and sales-tax filings in any nexus state. We hand you a one-page calendar." },
    ],
    bundleBonusPct: 20,
    outcomes: [
      "A US brand you own outright — LLC, trademark, bank, every login in your hands.",
      "An isolated digital identity no marketplace can confuse with another seller's.",
      "A storefront and listings ready for ads, retainers, and growth on day one.",
    ],
  },

  {
    id: "already-selling",
    slug: "grow-whats-selling",
    legacySlugs: ["always-on-social-studio", "paid-ads-ignition", "amazon-growth-engine"],
    eyebrow: "For brands already selling who need growth, not foundation",
    h1: "Grow what's already selling.",
    sub: "Amazon PPC, Google and Meta ads, Klaviyo flows, A+ content, social content production. Monthly retainers, cancel anytime.",
    metaTitle: "Growth retainers for DTC and Amazon brands — Pakistan-based ops | JITTS",
    metaDesc: "Amazon PPC, paid ads, Klaviyo flows, A+ content, social production. Pakistan-based team, US-quality output, monthly cancellation.",
    keywords: [
      "amazon PPC management",
      "shopify growth retainer",
      "paid ads agency for DTC brand",
      "klaviyo flow setup",
      "amazon A+ content agency",
    ],
    intro: [
      "Once the listings are live and the storefront is converting, growth becomes a question of which engines to turn on and at what cadence. Amazon PPC. Google and Meta ads. Klaviyo flows for the email list you already have. A+ content that lifts conversion on the listings that are almost there. Short-form social content the platform actually rewards.",
      "None of this needs a foundation build. It needs operators who'll run the dashboards weekly, not quarterly. Our Pakistan-based team produces US-quality output at a cost structure that lets you actually compound — instead of paying a New York agency four times the budget for the same screenshots.",
      "Every retainer is month-to-month. Cancel anytime. The launch month of any new engine is in your one-time scope; from month two onward, it's a flat monthly fee.",
    ],
    faq: [
      { q: "Do I commit to a year?", a: "No. Every retainer is month-to-month. We win by being worth keeping." },
      { q: "How fast do paid ads show results?", a: "Search ads on day one; performance maturity at two to three weeks once we have enough conversion data to optimise." },
      { q: "Will you manage my existing ad accounts?", a: "Yes — we plug into what you already have. We don't force a rebuild unless the account is genuinely broken." },
      { q: "Can I add channels later?", a: "Yes. Each engine is independent and stacks cleanly." },
    ],
    bundleBonusPct: 12,
    outcomes: [
      "Weekly-managed ad accounts on every channel you sell through.",
      "Klaviyo flows recovering revenue from the email list you already paid to build.",
      "A content pipeline producing on schedule, not on panic.",
    ],
  },
];

export function getSituationLanding(slug: string) {
  return SITUATION_LANDINGS.find((s) => s.slug === slug);
}

export function getSituationLandingById(id: SituationId) {
  return SITUATION_LANDINGS.find((s) => s.id === id);
}

/** Map legacy bundle slug → new landing slug, for 301 redirects. */
export function legacyBundleRedirect(legacySlug: string): string | null {
  for (const s of SITUATION_LANDINGS) {
    if (s.legacySlugs.includes(legacySlug)) return s.slug;
  }
  return null;
}