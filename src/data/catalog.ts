import type { LucideIcon } from "lucide-react";
import {
  MapPin, KeyRound, AtSign, Share2, FileText, Building2, RefreshCw,
  Contact, BadgeCheck, BookOpen, ShieldCheck, QrCode,
  Landmark, Hash, Globe2, CreditCard, Phone,
  Store as StoreIcon, Grid3x3, Network, RotateCcw,
  Calculator, Search, Truck, Megaphone,
  Briefcase, Barcode, ArrowRightLeft, ListPlus, Mail, Palette,
  Camera, Layout, MessageCircle, CalendarDays, Film, Target,
  Users, ShoppingBag, FileSearch, TrendingUp,
} from "lucide-react";

export type Pathway = "foundation" | "sovereign" | "dignitas";
export type Part = "foundation" | "compliance" | "intelligence";

export type Service = {
  slug: string;
  part: Part;
  section: string;
  title: string;
  summary: string;
  description: string;
  price: { type: "flat" | "admin" | "perUnit" | "base" | "monthly"; amount: number; unit?: string; note?: string };
  pathwayTags: Pathway[];
  bundles: string[];
  icon: LucideIcon;
  clientPaysDirect?: string;
};

export type Bundle = {
  slug: string;
  tier: "essentials" | "beginner" | "enterprise" | "growth";
  pathway: Pathway;
  number: number;
  name: string;
  tagline: string;
  profile: string;
  deliverables: string[];
  investment: number;
  investmentNote: string;
  headline?: string;
  pitch?: string;
  proofPoint?: string;
  ctaLabel?: string;
  monthlyAfter?: number;
};

export type PathwayDef = {
  slug: Pathway;
  number: 0 | 1 | 2;
  name: string;
  tagline: string;
  whoItsFor: string;
  whatYouGet: string[];
  notes?: string[];
  bundleSlug: string;
  bundleSlugs?: string[];
};

