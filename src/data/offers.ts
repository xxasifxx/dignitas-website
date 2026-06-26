import { SERVICES, getService } from "./catalog";
import type { PlatformId } from "./guarantees";

export type OfferAudience = "factory" | "foreign-buyer" | "pk-brand" | "returning" | "eu-bound" | "diaspora";
export type OfferRung = "tripwire" | "mid" | "anchor" | "upsell";

export type OfferIncludedSlug = { slug: string; qty?: number; note?: string };
export type OfferCustomItem = { label: string; anchor: number; note?: string };

export type Offer = {
  slug: string;
  audience: OfferAudience;
  rung: OfferRung;
  flatPrice: number;
  /** Optional override for the title rendered on the offer page chrome
   *  (`<title>` and visible H1 prefix). Doesn't change marketing copy. */
  displayTitle?: string;
  /** Optional manual override; otherwise computed from items. */
  anchorPriceOverride?: number;
  includedSlugs: OfferIncludedSlug[];
  customItems?: OfferCustomItem[];
  /** Hard scope caps shown on the landing page so we don't bleed. */
  scopeCaps: string[];
  /** Things the offer explicitly does NOT include — kills inbound objections. */
  excludes: string[];
  timelineDays: string;
  /** Hero copy. */
  eyebrow: string;
  heroHeadline: string;
  subhead: string;
  /** Short paid-traffic-friendly meta (under 160 chars). */
  metaDescription: string;
  /** Ad headline candidates — for ad ops, not rendered. */
  adHeadlines: string[];
  /** OG image path relative to /public. */
  ogImage: string;
  /** Optional guarantee badge rendered under the price card. */
  guaranteeBadge?: { headline: string; detail: string };
  /** Platforms covered by the Setup Integrity Promise on this offer.
   *  When present, an expandable per-platform guarantee panel renders. */
  guaranteePlatforms?: PlatformId[];
  /** Shared-revenue alternative to flatPrice. When set, a price-mode
   *  toggle renders on the offer page. Pakistani exporters often prefer
   *  a low upfront + revenue share over a high upfront fee. */
  shared?: {
    upfront: number;
    pct: number;
    basis: "export" | "gmv" | "ad-revenue";
    months: 12 | 24;
    cap: number;
  };
  /** Equity-aligned alternative — routes the user to /ventures#apply
   *  instead of a one-shot purchase decision. */
  equity?: { pct: number; gated: true };
};

/**
 * Rendered on every offer page above the FAQ. The pitch: a Sialkot/Lahore
 * agency can clone deliverables but cannot clone the US infrastructure
 * underneath them.
 */
export const TRUST_MOAT_BULLETS: string[] = [
  "We're the only PK-based team running a US seller-of-record (Dignitas™ LLC) — your listings, bank routing, and trademarks sit under US infrastructure we already own.",
  "Every deliverable is built to the spec a foreign procurement team will audit — not the spec a local shop will accept.",
  "Flat-fee, written scope, refundable tripwires. Local agencies bill hourly and disappear at revision 3.",
];

