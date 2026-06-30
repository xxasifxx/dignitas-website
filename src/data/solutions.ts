/**
 * The 16 productized solutions. Each is an SEO landing page at
 * /solutions/:slug, all funneling into a shared scope pruner at
 * /scope/:slug. Add an entry to ship a new page.
 *
 * Editorial notes for whoever extends this file:
 *  - `outcomes` should be customer-language results, not deliverables.
 *  - `failureModes` is the agitation block — what goes wrong without us.
 *  - `upsell` is *named*, never priced. Pricing is the consultation's job.
 *  - `startingAt` is the Dignitas execution fee anchor. Pruner copy says
 *    "we apply manual discounts on the call by removing what you don't need".
 *  - `hardCostIds` references HARD_COSTS — surfaced as a separate block so
 *    nobody confuses our fee with Wyoming's or Shopify's.
 */
export type SolutionFamily = "legal-compliance" | "owned-web" | "marketplaces" | "logistics";

export type Solution = {
  slug: string;
  family: SolutionFamily;
  /** Optional homepage rung this is the flagship of. */
  rungId?: string;
  // Card-level
  shortLabel: string;
  tagline: string;
  // SEO
  metaTitle: string;
  metaDescription: string;
  // Landing copy
  heroEyebrow: string;
  heroH1: string;
  heroSub: string;
  symptom: string; // who this is for, one sentence
  failureModes: string[]; // agitation
  outcomes: string[]; // post-engagement state
  whatWeDo: string[]; // generalized deliverables
  upsell: { name: string; blurb: string };
  faqs: { q: string; a: string }[];
  // Money
  startingAt: number;
  hardCostIds: string[];
  // Pruner
  scopeBlurb: string;
};

export const SOLUTION_FAMILIES: Record<SolutionFamily, { label: string; blurb: string }> = {
  "legal-compliance": {
    label: "Legal, Payments & Compliance",
    blurb: "Entity, identity, paperwork. The boring foundation that gates every payment rail and marketplace seat.",
  },
  "owned-web": {
    label: "Owned-Web & Brand",
    blurb: "The website, the email list, the retention engine. Things you keep when ad costs spike.",
  },
  "marketplaces": {
    label: "Marketplaces",
    blurb: "Approval, listings, ops. Where buyers already are.",
  },
  "logistics": {
    label: "Logistics & Cross-Border",
    blurb: "Cartons, freight, customs, VAT. Moving goods through borders without surprises.",
  },
};