export const SERVICES: Service[] = [
  {
    slug: "google-maps-verification",
    part: "foundation",
    section: "Digital Rescue & Local Authority",
    title: "Google Maps & Local Business Verification",
    summary: "Claim, verify, and optimize your Google Business Profile so buyers can find you.",
    description: "We claim, verify, and optimize your Google Business Profile. We make sure your factory pin is accurate, add operating hours, upload factory exterior and interior photos, and establish your local search authority so international buyers searching for Sialkot suppliers can find a credible listing.",
    price: { type: "flat", amount: 40 },
    pathwayTags: ["foundation"],
    bundles: ["trust-foundation"],
    icon: MapPin,
  },
  {
    slug: "legacy-asset-audit-rescue",
    part: "foundation",
    section: "Digital Rescue & Local Authority",
    title: "Legacy Asset Audit & Rescue",
    summary: "Recover lost domains, hosting, and social media accounts and bring them under your control.",
    description: "For factories that have lost access to their old domains, hosting, or social media pages \u2014 often left behind by former employees or vendors. We track down registrars, recover passwords, migrate domains to secure local control, and consolidate your digital assets in one place.",
    price: { type: "admin", amount: 200 },
    pathwayTags: ["foundation"],
    bundles: [],
    icon: KeyRound,
  },
  {
    slug: "corporate-domain-workspace",
    part: "foundation",
    section: "Digital Rescue & Local Authority",
    title: "Corporate Domain & Workspace Administration",
    summary: "Professional .com email (sales@yourfactory.com) with strict deliverability configuration.",
    description: "We procure your .com domain and configure professional Google Workspace or Microsoft 365 email (e.g. sales@yourfactory.com). Includes strict DNS, SPF, DKIM, and DMARC configuration so your B2B emails actually land in inboxes instead of spam folders.",
    price: { type: "admin", amount: 150 },
    pathwayTags: ["foundation", "sovereign"],
    bundles: ["trust-foundation", "lean-brand-tester", "omnichannel-empire"],
    icon: AtSign,
    clientPaysDirect: "Domain registration and Google/Microsoft subscription fees are billed directly to you.",
  },
  {
    slug: "social-media-foundation",
    part: "foundation",
    section: "Digital Rescue & Local Authority",
    title: "Social Media Foundation Setup",
    summary: "Professional creation, linking, and visual branding of Facebook, Instagram, and LinkedIn.",
    description: "Professional creation, linking, and visual branding of your corporate Facebook Page, Instagram, and LinkedIn Company Profile. Consistent imagery, About sections, and contact details across all three.",
    price: { type: "flat", amount: 175 },
    pathwayTags: ["foundation"],
    bundles: ["trust-foundation", "always-on-social-studio"],
    icon: Share2,
  },
  {
    slug: "digital-business-card-site",
    part: "foundation",
    section: "Basic Web Design & Modernization",
    title: 'The "Digital Business Card" \u2014 1-Page Landing Site',
    summary: "Sleek mobile-first single-page site with logo, About, contact form, and WhatsApp.",
    description: "A sleek, mobile-optimized single-page site featuring your factory logo, a brief About Us, a contact form, and WhatsApp integration. Perfect for the absolute beginner who needs a credible link to share.",
    price: { type: "base", amount: 200 },
    pathwayTags: ["foundation"],
    bundles: ["trust-foundation"],
    icon: FileText,
  },
  {
    slug: "factory-showcase-site",
    part: "foundation",
    section: "Basic Web Design & Modernization",
    title: "Factory Showcase Website (5-Page Brochure)",
    summary: "Professional brochure site showcasing capabilities, certifications, and product categories.",
    description: "A highly professional, non-transactional digital footprint built to showcase your factory capabilities, ISO/CE certifications, machinery, and product categories to international buyers.",
    price: { type: "base", amount: 600 },
    pathwayTags: ["foundation"],
    bundles: ["expo-domination-kit"],
    icon: Building2,
  },
  {
    slug: "legacy-website-modernization",
    part: "foundation",
    section: "Basic Web Design & Modernization",
    title: "Legacy Website Modernization",
    summary: "Port your outdated site onto a modern, lightning-fast, mobile-responsive framework.",
    description: "We port your outdated, non-mobile-friendly website onto a modern, lightning-fast, mobile-responsive framework \u2014 preserving your content while rebuilding the structure for speed and SEO.",
    price: { type: "flat", amount: 200, note: "Revamp Fee" },
    pathwayTags: ["foundation"],
    bundles: [],
    icon: RefreshCw,
  },
  {
    slug: "nfc-smart-cards",
    part: "foundation",
    section: "Expo Readiness & Corporate Presentation",
    title: "NFC Smart Business Cards",
    summary: "Premium NFC-enabled cards \u2014 one tap loads your factory profile on the buyer's phone.",
    description: "Stop handing out paper cards that get thrown away. We design, program, and produce premium NFC-enabled smart cards. One tap on a buyer's smartphone instantly loads your digital factory profile, saves your contact info, and links directly to your catalog.",
    price: { type: "flat", amount: 75, note: "Setup + $8 per physical card" },
    pathwayTags: ["foundation"],
    bundles: ["trust-foundation", "expo-domination-kit"],
    icon: Contact,
  },
  {
    slug: "alibaba-tradekey-optimization",
    part: "foundation",
    section: "Expo Readiness & Corporate Presentation",
    title: "Alibaba / TradeKey Profile Optimization",
    summary: "Audit and optimize sourcing profiles for maximum buyer trust.",
    description: "We audit and optimize your sourcing profiles, ensuring company information, video tours, and product categories are structured for maximum trust with international buyers browsing Alibaba and TradeKey.",
    price: { type: "flat", amount: 150 },
    pathwayTags: ["foundation"],
    bundles: ["expo-domination-kit"],
    icon: BadgeCheck,
  },
  {
    slug: "digital-catalog-pitch-deck",
    part: "foundation",
    section: "Expo Readiness & Corporate Presentation",
    title: "Digital Catalog & Pitch Deck Formatting",
    summary: "Branded, low-file-size PDF catalog or interactive flipbook that won't crash a buyer's phone.",
    description: "We convert your raw photos into a sleek, branded, low-file-size PDF catalog or interactive flipbook \u2014 designed for fast loading on buyers' phones at expos and over email.",
    price: { type: "flat", amount: 175 },
    pathwayTags: ["foundation"],
    bundles: ["expo-domination-kit"],
    icon: BookOpen,
  },
  {
    slug: "dpp-supply-chain-mapping",
    part: "compliance",
    section: "EU Digital Product Passport (DPP) Compliance",
    title: "DPP Supply Chain Mapping & Generation",
    summary: "Map raw material data, origins, and sustainability metrics into a compliant digital ledger.",
    description: "The EU's Ecodesign for Sustainable Products Regulation (ESPR) now mandates digital traceability. If your apparel, leather, or textile goods do not carry a digital passport, they will be blocked at EU customs. We take your raw material data, manufacturing origins, and sustainability metrics and map them into a compliant digital ledger.",
    price: { type: "base", amount: 150 },
    pathwayTags: ["foundation", "sovereign", "dignitas"],
    bundles: ["eu-compliance-launchpad"],
    icon: ShieldCheck,
  },
  {
    slug: "qr-nfc-tag-integration",
    part: "compliance",
    section: "EU Digital Product Passport (DPP) Compliance",
    title: "Product-Level QR/NFC Tag Integration",
    summary: "Unique dynamic QR/NFC tags physically attached to your garments or packaging.",
    description: "We supply the physical NFC patch or printed QR sticker, program the dynamic tag data, and attach it to your garments or packaging \u2014 so EU customs and consumers can scan and verify compliance instantly. Price includes hardware, programming, and labor.",
    price: { type: "perUnit", amount: 1, unit: "tagged SKU", note: "Includes NFC/QR hardware + programming" },
    pathwayTags: ["foundation", "sovereign", "dignitas"],
    bundles: ["eu-compliance-launchpad"],
    icon: QrCode,
  },
  {
    slug: "us-corporate-shell",
    part: "compliance",
    section: "US Corporate & Financial Anchorage (Clean Hands)",
    title: "Phase 1 \u2014 The Corporate Shell (LLC or C-Corp)",
    summary: "Clean virtual lease and US state filings for your corporate entity.",
    description: "Setup of a clean virtual lease and state filings for your US LLC or C-Corp. The corporate shell is the legal anchor for everything else in the Clean Hands stack.",
    price: { type: "admin", amount: 200 },
    pathwayTags: ["sovereign"],
    bundles: ["lean-brand-tester", "omnichannel-empire"],
    icon: Landmark,
    clientPaysDirect: "State filing fees and virtual lease subscription billed directly to you.",
  },
  {
    slug: "us-ein",
    part: "compliance",
    section: "US Corporate & Financial Anchorage (Clean Hands)",
    title: "Phase 2 \u2014 The Tax Identity (EIN)",
    summary: "Filing and faxing IRS Form SS-4 to obtain your EIN.",
    description: "Filling and faxing IRS Form SS-4 on your behalf to obtain your Employer Identification Number \u2014 the US tax ID required to open banking and seller accounts.",
    price: { type: "admin", amount: 150 },
    pathwayTags: ["sovereign"],
    bundles: ["lean-brand-tester", "omnichannel-empire"],
    icon: Hash,
  },
  {
    slug: "us-digital-silo",
    part: "compliance",
    section: "US Corporate & Financial Anchorage (Clean Hands)",
    title: "Phase 3 \u2014 The Digital Silo",
    summary: "Antidetect browser + dedicated US proxy to isolate your digital footprint.",
    description: "Configuration of an antidetect browser with a dedicated US residential proxy to isolate your digital footprint. This is what keeps marketplace algorithms from cross-linking your account with other sellers.",
    price: { type: "admin", amount: 150 },
    pathwayTags: ["sovereign"],
    bundles: ["lean-brand-tester", "omnichannel-empire"],
    icon: Globe2,
    clientPaysDirect: "Proxy subscription billed directly to you.",
  },
  {
    slug: "us-siloed-banking",
    part: "compliance",
    section: "US Corporate & Financial Anchorage (Clean Hands)",
    title: "Phase 4 \u2014 Siloed Banking",
    summary: "Wise Business or Mercury account applications submitted on your behalf.",
    description: "Submitting applications for your Wise Business or Mercury account so payments from Shopify, Amazon, and Walmart land in a clean US-routed account separate from your Pakistani operations.",
    price: { type: "admin", amount: 175 },
    pathwayTags: ["sovereign"],
    bundles: ["lean-brand-tester", "omnichannel-empire"],
    icon: CreditCard,
  },
  {
    slug: "us-trust-telecom",
    part: "compliance",
    section: "US Corporate & Financial Anchorage (Clean Hands)",
    title: "US Trust Telecom Setup",
    summary: "Dedicated US VoIP number with a professional IVR greeting.",
    description: "Dedicated US VoIP phone line with a professional IVR greeting \u2014 required for marketplace verification calls and for buyer trust signals on your storefront.",
    price: { type: "admin", amount: 90 },
    pathwayTags: ["sovereign"],
    bundles: ["lean-brand-tester", "omnichannel-empire"],
    icon: Phone,
  },
  {
    slug: "amazon-walmart-approval",
    part: "compliance",
    section: "US Marketplace Approval & Brand Protection",
    title: "Amazon / Walmart Marketplace Approval",
    summary: "Navigate seller registration and prep for video verification on your isolated US IP.",
    description: "Navigating seller registration on Amazon Seller Central and Walmart Marketplace, and preparing you for the video verification call using your isolated US IP and US-routed identity.",
    price: { type: "admin", amount: 225, note: "$200\u2013$250 depending on scope" },
    pathwayTags: ["sovereign"],
    bundles: ["omnichannel-empire"],
    icon: StoreIcon,
  },
  {
    slug: "brand-registry-enrollment",
    part: "compliance",
    section: "US Marketplace Approval & Brand Protection",
    title: "Amazon / Walmart Brand Registry Enrollment",
    summary: "Connect your pending trademark to marketplace brand portals.",
    description: "Connecting your pending USPTO trademark to Amazon and Walmart brand registry portals \u2014 unlocking brand protection tools and A+ content.",
    price: { type: "admin", amount: 100 },
    pathwayTags: ["sovereign"],
    bundles: ["omnichannel-empire"],
    icon: BadgeCheck,
  },
  {
    slug: "product-liability-insurance",
    part: "compliance",
    section: "US Marketplace Approval & Brand Protection",
    title: "Product Liability Insurance Navigation",
    summary: "Guidance through digital broker applications (e.g. NEXT Insurance) and policy exclusions.",
    description: "Guiding you through digital broker applications (e.g. NEXT Insurance) to secure compliant coverage, specifically advising on policy exclusions that commonly trip up apparel and sport-goods exporters.",
    price: { type: "admin", amount: 175 },
    pathwayTags: ["sovereign"],
    bundles: ["eu-compliance-launchpad"],
    icon: ShieldCheck,
  },
  {
    slug: "shopify-use-in-commerce-build",
    part: "compliance",
    section: "Digital Storefront & System Integration",
    title: 'Shopify "Use in Commerce" Build',
    summary: "Compliant US storefront designed to support your USPTO filing evidence.",
    description: "A compliant US Shopify storefront designed to support your USPTO Section 1(a) filing evidence \u2014 so your trademark application has real commercial use behind it from day one.",
    price: { type: "base", amount: 450 },
    pathwayTags: ["sovereign"],
    bundles: ["lean-brand-tester", "omnichannel-empire"],
    icon: StoreIcon,
  },
  {
    slug: "b2b-size-run-matrix",
    part: "compliance",
    section: "Digital Storefront & System Integration",
    title: "B2B Size Run Matrix Architecture (Shopify Wholesale)",
    summary: "Grid-view portals letting US buyers order full size runs across colorways at once.",
    description: "Custom Size Run Matrix grid-view portals on Shopify Wholesale, allowing legacy US buyers to order full size runs across multiple colorways simultaneously \u2014 instead of fighting a clunky variant dropdown.",
    price: { type: "base", amount: 600 },
    pathwayTags: ["sovereign"],
    bundles: [],
    icon: Grid3x3,
  },
  {
    slug: "multichannel-integration",
    part: "compliance",
    section: "Digital Storefront & System Integration",
    title: "Multi-Channel Software Integration",
    summary: "Instant inventory sync across Shopify, Walmart, and Amazon.",
    description: "Instantly syncing Shopify, Walmart, and Amazon inventory so a sale on one channel decrements stock everywhere \u2014 eliminating overselling and manual reconciliation.",
    price: { type: "base", amount: 350, note: "Integration Setup" },
    pathwayTags: ["sovereign"],
    bundles: ["omnichannel-empire"],
    icon: Network,
  },
  {
    slug: "reverse-logistics-3pl",
    part: "compliance",
    section: "Digital Storefront & System Integration",
    title: "Reverse Logistics & Returns Routing",
    summary: "US 3PL account to receive and liquidate domestic returns.",
    description: "Setup of a US 3PL account to receive and liquidate your domestic returns \u2014 so customer returns never have to ship back to Pakistan.",
    price: { type: "admin", amount: 200, note: "Setup" },
    pathwayTags: ["sovereign"],
    bundles: ["omnichannel-empire"],
    icon: RotateCcw,
  },
  {
    slug: "us-competitor-margin-blueprint",
    part: "intelligence",
    section: "Intelligence & Growth",
    title: "The US Competitor & Margin Blueprint",
    summary: "Mathematical verification of margins (WFS / FBA fees vs. retail) before you manufacture.",
    description: "Mathematical verification of margins \u2014 Walmart WFS and Amazon FBA fee structures modeled against current retail prices \u2014 before you commit factory capacity to a product.",
    price: { type: "flat", amount: 300 },
    pathwayTags: ["sovereign", "dignitas"],
    bundles: ["us-market-intelligence"],
    icon: Calculator,
  },
  {
    slug: "product-expansion-matrix",
    part: "intelligence",
    section: "Intelligence & Growth",
    title: "The Product Expansion Matrix",
    summary: "Scrape US search volumes to find high-margin Blue Ocean gaps that fit your factory.",
    description: "Scraping US search volumes to identify high-margin Blue Ocean product gaps that fit your existing manufacturing capabilities \u2014 so you expand into demand, not guesswork.",
    price: { type: "flat", amount: 350 },
    pathwayTags: ["sovereign", "dignitas"],
    bundles: ["us-market-intelligence"],
    icon: Search,
  },
  {
    slug: "wholesale-syndication-faire-tundra",
    part: "intelligence",
    section: "Intelligence & Growth",
    title: "US Wholesale Network Syndication (Faire / Tundra)",
    summary: "API-integrate your catalog into US wholesale marketplaces.",
    description: "API integration of your catalog into US wholesale marketplaces like Faire and Tundra \u2014 capturing B2B buyers who are actively avoiding new US import duties by sourcing domestically.",
    price: { type: "flat", amount: 300, note: "Setup" },
    pathwayTags: ["sovereign"],
    bundles: [],
    icon: Truck,
  },
  {
    slug: "negative-cac-ads-setup",
    part: "intelligence",
    section: "Intelligence & Growth",
    title: 'The "Negative CAC" Ads Infrastructure Setup',
    summary: "Architect campaigns structured to trigger Google's $500 New Advertiser Match.",
    description: "Architecting campaigns structured to trigger Google's $500 New Advertiser Match \u2014 turning your first month of ad spend into a net-positive customer acquisition cost.",
    price: { type: "flat", amount: 200, note: "Setup" },
    pathwayTags: ["sovereign"],
    bundles: ["paid-ads-ignition"],
    icon: Megaphone,
  },
];

