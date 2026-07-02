/**
 * Flat list of every deliverable Dignitas quotes. Grouped under practices
 * (`practiceSlug`), rendered as anchored rows on `/solutions/:practiceSlug`,
 * and each one is a valid target for the shared Scope Pruner at
 * `/scope/:slug`.
 *
 * Editorial notes:
 *  - `name` is buyer-facing; matches how a Harbor Compliance or Flexport
 *    line item would read.
 *  - `outcomes` drives the pruner's checkbox list — keep them customer-
 *    language results, not deliverables.
 *  - `hardCostIds` reference HARD_COSTS so nobody confuses our fee with
 *    Wyoming's or USPTO's.
 */
export type PracticeSlug =
  | "corporate-securities-law"
  | "tax-accounting-bookkeeping"
  | "international-trade-customs"
  | "growth-marketing-performance"
  | "brand-creative-studio"
  | "ecommerce-systems-fulfillment";

export type Deliverable = {
  slug: string;
  practiceSlug: PracticeSlug;
  subPractice?: string;
  name: string;
  blurb: string;
  startingAt: number;
  hardCostIds: string[];
  outcomes: string[];
  scopeBlurb: string;
};

export const DELIVERABLES: Deliverable[] = [
  // ─── Corporate & Securities Law ─────────────────────────────────────────
  {
    slug: "us-llc-formation",
    practiceSlug: "corporate-securities-law",
    subPractice: "Formation & governance",
    name: "US LLC / C-Corp formation + EIN",
    blurb: "Wyoming or Delaware entity, IRS EIN, operating agreement, registered agent — the base you need before Stripe, Mercury, or Amazon will touch you.",
    startingAt: 900,
    hardCostIds: ["wy-llc-filing", "wy-registered-agent", "irs-ein", "wy-annual-report"],
    outcomes: [
      "A US LLC (or C-Corp) filed with EIN issued.",
      "Registered agent and virtual US address on file.",
      "Operating agreement executed and stored.",
    ],
    scopeBlurb: "Formation is fast; the paperwork stack around it (BOI, 5472, banking) is where consultations spend real time.",
  },
  {
    slug: "boi-cta-filing",
    practiceSlug: "corporate-securities-law",
    subPractice: "Formation & governance",
    name: "BOI / Corporate Transparency Act filing",
    blurb: "Beneficial-ownership report to FinCEN. $500-per-day penalty for missing it; free to file if you know how.",
    startingAt: 350,
    hardCostIds: ["boi-report"],
    outcomes: [
      "BOI report accepted by FinCEN.",
      "Beneficial-owner records archived for audit.",
    ],
    scopeBlurb: "One filing. If your entity was formed after Jan 2024, this is overdue.",
  },
  {
    slug: "uspto-trademark",
    practiceSlug: "corporate-securities-law",
    subPractice: "Brand protection",
    name: "USPTO trademark filing (TEAS Plus)",
    blurb: "Knockout search, filing in 1–3 Nice classes, office-action response drafting through to registration.",
    startingAt: 1200,
    hardCostIds: ["uspto-tm-fee", "uspto-office-action"],
    outcomes: [
      "USPTO application filed in the right classes.",
      "Office actions monitored and answered.",
      "Registration certificate delivered when granted.",
    ],
    scopeBlurb: "Filing fees go to USPTO. Our fee covers preparation and prosecution.",
  },
  {
    slug: "amazon-brand-registry",
    practiceSlug: "corporate-securities-law",
    subPractice: "Brand protection",
    name: "Amazon Brand Registry enrollment",
    blurb: "Serial-number-based Brand Registry enrollment, hijacker takedown workflow, Project Zero eligibility.",
    startingAt: 800,
    hardCostIds: ["amazon-pro"],
    outcomes: [
      "Brand Registry enrolled on trademark serial or registration.",
      "Takedown SOP handed to your ops team.",
      "A+ Content unlocked for enrolled ASINs.",
    ],
    scopeBlurb: "Requires a live USPTO application (serial number) at minimum.",
  },
  {
    slug: "amazon-poa-reinstatement",
    practiceSlug: "corporate-securities-law",
    subPractice: "Enforcement & recovery",
    name: "Amazon POA & reinstatement (Clean-Hands)",
    blurb: "Plan-of-Action drafting for Section 3 / inauthentic / related-account suspensions, escalation to Notice team, and clean-identity rebuild if reinstatement is denied.",
    startingAt: 2400,
    hardCostIds: ["amazon-pro"],
    outcomes: [
      "Written POA submitted to Seller Performance.",
      "Escalation to Notice / Account Health if first response fails.",
      "Fallback: clean-identity rebuild path with written setup guarantee.",
    ],
    scopeBlurb: "Best-effort on Amazon's decision; guaranteed on the rebuild path.",
  },
  {
    slug: "enterprise-vendor-stack",
    practiceSlug: "corporate-securities-law",
    subPractice: "Procurement readiness",
    name: "Enterprise vendor stack (W-9, ACH, MSA)",
    blurb: "Pass US enterprise procurement: US LLC + W-9 + ACH-receivable bank + Stripe + vendor onboarding pack (MSA, NDA, COI placeholder).",
    startingAt: 2200,
    hardCostIds: ["wy-llc-filing", "wy-registered-agent", "mercury-bank", "us-virtual-address", "us-voip-number", "stripe-fees"],
    outcomes: [
      "US LLC + EIN + W-9 issued.",
      "ACH-receivable business bank live.",
      "Vendor onboarding pack (MSA, NDA, COI placeholder) delivered.",
    ],
    scopeBlurb: "For agencies and SaaS teams selling to US enterprise buyers.",
  },

  // ─── Tax, Accounting & Bookkeeping ──────────────────────────────────────
  {
    slug: "form-5472-1120",
    practiceSlug: "tax-accounting-bookkeeping",
    subPractice: "Compliance filings",
    name: "Form 5472 + pro-forma 1120",
    blurb: "Foreign-owned single-member LLC federal filing. $25,000 penalty if missed. Filed by our US-licensed CPA partner; fee includes their signature.",
    startingAt: 800,
    hardCostIds: ["form-5472"],
    outcomes: [
      "Form 5472 + pro-forma 1120 e-filed before April 15.",
      "Prior-year delinquent filings caught up with reasonable-cause letter (if needed).",
    ],
    scopeBlurb: "Non-negotiable if you own a US LLC from abroad.",
  },
  {
    slug: "sales-tax-nexus",
    practiceSlug: "tax-accounting-bookkeeping",
    subPractice: "Compliance filings",
    name: "Sales-tax nexus study + state registrations",
    blurb: "Nexus analysis (physical, inventory, economic), state-by-state registration, ongoing filing cadence via Avalara/TaxJar.",
    startingAt: 1600,
    hardCostIds: [],
    outcomes: [
      "Nexus report identifying every state you owe in.",
      "Registrations completed in triggered states.",
      "Filing cadence handed to Avalara or TaxJar.",
    ],
    scopeBlurb: "Amazon FBA creates nexus in every FBA warehouse state. Most sellers under-file.",
  },
  {
    slug: "monthly-bookkeeping",
    practiceSlug: "tax-accounting-bookkeeping",
    subPractice: "Bookkeeping & advisory",
    name: "Monthly bookkeeping (Xero / QuickBooks)",
    blurb: "Reconciled bank / Stripe / Amazon feeds, monthly P&L, year-end 1099 issuance. Modeled on Bench and Pilot; priced for PK-based owners.",
    startingAt: 400,
    hardCostIds: ["bookkeeping-software"],
    outcomes: [
      "Books reconciled monthly.",
      "P&L delivered by the 10th.",
      "Year-end 1099s issued to US contractors.",
    ],
    scopeBlurb: "Priced monthly. Cancel with 30 days notice.",
  },
  {
    slug: "ma-clean-books",
    practiceSlug: "tax-accounting-bookkeeping",
    subPractice: "Bookkeeping & advisory",
    name: "M&A-ready clean-books diligence pack",
    blurb: "Three-year restated financials, cash-vs-accrual normalization, add-back schedule, CPA-reviewed statements ready for buyers.",
    startingAt: 4500,
    hardCostIds: ["cpa-review"],
    outcomes: [
      "Restated 3-year P&L and balance sheet.",
      "Add-back and normalization schedule.",
      "CPA-reviewed statement for diligence room.",
    ],
    scopeBlurb: "Only worth it if you're 12 months from a sale.",
  },
  {
    slug: "mercury-stripe-reconciliation",
    practiceSlug: "tax-accounting-bookkeeping",
    subPractice: "Bookkeeping & advisory",
    name: "Mercury / Stripe reconciliation cleanup",
    blurb: "One-time fix for accounts with 6–24 months of unreconciled transactions across Mercury, Stripe, Shopify Payments.",
    startingAt: 900,
    hardCostIds: [],
    outcomes: [
      "Every transaction categorized.",
      "Owner-draw vs business expense separated.",
      "Clean opening balance for ongoing bookkeeping.",
    ],
    scopeBlurb: "Prerequisite to monthly bookkeeping if your books are behind.",
  },

  // ─── International Trade & Customs ──────────────────────────────────────
  {
    slug: "hts-code-audit",
    practiceSlug: "international-trade-customs",
    subPractice: "Customs & classification",
    name: "HTS / HS-code audit + binding ruling",
    blurb: "Classification review across your SKU catalog, plus a CBP binding-ruling request when the code is contested.",
    startingAt: 1200,
    hardCostIds: ["hts-ruling"],
    outcomes: [
      "Every SKU mapped to a defensible HTS-10 code.",
      "Duty-savings opportunities flagged.",
      "Binding ruling requested where a lower rate is defensible.",
    ],
    scopeBlurb: "Under the 19% tariff floor, misclassification costs more than the audit.",
  },
  {
    slug: "section-321-advisory",
    practiceSlug: "international-trade-customs",
    subPractice: "Customs & classification",
    name: "Section 321 / de-minimis-alternative advisory",
    blurb: "Post-de-minimis routing options: Type 86, low-value ACE filings, FTZ, Canada/Mexico consolidation strategies.",
    startingAt: 1800,
    hardCostIds: ["freight-import"],
    outcomes: [
      "Cost model comparing routing options for your SKUs.",
      "Broker introductions where relevant.",
      "Written recommendation with sensitivity analysis.",
    ],
    scopeBlurb: "Advisory only — implementation lives with a broker.",
  },
  {
    slug: "fda-registration",
    practiceSlug: "international-trade-customs",
    subPractice: "Regulatory clearance",
    name: "FDA establishment registration + Prior Notice",
    blurb: "Facility registration, US agent designation, Prior Notice per shipment for food / supplements / cosmetics / medical devices.",
    startingAt: 1400,
    hardCostIds: ["fda-registration"],
    outcomes: [
      "FDA establishment registration filed and renewed.",
      "US agent of record designated.",
      "Prior Notice SOP handed to your freight broker.",
    ],
    scopeBlurb: "Required before any FDA-regulated goods clear US customs.",
  },
  {
    slug: "eu-epr-registration",
    practiceSlug: "international-trade-customs",
    subPractice: "Regulatory clearance",
    name: "EU EPR registration + quarterly reporting",
    blurb: "Extended Producer Responsibility across DE / FR / IT / ES: packaging, textiles, electronics streams.",
    startingAt: 1800,
    hardCostIds: ["epr-registration"],
    outcomes: [
      "EPR IDs issued in every required country.",
      "Quarterly declarations filed on your behalf.",
      "PRO contracts (Landbell, LUCID, Citeo) executed.",
    ],
    scopeBlurb: "Missing EPR IDs get shipments held at the EU border in 2026.",
  },
  {
    slug: "dpp-data-room",
    practiceSlug: "international-trade-customs",
    subPractice: "Regulatory clearance",
    name: "Digital Product Passport (DPP) data room",
    blurb: "SKU-level material, origin, and compliance records structured to ESPR schema; QR/NFC scannable at the EU border.",
    startingAt: 2400,
    hardCostIds: ["dpp-platform"],
    outcomes: [
      "DPP schema mapped to your SKU catalog.",
      "Data-room populated for launch SKUs.",
      "Update workflow handed to your ops team.",
    ],
    scopeBlurb: "ESPR phases in from 2027; textiles and electronics first.",
  },
  {
    slug: "uk-responsible-person",
    practiceSlug: "international-trade-customs",
    subPractice: "Regulatory clearance",
    name: "UK Responsible Person + OPSS filing",
    blurb: "UK Responsible Person designation, OPSS product-safety notification, UKCA marking review.",
    startingAt: 1200,
    hardCostIds: ["uk-opss-rp"],
    outcomes: [
      "UK RP contracted and named on packaging.",
      "OPSS notifications filed.",
      "UKCA marking gaps identified.",
    ],
    scopeBlurb: "Post-Brexit UK requires this separately from EU RP.",
  },
  {
    slug: "eu-vat-ioss",
    practiceSlug: "international-trade-customs",
    subPractice: "Tax registrations",
    name: "EU VAT / IOSS / OSS registration",
    blurb: "EORI, IOSS (import), OSS (intra-EU), country-level VAT registrations and quarterly filings.",
    startingAt: 1600,
    hardCostIds: ["eu-eori", "eu-vat-registration", "eu-vat-filing", "eu-ior-rep"],
    outcomes: [
      "EORI issued.",
      "IOSS number live for DTC parcels.",
      "Country VAT registrations completed where required.",
    ],
    scopeBlurb: "Required before you can charge VAT-inclusive at checkout.",
  },

  // ─── Growth Marketing & Performance ─────────────────────────────────────
  {
    slug: "meta-capi",
    practiceSlug: "growth-marketing-performance",
    subPractice: "Attribution & tracking",
    name: "Meta CAPI + GA4 + Triple Whale tracking stack",
    blurb: "Server-side event forwarding to Meta, TikTok, Google; GA4 hardening; Triple Whale-grade multi-touch attribution.",
    startingAt: 2400,
    hardCostIds: [],
    outcomes: [
      "Server-side events landing in Meta, TikTok, Google.",
      "GA4 configured with clean event taxonomy.",
      "Attribution dashboard live.",
    ],
    scopeBlurb: "Post-iOS 14, client-side pixel data alone under-reports 40–60%.",
  },
  {
    slug: "klaviyo-retention",
    practiceSlug: "growth-marketing-performance",
    subPractice: "Retention & email",
    name: "Klaviyo retention build",
    blurb: "Welcome, browse-abandon, cart-abandon, post-purchase, winback flows; SMS layered on Klaviyo; monthly campaign calendar.",
    startingAt: 2200,
    hardCostIds: ["klaviyo", "klaviyo-sms-credits"],
    outcomes: [
      "Six evergreen flows live and revenue-attributed.",
      "SMS opt-in and compliance layer active.",
      "Monthly campaign calendar handed to your team.",
    ],
    scopeBlurb: "Modeled on Klaviyo Elite partner deliverables.",
  },
  {
    slug: "amazon-ppc-management",
    practiceSlug: "growth-marketing-performance",
    subPractice: "Paid media",
    name: "Amazon PPC + DSP management (retainer)",
    blurb: "Sponsored Products / Brands / Display, negative-keyword hygiene, ACoS targeting, monthly optimization reviews.",
    startingAt: 1600,
    hardCostIds: ["meta-ads-spend"],
    outcomes: [
      "Campaign structure rebuilt around search-term reports.",
      "Weekly bid + negative maintenance.",
      "Monthly ACoS / TACoS review.",
    ],
    scopeBlurb: "Monthly retainer; ad spend paid directly to Amazon.",
  },
  {
    slug: "subscription-stack",
    practiceSlug: "growth-marketing-performance",
    subPractice: "Retention & email",
    name: "Subscription / recurring-revenue stack (Recharge or Skio)",
    blurb: "Subscription app install, first-order-to-subscription flow, churn ops (dunning, pause, swap), reporting.",
    startingAt: 2800,
    hardCostIds: ["recharge-app"],
    outcomes: [
      "Subscription live on selected SKUs.",
      "Pause / swap / skip UX enabled.",
      "Dunning recovery flow active.",
    ],
    scopeBlurb: "Only viable if your product has a real replenishment cycle.",
  },
  {
    slug: "linkedin-outbound",
    practiceSlug: "growth-marketing-performance",
    subPractice: "B2B pipeline",
    name: "LinkedIn outbound to US / EU buyers",
    blurb: "Sales Nav lists targeting buyers at Faire, Joor, wholesale retailers; personalized outreach; meeting-booking ops.",
    startingAt: 2400,
    hardCostIds: ["linkedin-sales-nav", "cold-email-infra"],
    outcomes: [
      "Sales Nav lists built for target verticals.",
      "Personalized outbound sequence running.",
      "Booked meetings dropped into your calendar.",
    ],
    scopeBlurb: "For factories and B2B brands with a defined ICP.",
  },

  // ─── Brand & Creative Studio ────────────────────────────────────────────
  {
    slug: "brand-identity",
    practiceSlug: "brand-creative-studio",
    subPractice: "Identity",
    name: "Brand identity system",
    blurb: "Naming (if needed), logo suite, typography, color, brand guidelines. Modeled on Gin Lane / Red Antler deliverables.",
    startingAt: 3800,
    hardCostIds: [],
    outcomes: [
      "Logo suite delivered (primary, mark, monogram).",
      "Brand guidelines document (30–60 pages).",
      "Working files handed over.",
    ],
    scopeBlurb: "Foundation for packaging, site, and Amazon storefront.",
  },
  {
    slug: "packaging-photography",
    practiceSlug: "brand-creative-studio",
    subPractice: "Creative production",
    name: "Packaging design + product photography",
    blurb: "Primary and secondary packaging, dielines to print, product + lifestyle photography for site and Amazon.",
    startingAt: 3200,
    hardCostIds: [],
    outcomes: [
      "Print-ready packaging dielines.",
      "Product photography (white + lifestyle) delivered.",
      "Amazon-compliant image set (7 slots).",
    ],
    scopeBlurb: "Priced per SKU family — talk to us if your line is deep.",
  },
  {
    slug: "expo-ready-kit",
    practiceSlug: "brand-creative-studio",
    subPractice: "Sales enablement",
    name: "Expo-Ready Kit (ISPO / Medica / Canton / MAGIC)",
    blurb: "Branded catalog (print + PDF), factory sizzle reel, NFC tap-cards per rep, Alibaba Gold cleanup, post-show follow-up sequence.",
    startingAt: 2400,
    hardCostIds: ["domain-name", "google-workspace", "alibaba-gold"],
    outcomes: [
      "Every rep on the booth carries the same kit.",
      "Buyers leave with your catalog on their phone.",
      "Post-show follow-up scheduled before the flight home.",
    ],
    scopeBlurb: "Three weeks minimum with existing footage.",
  },
  {
    slug: "wholesale-linesheet-faire",
    practiceSlug: "brand-creative-studio",
    subPractice: "Sales enablement",
    name: "Wholesale linesheet + Faire / Joor onboarding",
    blurb: "Buyer-ready linesheet PDF, Faire and Joor listings, MOQ / lead-time / payment-term structure.",
    startingAt: 1800,
    hardCostIds: ["faire-onboarding"],
    outcomes: [
      "Print-ready linesheet delivered.",
      "Faire and Joor listings live.",
      "Wholesale terms sheet handed to your ops team.",
    ],
    scopeBlurb: "Requires a real product catalog and lead-time discipline.",
  },

  // ─── E-commerce Systems & Fulfillment ───────────────────────────────────
  {
    slug: "shopify-premium-build",
    practiceSlug: "ecommerce-systems-fulfillment",
    subPractice: "Storefront",
    name: "Shopify Premium D2C build",
    blurb: "Shopify theme customization or ground-up build, US LLC + Stripe wiring, checkout compliance, launch analytics.",
    startingAt: 6500,
    hardCostIds: ["shopify-basic", "shopify-theme", "domain-name", "stripe-fees"],
    outcomes: [
      "Shopify store live under your domain.",
      "Stripe and Shop Pay wired end-to-end.",
      "Launch analytics dashboard delivered.",
    ],
    scopeBlurb: "Flagship storefront build. Bundle-eligible.",
  },
  {
    slug: "headless-hydrogen",
    practiceSlug: "ecommerce-systems-fulfillment",
    subPractice: "Storefront",
    name: "Headless / Hydrogen rebuild",
    blurb: "Sub-second Shopify built on Hydrogen or Next.js Commerce; for brands doing $10M+ where core web vitals move revenue.",
    startingAt: 24000,
    hardCostIds: ["shopify-plus", "stripe-fees"],
    outcomes: [
      "Headless storefront live on your CDN.",
      "PDP LCP < 1.2s on 4G.",
      "Commerce APIs documented for your dev team.",
    ],
    scopeBlurb: "Requires Shopify Plus. Not for early-stage brands.",
  },
  {
    slug: "wholesale-b2b-portal",
    practiceSlug: "ecommerce-systems-fulfillment",
    subPractice: "Storefront",
    name: "Wholesale Shopify B2B portal",
    blurb: "Gated catalog, buyer-specific pricing, net-terms, rep-assigned accounts on Shopify B2B.",
    startingAt: 4800,
    hardCostIds: ["shopify-plus"],
    outcomes: [
      "B2B storefront live behind login.",
      "Buyer-tier pricing and net terms configured.",
      "Rep accounts and quotes enabled.",
    ],
    scopeBlurb: "Requires Shopify Plus for B2B features.",
  },
  {
    slug: "walmart-onboarding",
    practiceSlug: "ecommerce-systems-fulfillment",
    subPractice: "Marketplaces",
    name: "Walmart Marketplace onboarding",
    blurb: "Marketplace application, catalog upload, WFS enablement, ad-account setup.",
    startingAt: 3200,
    hardCostIds: ["walmart-fees", "wfs-storage"],
    outcomes: [
      "Walmart Seller Center approved.",
      "Catalog live with content and images.",
      "WFS enabled (if in scope).",
    ],
    scopeBlurb: "Walmart's approval bar is higher than Amazon's. Clean-hands identity required.",
  },
  {
    slug: "tiktok-shop",
    practiceSlug: "ecommerce-systems-fulfillment",
    subPractice: "Marketplaces",
    name: "TikTok Shop US onboarding",
    blurb: "Entity approval, catalog, creator connect, order routing to 3PL.",
    startingAt: 2800,
    hardCostIds: ["tiktok-shop-fees"],
    outcomes: [
      "TikTok Shop seat approved.",
      "Catalog and live-shopping enabled.",
      "Creator affiliate program live.",
    ],
    scopeBlurb: "US entity required; PK-owned LLC works.",
  },
  {
    slug: "3pl-integration",
    practiceSlug: "ecommerce-systems-fulfillment",
    subPractice: "Fulfillment",
    name: "US 3PL / WMS integration (ShipBob / Flexport)",
    blurb: "3PL selection, WMS integration to Shopify / Amazon, WeBOC export liaison, 2-day delivery promise setup.",
    startingAt: 3600,
    hardCostIds: ["3pl-pick-pack", "freight-import"],
    outcomes: [
      "3PL contracted and inventory received.",
      "Shopify / Amazon fulfillment routing live.",
      "2-day promise enabled in checkout.",
    ],
    scopeBlurb: "3PL fees are per-order; freight priced per lane.",
  },
];

export function getDeliverable(slug: string): Deliverable | undefined {
  return DELIVERABLES.find((d) => d.slug === slug);
}

export function getDeliverablesForPractice(practiceSlug: PracticeSlug): Deliverable[] {
  return DELIVERABLES.filter((d) => d.practiceSlug === practiceSlug);
}