/**
 * The six practices — Dignitas re-presented as a set of traditional firms
 * (law, CPA, customs, growth, brand, systems) so buyers can hire us in the
 * language they already use with their existing vendors.
 *
 * Each practice page mirrors how a canonical US/UK firm structures its
 * service line: symptoms → menu → differentiators → competitive-set →
 * FAQ → single CTA. The `referenceFirms` list is what we mirror in
 * taxonomy and tone, not a partnership claim.
 */
import type { PracticeSlug } from "./deliverables";

export type { PracticeSlug };

export type Practice = {
  slug: PracticeSlug;
  name: string;
  firmArchetype: string;
  tagline: string;
  hero: { eyebrow: string; h1: string; sub: string };
  symptoms: string[];
  subPractices?: { id: string; label: string; blurb?: string }[];
  referenceFirms: string[];
  differentiators: string[];
  bundleSlugs?: string[];
  faqs: { q: string; a: string }[];
  metaTitle: string;
  metaDescription: string;
};

export const PRACTICES: Practice[] = [
  {
    slug: "corporate-securities-law",
    name: "Corporate & Securities Law",
    firmArchetype: "the law firm",
    tagline: "Formation, governance, brand protection, enforcement.",
    hero: {
      eyebrow: "The law firm",
      h1: "The corporate & brand-protection work every export business eventually needs.",
      sub: "US LLC or C-Corp formation, EIN, registered agent, BOI, USPTO trademark, Amazon Brand Registry, and Section 3 reinstatement — modeled on Harbor Compliance and LegalZoom Business, staffed for Pakistan-based owners.",
    },
    symptoms: [
      "Your Amazon seat got hit with Section 3 and your appeal was denied.",
      "Enterprise procurement won't onboard you without a W-9 and a US LLC.",
      "Hijackers are listing on your ASIN and support keeps saying \"enroll in Brand Registry\".",
    ],
    subPractices: [
      { id: "formation", label: "Formation & governance" },
      { id: "brand-protection", label: "Brand protection" },
      { id: "enforcement", label: "Enforcement & recovery" },
      { id: "procurement", label: "Procurement readiness" },
    ],
    referenceFirms: ["Harbor Compliance", "LegalZoom Business", "Cooley GO"],
    differentiators: [
      "PKR-friendly pricing without the $400/hour US law-firm meter.",
      "Direct integration with your customs, tax, and Amazon workstreams.",
      "Written setup-integrity guarantee on rebuild engagements.",
    ],
    bundleSlugs: ["us-clean-hands-anchor"],
    faqs: [
      { q: "Are you actually a law firm?", a: "No. We handle filings and paperwork the same way Harbor Compliance or LegalZoom does. Legal opinions and litigation live with our US attorney partners; we introduce and coordinate." },
      { q: "Can you file trademarks in the UK / EU too?", a: "Yes, via Madrid Protocol extension. File US first, then extend to top export markets — priced per class per jurisdiction." },
    ],
    metaTitle: "Corporate & Brand Law for Pakistani Exporters — Dignitas",
    metaDescription: "US LLC formation, EIN, BOI, USPTO trademark, Amazon Brand Registry, and Section 3 reinstatement. Modeled on Harbor Compliance and LegalZoom, priced for PK-based owners.",
  },
  {
    slug: "tax-accounting-bookkeeping",
    name: "Tax, Accounting & Bookkeeping",
    firmArchetype: "the CPA firm",
    tagline: "Federal + state filings, monthly books, M&A prep.",
    hero: {
      eyebrow: "The CPA firm",
      h1: "The US CPA-firm service line, delivered from Sialkot.",
      sub: "Form 5472, sales-tax nexus, monthly bookkeeping, M&A-ready diligence packs, Mercury / Stripe reconciliation. Modeled on Bench and Pilot; priced for foreign-owned single-member LLCs.",
    },
    symptoms: [
      "You own a US LLC and nobody has ever filed Form 5472 for you.",
      "Amazon FBA has stored your inventory in six states and you're not registered in any of them.",
      "Your books live in WhatsApp screenshots and an Excel file.",
    ],
    subPractices: [
      { id: "compliance", label: "Compliance filings" },
      { id: "bookkeeping", label: "Bookkeeping & advisory" },
    ],
    referenceFirms: ["Bench", "Pilot", "TaxJar / Avalara advisory"],
    differentiators: [
      "US-licensed CPA co-signs federal returns; the rest is done in-house.",
      "Priced monthly — no year-end surprise from your accountant.",
      "PK-timezone bookkeeping ops (yours books close on time, not next quarter).",
    ],
    faqs: [
      { q: "Do you actually do CPA work?", a: "Form 5472, 1120, bookkeeping — yes. The 1120 signature is done by our US-licensed CPA partner. Their fee is included in our monthly." },
      { q: "What if I've missed prior-year 5472 filings?", a: "We file the delinquent return with a reasonable-cause letter. First-time abatement is real but not guaranteed." },
    ],
    metaTitle: "US Tax, Bookkeeping & CPA Services for Foreign-Owned LLCs — Dignitas",
    metaDescription: "Form 5472, sales-tax nexus, monthly bookkeeping, M&A-ready diligence. Modeled on Bench and Pilot; priced for Pakistan-based owners of US LLCs.",
  },
  {
    slug: "international-trade-customs",
    name: "International Trade & Customs",
    firmArchetype: "the customs brokerage",
    tagline: "HTS classification, FDA / EPR / DPP clearance, VAT registrations.",
    hero: {
      eyebrow: "The customs brokerage",
      h1: "The customs-brokerage service line, tuned for cross-border e-commerce.",
      sub: "HTS-code audits, FDA registration, EU EPR + DPP, UK Responsible Person, Section 321 / de-minimis-alternative planning, EU VAT / IOSS. Modeled on Flexport SME and Avalara Cross-Border.",
    },
    symptoms: [
      "Your parcels are getting held at EU customs because there's no EPR ID on file.",
      "De minimis died and your Shopify unit economics stopped working.",
      "You're shipping cosmetics into the US without FDA registration and nobody's told you.",
    ],
    subPractices: [
      { id: "customs", label: "Customs & classification" },
      { id: "regulatory", label: "Regulatory clearance" },
      { id: "tax", label: "Tax registrations" },
    ],
    referenceFirms: ["Flexport SME", "Kuehne+Nagel SME", "Avalara Cross-Border"],
    differentiators: [
      "WeBOC-fluent — export documentation done in Sialkot, not outsourced back.",
      "Priced per registration, not per hour — no runaway broker retainers.",
      "Straight line into our Shopify checkout / storefront work.",
    ],
    bundleSlugs: ["european-green-light-passport"],
    faqs: [
      { q: "Do you file customs entries directly?", a: "No. We prepare classification, registrations, and documentation; the entry itself is filed by a licensed US customs broker or your carrier." },
      { q: "What's the DPP timeline?", a: "ESPR-mandated Digital Product Passports phase in from 2027 (textiles and electronics first). Setting the data room up now avoids a scramble in Q4 2026." },
    ],
    metaTitle: "International Trade & Customs Compliance — FDA, EPR, DPP, VAT — Dignitas",
    metaDescription: "HTS audits, FDA registration, EU EPR + DPP, UK Responsible Person, EU VAT / IOSS. Modeled on Flexport SME and Avalara Cross-Border for Pakistani exporters.",
  },
  {
    slug: "growth-marketing-performance",
    name: "Growth Marketing & Performance",
    firmArchetype: "the performance agency",
    tagline: "Attribution, retention, paid media, B2B pipeline.",
    hero: {
      eyebrow: "The performance agency",
      h1: "The performance-marketing service line for brands already selling.",
      sub: "Meta CAPI + GA4 attribution, Klaviyo retention, Amazon PPC, subscription stack, LinkedIn outbound. Modeled on Common Thread Collective and Power Digital; priced by retainer.",
    },
    symptoms: [
      "Meta says your ROAS is 3.4× and Shopify says it's 1.1×. You've stopped believing either.",
      "Your Klaviyo account has 40k contacts and one welcome email from 2023.",
      "You're a factory with a great product and zero pipeline into US wholesale buyers.",
    ],
    subPractices: [
      { id: "tracking", label: "Attribution & tracking" },
      { id: "retention", label: "Retention & email" },
      { id: "paid", label: "Paid media" },
      { id: "b2b", label: "B2B pipeline" },
    ],
    referenceFirms: ["Common Thread Collective", "Power Digital", "Klaviyo Elite partners"],
    differentiators: [
      "Server-side tracking wired to your Shopify — not a report from someone else's dashboard.",
      "No 90-day minimums; cancel with 30 days notice.",
      "B2B outbound priced for Pakistan factories, not agency-market blend rates.",
    ],
    faqs: [
      { q: "Do you require an ad-spend minimum?", a: "No. We work on retainer for the work, and you pay platforms directly on your own card." },
      { q: "Can you take over an existing Klaviyo account?", a: "Yes. Audit first, then rebuild or extend depending on what's salvageable." },
    ],
    metaTitle: "Growth Marketing & Performance for Cross-Border DTC — Dignitas",
    metaDescription: "Meta CAPI, Klaviyo retention, Amazon PPC, subscription, LinkedIn outbound. Modeled on Common Thread Collective and Power Digital, priced by retainer.",
  },
  {
    slug: "brand-creative-studio",
    name: "Brand & Creative Studio",
    firmArchetype: "the branding agency",
    tagline: "Identity, packaging, photography, sales enablement.",
    hero: {
      eyebrow: "The branding agency",
      h1: "The brand-studio service line, without a Brooklyn markup.",
      sub: "Identity systems, packaging design, product + lifestyle photography, wholesale linesheets, expo-ready kits. Modeled on Gin Lane, Red Antler, and Ragged Edge; delivered from Sialkot with the same craft.",
    },
    symptoms: [
      "Your brand identity is a Fiverr logo and a color you picked on the flight home.",
      "You're walking into ISPO with sales cards that point to a Gmail address.",
      "Faire keeps rejecting your listing and you can't tell if it's the linesheet or the photos.",
    ],
    subPractices: [
      { id: "identity", label: "Identity" },
      { id: "creative", label: "Creative production" },
      { id: "sales", label: "Sales enablement" },
    ],
    referenceFirms: ["Gin Lane / Pattern Brands", "Red Antler", "Ragged Edge"],
    differentiators: [
      "In-house creative team — no white-labeled sub-contracting.",
      "Direct handoff into your Shopify build and Amazon storefront.",
      "Fast turnaround on physical samples via Sialkot supply chain.",
    ],
    bundleSlugs: ["factory-to-faire-launch"],
    faqs: [
      { q: "Do you handle naming?", a: "Yes, as a scoped add-on. Naming is priced separately because it's slower and more strategic than identity execution." },
      { q: "Can you match a specific reference brand?", a: "We interpret, don't imitate. Bring references; we'll design in the same territory without copying." },
    ],
    metaTitle: "Brand & Creative Studio for Cross-Border E-commerce — Dignitas",
    metaDescription: "Identity, packaging, photography, wholesale linesheets, expo-ready kits. Modeled on Gin Lane, Red Antler, and Ragged Edge — delivered from Sialkot.",
  },
  {
    slug: "ecommerce-systems-fulfillment",
    name: "E-commerce Systems & Fulfillment",
    firmArchetype: "the Shopify + 3PL systems shop",
    tagline: "Storefront engineering, marketplace onboarding, 3PL integration.",
    hero: {
      eyebrow: "The Shopify + 3PL systems shop",
      h1: "The systems-integrator service line — Shopify, marketplaces, and 3PL.",
      sub: "Shopify Premium and Headless / Hydrogen builds, Wholesale B2B portals, Walmart and TikTok Shop onboarding, ShipBob / Flexport 3PL integration. Modeled on the Shopify Plus SI directory and Stord.",
    },
    symptoms: [
      "Your Shopify LCP is 4.2s and you're paying for ads that bounce.",
      "Walmart approved you three months ago and your catalog is still empty.",
      "Your 3PL charges you per-order but nobody can tell you what your true landed cost is.",
    ],
    subPractices: [
      { id: "storefront", label: "Storefront" },
      { id: "marketplaces", label: "Marketplaces" },
      { id: "fulfillment", label: "Fulfillment" },
    ],
    referenceFirms: ["Shopify Plus SI directory", "ShipBob", "Stord"],
    differentiators: [
      "Storefront and marketplace teams in the same shop — no vendor triangulation.",
      "PK-based dev team = 24-hour build cadence on urgent fixes.",
      "Direct line to the compliance and tax practices for checkout / VAT edge cases.",
    ],
    bundleSlugs: ["us-clean-hands-anchor", "factory-to-faire-launch"],
    faqs: [
      { q: "Do you require Shopify Plus?", a: "Only for Headless / Hydrogen and B2B portal work. Everything else runs on Shopify Basic or Advanced." },
      { q: "Which 3PLs do you work with?", a: "Anyone with a real API — ShipBob, Flexport, Stord, Deliverr / Shopify Fulfillment Network. We recommend based on your SKU profile and freight lane." },
    ],
    metaTitle: "E-commerce Systems & Fulfillment — Shopify, Marketplaces, 3PL — Dignitas",
    metaDescription: "Shopify Premium and Headless builds, Walmart / TikTok Shop onboarding, ShipBob / Flexport 3PL integration. Modeled on the Shopify Plus SI directory and Stord.",
  },
];

export function getPractice(slug: string): Practice | undefined {
  return PRACTICES.find((p) => p.slug === slug);
}

/** Map a homepage-ladder rung id to its natural practice or bundle URL. */
export function rungHref(rungId: string): string {
  const map: Record<string, string> = {
    integrity: "/bundles/us-clean-hands-anchor",
    credibility: "/bundles/factory-to-faire-launch",
    expo: "/solutions/brand-creative-studio#expo-ready-kit",
    "eu-customs": "/bundles/european-green-light-passport",
    "us-now": "/solutions/ecommerce-systems-fulfillment",
    "own-brand": "/bundles/us-clean-hands-anchor",
    "already-selling": "/solutions/growth-marketing-performance",
  };
  return map[rungId] ?? "/solutions";
}