export const BUNDLES: Bundle[] = [
  {
    slug: "trust-foundation",
    tier: "essentials",
    pathway: "foundation",
    number: 0,
    name: "The Factory Trust Foundation",
    tagline: "Look legitimate to international buyers \u2014 fast.",
    profile: "A local manufacturer seeking to look legitimate to international buyers, get on the map, and secure a basic online footprint.",
    deliverables: [
      "Google Maps & Local Business Verification",
      "Corporate Domain & Google Workspace setup (name@yourfactory.com)",
      'The "Digital Business Card" \u2014 1-page mobile-optimized website',
      "Social Media Foundation (Facebook, Instagram, LinkedIn)",
      "2\u00d7 Programmed NFC Smart Business Cards for the founders",
    ],
    investment: 280,
    investmentNote: "Client pays domain and hosting fees directly to providers.",
    headline: "Transform your legacy factory into a globally respected digital enterprise.",
    pitch: "International buyers do not wire $50,000 to a Gmail address, and they do not trust a factory with a broken 2012 website. Before you can win US or EU exports, you need a flawless local digital identity.",
    proofPoint: "Built for expos like ISPO and Medica — one NFC tap, your full profile lands on the buyer's phone.",
    ctaLabel: "Start your digital rescue",
  },
  {
    slug: "dignitas-fast-track",
    tier: "beginner",
    pathway: "dignitas",
    number: 1,
    name: "The Dignitas Fast-Track",
    tagline: "Immediate Walmart (WFS) retail volume \u2014 zero tech overhead.",
    profile: "Manufacturers seeking immediate Walmart (WFS) retail volume who want zero tech overhead \u2014 you make the product, we list it under our trademark.",
    deliverables: [
      "Dignitas Brand Onboarding & Liability Firewall Agreement templating",
      "First 5 GS1 GTIN allocations included",
      "Cross-Border Payment & Routing integration (setup)",
    ],
    investment: 550,
    investmentNote: "Includes up to 5 SKUs. A 1.5%\u20132.5% technical routing fee applies on sales.",
    headline: "Immediate US Walmart & Amazon volume with zero corporate overhead.",
    pitch: "Getting approved on Walmart Marketplace is notoriously difficult and a USPTO trademark takes 8+ months. If you just want to manufacture goods and capture US retail volume now, we provide the operational bypass.",
    proofPoint: "Over 80% of international Walmart applicants are rejected. We list your goods under our pre-approved Dignitas™ trademark instead.",
    ctaLabel: "Launch on Walmart US",
  },
  {
    slug: "lean-brand-tester",
    tier: "beginner",
    pathway: "sovereign",
    number: 2,
    name: "The Lean Brand Tester",
    tagline: "Test your top products on a compliant Shopify store \u2014 sovereign, 0% equity.",
    profile: "A manufacturer minimizing capital risk while testing top products on a compliant, sovereign Shopify storefront.",
    deliverables: [
      "The Clean Hands Foundation: Domain/Workspace, Shell, EIN, Digital Silo, Banking, US Telecom",
      'Shopify "Use in Commerce" base build + tax automation',
      "USPTO Section 1(a) Trademark preparation",
      "GS1 setup and curated SKU upload (up to 10 SKUs)",
    ],
    investment: 1090,
    investmentNote: "Client pays direct infrastructure fees. 0% Equity.",
    headline: "Own your US brand. Minimize your capital risk.",
    pitch: "Test your flagship products directly to the US consumer before committing tens of thousands of dollars to massive inventory runs. You own the LLC, the domain, and the brand equity — we provide the technical administration.",
    proofPoint: "Sovereign Clean Hands model: every asset is yours, every infrastructure invoice is billed directly to you. JITTS takes 0% equity.",
    ctaLabel: "Build your sovereign US brand",
  },
  {
    slug: "omnichannel-empire",
    tier: "enterprise",
    pathway: "sovereign",
    number: 3,
    name: "The Omnichannel Export Empire",
    tagline: "Shopify + Amazon + Walmart \u2014 launched together, run as one.",
    profile: "Established manufacturers launching on Shopify, Amazon, and Walmart simultaneously, with full inventory sync and US returns handling.",
    deliverables: [
      "The complete Clean Hands Foundation",
      "Shopify base build + Amazon Seller Central + Walmart Marketplace approval",
      "Marketplace Brand Registry enrollment",
      "Bulk GS1 prefix setup + reverse-logistics 3PL setup",
      "Multi-channel software integration",
    ],
    investment: 2300,
    investmentNote: "Base setup. 0% Equity. Direct infrastructure fees billed to you.",
    headline: "Dominate Shopify, Amazon, and Walmart simultaneously.",
    pitch: "For established factories with proven catalogs ready to capture maximum US market share. Managing inventory across three massive platforms requires flawless technical integration and strict corporate compliance — we administer the whole stack.",
    proofPoint: "Triple-platform approval, marketplace brand registry enrollment, and instant multi-channel inventory sync to prevent overselling.",
    ctaLabel: "Scale your export empire",
  },
];