export const SOLUTIONS: Solution[] = [
  // ───────────────────────────── Family A: Legal / Payments / Compliance
  {
    slug: "b2b-direct-export-foundation",
    family: "legal-compliance",
    rungId: "credibility",
    shortLabel: "B2B Direct-Export Foundation",
    tagline: "Skip the middleman. Sell to foreign buyers as a real exporter.",
    metaTitle: "B2B Direct-Export Foundation for Pakistani Factories — Dignitas",
    metaDescription: "Become a credible direct exporter from Sialkot: WeBOC filing, Alibaba Gold, professional contact, branded catalog. Open Faire and Joor without a middleman.",
    heroEyebrow: "For Sialkot factories selling through a middleman today",
    heroH1: "Become the exporter on the invoice.",
    heroSub: "Direct buyer relationships used to require an export house. They don't anymore — but only if your online identity, paperwork, and follow-up match the price you're asking.",
    symptom: "You manufacture for a brand you've never spoken to and pocket 8% while they keep 60.",
    failureModes: [
      "Buyer Googles your factory name and finds nothing — or worse, a stale Facebook page.",
      "Your quotes land in spam because you reply from a Gmail address.",
      "Faire and Joor reject the application because you can't prove a US or EU trade reference.",
      "WeBOC filings get rejected because the courier doesn't have your IBAN-tagged invoice format.",
    ],
    outcomes: [
      "A buyer's pre-meeting Google search returns one consistent answer: real exporter, real factory, real catalog.",
      "Your outbound quotes land in inbox, not promotions.",
      "You ship your first direct order under your own name, with proper documentation.",
    ],
    whatWeDo: [
      "Professional domain, Google Workspace email, signature block, sender authentication (SPF/DKIM/DMARC).",
      "Branded PDF catalog with HTS codes, MOQ, lead times, payment terms.",
      "Alibaba Gold Supplier setup with sanity-checked profile copy.",
      "WeBOC-ready invoice + packing list templates aligned with SBP B2C rules.",
    ],
    upsell: { name: "Expo-Ready Kit", blurb: "If you're walking into ISPO, Medica, Canton, or MAGIC — add booth materials, NFC cards, and a factory sizzle reel." },
    faqs: [
      { q: "Do I need a US LLC for this?", a: "No. This is for Pakistan-resident export. US LLC is a separate solution — see Premium D2C Ecosystem or Dignitas Seller-of-Record." },
      { q: "Will you handle the WeBOC filing itself?", a: "We set up the templates and walk your team through the first three filings. Ongoing filings are done by your registered courier (DHL/FedEx/Leopards)." },
    ],
    startingAt: 1800,
    hardCostIds: ["domain-name", "google-workspace", "alibaba-gold", "faire-onboarding"],
    scopeBlurb: "Pick the outcomes you still need. Most factories already have a logo and a registered IBAN — uncheck what you've got, and the consultation fee drops.",
  },
  {
    slug: "expo-ready-kit",
    family: "legal-compliance",
    rungId: "expo",
    shortLabel: "Expo-Ready Kit",
    tagline: "Walk into ISPO, Medica, or Canton with a buyer-facing toolkit.",
    metaTitle: "Expo-Ready Kit for Sialkot Exporters — ISPO, Medica, Canton — Dignitas",
    metaDescription: "Branded catalog, factory sizzle reel, NFC business cards, Alibaba Gold profile, and a sanity-checked online presence — ready for your next trade show.",
    heroEyebrow: "For factories about to attend a trade show",
    heroH1: "Every booth meeting should end with the buyer's phone holding your catalog.",
    heroSub: "Buyers in hotel rooms cross-check the cards on their desk. The factories that get follow-up emails are the ones whose online presence backs up the booth.",
    symptom: "You're spending $8k on a booth and your business card points to a Gmail address.",
    failureModes: [
      "Buyer types your factory name into their phone at the booth and finds nothing useful.",
      "Sales reps each carry slightly different PDFs and contact details.",
      "Your Alibaba profile is half-finished or generic.",
      "Post-show follow-up emails bounce or land in spam.",
    ],
    outcomes: [
      "Every rep on the booth carries the same kit and the same story.",
      "Buyers leave with one tap of an NFC card holding your catalog and a sizzle reel.",
      "Your post-show follow-up sequence is already drafted and scheduled.",
    ],
    whatWeDo: [
      "Branded PDF catalog (HTS codes, MOQ, lead times) — print + digital.",
      "60–90s factory sizzle reel cut from footage we shoot or you provide.",
      "NFC tap-cards per sales rep (one tap → catalog + WhatsApp + contact).",
      "Alibaba Gold profile sanity check + cleanup.",
      "Post-show email follow-up template + scheduled sequence.",
    ],
    upsell: { name: "B2B Direct-Export Foundation", blurb: "If WeBOC paperwork and direct-buyer onboarding still need to be set up, layer the foundation in." },
    faqs: [
      { q: "How fast can this be ready?", a: "Three weeks minimum for kit + reel. Sooner if footage and product photos already exist." },
      { q: "Do you travel to the expo?", a: "No — but we'll set up a live WhatsApp war-room so your reps can field buyer questions in real time." },
    ],
    startingAt: 2400,
    hardCostIds: ["domain-name", "google-workspace", "alibaba-gold"],
    scopeBlurb: "Uncheck anything you've already got (catalog, reel, NFC cards). The pruner re-prices on the call.",
  },
  {
    slug: "clean-hands-amazon-shield",
    family: "legal-compliance",
    rungId: "integrity",
    shortLabel: "Clean-Hands Amazon Shield",
    tagline: "Rebuild a clean US identity that Amazon, Walmart, and Stripe will accept.",
    metaTitle: "Clean-Hands Amazon Shield — Section 3 Suspension Recovery — Dignitas",
    metaDescription: "Survived a Section 3 suspension? We rebuild your US presence end-to-end: new entity, new banking, isolated digital footprint, and a written contractual guarantee against linkage to the old identity.",
    heroEyebrow: "For sellers whose account was suspended for 'related account' or 'inauthentic'",
    heroH1: "Rebuild without inheriting the old account's ghosts.",
    heroSub: "Amazon's clustering checks IP, device fingerprint, banking, address, phone, and tax ID. We design the new identity so every one of those signals is clean — and put it in writing.",
    symptom: "Your last seller central got hit with Section 3 and your appeal was denied.",
    failureModes: [
      "New LLC opens an account; suspended within 14 days because the registered agent address matches the old one.",
      "Stripe and Mercury KYC links you back to the prior identity via phone or selfie.",
      "Walmart's marketplace allowlist rejects you because the EIN traces to a related principal.",
      "Antidetect browser leaks because timezone and font fingerprints weren't normalized.",
    ],
    outcomes: [
      "A US LLC with no overlap in address, banking, phone, IP, or operator fingerprint with prior accounts.",
      "Per-brand antidetect browser silo with a written setup integrity guarantee.",
      "Amazon, Walmart, and Stripe accounts that survive their first 60 days.",
    ],
    whatWeDo: [
      "Fresh Wyoming LLC with isolated registered agent + US address.",
      "Mercury or Relay business banking with new principal.",
      "Antidetect browser silo (Multilogin / Incogniton), unique device, unique IP egress.",
      "Amazon, Walmart, or Stripe account application with clean documentation pack.",
      "Written contractual guarantee against suspensions traceable to our setup.",
    ],
    upsell: { name: "USPTO Trademark + Brand Registry", blurb: "Lock in Amazon Brand Registry so future hijackers can't piggyback on your new clean identity." },
    faqs: [
      { q: "Can you guarantee Amazon won't suspend us?", a: "We guarantee no suspension traceable to *our* setup. We can't guarantee Amazon's own internal review decisions — but we can prevent linkage to your prior account." },
      { q: "Will you re-use any of my old assets?", a: "No. Logos, copy, and product images stay yours; everything that touches platform KYC is fresh." },
    ],
    startingAt: 4800,
    hardCostIds: ["wy-llc-filing", "wy-registered-agent", "us-virtual-address", "us-voip-number", "mercury-bank", "antidetect-browser", "amazon-pro"],
    scopeBlurb: "Uncheck the rails you've already migrated. We do not reuse anything tied to your suspended identity.",
  },
  {
    slug: "sales-tax-nexus-bookkeeping",
    family: "legal-compliance",
    shortLabel: "Sales-Tax Nexus & Bookkeeping",
    tagline: "Form 5472, BOI, state nexus, monthly books — done before they bite.",
    metaTitle: "US Sales-Tax Nexus & Bookkeeping for Foreign-Owned LLCs — Dignitas",
    metaDescription: "Form 5472, BOI report, state nexus registration, and monthly bookkeeping for foreign-owned single-member US LLCs. Avoid the $25,000 IRS penalty for missing 5472.",
    heroEyebrow: "For foreign-owned US LLCs already selling",
    heroH1: "The $25,000 IRS penalty nobody warned you about.",
    heroSub: "If you're a non-US owner of a US LLC and you don't file Form 5472 + a pro-forma 1120, the IRS penalty is $25,000 per year. State nexus is a separate problem. We handle both, monthly.",
    symptom: "Your CPA in Pakistan can't file US federal returns and your US CPA hasn't called you back.",
    failureModes: [
      "Form 5472 missed for the prior tax year — $25,000 penalty already accruing.",
      "Sales tax collected in California but never registered or remitted.",
      "BOI report not filed; FinCEN penalty is $500 per day.",
      "Books kept in WhatsApp and Excel; impossible to file accurately.",
    ],
    outcomes: [
      "Form 5472 + pro-forma 1120 filed before April 15.",
      "BOI report on file with FinCEN.",
      "Sales tax registered in every state where you have nexus (physical, inventory, or economic).",
      "Monthly books reconciled in Xero or QuickBooks, P&L delivered by the 10th.",
    ],
    whatWeDo: [
      "Form 5472 + pro-forma 1120 preparation and e-filing.",
      "BOI report filing.",
      "Sales tax nexus study + registration in relevant states.",
      "Monthly bookkeeping in Xero or QuickBooks, with reconciled bank/Stripe/Amazon feeds.",
      "Year-end 1099 issuance for US contractors.",
    ],
    upsell: { name: "M&A-Ready Clean-Books Package", blurb: "When you're ready to sell the business, we'll prepare the diligence pack and CPA-reviewed statements buyers expect." },
    faqs: [
      { q: "Do you actually do the CPA work?", a: "Form 5472 and bookkeeping yes; we partner with a US-licensed CPA for the 1120 signature. The fee includes their work." },
      { q: "What if I've already missed 5472?", a: "We file the delinquent return with a reasonable-cause letter. Penalty abatement is not guaranteed, but the first-time abatement program is real." },
    ],
    startingAt: 2200,
    hardCostIds: ["form-5472", "boi-report", "bookkeeping-software"],
    scopeBlurb: "Uncheck the registrations and filings you've already completed. The pruner removes them from scope.",
  },
  {
    slug: "uspto-trademark-brand-registry",
    family: "legal-compliance",
    shortLabel: "USPTO Trademark + Brand Registry",
    tagline: "USPTO filing → Amazon Brand Registry unlock.",
    metaTitle: "USPTO Trademark Filing + Amazon Brand Registry Setup — Dignitas",
    metaDescription: "We file your USPTO trademark (TEAS Plus), monitor office actions, and unlock Amazon Brand Registry so hijackers can't list against your ASINs.",
    heroEyebrow: "For brands ready to lock down their name and listings",
    heroH1: "Stop hijackers before they list on your ASIN.",
    heroSub: "Without a registered trademark, anyone can list a counterfeit under your brand name. Amazon's Brand Registry is the only durable defense — and it requires a live USPTO application.",
    symptom: "Hijackers keep piggy-backing on your Amazon listing and Brand Gating support keeps saying 'enroll in Brand Registry'.",
    failureModes: [
      "Filed pro-se on USPTO.gov, got an office action you don't understand, application abandoned.",
      "Filed under the wrong class — the registration grants no real protection.",
      "Brand Registry application rejected because the specimen doesn't match the goods description.",
      "Hijacker registers your name in another class before you do.",
    ],
    outcomes: [
      "USPTO TEAS Plus application filed correctly in the right Nice classes.",
      "Office actions monitored and answered through registration.",
      "Amazon Brand Registry enrolled and Project Zero-eligible.",
      "Your name is yours, in writing, in the US.",
    ],
    whatWeDo: [
      "Knockout search for conflicts before filing.",
      "TEAS Plus application in 1–3 Nice classes.",
      "Office action monitoring and standard response drafting.",
      "Amazon Brand Registry enrollment using the serial number (or registration once granted).",
      "Optional: A+ Content design once the gate is open.",
    ],
    upsell: { name: "Premium D2C Ecosystem", blurb: "Once Brand Registry is live, the Shopify-as-canonical-brand-hub setup makes ranking and ad attribution easier." },
    faqs: [
      { q: "How long until I'm registered?", a: "USPTO takes 9–14 months on average. Brand Registry can be enrolled on the serial number while the application is pending — usually within 6 weeks of filing." },
      { q: "Do you handle international filings (Madrid)?", a: "Yes, as an add-on. We file the base US first, then extend via the Madrid Protocol to your top 2–3 export markets." },
    ],
    startingAt: 1500,
    hardCostIds: ["uspto-tm-fee", "uspto-office-action"],
    scopeBlurb: "Filing fees go to USPTO directly. Our fee covers preparation, response drafting, and Brand Registry enrollment.",
  },
  {
    slug: "enterprise-vendor-stack",
    family: "legal-compliance",
    shortLabel: "Enterprise Vendor Stack",
    tagline: "Pass procurement: W-9, ACH, Mercury, clean Stripe.",
    metaTitle: "Enterprise Vendor Stack — W-9, ACH, Mercury Banking — Dignitas",
    metaDescription: "Service providers and SaaS sellers: pass enterprise procurement with a US LLC, W-9, ACH-receiving bank account, and a clean Stripe setup that doesn't get held.",
    heroEyebrow: "For agencies and SaaS teams selling to US enterprise",
    heroH1: "Stop losing deals because procurement won't pay a foreign bank.",
    heroSub: "Enterprise procurement teams want a W-9, an ACH-receivable bank, and a US-domiciled vendor on file. Without them, your invoice sits in a queue while a US competitor closes the deal.",
    symptom: "Your last enterprise prospect asked for a W-9 and your team froze.",
    failureModes: [
      "Wire fees, FX losses, and 'foreign vendor' compliance reviews delay payment 60+ days.",
      "Stripe holds funds because the entity address and bank country don't match.",
      "PayPal account froze on the first large invoice because of country-level risk scoring.",
      "Enterprise procurement removes you from the AVL because there's no US tax ID.",
    ],
    outcomes: [
      "A US LLC with EIN, W-9, ACH-receiving bank, and Stripe account on file.",
      "Invoices paid in 15–30 days on ACH instead of 60+ days on international wire.",
      "Procurement onboarding passes on the first try.",
    ],
    whatWeDo: [
      "Wyoming LLC + EIN + BOI.",
      "Mercury or Relay business banking with ACH receivable.",
      "Stripe Standard account with matching entity, address, and bank.",
      "W-9 issuance template, vendor onboarding pack (COI placeholder, NDA, MSA template).",
      "Optional: US virtual address and business VoIP.",
    ],
    upsell: { name: "Sales-Tax Nexus & Bookkeeping", blurb: "Once you're invoicing US clients, keeping the books and filings clean is non-optional." },
    faqs: [
      { q: "Will Stripe really hold my funds?", a: "Sometimes, on first transactions. We set up the account with matching identity signals to minimize the hold; we also pre-draft the response to Stripe's first request." },
      { q: "Do I need a physical US presence?", a: "No. A registered agent, virtual address, and VoIP line satisfy every enterprise procurement requirement we've seen." },
    ],
    startingAt: 2600,
    hardCostIds: ["wy-llc-filing", "wy-registered-agent", "us-virtual-address", "us-voip-number", "mercury-bank", "form-5472"],
    scopeBlurb: "Service businesses don't need a Shopify or marketplace seat. Uncheck what doesn't apply.",
  },

  // ───────────────────────────── Family B: Owned-Web & Brand
  {
    slug: "premium-d2c-ecosystem",
    family: "owned-web",
    rungId: "own-brand",
    shortLabel: "Premium D2C Ecosystem",
    tagline: "Shopify + US LLC + Stripe + theme — the flagship.",
    metaTitle: "Premium D2C Ecosystem — Shopify, US LLC, Stripe, Theme — Dignitas",
    metaDescription: "Launch a US-domiciled D2C brand end-to-end: Wyoming LLC, EIN, Stripe, Mercury, custom Shopify theme, and a transferable credential pack. Zero equity.",
    heroEyebrow: "For factories and brands ready to own a US brand outright",
    heroH1: "Your US brand, your logins, your bank.",
    heroSub: "Every credential is yours from day one. We build the storefront, set up the rails, and hand you a 1Password vault. No equity, no lock-in, no perpetual retainer required.",
    symptom: "You want a US brand but don't want to spend six months figuring out which form to file.",
    failureModes: [
      "DIY LLC formation misses Form 5472, costing $25,000.",
      "Theme bought from ThemeForest looks generic, ranks worse than expected.",
      "Stripe and Shopify accounts opened in different names; payouts get held.",
      "No retention layer — every order is paid for twice in ads.",
    ],
    outcomes: [
      "A US LLC, EIN, bank, Stripe, and Shopify all in your name, all consistent.",
      "A custom-themed Shopify storefront that ranks and converts.",
      "An email + SMS retention layer in Klaviyo from day one.",
      "Every login transferred to you with a written handover document.",
    ],
    whatWeDo: [
      "Wyoming LLC + EIN + BOI + registered agent.",
      "Mercury or Relay banking, Stripe Standard.",
      "Shopify Basic store on premium theme, customized for brand.",
      "Klaviyo install with 4 foundational flows (welcome, abandoned cart, post-purchase, win-back).",
      "1Password vault with every credential, transferred on completion.",
    ],
    upsell: { name: "Meta CAPI + Tracking Stack", blurb: "Once the store is live, server-side tracking is what makes paid ads actually attributable." },
    faqs: [
      { q: "Do you keep any credentials?", a: "No. Every login is transferred to you. We can stay on as a paid operator if you want, but the keys are yours." },
      { q: "Why Wyoming and not Delaware?", a: "Wyoming has lower annual fees and stronger anonymity protections for single-member LLCs. Delaware matters mainly for VC-backed C-Corps." },
    ],
    startingAt: 5400,
    hardCostIds: ["wy-llc-filing", "wy-registered-agent", "us-virtual-address", "mercury-bank", "shopify-basic", "shopify-theme", "domain-name", "google-workspace", "klaviyo", "form-5472"],
    scopeBlurb: "Already have an LLC or Shopify? Uncheck them and we'll discount on the call.",
  },
  {
    slug: "headless-hydrogen-rebuild",
    family: "owned-web",
    shortLabel: "Headless / Hydrogen Rebuild",
    tagline: "Sub-second Shopify for brands at scale.",
    metaTitle: "Shopify Hydrogen / Headless Rebuild for D2C at Scale — Dignitas",
    metaDescription: "Rebuild your Shopify storefront on Hydrogen (React + Oxygen) for sub-second LCP, custom UX, and the conversion lift that pays for itself once you're past $100k/mo.",
    heroEyebrow: "For brands past $100k/mo on themed Shopify",
    heroH1: "Your theme is the conversion ceiling.",
    heroSub: "Dawn, Impulse, and Prestige top out around 70 PageSpeed. Hydrogen lets us ship a 95+ headless storefront with the exact UX your brand needs — and the conversion math gets real once you're spending six figures a month on ads.",
    symptom: "You're paying $40 CPMs and your LCP is 3.4 seconds.",
    failureModes: [
      "Theme apps stack into a 14MB JS bundle.",
      "Custom requirements (B2B portal, configurator) hit theme limits and get hacked in with Liquid.",
      "Cart conversion drops on mobile because Shopify Pay's drawer fights your CSS.",
    ],
    outcomes: [
      "LCP under 1.5s on mobile.",
      "Custom UX — product configurator, B2B portal, swatches, the bits the theme couldn't do.",
      "Server-side personalization without bloating the bundle.",
    ],
    whatWeDo: [
      "Hydrogen storefront (React + Remix, deployed on Oxygen).",
      "Component-library design system matching your brand.",
      "Custom Storefront API integrations (B2B, subscription, custom apps).",
      "CI/CD pipeline with preview branches per PR.",
    ],
    upsell: { name: "Meta CAPI + Tracking Stack", blurb: "Headless storefronts require server-side tracking from day one — pixels alone won't fire reliably." },
    faqs: [
      { q: "Will my existing apps still work?", a: "Most have headless equivalents. We audit before quoting; anything without a Storefront API path becomes a custom build or a substitute." },
      { q: "Do I have to be on Shopify Plus?", a: "Yes. Oxygen and Storefront API rate limits are only viable on Plus." },
    ],
    startingAt: 14000,
    hardCostIds: ["shopify-plus", "domain-name"],
    scopeBlurb: "This is a 10–14 week build. The pruner mostly clarifies which apps need custom rebuilds vs swaps.",
  },
  {
    slug: "klaviyo-retention-build",
    family: "owned-web",
    rungId: "already-selling",
    shortLabel: "Klaviyo Retention Build",
    tagline: "Flows, segments, SMS, post-purchase — the email list you already paid for.",
    metaTitle: "Klaviyo Email + SMS Retention Build for D2C Brands — Dignitas",
    metaDescription: "Foundational flows, segmented campaigns, SMS opt-in, and a post-purchase journey designed to recover the revenue your ad spend is already buying.",
    heroEyebrow: "For brands already running paid traffic",
    heroH1: "Stop paying for the same customer twice.",
    heroSub: "Your ads bring them once. Email and SMS bring them back. Without flows, post-purchase, and segmented campaigns, that retention revenue is just leaking.",
    symptom: "You have 40k subscribers and you send one campaign a month.",
    failureModes: [
      "No abandoned cart or browse-abandon flow; immediate revenue left on the table.",
      "Welcome flow is one email, no discount, no story.",
      "Campaigns blast the full list, killing deliverability.",
      "SMS opt-in is a single checkbox at checkout with no incentive.",
    ],
    outcomes: [
      "Six foundational flows live: welcome, abandoned cart, browse abandon, post-purchase, winback, replenishment.",
      "List segmented by engagement and lifetime value.",
      "SMS program live with proper TCPA consent.",
      "Weekly campaign calendar with a clear theme schedule.",
    ],
    whatWeDo: [
      "Klaviyo install + Shopify sync.",
      "Six core flows designed, copywritten, and live.",
      "Segmentation model (RFM + engagement).",
      "SMS opt-in via two-tap, post-purchase, and pop-up.",
      "First two weeks of campaigns built with you.",
    ],
    upsell: { name: "Meta CAPI + Tracking Stack", blurb: "Klaviyo events make a great offline conversion source for Meta — once CAPI is wired, your ad accounts learn faster." },
    faqs: [
      { q: "Do you keep managing campaigns after launch?", a: "Optional. The build ships you self-sufficient; we offer a fractional retainer if you want us in the seat." },
      { q: "Does this work on Mailchimp or Omnisend?", a: "We default to Klaviyo because the Shopify integration is the deepest. We'll port from Mailchimp/Omnisend as part of the build." },
    ],
    startingAt: 3600,
    hardCostIds: ["klaviyo", "klaviyo-sms-credits"],
    scopeBlurb: "Already have welcome + abandoned cart? Uncheck them. Pricing assumes a from-scratch build.",
  },
  {
    slug: "meta-capi-tracking-stack",
    family: "owned-web",
    shortLabel: "Meta CAPI + Tracking Stack",
    tagline: "Server-side events, GA4, attribution that actually attributes.",
    metaTitle: "Meta CAPI + GA4 Server-Side Tracking for Shopify — Dignitas",
    metaDescription: "iOS 14.5 broke the pixel. We rebuild it server-side with Meta Conversions API, GA4 measurement protocol, and a deduplicated event model your reports can trust.",
    heroEyebrow: "For brands whose Meta ROAS dropped after iOS 14.5",
    heroH1: "Your pixel is lying to you.",
    heroSub: "Browser pixels miss 30–60% of conversions on iOS. Meta's CAPI sends events server-side, deduplicates against the pixel, and gives the algorithm the signal it needs to actually optimize.",
    symptom: "Your in-platform Meta ROAS is 1.8x, but your Shopify reports say you're profitable.",
    failureModes: [
      "Pixel-only setup undercounts iOS conversions; campaigns get killed prematurely.",
      "Duplicate events from pixel + CAPI without dedup keys.",
      "GA4 reports based on default events miss subscription, B2B form fills, and offline conversions.",
      "No event match quality monitoring — Meta downgrades signal silently.",
    ],
    outcomes: [
      "CAPI live with Event Match Quality >7 across Purchase, Add to Cart, Initiate Checkout, Lead.",
      "GA4 server-side via Measurement Protocol with custom events.",
      "Klaviyo offline conversions piped into Meta as a high-quality signal.",
      "Weekly dashboard comparing pixel vs CAPI vs Shopify truth.",
    ],
    whatWeDo: [
      "Shopify CAPI integration (native or via Stape).",
      "Event dedup with consistent event_id between pixel and CAPI.",
      "GA4 server-side install + custom events.",
      "Consent Mode v2 wiring for EU traffic.",
      "Reporting dashboard in Looker Studio.",
    ],
    upsell: { name: "Klaviyo Retention Build", blurb: "Once CAPI is live, Klaviyo events become a clean retention-attributable conversion source." },
    faqs: [
      { q: "Do I need Shopify Plus for this?", a: "No. The native CAPI works on all plans; Stape is the upgrade path for advanced cases." },
      { q: "Will this fix iOS underreporting completely?", a: "It closes most of the gap. The last few percent require Conversion Lift studies, which we'll set up if your spend supports it." },
    ],
    startingAt: 2400,
    hardCostIds: ["meta-ads-spend"],
    scopeBlurb: "Already on Stape or have GA4 working? Uncheck — we'll bill only for what's missing.",
  },

  // ───────────────────────────── Family C: Marketplaces
  {
    slug: "walmart-marketplace-onboarding",
    family: "marketplaces",
    shortLabel: "Walmart Marketplace Onboarding",
    tagline: "Approval, listings, WFS.",
    metaTitle: "Walmart Marketplace Onboarding for Brands — Dignitas",
    metaDescription: "Walmart approval, catalog upload, WFS enrollment, and the listing optimization that gets you to the Buy Box without a paid agency retainer.",
    heroEyebrow: "For brands already on Amazon ready to diversify",
    heroH1: "Walmart is where your Amazon listing isn't.",
    heroSub: "Walmart's marketplace is half the size of Amazon and a third the competition. Approval is the hardest part — once you're in, your existing listings translate with surprisingly little work.",
    symptom: "You applied for Walmart Marketplace and got auto-rejected.",
    failureModes: [
      "Application rejected for missing US business documents or marketplace history.",
      "Bulk catalog upload errors out on Walmart's stricter taxonomy.",
      "Listings live but invisible — content score below 60.",
      "No WFS enrollment; Buy Box never wins.",
    ],
    outcomes: [
      "Approved seller account with W-9 and US bank on file.",
      "Full catalog live with content score >80.",
      "WFS-enrolled top SKUs with inventory inbound.",
      "First Buy Box wins within 30 days of go-live.",
    ],
    whatWeDo: [
      "Walmart Marketplace application + appeal if rejected.",
      "Catalog mapping from Amazon export to Walmart taxonomy.",
      "Listing copy + image optimization for content score.",
      "WFS enrollment, shipment plans, label generation.",
      "Sponsored Products campaign launch.",
    ],
    upsell: { name: "USPTO Trademark + Brand Registry", blurb: "Walmart's brand portal protections only kick in with a registered mark." },
    faqs: [
      { q: "What if Walmart already rejected me?", a: "We rebuild the application with the missing documents and appeal. Most rejections are recoverable on the second try." },
      { q: "Can I do WFS from Pakistan?", a: "No — WFS requires US-domiciled inventory. We coordinate with a 3PL to receive your freight and inbound to WFS." },
    ],
    startingAt: 3200,
    hardCostIds: ["walmart-fees", "wfs-storage", "3pl-pick-pack"],
    scopeBlurb: "If your Amazon catalog is already clean, the porting work shrinks. Uncheck assets you don't need rebuilt.",
  },
  {
    slug: "tiktok-shop-onboarding",
    family: "marketplaces",
    shortLabel: "TikTok Shop US Onboarding",
    tagline: "Entity, catalog, creator ops.",
    metaTitle: "TikTok Shop US Onboarding — Catalog, Creators, Compliance — Dignitas",
    metaDescription: "TikTok Shop US seller setup: entity verification, catalog upload, fulfillment integration, and the creator outreach workflow that drives the first 100 orders.",
    heroEyebrow: "For brands ready for live-commerce and creator-led sales",
    heroH1: "TikTok Shop is the new QVC, and your competitors are already there.",
    heroSub: "TikTok Shop US closed 2024 at $33B GMV. The seller setup is finicky, the algorithm is creator-driven, and the moderation team is unforgiving — but the buyers are showing up.",
    symptom: "You watched a competitor's product go viral on TikTok and you don't have a seat.",
    failureModes: [
      "Application fails because the US LLC paperwork is incomplete.",
      "Catalog uploads rejected for category restrictions you didn't know existed.",
      "Listings live, zero orders, because there's no creator outreach.",
      "Account suspended in week three for a content moderation flag nobody understood.",
    ],
    outcomes: [
      "Verified TikTok Shop US seller account, catalog live.",
      "Fulfillment integrated with your 3PL or FBM workflow.",
      "Creator outreach pipeline running (50+ outbound per week).",
      "First 100 orders within 8 weeks.",
    ],
    whatWeDo: [
      "TikTok Shop US application + entity verification.",
      "Catalog mapping, category compliance, listing copy.",
      "Shipping template + 3PL fulfillment integration.",
      "Creator affiliate program setup with commission tiers.",
      "First 200 creator outreach messages, response handoff.",
    ],
    upsell: { name: "Klaviyo Retention Build", blurb: "TikTok-acquired customers churn fast without a retention layer. Hook them into email/SMS day one." },
    faqs: [
      { q: "Can I sell on TikTok Shop from Pakistan?", a: "Not natively. You need a US-domiciled entity. Pair this with Premium D2C Ecosystem or Dignitas Seller-of-Record." },
      { q: "Do you provide the creators?", a: "We provide the workflow and the first outbound batch. Sustainable creator partnerships are a long game — we hand you the playbook." },
    ],
    startingAt: 3800,
    hardCostIds: ["tiktok-shop-fees", "3pl-pick-pack"],
    scopeBlurb: "Already have a US LLC? Uncheck — pricing drops. Creator outreach can be in-scope or DIY.",
  },
  {
    slug: "wholesale-b2b-portal",
    family: "marketplaces",
    shortLabel: "Wholesale Shopify B2B Portal",
    tagline: "Gated catalog, net terms, reps.",
    metaTitle: "Shopify B2B Wholesale Portal — Gated Catalog, Net Terms — Dignitas",
    metaDescription: "A dedicated Shopify B2B storefront for wholesale buyers: login-gated catalog, per-account pricing, net 30 terms, sales rep dashboards.",
    heroEyebrow: "For DTC brands with wholesale demand they can't service",
    heroH1: "Wholesale buyers don't want your DTC checkout.",
    heroSub: "They want net 30, volume pricing, a PO upload, and a sales rep they can call. Shopify B2B does all of that — your existing site just needs the right portal added on.",
    symptom: "Wholesale buyers are emailing you for line sheets and you're sending them a Google Drive link.",
    failureModes: [
      "Wholesale orders processed by hand in Shopify with workaround discount codes.",
      "No net terms — every buyer wants ACH 30 and you can't offer it.",
      "Reps have no dashboard, can't see their accounts, manage on text.",
      "Faire takes 25% on a recurring buyer who'd happily order direct.",
    ],
    outcomes: [
      "Gated B2B storefront with per-account pricing.",
      "Net 30 terms with credit checks (via Resolve or Apruve).",
      "Sales rep dashboards with per-account orders and commissions.",
      "Faire customers migrated to direct ordering after first reorder.",
    ],
    whatWeDo: [
      "Shopify B2B (requires Plus) or Wholesale app setup.",
      "Per-customer pricing matrix and volume breaks.",
      "Net terms integration with Resolve or Apruve.",
      "Sales rep dashboard via Shopify POS or custom app.",
      "Line sheet PDF generator from Shopify catalog.",
    ],
    upsell: { name: "Faire / Joor migration playbook", blurb: "We hand you the email template + incentive structure to move recurring Faire buyers to direct." },
    faqs: [
      { q: "Do I need Shopify Plus?", a: "For native Shopify B2B yes. Below Plus, we install the Wholesale Channel app — fewer features, same outcome." },
      { q: "How does net 30 not kill my cash flow?", a: "Resolve and Apruve pay you in 1–3 days and collect from the buyer. They take 2–3% — cheaper than Faire's 25%." },
    ],
    startingAt: 4200,
    hardCostIds: ["shopify-plus", "shopify-basic", "domain-name"],
    scopeBlurb: "If you're already on Shopify Plus, you don't need a new store — just the B2B layer. Uncheck what you've got.",
  },
  {
    slug: "dignitas-seller-of-record",
    family: "marketplaces",
    rungId: "us-now",
    shortLabel: "Dignitas Seller-of-Record",
    tagline: "Sell into the US this quarter — without an LLC, EIN, or trademark.",
    metaTitle: "Dignitas Seller-of-Record — Sell Into US Without an LLC — Dignitas",
    metaDescription: "Ship under our US entity. We're the company on the invoice, the Amazon seat, the customs broker, and the tax registration. You produce. Clean exit when you're ready.",
    heroEyebrow: "For factories that want US revenue this quarter",
    heroH1: "Skip the 18-month setup. Ship under ours.",
    heroSub: "Dignitas is a US LLC with Amazon Professional seller status, Stripe, Walmart approval, and EU IOSS. We act as your seller-of-record on a 12%–18% revenue share. When you're ready, we transfer the listings to your own entity, clean.",
    symptom: "You can't wait six months for an EIN and you don't want to spend $10k upfront on entity work.",
    failureModes: [
      "DIY US LLC opens, Amazon application rejected for missing tax compliance.",
      "Stripe holds payouts because the new entity has no history.",
      "EIN takes 8 weeks; you miss the season.",
      "After setup, no one is operating the seller central account — sales never start.",
    ],
    outcomes: [
      "Your product live on Amazon US within 3–6 weeks.",
      "Paid out monthly in USD to your Pakistan bank via SBP-compliant remittance.",
      "Clean migration path to your own entity, listings intact, history preserved.",
    ],
    whatWeDo: [
      "List your product under our Amazon Professional seller account.",
      "Manage customs, returns, and US tax compliance under Dignitas.",
      "Take 12%–18% of net revenue (tier depends on category and volume).",
      "Remit monthly with reconciled statements.",
      "Migrate listings to your own LLC when you're ready (12-month minimum).",
    ],
    upsell: { name: "Premium D2C Ecosystem", blurb: "When you've validated demand under us, graduate to your own US entity, your own logins." },
    faqs: [
      { q: "Why a revenue share instead of a fee?", a: "Because we're carrying the entity risk, the tax liability, and the platform reputation. Skin in the game means we only win when you win." },
      { q: "Can I leave?", a: "Yes. After the 12-month minimum, listings transfer to your entity with the review history intact. We've done this migration before." },
    ],
    startingAt: 1200,
    hardCostIds: ["freight-import", "3pl-pick-pack", "amazon-pro"],
    scopeBlurb: "Setup fee covers product listing, inbound to FBA, and first 90 days of account management. Revenue share is separate.",
  },

  // ───────────────────────────── Family D: Logistics & Cross-Border
  {
    slug: "us-3pl-integration",
    family: "logistics",
    shortLabel: "US 3PL / WMS Integration",
    tagline: "ShipBob/Flexport, 2-day delivery, WeBOC export liaison.",
    metaTitle: "US 3PL Integration for Pakistani Exporters — ShipBob, Flexport — Dignitas",
    metaDescription: "End-to-end PK→US logistics: WeBOC export filing, freight booking, customs clearance, ShipBob/Flexport onboarding, and Shopify-integrated 2-day shipping.",
    heroEyebrow: "For brands ready to offer US 2-day shipping",
    heroH1: "2-day shipping isn't a feature — it's a survival requirement.",
    heroSub: "If your product takes 10 days to arrive, your conversion rate caps at 2%. We integrate a US 3PL into your stack, manage the freight, and coordinate WeBOC export so nothing sits in customs.",
    symptom: "Your Shopify shipping is DHL Express from Sialkot at $40 and a 7-day quote.",
    failureModes: [
      "Freight sits in Karachi customs because WeBOC paperwork was wrong.",
      "3PL receives inventory but can't intake because SKU labels don't match.",
      "Shopify shipping rates not synced to 3PL zones; you eat the loss.",
      "Returns piled up at the 3PL with no RMA workflow.",
    ],
    outcomes: [
      "Inventory live in a US 3PL (ShipBob, Flexport, or equivalent).",
      "Shopify shipping rates dynamic per zone, 2-day option enabled.",
      "WeBOC export workflow templated and repeatable.",
      "Returns flow with branded RMA + restock SOP.",
    ],
    whatWeDo: [
      "3PL selection + onboarding (ShipBob, Flexport, ShipMonk).",
      "SKU/barcode normalization for 3PL intake.",
      "Freight booking and customs broker coordination.",
      "WeBOC export filing templates aligned with SBP rules.",
      "Shopify shipping rate sync + Returns Portal install.",
    ],
    upsell: { name: "Walmart Marketplace Onboarding", blurb: "Once your 3PL is humming, WFS becomes a straightforward bolt-on." },
    faqs: [
      { q: "Which 3PL do you recommend?", a: "Depends on SKU count and order volume. ShipBob for sub-$2M, Flexport for freight-heavy, ShipMonk for kitting-intensive." },
      { q: "Do you handle the first freight shipment yourself?", a: "We coordinate it with your customs broker and the 3PL. Boots on the ground is the broker's job, not ours." },
    ],
    startingAt: 2800,
    hardCostIds: ["freight-import", "3pl-pick-pack", "wfs-storage"],
    scopeBlurb: "If you already have a 3PL relationship, this shrinks to integration + WeBOC. Uncheck what you've solved.",
  },
  {
    slug: "eu-uk-market-entry",
    family: "logistics",
    rungId: "eu-customs",
    shortLabel: "EU / UK Market Entry",
    tagline: "VAT, IOSS, EPR, RP, OSS — the full paperwork stack.",
    metaTitle: "EU / UK Market Entry for Pakistani Exporters — VAT, IOSS, EPR — Dignitas",
    metaDescription: "End-to-end EU + UK market access: EORI, IOSS, country VAT registrations, EPR, authorised representative, and ESPR Digital Product Passport readiness.",
    heroEyebrow: "For factories shipping to EU/UK customers",
    heroH1: "EU customs is a paperwork test, not a price test.",
    heroSub: "Since IOSS, VAT, and EPR rolled out, EU border control rejects shipments faster than they assess duty. Get the paperwork right once, ship freely.",
    symptom: "Your last EU shipment got stuck at Frankfurt for 11 days.",
    failureModes: [
      "No IOSS registration; every consumer parcel collects duty + handling at delivery, killing conversion.",
      "EPR not registered in DE/FR; first complaint triggers fines + listing takedowns.",
      "Authorised Representative slot empty; CE-marked products technically non-compliant.",
      "Digital Product Passport requirement (ESPR) coming for textiles in 2026 — no readiness plan.",
    ],
    outcomes: [
      "EORI registered, IOSS active.",
      "VAT registered in your top 2–3 EU countries.",
      "EPR registered for packaging (and textiles if applicable).",
      "Authorised Representative on file in the EU and the UK.",
      "ESPR/DPP infrastructure ready ahead of mandate.",
    ],
    whatWeDo: [
      "EORI + IOSS registration.",
      "Country VAT registrations and quarterly filing setup.",
      "EPR registration (Verpackungsregister, ADEME, etc.).",
      "Authorised Representative contracted (EU + UK separately).",
      "ESPR Digital Product Passport infrastructure (NFC + on-pack QR + data record).",
    ],
    upsell: { name: "Premium D2C Ecosystem", blurb: "If you're going direct in EU, a UK or DE-domiciled Shopify storefront helps the conversion math." },
    faqs: [
      { q: "Do I need to register VAT in every EU country?", a: "No. OSS lets you register once and remit to multiple countries — but it has limits. We'll scope by your top markets." },
      { q: "Is the DPP requirement actually live?", a: "ESPR is phased: textiles and electronics first, others by 2027. We build the data infrastructure now so your SKUs are ready when your category's date hits." },
    ],
    startingAt: 3400,
    hardCostIds: ["eu-eori", "eu-ior-rep", "eu-vat-registration", "eu-vat-filing", "epr-registration", "product-liability"],
    scopeBlurb: "VAT registrations are per-country. Uncheck the countries you've already filed in.",
  },
];

export function getSolution(slug: string): Solution | undefined {
  return SOLUTIONS.find((s) => s.slug === slug);
}

export function solutionsByFamily(family: SolutionFamily): Solution[] {
  return SOLUTIONS.filter((s) => s.family === family);
}

export function getSolutionByRungId(rungId: string): Solution | undefined {
  return SOLUTIONS.find((s) => s.rungId === rungId);
}