export const OFFERS: Offer[] = [
  // ============================================================
  // A — Sialkot factories
  // ============================================================
  {
    slug: "look-legit-starter",
    audience: "factory",
    rung: "tripwire",
    flatPrice: 99,
    includedSlugs: [
      { slug: "google-business-profile" },
      { slug: "whatsapp-business-catalog" },
      { slug: "facebook-page-setup" },
      { slug: "linkedin-company-page" },
      { slug: "instagram-business-setup" },
    ],
    scopeCaps: [
      "One factory / one location",
      "Up to 10 catalog items wired into WhatsApp",
      "English-language profiles only",
    ],
    excludes: [
      "Custom domain or company email (see the $1,499 anchor)",
      "Branded website or factory video",
      "Alibaba Gold or paid marketplace seats",
    ],
    timelineDays: "7 days",
    eyebrow: "Tripwire · Sialkot factories",
    heroHeadline: "Look real to a foreign buyer — not just a Pakistani one. $99.",
    subhead:
      "Built by the same team that runs Dignitas™ US seller-of-record for 30+ PK brands, so your Google, WhatsApp and social profiles read the way American and EU buyers expect — not the way local agencies build them. If a buyer who Googles you in week 2 doesn't land on a verified GBP and WhatsApp catalog, we refund the $99.",
    metaDescription:
      "$99 to look real to foreign buyers, not just local ones. Verified GBP, WhatsApp catalog, three socials — built to US/EU buyer spec. One week. Refundable.",
    adHeadlines: [
      "$99 — looks real to a US buyer, not just a local one",
      "Get the $99 back if your GBP isn't verified",
      "Built by the team behind Dignitas™ US",
    ],
    ogImage: "/og/rung-01-credibility.jpg",
    guaranteeBadge: {
      headline: "$99 back if your GBP isn't verified in 14 days.",
      detail: "Written into the contract. One refund request, no questions.",
    },
    guaranteePlatforms: ["deliverability"],
  },
  {
    slug: "expo-ready-kit",
    audience: "factory",
    rung: "mid",
    flatPrice: 649,
    includedSlugs: [
      { slug: "digital-catalog-pitch-deck" },
      { slug: "digital-line-sheet" },
      { slug: "expo-promo-reel" },
      { slug: "factory-walkthrough-video" },
      { slug: "nfc-card-founder" },
      { slug: "nfc-card-sales-rep", qty: 2 },
      { slug: "alibaba-gold-onboarding" },
    ],
    scopeCaps: [
      "Up to 25 SKUs in catalog & line sheet",
      "One sizzle reel up to 90 seconds",
      "3 NFC cards total (1 founder + 2 reps)",
    ],
    excludes: [
      "Printed booth graphics (we deliver print-ready files)",
      "Alibaba Gold annual fee — billed by Alibaba",
      "Travel, visa, or booth-rental anything",
    ],
    timelineDays: "3 weeks before your expo",
    eyebrow: "Mid · Sialkot factories",
    heroHeadline: "The only expo kit that includes Alibaba Gold onboarding and NFC cards your buyer keeps in their wallet — $649.",
    subhead:
      "Local studios shoot video. We ship a buyer-conversion system: digital catalog, line sheet, factory walkthrough film, expo sizzle reel, three NFC cards that hand off contact + catalog in one tap, and a properly onboarded Alibaba Gold profile — ready before you board the plane.",
    metaDescription:
      "Expo kit no Sialkot studio bundles: catalog, factory film, sizzle reel, NFC cards your buyer keeps, and Alibaba Gold onboarding. $649. Expo-ready in 3 weeks.",
    adHeadlines: [
      "$649 expo kit — incl. Alibaba Gold + NFC",
      "Buyer leaves your booth with your catalog in their pocket",
      "The expo kit local studios don't ship",
    ],
    ogImage: "/og/rung-02-expo.jpg",
    guaranteePlatforms: ["alibaba_gold"],
    shared: { upfront: 399, pct: 2, basis: "export", months: 12, cap: 1200 },
  },
  {
    slug: "factory-online-anchor",
    audience: "factory",
    rung: "anchor",
    flatPrice: 999,
    includedSlugs: [
      { slug: "brand-identity-kit" },
      { slug: "brand-guidelines-doc" },
      { slug: "packaging-label-system" },
      { slug: "factory-showcase-site" },
      { slug: "corporate-domain-registration" },
      { slug: "workspace-mailbox-provisioning" },
      { slug: "email-deliverability-tuning" },
      { slug: "linkedin-company-page" },
      { slug: "factory-walkthrough-video" },
      { slug: "studio-shoot-day-rate" },
      { slug: "per-sku-shot", qty: 8 },
      { slug: "hero-retouch", qty: 8 },
      { slug: "nfc-card-founder" },
      { slug: "nfc-card-sales-rep", qty: 5 },
    ],
    scopeCaps: [
      "Brand identity + 5-page site + 8-SKU shoot",
      "One factory walkthrough video (3–5 min)",
      "6 NFC cards total (1 founder + 5 reps)",
    ],
    excludes: [
      "Domain & mailbox seats — paid directly to Namecheap / Google",
      "EU compliance paperwork (DPP, EORI) — separate stack",
      "Marketplace listing creation",
    ],
    timelineDays: "4 weeks",
    eyebrow: "Anchor · Sialkot factories",
    heroHeadline: "A factory site that survives a Western buyer's procurement review — $999.",
    subhead:
      "Domain on .com (not .com.pk), an inbox that lands in Gmail's primary tab (deliverability tuned, not just configured), identity built to the spec our Dignitas™ US brands have to meet, a 5-page factory site, a walkthrough film, an 8-SKU studio shoot, and NFC cards for the team. Sialkot agencies build sites — we build sites that pass a foreign buyer's vendor-onboarding checklist.",
    metaDescription:
      "$999 for a factory site that passes a Western buyer's vendor onboarding: .com domain, deliverable inbox, identity, 5-page site, walkthrough video, 8-SKU shoot, NFC cards.",
    adHeadlines: [
      "$999 — a factory site Western buyers actually trust",
      "Passes vendor onboarding. Local sites don't.",
      "Identity + .com + deliverable inbox + film + shoot",
    ],
    ogImage: "/og/rung-01-credibility.jpg",
    guaranteePlatforms: ["deliverability"],
    shared: { upfront: 499, pct: 3, basis: "export", months: 12, cap: 2500 },
    equity: { pct: 10, gated: true },
  },

  // ============================================================
  // B — Foreign brands / buyers sourcing from PK
  // ============================================================
  {
    slug: "sourcing-audit-49",
    audience: "foreign-buyer",
    rung: "tripwire",
    flatPrice: 49,
    includedSlugs: [],
    customItems: [
      { label: "30-minute sourcing-fit call (recorded)", anchor: 120 },
      { label: "Written 2-page factory shortlist (3 vetted options)", anchor: 200 },
      { label: "Sample-request email + spec-sheet templates", anchor: 60 },
    ],
    scopeCaps: [
      "One product category per audit",
      "Up to 3 shortlisted factories",
      "One revision of the written shortlist",
    ],
    excludes: [
      "Sample shipping costs",
      "Negotiation or PO management — separate engagement",
      "Lab testing or inspection coordination",
    ],
    timelineDays: "5 business days",
    eyebrow: "Tripwire · Foreign brands sourcing PK",
    heroHeadline: "A $49 sourcing audit — written by an operator who lives in Sialkot and answers to your jurisdiction, not theirs.",
    subhead:
      "30 minutes with a sourcing lead based in Sialkot, plus a written 2-page shortlist of three vetted factories that match your spec and your moral compass. You can't get this from a local agent — their incentive is the kickback. Ours is your retention.",
    metaDescription:
      "$49 sourcing audit: 30-min call + written 3-factory shortlist. From an operator in Sialkot who answers to you, not the factories. 5 business days.",
    adHeadlines: [
      "$49 sourcing audit — no factory kickbacks",
      "Don't gamble on Alibaba. Get a vetted shortlist.",
      "An operator in Sialkot who works for you, not them.",
    ],
    ogImage: "/og/rung-01-credibility.jpg",
  },
  {
    slug: "verified-supplier-pack",
    audience: "foreign-buyer",
    rung: "mid",
    flatPrice: 499,
    includedSlugs: [
      { slug: "legacy-asset-audit-rescue" },
      { slug: "pk-pre-shipment-inspection", qty: 1 },
      { slug: "third-party-lab-testing-coordination" },
    ],
    customItems: [
      { label: "Written supplier-vetting report (corporate registry, beneficial owner, compliance flags)", anchor: 250 },
    ],
    scopeCaps: [
      "One supplier per pack",
      "One inspection day at the factory",
      "Lab testing coordination for one report (lab fees pass-through)",
    ],
    excludes: [
      "Lab fees themselves — billed by the lab",
      "Travel beyond Sialkot district",
      "Customs brokerage",
    ],
    timelineDays: "2 weeks",
    eyebrow: "Mid · Foreign brands sourcing PK",
    heroHeadline: "Verify the supplier before you wire the deposit — $499. Written by an operator who answers to your jurisdiction, not theirs.",
    subhead:
      "On-site inspection day, a vetting report on the legal entity (corporate registry, beneficial owner, compliance flags), asset rescue of their existing photos and spec sheets, and coordination of the lab test your buyer demands. A local agent will broker the deal. We verify it.",
    metaDescription:
      "$499 to verify a Sialkot supplier before you wire: on-site inspection, entity vetting report, asset rescue, lab coordination. Operator-led, not broker-led.",
    adHeadlines: [
      "$499 to verify before you wire",
      "Inspection + entity vetting + lab — flat fee",
      "Local agents broker. We verify.",
    ],
    ogImage: "/og/rung-03-eu-customs.jpg",
  },

  // ============================================================
  // C — PK D2C brands wanting US launch
  // ============================================================
  {
    slug: "us-test-listing-299",
    audience: "pk-brand",
    rung: "tripwire",
    flatPrice: 299,
    includedSlugs: [
      { slug: "dignitas-listing-creation", qty: 1 },
      { slug: "gs1-gtin-pack" },
      { slug: "cross-border-payment-routing" },
    ],
    customItems: [
      { label: "30 days under Dignitas™ seller-of-record (one SKU)", anchor: 300 },
    ],
    scopeCaps: [
      "One SKU live for 30 days",
      "One US marketplace of your choice (Amazon, Walmart, or eBay)",
      "You ship one carton to our US warehouse",
    ],
    excludes: [
      "Ongoing Dignitas™ routing fee after 30 days (3–5% tiered)",
      "Paid ads or PPC",
      "Customs duties on your inbound carton",
    ],
    timelineDays: "10 business days to live",
    eyebrow: "Tripwire · PK brands going US",
    heroHeadline: "Test one SKU on a US marketplace — $299, no LLC needed. No PK agency can do this.",
    subhead:
      "We list one SKU under Dignitas™ — our own US LLC and seller-of-record. Real GS1 GTIN, cross-border payment routing, 30 days live on the marketplace of your choice. No PK competitor can offer this because they don't own a US entity. You see whether it sells before you incorporate anything.",
    metaDescription:
      "Test one SKU on Amazon, Walmart, or eBay under our US seller-of-record. GTIN, listing, payment routing. $299. 10 business days.",
    adHeadlines: [
      "$299 — sell on Amazon without a US LLC",
      "The only PK team with its own US seller-of-record",
      "Test one SKU on Amazon. No entity needed.",
    ],
    ogImage: "/og/rung-04-us-now.jpg",
    guaranteePlatforms: ["amazon_walmart_seller"],
    shared: { upfront: 149, pct: 5, basis: "gmv", months: 12, cap: 800 },
  },
  {
    slug: "dignitas-launch-pad",
    audience: "pk-brand",
    rung: "mid",
    flatPrice: 1299,
    includedSlugs: [
      { slug: "dignitas-brand-licensing" },
      { slug: "dignitas-listing-creation", qty: 5 },
      { slug: "amazon-walmart-approval" },
      { slug: "brand-registry-enrollment" },
      { slug: "reverse-logistics-3pl" },
      { slug: "gs1-gtin-pack" },
    ],
    scopeCaps: [
      "5 SKUs live across one marketplace",
      "One brand registry enrollment",
      "Reverse-logistics intake setup at one 3PL",
    ],
    excludes: [
      "Ongoing 3–5% routing fee (tiered by monthly GMV)",
      "Amazon PPC or Walmart Connect ads",
      "A+ content (separate per-product fee)",
    ],
    timelineDays: "3 weeks to live",
    eyebrow: "Mid · PK brands going US",
    heroHeadline: "Launch 5 SKUs in the US under our seller-of-record — $1,299 flat. No PK agency can do this.",
    subhead:
      "Dignitas™ brand licensing, 5 listings, marketplace approval, brand registry, reverse-logistics intake at a real US 3PL, and GTINs. Every transaction routes through our US LLC — the part a local agency structurally cannot replicate. Live in three weeks.",
    metaDescription:
      "Brand licensing + 5 US marketplace listings + brand registry + reverse logistics + GTINs. $1,299 flat. Live in 3 weeks. No US LLC needed.",
    adHeadlines: [
      "Launch 5 SKUs in the US for $1,299",
      "Skip the US LLC — we are your seller of record",
      "The Dignitas™ route. No local team can match.",
    ],
    ogImage: "/og/rung-04-us-now.jpg",
    guaranteePlatforms: ["amazon_walmart_seller", "brand_registry"],
    shared: { upfront: 649, pct: 3, basis: "gmv", months: 24, cap: 4000 },
    equity: { pct: 10, gated: true },
  },
  {
    slug: "clean-hands-us-anchor",
    displayTitle: "US Compliant Identity Anchor",
    audience: "pk-brand",
    rung: "anchor",
    flatPrice: 2499,
    includedSlugs: [
      { slug: "us-llc-formation" },
      { slug: "us-ein-application" },
      { slug: "us-registered-agent" },
      { slug: "us-virtual-mailing-address" },
      { slug: "us-digital-silo" },
      { slug: "us-siloed-banking" },
      { slug: "us-trust-telecom" },
      { slug: "uspto-trademark-filing" },
      { slug: "shopify-base-build" },
      { slug: "corporate-domain-registration" },
      { slug: "workspace-mailbox-provisioning" },
      { slug: "email-deliverability-tuning" },
    ],
    scopeCaps: [
      "Wyoming or Delaware LLC",
      "One USPTO class on the trademark filing",
      "Shopify base build (D2C, single-store)",
    ],
    excludes: [
      "USPTO base fee ($350/class) — billed by USPTO",
      "Registered agent & virtual address after month 3 (recurring)",
      "Ongoing US tax filings — referred to a CPA",
    ],
    timelineDays: "5–6 weeks",
    eyebrow: "Anchor · PK brands going US",
    heroHeadline: "Own your own US brand the clean way — $2,499. The work no Pakistani agency is licensed to do.",
    subhead:
      "US LLC, EIN, registered agent, virtual US address, digital silo, US business bank account, US business phone, USPTO trademark filing, Shopify storefront, custom domain and deliverable inbox. Every login is yours. We've stood up 30+ of these and we know which corner each US filing agent cuts.",
    metaDescription:
      "Set up a US brand from Pakistan the clean way: LLC, EIN, bank, trademark, Shopify, US phone & address. $2,499 flat. 5–6 weeks. You own every login.",
    adHeadlines: [
      "$2,499 — your own US brand, every login in your name",
      "LLC + EIN + USPTO + bank + Shopify, flat fee",
      "Skip the lawyer. We've done this 30+ times.",
    ],
    ogImage: "/og/rung-05-own-brand.jpg",
    guaranteePlatforms: ["stripe_mercury_wise", "shopify_payments", "uspto_trademark"],
    shared: { upfront: 1249, pct: 4, basis: "gmv", months: 24, cap: 6000 },
    equity: { pct: 15, gated: true },
  },

  // ============================================================
  // D — Returning clients / lookalikes (retargeting upsell)
  // ============================================================
  {
    slug: "growth-engine-starter",
    audience: "returning",
    rung: "upsell",
    flatPrice: 699,
    includedSlugs: [
      { slug: "paid-ads-launch-build" },
      { slug: "klaviyo-flows-build" },
      { slug: "social-content-calendar-build" },
    ],
    scopeCaps: [
      "Paid ads build on Meta or Google (one ad account, your pick)",
      "Klaviyo: welcome, abandoned-cart, browse-abandon, post-purchase",
      "30-day social content calendar across 2 platforms",
    ],
    excludes: [
      "Ad spend — billed by Google / Meta directly",
      "Klaviyo platform seat — billed by Klaviyo",
      "Content shoot days (book separately)",
    ],
    timelineDays: "2 weeks to launch",
    eyebrow: "Upsell · Already shipping",
    heroHeadline: "Turn on the growth engines against a US-routed checkout your PK agency can't touch — $699.",
    subhead:
      "Paid ads built and launched on Meta or Google, four Klaviyo flows live, and a 30-day social content calendar ready to publish. Ads point at a US-routed checkout under Dignitas™ — the part a local PK ads team can't run for you. Ads live in 14 days or the build is free.",
    metaDescription:
      "$699 to launch paid ads + Klaviyo + 30-day social calendar, pointed at a US-routed checkout local agencies can't touch. 14 days or it's free.",
    adHeadlines: [
      "$699 — ads + Klaviyo + social, live in 14 days",
      "Already shipping? Add the engines local agencies can't.",
      "14 days to launch or the build is free",
    ],
    ogImage: "/og/rung-06-growth.jpg",
    guaranteeBadge: {
      headline: "Ads live in 14 days or the build is free.",
      detail: "If the first ad set isn't approved and serving by day 14, we refund the build fee.",
    },
    guaranteePlatforms: ["meta_bm", "google_ads"],
    shared: { upfront: 349, pct: 5, basis: "ad-revenue", months: 12, cap: 2000 },
  },

  // ============================================================
  // E — Research round 3 additions (8 high-conversion bundles)
  // ============================================================
  {
    slug: "domestic-oem-launchpad",
    audience: "factory",
    rung: "tripwire",
    flatPrice: 249,
    includedSlugs: [
      { slug: "pk-local-b2b-matchmaking-profile" },
      { slug: "pk-factory-to-factory-contract-template" },
      { slug: "whatsapp-business-catalog" },
    ],
    scopeCaps: [
      "One factory, one capability profile (English + Urdu)",
      "One bilingual OEM contract template + one round of edits",
      "Distribution to TDAP, FPCCI, and 5 tier-1 exporters",
    ],
    excludes: [
      "International marketplace setup (see the factory anchor)",
      "Trademark or LLC registration",
      "Legal representation in a dispute",
    ],
    timelineDays: "10 days",
    eyebrow: "Tripwire · Domestic OEM",
    heroHeadline: "Get on the radar of established Pakistani exporters — $249.",
    subhead:
      "Most Sialkot factories spend years cold-emailing foreign buyers when the faster wedge is becoming the OEM behind a tier-1 PK exporter who already has the channel. We build the profile they scan and the contract that makes the deal close.",
    metaDescription:
      "$249 to land on the radar of established Pakistani exporters. Bilingual capability profile, OEM contract, WhatsApp catalog. 10 days.",
    adHeadlines: [
      "OEM for a top PK exporter — $249",
      "The wedge that beats cold-emailing foreign buyers",
      "Capability profile + OEM contract in 10 days",
    ],
    ogImage: "/og/rung-01-credibility.jpg",
  },
  {
    slug: "etsy-stealth-pack",
    audience: "pk-brand",
    rung: "mid",
    flatPrice: 749,
    includedSlugs: [
      { slug: "etsy-stealth-onboarding" },
      { slug: "etsy-handmade-defense-video-prep" },
      { slug: "etsy-seo-listing-pack", qty: 10 },
    ],
    scopeCaps: [
      "One Etsy shop, US-routed footprint",
      "10 listings fully optimized",
      "One handmade-defense video and affidavit",
    ],
    excludes: [
      "Etsy seller fees (paid to Etsy)",
      "Custom product photography (see studio shoot day)",
      "Suspension appeal beyond the first response",
    ],
    timelineDays: "21 days",
    eyebrow: "Mid · Etsy",
    heroHeadline: "An Etsy shop that survives Etsy's PK-IP suspension wave — $749.",
    subhead:
      "Etsy auto-flags PK-routed sellers within weeks. We open the shop on the clean US footprint, pre-build the handmade-defense package Etsy Trust & Safety actually accepts, and ship 10 listings tuned to Etsy SEO.",
    metaDescription:
      "$749 Etsy shop on a clean US-routed footprint with handmade-defense video and 10 SEO-tuned listings. Survives Etsy's PK-IP suspension wave.",
    adHeadlines: [
      "Etsy without the PK-IP suspension — $749",
      "Handmade-defense video Etsy actually accepts",
      "10 SEO-tuned listings included",
    ],
    ogImage: "/og/rung-03-credibility.jpg",
    guaranteePlatforms: ["amazon_walmart_seller"],
    shared: { upfront: 449, pct: 5, basis: "gmv", months: 12, cap: 2000 },
  },
  {
    slug: "tiktok-shop-creator-flywheel",
    audience: "pk-brand",
    rung: "anchor",
    flatPrice: 1499,
    includedSlugs: [
      { slug: "tiktok-shop-seller-setup" },
      { slug: "tiktok-shop-compliance-defense" },
      { slug: "tiktok-creator-affiliate-program-setup" },
      { slug: "tiktok-live-shopping-launch" },
    ],
    scopeCaps: [
      "One TikTok Shop US seller account on isolated US footprint",
      "Creator affiliate program live with first 25 outreach messages",
      "Three LIVE shopping events scripted and supported",
    ],
    excludes: [
      "Creator commissions (paid by you)",
      "TikTok ad spend",
      "Suspension appeals beyond the first defense package",
    ],
    timelineDays: "30 days",
    eyebrow: "Anchor · TikTok Shop",
    heroHeadline: "TikTok Shop seller + creator flywheel — $1,499.",
    subhead:
      "TikTok Shop is the highest-conversion social channel in the US right now and the easiest to get suspended on. We build the seller account on the silo, ship the compliance defense, and launch the creator-affiliate program that does the actual selling.",
    metaDescription:
      "$1,499 — TikTok Shop seller account, suspension defense, creator-affiliate program, and three LIVE shopping launches. 30 days.",
    adHeadlines: [
      "TikTok Shop seller + creator flywheel — $1,499",
      "Setup, defense, affiliates, LIVE — one fee",
      "The TikTok Shop launch that survives policy enforcement",
    ],
    ogImage: "/og/rung-04-marketplace.jpg",
    guaranteeBadge: {
      headline: "30-day setup guarantee.",
      detail: "If the seller account isn't live and creator-affiliate program isn't approved in 30 days, we refund the setup portion.",
    },
    guaranteePlatforms: ["amazon_walmart_seller"],
    shared: { upfront: 749, pct: 5, basis: "gmv", months: 24, cap: 4000 },
  },
  {
    slug: "eu-dpp-ready",
    audience: "eu-bound",
    rung: "anchor",
    flatPrice: 1799,
    includedSlugs: [
      { slug: "eu-expansion-from-us" },
      { slug: "third-party-lab-testing-coordination" },
      { slug: "dpp-annual-maintenance" },
      { slug: "eu-authorised-rep-annual" },
    ],
    scopeCaps: [
      "One product family, one EU market entry",
      "DPP data scaffold + annual refresh seat",
      "Authorised representative on file for 12 months",
    ],
    excludes: [
      "Lab fees (pass-through)",
      "Authorised-rep seat after month 12 (renews at $600/yr)",
      "EU VAT registration",
    ],
    timelineDays: "45 days",
    eyebrow: "Anchor · EU expansion",
    heroHeadline: "ESPR-ready EU launch — Digital Product Passport included — $1,799.",
    subhead:
      "EU customs is now actively scanning DPP payloads at the border. We file the EORI, name the authorised rep, coordinate lab testing, and ship the DPP data scaffold with a maintenance seat so next year's delegated-act update doesn't blindside you.",
    metaDescription:
      "$1,799 ESPR-ready EU launch with Digital Product Passport, authorised representative, lab coordination, and annual maintenance.",
    adHeadlines: [
      "ESPR-ready EU launch — $1,799",
      "Digital Product Passport included",
      "Authorised rep + lab coordination + maintenance",
    ],
    ogImage: "/og/rung-05-eu.jpg",
  },
  {
    slug: "diaspora-sourcing-bridge",
    audience: "diaspora",
    rung: "mid",
    flatPrice: 899,
    includedSlugs: [
      { slug: "sourcing-qc-retainer" },
      { slug: "pk-pre-shipment-inspection", qty: 2 },
      { slug: "brand-asset-migration-audit" },
    ],
    scopeCaps: [
      "First month of sourcing & QC retainer included",
      "Two pre-shipment inspection days",
      "One brand asset audit for US/UK fit",
    ],
    excludes: [
      "US LLC formation (you already have one)",
      "Lab testing fees",
      "Manufacturing deposits or product cost",
    ],
    timelineDays: "30 days",
    eyebrow: "Mid · Diaspora",
    heroHeadline: "PK manufacturing oversight for diaspora founders — $899.",
    subhead:
      "You already have the US or UK entity. What you don't have is someone on the ground in Sialkot when the factory ships the wrong colourway. The sourcing retainer + two QC days catch it before the container seals.",
    metaDescription:
      "$899 — PK sourcing retainer, two pre-shipment QC days, and a brand asset audit. For diaspora founders with existing US/UK entities.",
    adHeadlines: [
      "PK sourcing oversight for diaspora — $899",
      "Two inspection days included",
      "Catch the wrong colourway before the container seals",
    ],
    ogImage: "/og/rung-03-credibility.jpg",
  },
  {
    slug: "return-customer-graduation",
    audience: "returning",
    rung: "anchor",
    flatPrice: 1299,
    includedSlugs: [
      { slug: "dignitas-to-own-llc-graduation" },
      { slug: "us-llc-formation" },
      { slug: "us-ein-application" },
      { slug: "uspto-trademark-filing" },
    ],
    scopeCaps: [
      "One LLC formation + EIN + one-class trademark filing",
      "Migration of listings, reviews, and ad accounts",
      "30 days of dual-listing overlap to preserve rank",
    ],
    excludes: [
      "USPTO government fee ($350/class)",
      "State franchise tax (varies by state)",
      "Office action responses if they arise",
    ],
    timelineDays: "60 days",
    eyebrow: "Anchor · Graduation",
    heroHeadline: "Graduate from the Dignitas bridge to your own LLC — $1,299.",
    subhead:
      "When your revenue justifies it, we move the listings, the reviews, the rank, and the ad accounts from the Dignitas seller-of-record onto your own Clean Hands LLC. Thirty days of dual-listing overlap, zero rank gap.",
    metaDescription:
      "$1,299 to graduate from the Dignitas seller-of-record onto your own US LLC. LLC, EIN, trademark, listing migration. 60 days.",
    adHeadlines: [
      "Graduate to your own LLC — $1,299",
      "Listings, reviews, rank — preserved",
      "Thirty days of dual-listing overlap",
    ],
    ogImage: "/og/rung-04-marketplace.jpg",
    guaranteePlatforms: ["amazon_walmart_seller"],
  },
  {
    slug: "compliance-keepalive",
    audience: "returning",
    rung: "upsell",
    flatPrice: 599,
    includedSlugs: [
      { slug: "form-5472-annual-filing" },
      { slug: "uspto-maintenance-monitoring" },
      { slug: "product-liability-insurance" },
    ],
    scopeCaps: [
      "One foreign-owned single-member LLC",
      "One trademark class on docket",
      "$1M/$2M aggregate product liability cover",
    ],
    excludes: [
      "USPTO Section 8/9/15 government fees",
      "Carrier premium variance (passed through at cost)",
      "Other state or federal filings",
    ],
    timelineDays: "Annual",
    eyebrow: "Upsell · Compliance",
    heroHeadline: "Compliance keep-alive — Form 5472, USPTO docket, $1M cover — $599/yr.",
    subhead:
      "Missing Form 5472 is a $25,000 penalty per year per entity. Letting your trademark lapse erases your brand registry seat. This bundle keeps the three filings most foreign-owned US LLCs forget current — for one annual fee.",
    metaDescription:
      "$599/yr — Form 5472 filing, USPTO docket monitoring, $1M product liability cover. The compliance most foreign-owned US LLCs forget.",
    adHeadlines: [
      "Compliance keep-alive — $599/yr",
      "Form 5472 penalty: $25,000 per year missed",
      "Three filings, one annual fee",
    ],
    ogImage: "/og/rung-06-growth.jpg",
  },
  {
    slug: "rapid-bridge-30-day",
    audience: "pk-brand",
    rung: "anchor",
    flatPrice: 1899,
    includedSlugs: [
      { slug: "dignitas-bridge-with-parallel-llc" },
      { slug: "dignitas-brand-licensing" },
      { slug: "cross-border-payment-routing" },
      { slug: "product-liability-insurance" },
      { slug: "amazon-listing-creation", qty: 10 },
    ],
    scopeCaps: [
      "One brand onto Dignitas seller-of-record in 30 days",
      "Up to 10 SKUs listed",
      "Routing fee tiered 3.5% → 1.5% by monthly GMV (separate from this fee)",
    ],
    excludes: [
      "Your own LLC formation (intentional — that's the bridge)",
      "Ad spend",
      "Photography (separate shoot day)",
    ],
    timelineDays: "30 days",
    eyebrow: "Anchor · Rapid bridge",
    heroHeadline: "Revenue on Amazon in 30 days under Dignitas SOR — $1,899.",
    subhead:
      "When the timeline is 30 days, the Clean Hands LLC path doesn't fit. We list you under our seller-of-record with the trademark we already own, route payments, and ship the liability cover. Your own LLC bakes in parallel and you graduate later.",
    metaDescription:
      "$1,899 — list on Amazon under Dignitas SOR in 30 days. Includes brand licensing, payment routing, product liability, and 10 listings.",
    adHeadlines: [
      "Amazon revenue in 30 days — $1,899",
      "Dignitas SOR + payment routing + liability",
      "Your LLC bakes in parallel",
    ],
    ogImage: "/og/rung-04-marketplace.jpg",
    guaranteeBadge: {
      headline: "Live in 30 days or refund.",
      detail: "If you're not listed and approved on Amazon under the Dignitas SOR in 30 days, we refund the bridge fee.",
    },
    guaranteePlatforms: ["amazon_walmart_seller"],
    shared: { upfront: 999, pct: 5, basis: "gmv", months: 24, cap: 6000 },
  },
];