export const PATHWAYS: PathwayDef[] = [
  {
    slug: "foundation",
    number: 0,
    name: "The Local Pre-Export Foundation",
    tagline: "From WhatsApp and Gmail to a globally respected digital identity.",
    whoItsFor: "Factories upgrading their legacy online presence before targeting international buyers \u2014 and preparing for international expos like ISPO and Medica.",
    whatYouGet: [
      "Verified Google Business presence and recovered legacy assets",
      "Professional domain and inbox that lands in B2B inboxes",
      "A mobile-first website that doesn't embarrass you at an expo",
      "NFC smart business cards so contacts actually get saved",
    ],
    bundleSlug: "trust-foundation",
  },
  {
    slug: "sovereign",
    number: 1,
    name: 'The Sovereign "Clean Hands" Consultant Model',
    tagline: "Your own US brand, your own assets \u2014 we administer the launch.",
    whoItsFor: "Factories that want their own US brand. Every piece of infrastructure \u2014 virtual lease, proxy, domains, state filings \u2014 is billed directly to your corporate card. You own the assets; we administer the launch with zero algorithmic cross-linkage to other factories.",
    whatYouGet: [
      "A clean US corporate shell, EIN, banking, and telecom",
      "An isolated digital footprint (antidetect browser + US proxy)",
      "Shopify, Amazon, and Walmart approval done the right way",
      "USPTO trademark preparation and brand registry enrollment",
    ],
    notes: [
      "0% equity \u2014 you keep 100% of your brand and enterprise value.",
      "Flat, transparent administration fees. Direct infrastructure fees billed to you.",
    ],
    bundleSlug: "lean-brand-tester",
    bundleSlugs: ["lean-brand-tester", "omnichannel-empire"],
  },
  {
    slug: "dignitas",
    number: 2,
    name: "The Dignitas Banner Solution",
    tagline: "Immediate US retail volume \u2014 we list under our trademark, you manufacture.",
    whoItsFor: "Factories that want US retail revenue now without building a brand, registering a US entity, or learning marketplace operations. You ship the product; we handle the rest under the Dignitas\u2122 banner.",
    whatYouGet: [
      "Onboarding under our pre-approved Dignitas\u2122 US trademark",
      "A liability firewall agreement protecting both sides",
      "GS1 GTIN allocation and cross-border payment routing",
      "Listings on Walmart (WFS) and other US channels",
    ],
    notes: [
      "A 1.5%\u20132.5% technical routing fee applies on sales.",
      "Best paired with our Dignitas-grade DPP compliance work for EU-bound SKUs.",
    ],
    bundleSlug: "dignitas-fast-track",
  },
];

