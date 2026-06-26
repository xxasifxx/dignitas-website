import { SERVICES, getService } from "./catalog";

export type OfferAudience = "factory" | "foreign-buyer" | "pk-brand" | "returning";
export type OfferRung = "tripwire" | "mid" | "anchor" | "upsell";

export type OfferIncludedSlug = { slug: string; qty?: number; note?: string };
export type OfferCustomItem = { label: string; anchor: number; note?: string };

export type Offer = {
  slug: string;
  audience: OfferAudience;
  rung: OfferRung;
  flatPrice: number;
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
    heroHeadline: "A $49 audit of whether Sialkot can actually make it.",
    subhead:
      "30-minute call with a sourcing operator who lives in Sialkot, plus a written 2-page shortlist of three factories that match your spec and your moral compass.",
    metaDescription:
      "Thinking of sourcing from Pakistan? $49 gets you a real-operator 30-min call and a written 3-factory shortlist tailored to your spec. 5 business days.",
    adHeadlines: [
      "$49 — find out if Sialkot can make it",
      "Don't gamble on Alibaba — get a vetted shortlist",
      "Operator-led sourcing audit. $49.",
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
    heroHeadline: "Verify the supplier before you wire the deposit — $499.",
    subhead:
      "Asset rescue (their photos & spec sheets), an on-site inspection day, a vetting report on the legal entity, and coordination of the lab test your buyer demands.",
    metaDescription:
      "Before you wire a Sialkot supplier: $499 buys an on-site inspection day, an entity vetting report, asset rescue, and lab-test coordination.",
    adHeadlines: [
      "$499 to verify your PK supplier",
      "Inspection + vetting + lab — flat fee",
      "Don't wire blind. Verify for $499.",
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
    heroHeadline: "Test one SKU on a US marketplace — $299, no LLC needed.",
    subhead:
      "We list one SKU under our Dignitas™ seller-of-record, allocate a real GS1 GTIN, set up cross-border payment, and run it for 30 days. You see whether it sells. No US entity required.",
    metaDescription:
      "Test one SKU on Amazon, Walmart, or eBay under our US seller-of-record. GTIN, listing, payment routing. $299. 10 business days.",
    adHeadlines: [
      "$299 to test your product in the US",
      "Sell on Amazon without a US LLC — for 30 days",
      "One SKU, one marketplace, $299",
    ],
    ogImage: "/og/rung-04-us-now.jpg",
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
    heroHeadline: "Launch 5 SKUs in the US — $1,299 flat.",
    subhead:
      "Dignitas™ brand licensing, 5 listings, marketplace approval, brand registry, reverse-logistics intake, and GTINs. Live on a US marketplace in three weeks, under our seller-of-record.",
    metaDescription:
      "Brand licensing + 5 US marketplace listings + brand registry + reverse logistics + GTINs. $1,299 flat. Live in 3 weeks. No US LLC needed.",
    adHeadlines: [
      "Launch 5 SKUs in the US for $1,299",
      "Skip the US LLC — we're your seller of record",
      "3 weeks to live on Amazon",
    ],
    ogImage: "/og/rung-04-us-now.jpg",
  },
  {
    slug: "clean-hands-us-anchor",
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
    heroHeadline: "Own your own US brand the clean way — $2,499.",
    subhead:
      "US LLC, EIN, registered agent, virtual address, digital silo, US bank, business phone, USPTO trademark filing, Shopify storefront, custom domain + deliverable inbox. Every login is yours.",
    metaDescription:
      "Set up a US brand from Pakistan the clean way: LLC, EIN, bank, trademark, Shopify, US phone & address. $2,499 flat. 5–6 weeks. You own every login.",
    adHeadlines: [
      "$2,499 to launch your own US brand",
      "LLC + EIN + trademark + Shopify — flat fee",
      "Skip the lawyer. We've done this 30+ times.",
    ],
    ogImage: "/og/rung-05-own-brand.jpg",
  },

  // ============================================================
  // D — Returning clients / lookalikes (retargeting upsell)
  // ============================================================
  {
    slug: "growth-engine-starter",
    audience: "returning",
    rung: "upsell",
    flatPrice: 899,
    includedSlugs: [
      { slug: "paid-ads-launch-build" },
      { slug: "klaviyo-flows-build" },
      { slug: "social-content-calendar-build" },
    ],
    scopeCaps: [
      "Google + Meta paid ads build (one ad account each)",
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
    heroHeadline: "Turn on the growth engines — $899.",
    subhead:
      "Paid ads built and launched, four Klaviyo flows live, and a 30-day social calendar ready to publish. Month-to-month retainer optional from week three.",
    metaDescription:
      "Already shipping? $899 to launch paid ads (Google + Meta), four Klaviyo flows, and a 30-day social calendar. Two weeks. Retainers optional.",
    adHeadlines: [
      "$899 to turn on paid ads + Klaviyo",
      "Already selling? Add three growth engines.",
      "Ads + email + social — launched in 2 weeks",
    ],
    ogImage: "/og/rung-06-growth.jpg",
  },
];

export const OFFER_AUDIENCE_LABELS: Record<OfferAudience, string> = {
  factory: "Sialkot factories",
  "foreign-buyer": "Foreign brands sourcing PK",
  "pk-brand": "PK brands going US",
  returning: "Already shipping — add engines",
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