export const OFFER_AUDIENCE_LABELS: Record<OfferAudience, string> = {
  factory: "Sialkot factories",
  "foreign-buyer": "Foreign brands sourcing PK",
  "pk-brand": "PK brands going US",
  returning: "Already shipping — add engines",
  "eu-bound": "EU-bound brands (ESPR-ready)",
  diaspora: "Diaspora operators",
};

export const OFFER_RUNG_LABELS: Record<OfferRung, string> = {
  tripwire: "Tripwire",
  mid: "Mid",
  anchor: "Anchor",
  upsell: "Upsell",
};

export function getOffer(slug: string): Offer | undefined {
  return OFFERS.find((o) => o.slug === slug);
}

/**
 * Compute the à-la-carte anchor price by summing each included service's
 * catalog price (× qty) plus any customItems' anchors. Manual override wins.
 */
export function computeOfferAnchor(offer: Offer): number {
  if (offer.anchorPriceOverride) return offer.anchorPriceOverride;
  let total = 0;
  for (const item of offer.includedSlugs) {
    const svc = getService(item.slug);
    if (!svc) continue;
    const qty = item.qty ?? 1;
    total += svc.price.amount * qty;
  }
  for (const item of offer.customItems ?? []) {
    total += item.anchor;
  }
  return total;
}

/**
 * Resolved line-item list for the landing page.
 * Each entry has a label, anchor price (per-line), and optional note.
 */
export function getOfferLineItems(offer: Offer): Array<{
  label: string;
  anchor: number;
  note?: string;
  slug?: string;
}> {
  const items: Array<{ label: string; anchor: number; note?: string; slug?: string }> = [];
  for (const item of offer.includedSlugs) {
    const svc = getService(item.slug);
    if (!svc) continue;
    const qty = item.qty ?? 1;
    const baseLabel = svc.title;
    const label = qty > 1 ? `${baseLabel} × ${qty}` : baseLabel;
    items.push({ slug: svc.slug, label, anchor: svc.price.amount * qty, note: item.note });
  }
  for (const item of offer.customItems ?? []) {
    items.push({ label: item.label, anchor: item.anchor, note: item.note });
  }
  return items;
}

/** Offers that include this service slug — used on /services/:slug pages. */
export function offersFeaturingService(slug: string): Offer[] {
  return OFFERS.filter((o) => o.includedSlugs.some((i) => i.slug === slug));
}

// Silence unused-import lint when SERVICES isn't referenced directly here.
void SERVICES;