export function getService(slug: string) {
  return SERVICES.find((s) => s.slug === slug);
}
export function getBundle(slug: string) {
  return BUNDLES.find((b) => b.slug === slug);
}
export function getPathway(slug: string) {
  return PATHWAYS.find((p) => p.slug === slug);
}
export function servicesByPart(part: Part) {
  return SERVICES.filter((s) => s.part === part);
}
export function servicesByPathway(p: Pathway) {
  return SERVICES.filter((s) => s.pathwayTags.includes(p));
}
export function servicesByBundle(bundleSlug: string) {
  return SERVICES.filter((s) => s.bundles.includes(bundleSlug));
}

export const PART_LABELS: Record<Part, { title: string; subtitle: string }> = {
  foundation: { title: "Part 1 \u2014 Pre-Export Foundation", subtitle: "Local identity, upgrades, and expo readiness." },
  compliance: { title: "Part 2 \u2014 Global Supply Chain & Compliance", subtitle: "EU DPP, US Clean Hands, marketplace approval, storefronts." },
  intelligence: { title: "Part 3 \u2014 Intelligence & Growth", subtitle: "Data and marketing infrastructure to scale operations." },
};

export function formatPrice(p: Service["price"]): string {
  const amt = `$${p.amount.toLocaleString(undefined, { maximumFractionDigits: 2 })}`;
  switch (p.type) {
    case "flat": return `${amt} Flat Fee`;
    case "admin": return `${amt} Admin Fee`;
    case "base": return `${amt} Base Build`;
    case "perUnit": return `${amt} per ${p.unit ?? "unit"}`;
  }
}
