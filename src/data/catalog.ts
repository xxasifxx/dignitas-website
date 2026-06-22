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
  Video, Sparkles, Star,
} from "lucide-react";
import expoBoothImg from "@/assets/expo-booth.jpg";
import euCustomsImg from "@/assets/eu-customs.jpg";
import usWarehouseImg from "@/assets/us-warehouse.jpg";
import socialStudioImg from "@/assets/social-studio.jpg";
import paidAdsImg from "@/assets/paid-ads-dashboard.jpg";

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
  image?: string;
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
    price: { type: "base", amount: 450 },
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
    price: { type: "admin", amount: 120 },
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
    price: { type: "flat", amount: 450 },
    pathwayTags: ["sovereign", "dignitas"],
    bundles: ["us-market-intelligence"],
    icon: Calculator,
  },
  {
    slug: "product-expansion-matrix",
    part: "intelligence",
    section: "Intelligence & Growth",
    title: "The Product Expansion Matrix",
    summary: "Use licensed keyword tools to find high-margin Blue Ocean gaps that fit your factory.",
    description: "We use licensed keyword and demand-research tools (Helium 10, Jungle Scout, Semrush) to identify high-margin Blue Ocean product gaps that fit your existing manufacturing capabilities \u2014 so you expand into proven demand, not guesswork. No scrapers, no terms-of-service grey areas.",
    price: { type: "flat", amount: 500 },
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
    price: { type: "flat", amount: 400, note: "Setup" },
    pathwayTags: ["sovereign"],
    bundles: ["paid-ads-ignition"],
    icon: Megaphone,
  },
  // ---------- New atomic Dignitas services ----------
  {
    slug: "dignitas-brand-licensing",
    part: "compliance",
    section: "Dignitas Branded & Generic Fast-Track",
    title: "Dignitas\u2122 Brand Licensing & Liability Firewall",
    summary: "License the Dignitas\u2122 mark + liability firewall so we can list under our trademark. Requires the logo to be permanently affixed to the product.",
    description: "Legal templating that lets your goods sell on US channels under our pre-approved Dignitas\u2122 trademark. As a condition of the license, the Dignitas\u2122 logo must be permanently affixed to every unit (woven label, heat transfer, engraving, or molded mark depending on category) so the trademark stays defensible. Includes a clean liability split between your factory and the Dignitas entity.",
    price: { type: "admin", amount: 750 },
    pathwayTags: ["dignitas"],
    bundles: ["dignitas-fast-track"],
    icon: Briefcase,
  },
  {
    slug: "gs1-gtin-pack",
    part: "compliance",
    section: "Dignitas Branded & Generic Fast-Track",
    title: "GS1 GTIN Allocation Pack",
    summary: "Light admin to register your first GS1 prefix and allocate GTINs for marketplace listings.",
    description: "We handle the GS1 application, prefix setup, and initial GTIN allocations required by Walmart and Amazon. Includes 5 GTINs in the base setup; additional GTINs at GS1's published rates.",
    price: { type: "admin", amount: 50, note: "Includes 5 GTINs" },
    pathwayTags: ["dignitas", "sovereign"],
    bundles: ["dignitas-fast-track", "lean-brand-tester", "omnichannel-empire"],
    icon: Barcode,
    clientPaysDirect: "GS1 membership and per-GTIN fees billed directly to you.",
  },
  {
    slug: "cross-border-payment-routing",
    part: "compliance",
    section: "Dignitas Branded & Generic Fast-Track",
    title: "Cross-Border Payment & Routing Setup",
    summary: "Configure the rails that route US marketplace payouts back to you, minus the technical fee.",
    description: "Sets up the corridors and reconciliation flow so Walmart and Amazon payouts collected under our seller account reach your account cleanly. Works for both Dignitas\u2122-branded listings and generic (unbranded) Walmart listings. A 1.5\u20132.5% technical routing fee applies on sales.",
    price: { type: "admin", amount: 150 },
    pathwayTags: ["dignitas"],
    bundles: ["dignitas-fast-track"],
    icon: ArrowRightLeft,
  },
  {
    slug: "dignitas-listing-creation",
    part: "compliance",
    section: "Dignitas Branded & Generic Fast-Track",
    title: "Marketplace Listing Creation",
    summary: "Per-SKU listing drafting and upload to Walmart / Amazon \u2014 either Dignitas\u2122-branded or generic/unbranded.",
    description: "Per-SKU listing creation: title, bullets, description, keyword research, category mapping, and upload through Seller Central. Choose Dignitas\u2122-branded listings (logo affixed to product, full trademark protection) or generic listings on Walmart for commodity SKUs where you don't want our branding. VA-led so per-SKU pricing stays competitive.",
    price: { type: "perUnit", amount: 15, unit: "SKU listing" },
    pathwayTags: ["dignitas", "sovereign"],
    bundles: ["dignitas-fast-track", "amazon-growth-engine", "lean-brand-tester", "omnichannel-empire"],
    icon: ListPlus,
  },
  // ---------- New one-time creative services ----------
  {
    slug: "brand-identity-kit",
    part: "foundation",
    section: "Brand & Creative",
    title: "Brand Identity Kit",
    summary: "Logo, color palette, typography pair, and basic usage guidelines.",
    description: "A working brand kit: primary and secondary logo, color tokens, typography pair, and a one-page usage sheet \u2014 enough to keep your site, social, and packaging visually consistent.",
    price: { type: "flat", amount: 120 },
    pathwayTags: ["foundation", "sovereign", "dignitas"],
    bundles: ["expo-domination-kit", "always-on-social-studio"],
    icon: Palette,
  },
  {
    slug: "product-photography-direction",
    part: "foundation",
    section: "Brand & Creative",
    title: "Product Photography Direction & Editing",
    summary: "Shot list, lighting setup brief, plus per-image cleanup and listing-ready exports.",
    description: "We brief your in-house or local photographer with a shot list, lighting and background setup, then edit each image for marketplace and e-commerce specs.",
    price: { type: "base", amount: 40, note: "Setup + $0.75 per edited image" },
    pathwayTags: ["foundation", "sovereign"],
    bundles: [],
    icon: Camera,
  },
  {
    slug: "product-photo-shoot",
    part: "foundation",
    section: "Brand & Creative",
    title: "Studio Product Photo Shoot",
    summary: "Full studio shoot \u2014 white-background plus one lifestyle frame per SKU.",
    description: "Our PK studio team shoots your product: one clean white-background hero plus one lifestyle frame per SKU, lit and edited to marketplace specs. Priced for batches \u2014 the more SKUs you shoot in one day, the lower the per-SKU rate.",
    price: { type: "base", amount: 80, note: "Setup + $2 per SKU" },
    pathwayTags: ["foundation", "sovereign"],
    bundles: ["always-on-social-studio"],
    icon: Camera,
  },
  {
    slug: "product-video-pack",
    part: "foundation",
    section: "Brand & Creative",
    title: "Short-Form Product Video Pack",
    summary: "Three short-form vertical videos per SKU \u2014 hero, lifestyle, demo.",
    description: "Three 9:16 short-form videos per SKU \u2014 a hero spotlight, a lifestyle cut, and a feature demo \u2014 ready to post on Reels, TikTok, Shorts, and marketplace video slots.",
    price: { type: "perUnit", amount: 25, unit: "SKU (3 videos each)" },
    pathwayTags: ["foundation", "sovereign"],
    bundles: ["always-on-social-studio", "amazon-growth-engine"],
    icon: Video,
  },
  {
    slug: "factory-walkthrough-video",
    part: "foundation",
    section: "Brand & Creative",
    title: "Factory Walkthrough Video",
    summary: "3\u20135 minute branded film of your facility, machinery, and team.",
    description: "A 3\u20135 minute branded walkthrough film of your facility \u2014 machinery, QC stations, team \u2014 designed to anchor your Alibaba profile, About page, and expo follow-ups.",
    price: { type: "flat", amount: 200 },
    pathwayTags: ["foundation"],
    bundles: ["expo-domination-kit"],
    icon: Film,
  },
  {
    slug: "expo-promo-reel",
    part: "foundation",
    section: "Brand & Creative",
    title: "Expo Promo Sizzle Reel",
    summary: "60\u201390s cinematic sizzle reel for ISPO, Medica, Canton booth screens.",
    description: "A 60\u201390 second cinematic sizzle reel built for booth screens and pre-expo outreach \u2014 product hero shots, factory b-roll, and a buyer-focused close.",
    price: { type: "flat", amount: 120 },
    pathwayTags: ["foundation"],
    bundles: ["expo-domination-kit"],
    icon: Sparkles,
  },
  {
    slug: "amazon-aplus-content",
    part: "compliance",
    section: "US Marketplace Approval & Brand Protection",
    title: "Amazon A+ Content Design",
    summary: "Brand-registered A+ module design with comparison charts and feature callouts.",
    description: "Designed A+ content modules for a single product: hero banner, feature callouts, comparison chart, and brand story \u2014 built around your registered brand to lift conversion and ranking.",
    price: { type: "perUnit", amount: 120, unit: "product" },
    pathwayTags: ["sovereign"],
    bundles: ["amazon-growth-engine"],
    icon: Layout,
  },
  {
    slug: "whatsapp-business-catalog",
    part: "foundation",
    section: "Expo Readiness & Corporate Presentation",
    title: "WhatsApp Business Catalog Setup",
    summary: "WhatsApp Business profile + catalog so buyers can browse SKUs in-chat.",
    description: "Verifies your WhatsApp Business profile, builds out a catalog of your top SKUs with images and prices, and wires up quick replies so expo and inbound leads convert in-chat.",
    price: { type: "flat", amount: 40 },
    pathwayTags: ["foundation"],
    bundles: ["expo-domination-kit"],
    icon: MessageCircle,
  },
  // ---------- Recurring marketing & content services ----------
  {
    slug: "social-content-lite",
    part: "intelligence",
    section: "Recurring Marketing & Content",
    title: "Social Content \u2014 Lite",
    summary: "8 posts/month across 2 platforms with captions and basic graphics.",
    description: "Monthly content engine: 8 posts across 2 platforms (typically Instagram + LinkedIn or Facebook), with captions, hashtags, and basic on-brand graphics. Includes a monthly content calendar.",
    price: { type: "monthly", amount: 120 },
    pathwayTags: ["foundation"],
    bundles: [],
    icon: CalendarDays,
  },
  {
    slug: "social-content-pro",
    part: "intelligence",
    section: "Recurring Marketing & Content",
    title: "Social Content \u2014 Pro",
    summary: "16 posts + 4 short-form video reels across 3 platforms.",
    description: "Done-for-you content program: 16 static/carousel posts and 4 short-form video reels across 3 platforms, plus monthly performance review and content calendar.",
    price: { type: "monthly", amount: 300 },
    pathwayTags: ["foundation", "sovereign"],
    bundles: ["always-on-social-studio"],
    icon: Film,
  },
  {
    slug: "google-ads-management",
    part: "intelligence",
    section: "Recurring Marketing & Content",
    title: "Google Ads Management",
    summary: "Search, Shopping, and Performance Max campaigns managed to ROAS.",
    description: "Ongoing Google Ads management: campaign build, keyword and negative-keyword grooming, bid management, conversion tracking, and a monthly performance report. Ad spend billed directly to you.",
    price: { type: "monthly", amount: 250 },
    pathwayTags: ["sovereign"],
    bundles: ["paid-ads-ignition"],
    icon: Target,
    clientPaysDirect: "Ad spend paid directly to Google.",
  },
  {
    slug: "meta-ads-management",
    part: "intelligence",
    section: "Recurring Marketing & Content",
    title: "Meta (Facebook + Instagram) Ads Management",
    summary: "Prospecting and retargeting campaigns across Facebook and Instagram.",
    description: "Meta Ads management: audience builds, creative briefing, prospecting and retargeting campaigns, pixel/CAPI setup, and monthly performance review. Ad spend billed directly to you.",
    price: { type: "monthly", amount: 250 },
    pathwayTags: ["sovereign"],
    bundles: ["paid-ads-ignition"],
    icon: Users,
    clientPaysDirect: "Ad spend paid directly to Meta.",
  },
  {
    slug: "amazon-ppc-management",
    part: "intelligence",
    section: "Recurring Marketing & Content",
    title: "Amazon PPC Management",
    summary: "Sponsored Products, Brands, and Display managed against ACoS targets.",
    description: "Ongoing Amazon PPC: Sponsored Products, Sponsored Brands, and Sponsored Display campaigns built and tuned to your ACoS target, with weekly bid/keyword grooming and a monthly report.",
    price: { type: "monthly", amount: 300 },
    pathwayTags: ["sovereign"],
    bundles: ["amazon-growth-engine"],
    icon: ShoppingBag,
    clientPaysDirect: "Ad spend paid directly to Amazon.",
  },
  {
    slug: "seo-content-engine",
    part: "intelligence",
    section: "Recurring Marketing & Content",
    title: "SEO Content Engine",
    summary: "4 long-form articles/month plus on-page SEO and internal linking.",
    description: "Monthly SEO program: keyword research, 4 long-form articles, on-page optimization, and internal linking across your site to compound organic traffic.",
    price: { type: "monthly", amount: 180 },
    pathwayTags: ["sovereign"],
    bundles: [],
    icon: FileSearch,
  },
  {
    slug: "klaviyo-retention-flows",
    part: "intelligence",
    section: "Intelligence & Growth",
    title: "Klaviyo Retention Flows Setup",
    summary: "Welcome, abandoned cart, post-purchase, and winback flows wired into Shopify.",
    description: "Klaviyo account setup plus 4 core lifecycle flows \u2014 welcome series, abandoned cart, post-purchase, and winback \u2014 wired into Shopify with branded templates and segmentation.",
    price: { type: "flat", amount: 450, note: "Setup" },
    pathwayTags: ["sovereign"],
    bundles: ["paid-ads-ignition"],
    icon: Mail,
  },
  {
    slug: "marketplace-listing-optimization",
    part: "intelligence",
    section: "Recurring Marketing & Content",
    title: "Marketplace Listing Optimization",
    summary: "Ongoing A/B tests on titles, images, and copy across your top SKUs.",
    description: "Monthly listing optimization: A/B tests on titles, hero images, bullets, and A+ blocks for your top SKUs, plus review monitoring and response support.",
    price: { type: "monthly", amount: 200 },
    pathwayTags: ["sovereign"],
    bundles: ["amazon-growth-engine"],
    icon: TrendingUp,
  },
  {
    slug: "ugc-creator-sourcing",
    part: "intelligence",
    section: "Recurring Marketing & Content",
    title: "UGC Creator Sourcing (US)",
    summary: "Source and brief 5 US-based creators for authentic product content.",
    description: "We source 5 vetted US-based UGC creators in your niche, handle briefing and contracting, and deliver creator videos ready for ads and organic. Creator fees pass through to you at cost.",
    price: { type: "admin", amount: 120 },
    pathwayTags: ["sovereign"],
    bundles: [],
    icon: Users,
    clientPaysDirect: "Creator fees billed directly to you at cost.",
  },
  {
    slug: "review-management-consulting",
    part: "intelligence",
    section: "Recurring Marketing & Content",
    title: "Review Management & Consulting",
    summary: "Compliant Request-a-Review automation, response drafting, and monthly sentiment reporting.",
    description: "Pure white-hat review program: automated Amazon \"Request a Review\" sends on shipped orders, daily negative-review monitoring with drafted public responses, monthly sentiment reporting, and escalation on policy-violating reviews. No tester networks, no incentivized reviews, no terms-of-service grey areas.",
    price: { type: "monthly", amount: 80 },
    pathwayTags: ["sovereign"],
    bundles: [],
    icon: Star,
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
    investment: 349,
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
    tagline: "Seller-of-record fast-track \u2014 launch on any US marketplace without your own LLC.",
    profile: "Manufacturers who want immediate US retail volume without spending 8+ months on a US LLC, EIN, banking, and trademark. We act as seller of record across the platforms you choose (Walmart, Amazon, eBay, Etsy, TikTok Shop, Faire and others). Two licensing routes: Dignitas\u2122-branded (logo permanently affixed to each unit) or generic/unbranded for commodity SKUs.",
    deliverables: [
      "Dignitas\u2122 Brand Licensing & Liability Firewall (branded route) \u2014 or unbranded seller-of-record agreement (generic route)",
      "First 5 GS1 GTIN allocations included",
      "Cross-Border Payment & Routing integration (setup)",
      "Marketplace listing creation for your first 5 SKUs (branded or generic)",
      "Platform setup line items added per platform you select",
    ],
    investment: 799,
    investmentNote: "Includes 5 GTINs and 5 SKU listings. Per-platform setup fees added on top (see Platforms step). A 1.5\u20132.5% technical routing fee applies on sales. Branded route requires the Dignitas\u2122 logo to be permanently affixed to each unit.",
    headline: "Skip the LLC. Launch on the US marketplaces you choose \u2014 we're the seller of record.",
    pitch: "Getting approved on Walmart, Amazon Brand Registry, or TikTok Shop is hard and a USPTO trademark takes 8+ months. We provide the operational bypass on any platform you want to be on: list under our pre-approved Dignitas\u2122 trademark (logo permanently affixed), or list generic/commodity SKUs under our seller accounts with no branding applied. We've taken clients live on Walmart, Amazon, eBay, Etsy, TikTok Shop and verticals like Faire \u2014 even niche programs like WeddingPro for services. We have the relationships; you skip the wait.",
    proofPoint: "Over 80% of international Walmart applicants are rejected. We're already approved on the platforms most exporters can't get into.",
    ctaLabel: "Pick your platforms",
    image: usWarehouseImg,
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
      "GS1 prefix setup with first 5 GTINs included",
      "Marketplace/storefront listing creation for your first 10 SKUs",
    ],
    investment: 999,
    investmentNote: "Includes 5 GTINs and 10 SKU listings. Additional GTINs at GS1 rates; additional SKU listings at $15 each. Client pays direct infrastructure fees. 0% Equity.",
    headline: "Own your US brand. Minimize your capital risk.",
    pitch: "Test your flagship products directly to the US consumer before committing tens of thousands of dollars to massive inventory runs. You own the LLC, the domain, and the brand equity — we provide the technical administration.",
    proofPoint: "Sovereign Clean Hands model: every asset is yours, every infrastructure invoice is billed directly to you. JITTS takes 0% equity.",
    ctaLabel: "Build your sovereign US brand",
    image: usWarehouseImg,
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
      "GS1 prefix setup with first 5 GTINs included",
      "Marketplace listing creation for your first 25 SKUs across Amazon + Walmart",
      "Reverse-logistics 3PL setup",
      "Multi-channel software integration",
    ],
    investment: 1599,
    investmentNote: "Includes 5 GTINs and 25 SKU listings. Additional GTINs at GS1 rates; additional SKU listings at $15 each. 0% Equity. Direct infrastructure fees billed to you.",
    headline: "Dominate Shopify, Amazon, and Walmart simultaneously.",
    pitch: "For established factories with proven catalogs ready to capture maximum US market share. Managing inventory across three massive platforms requires flawless technical integration and strict corporate compliance — we administer the whole stack.",
    proofPoint: "Triple-platform approval, marketplace brand registry enrollment, and instant multi-channel inventory sync to prevent overselling.",
    ctaLabel: "Scale your export empire",
    image: usWarehouseImg,
  },
  // ---------- New Foundation marketing bundles ----------
  {
    slug: "expo-domination-kit",
    tier: "essentials",
    pathway: "foundation",
    number: 4,
    name: "Expo Domination Kit",
    tagline: "Walk into ISPO, Medica, or Canton with a complete buyer-facing kit.",
    profile: "Factories about to attend a major international expo and needing a polished, end-to-end presentation \u2014 sourcing profile, catalog, showcase site, and tap-to-share cards.",
    deliverables: [
      "Alibaba / TradeKey profile optimization",
      "Digital catalog and pitch deck",
      "5-page Factory Showcase Website",
      "NFC setup + 5 programmed NFC smart cards",
      "Brand Identity Kit",
      "WhatsApp Business catalog",
      "Factory walkthrough video (3\u20135 min)",
      "60\u201390s expo promo sizzle reel",
    ],
    investment: 799,
    investmentNote: "Hardware (NFC cards) and 3rd-party fees included where listed.",
    headline: "Show up to your expo with a complete digital booth in hand.",
    pitch: "Buyers decide in 90 seconds whether you look like a real exporter. This bundle packages everything that matters at the booth and in the follow-up email thread.",
    ctaLabel: "Get expo-ready",
    image: expoBoothImg,
  },
  {
    slug: "eu-compliance-launchpad",
    tier: "essentials",
    pathway: "foundation",
    number: 5,
    name: "EU Compliance Launchpad",
    tagline: "ESPR-ready DPP + tagged SKUs + product liability \u2014 cleared to ship to the EU.",
    profile: "Factories preparing apparel, leather, or textile shipments for the EU and needing to clear the new ESPR/DPP requirements before customs starts blocking goods.",
    deliverables: [
      "DPP supply chain mapping and digital ledger",
      "100 tagged SKUs with NFC/QR hardware and programming",
      "Product liability insurance navigation",
    ],
    investment: 449,
    investmentNote: "Includes hardware for 100 tagged SKUs. Insurance premium billed by carrier.",
    headline: "Clear EU customs once, then keep shipping.",
    pitch: "ESPR enforcement is here. Without a Digital Product Passport on every SKU, your container gets held. This bundle gets the paperwork, the tags, and the liability cover in one pass.",
    ctaLabel: "Get EU-cleared",
    image: euCustomsImg,
  },
  {
    slug: "always-on-social-studio",
    tier: "growth",
    pathway: "foundation",
    number: 6,
    name: "Always-On Social Studio",
    tagline: "Brand identity + content engine running every month.",
    profile: "Factories or brands that need consistent on-brand social presence without hiring an in-house creative team.",
    deliverables: [
      "Brand Identity Kit (logo, colors, type)",
      "Social Media Foundation across FB, IG, LinkedIn",
      "Studio product photo shoot for 10 SKUs",
      "Short-form video pack (3 vertical videos each) for 3 SKUs",
      "Launch month of Social Content Pro \u2014 16 posts + 4 reels drafted, scheduled, and published across 3 platforms",
    ],
    investment: 649,
    investmentNote: "Launch month of active content management is included in the setup price. Continuing past launch is $300/mo, opt-in, cancel anytime.",
    headline: "Stop ghosting your followers between expos.",
    pitch: "Buyers vet you on Instagram before they reply to your email. This bundle stands up the brand, captures the imagery, and keeps the content calendar full \u2014 every month.",
    ctaLabel: "Turn on the content engine",
    monthlyAfter: 300,
    image: socialStudioImg,
  },
  {
    slug: "paid-ads-ignition",
    tier: "growth",
    pathway: "sovereign",
    number: 7,
    name: "Paid Ads Ignition",
    tagline: "Google + Meta campaigns wired up with Klaviyo retention behind them.",
    profile: "Sovereign US storefronts ready to spend on ads and capture the traffic into a retention flow instead of leaking it.",
    deliverables: [
      'Negative-CAC Google Ads infrastructure (the $500 New Advertiser Match play)',
      "Klaviyo retention flows (welcome, cart, post-purchase, winback)",
      "Launch month of Google Ads \u2014 campaigns built, launched, and optimized",
      "Launch month of Meta (Facebook + Instagram) Ads \u2014 campaigns built, launched, and optimized",
    ],
    investment: 649,
    investmentNote: "Launch month of active campaign management is included. Continuing is $250/mo per channel, opt-in. Ad spend billed directly to Google and Meta.",
    headline: "Spend your first ad dollar with a retention flow already waiting for it.",
    pitch: "Most factories burn their first $2k in ads with no email capture, no retargeting, and no follow-up. This bundle wires the ignition stack so paid traffic compounds instead of evaporating.",
    ctaLabel: "Ignite paid traffic",
    monthlyAfter: 240,
    image: paidAdsImg,
  },
  {
    slug: "amazon-growth-engine",
    tier: "growth",
    pathway: "sovereign",
    number: 8,
    name: "Amazon Growth Engine",
    tagline: "A+ content + PPC + listing optimization on your top SKUs.",
    profile: "Sovereign sellers already live on Amazon who need to move from \"listed\" to \"ranking\" without building an in-house ops team.",
    deliverables: [
      "Amazon A+ Content design for 3 products",
      "Marketplace listing creation for 10 SKUs",
      "Short-form video pack (3 vertical videos each) for 3 SKUs",
      "Launch month of Amazon PPC \u2014 account structured, campaigns launched and tuned",
      "Launch month of Marketplace Listing Optimization",
    ],
    investment: 649,
    investmentNote: "Launch month of active PPC + listing management is included. Continuing is $300/mo PPC and $200/mo listing optimization, each opt-in. Ad spend billed directly to Amazon.",
    headline: "Turn listings into rankings.",
    pitch: "Amazon rewards velocity, content, and conversion. This bundle builds the A+ pages, runs the PPC, and keeps optimizing the listings until your top SKUs climb the page.",
    ctaLabel: "Grow on Amazon",
    monthlyAfter: 230,
  },
  {
    slug: "us-market-intelligence",
    tier: "growth",
    pathway: "sovereign",
    number: 9,
    name: "US Market Intelligence Pack",
    tagline: "Know which products to build before you build them.",
    profile: "Factories deciding what to manufacture next for the US market and needing real margin and demand data first.",
    deliverables: [
      "US Competitor & Margin Blueprint",
      "Product Expansion Matrix",
    ],
    investment: 549,
    investmentNote: "One-time research engagement.",
    headline: "Stop guessing which SKUs to ship.",
    pitch: "Modeled WFS and FBA margins, plus scraped US search demand, so your next production run goes into a real Blue Ocean instead of a price war.",
    ctaLabel: "Run the numbers",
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
    bundleSlugs: ["trust-foundation", "expo-domination-kit", "eu-compliance-launchpad", "always-on-social-studio"],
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
    bundleSlugs: ["lean-brand-tester", "omnichannel-empire", "paid-ads-ignition", "amazon-growth-engine", "us-market-intelligence"],
  },
  {
    slug: "dignitas",
    number: 2,
    name: "The Dignitas Fast-Track (Branded or Generic)",
    tagline: "Immediate US retail volume \u2014 list under our Dignitas\u2122 trademark, or generic on Walmart.",
    whoItsFor: "Factories that want US retail revenue now without building a brand, registering a US entity, or learning marketplace operations. Two routes: Dignitas\u2122-branded (we license you our trademark; you permanently affix the logo to each unit) or generic/unbranded (commodity SKUs listed on Walmart under our seller account with no branding applied).",
    whatYouGet: [
      "Branded route: license + permanent logo affixation on our pre-approved Dignitas\u2122 US trademark",
      "Generic route: commodity listings on Walmart under our seller account \u2014 no branding required on your product",
      "A liability firewall agreement protecting both sides",
      "GS1 GTIN allocation and cross-border payment routing",
      "Listings on Walmart (WFS) and other US channels",
    ],
    notes: [
      "A 1.5%\u20132.5% technical routing fee applies on sales.",
      "Branded route requires the Dignitas\u2122 logo to be permanently affixed to each unit (woven label, heat transfer, engraving, or molded mark).",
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

// Per-bundle quantities for services priced perUnit / monthly / with extras.
// Used by bundleSavings() to compute realistic à la carte sums.
type BundleExtras = Record<string, { qty?: number; monthMonths?: number; extraImages?: number }>;

const BUNDLE_EXTRAS: Record<string, BundleExtras> = {
  "trust-foundation": {
    "nfc-smart-cards": { qty: 2 }, // 2 cards * $8 = $16 added on top of $75 setup
  },
  "expo-domination-kit": {
    "nfc-smart-cards": { qty: 5 }, // 5 cards * $8 = $40 on top of $75 setup
  },
  "eu-compliance-launchpad": {
    "qr-nfc-tag-integration": { qty: 100 }, // 100 tagged SKUs at $1
  },
  "always-on-social-studio": {
    "product-photo-shoot": { qty: 10 }, // $80 setup + 10 * $2
    "product-video-pack": { qty: 3 },  // 3 * $25
    "social-content-pro": { monthMonths: 1 }, // launch month is real setup work, valued at 1mo
  },
  "paid-ads-ignition": {
    "google-ads-management": { monthMonths: 1 }, // launch month of active mgmt
    "meta-ads-management": { monthMonths: 1 },   // launch month of active mgmt
  },
  "amazon-growth-engine": {
    "amazon-aplus-content": { qty: 3 },
    "dignitas-listing-creation": { qty: 10 },
    "product-video-pack": { qty: 3 },
    "amazon-ppc-management": { monthMonths: 1 },          // launch month included
    "marketplace-listing-optimization": { monthMonths: 1 }, // launch month included
  },
  "dignitas-fast-track": {
    "dignitas-listing-creation": { qty: 5 },
  },
  "lean-brand-tester": {
    "dignitas-listing-creation": { qty: 10 },
  },
  "omnichannel-empire": {
    "dignitas-listing-creation": { qty: 25 },
  },
};

export type BundleSavings = {
  listPrice: number;
  savings: number;
  percent: number; // displayed percent, clamped to 50
  monthlyAfter: number | null;
};

export function bundleSavings(slug: string): BundleSavings | null {
  const bundle = getBundle(slug);
  if (!bundle) return null;
  const composed = servicesByBundle(slug);
  if (composed.length === 0) return null;
  const extras = BUNDLE_EXTRAS[slug] ?? {};
  let listPrice = 0;
  let monthlyAfter = 0;
  for (const s of composed) {
    const ex = extras[s.slug] ?? {};
    if (s.price.type === "perUnit") {
      const qty = ex.qty ?? 1;
      listPrice += s.price.amount * qty;
    } else if (s.price.type === "monthly") {
      const months = ex.monthMonths ?? 1;
      listPrice += s.price.amount * months;
      monthlyAfter += s.price.amount;
    } else if (s.slug === "nfc-smart-cards") {
      listPrice += s.price.amount + 8 * (ex.qty ?? 0);
    } else if (s.slug === "product-photography-direction") {
      listPrice += s.price.amount + 0.75 * (ex.extraImages ?? 0);
    } else if (s.slug === "product-photo-shoot") {
      listPrice += s.price.amount + 2 * (ex.qty ?? 0);
    } else {
      listPrice += s.price.amount;
    }
  }
  if (bundle.monthlyAfter != null) monthlyAfter = bundle.monthlyAfter;
  const savings = Math.max(0, Math.round(listPrice - bundle.investment));
  const rawPercent = listPrice > 0 ? (savings / listPrice) * 100 : 0;
  const percent = Math.min(50, Math.round(rawPercent));
  return {
    listPrice: Math.round(listPrice),
    savings,
    percent,
    monthlyAfter: monthlyAfter > 0 ? monthlyAfter : null,
  };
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
    case "monthly": return `${amt} / month`;
  }
}

// ---------- Flexible payment plans ----------
export type PaymentPlan = {
  months: number;
  perMonth: number;
  feePercent: number;
  total: number;
  label: string;
};

export function paymentPlans(investment: number): PaymentPlan[] {
  const plans: PaymentPlan[] = [
    { months: 1, perMonth: investment, feePercent: 0, total: investment, label: "Pay in full" },
  ];
  if (investment >= 300) {
    plans.push({ months: 3, perMonth: Math.ceil(investment / 3), feePercent: 0, total: investment, label: "3-month split" });
  }
  if (investment >= 800) {
    plans.push({ months: 6, perMonth: Math.ceil(investment / 6), feePercent: 0, total: investment, label: "6-month split" });
  }
  if (investment >= 1500) {
    const total = Math.round(investment * 1.05);
    plans.push({ months: 12, perMonth: Math.ceil(total / 12), feePercent: 5, total, label: "12-month split" });
  }
  return plans;
}

// ---------- Find Your Fit: needs-checklist quiz ----------
// ---------- Find Your Fit: slot-based wizard ----------
// Mirrors the real bundle architecture: Foundation (0-2) → US Route (0-1, mutually
// exclusive) → Add-ons (any) → Orphan services (any). Bundles are the unit of
// recommendation; orphan services cover the few items that don't live in a bundle.

export type QuizSlotId = "foundation" | "route" | "addons" | "orphans";

export type QuizOption = {
  id: string;
  bundleSlug?: string;
  serviceSlug?: string;
  label: string;
  description: string;
  // Soft affinity hint shown only when none of the user's other picks satisfy it.
  affinity?: string;
  affinitySatisfiedBy?: string[];
};

export type QuizSlot = {
  id: QuizSlotId;
  title: string;
  blurb: string;
  kind: "radio" | "checkbox";
  skipLabel?: string; // radio only — value for "none of these"
  options: QuizOption[];
};

export const QUIZ_SLOTS: Record<QuizSlotId, QuizSlot> = {
  foundation: {
    id: "foundation",
    title: "Foundation",
    blurb: "Look credible to buyers and arrive at expos with a polished kit. Pick either, both, or neither.",
    kind: "checkbox",
    options: [
      {
        id: "trust-foundation",
        bundleSlug: "trust-foundation",
        label: "Look credible to international buyers",
        description: "Google Maps verification, professional .com inbox, 1-page mobile site, social profiles, NFC business cards.",
      },
      {
        id: "expo-domination-kit",
        bundleSlug: "expo-domination-kit",
        label: "Walk into an expo with a complete kit",
        description: "Sourcing profile, catalog, 5-page showcase site, brand kit, NFC cards, factory walkthrough video, sizzle reel — for ISPO, Medica, Canton.",
      },
    ],
  },
  route: {
    id: "route",
    title: "US go-to-market",
    blurb: "How you'll sell into the US. These are competing strategies — pick one.",
    kind: "radio",
    skipLabel: "Not selling to the US yet",
    options: [
      {
        id: "dignitas-fast-track",
        bundleSlug: "dignitas-fast-track",
        label: "Fastest path — no US LLC needed",
        description: "We list under our Dignitas\u2122 trademark (logo permanently affixed) or as generic SKUs on our seller account. You skip 8+ months of legal setup.",
      },
      {
        id: "lean-brand-tester",
        bundleSlug: "lean-brand-tester",
        label: "Own my US brand, test on Shopify first",
        description: "Full Clean Hands stack (LLC, EIN, banking, Shopify, USPTO). You own every asset. 0% equity to us.",
      },
      {
        id: "omnichannel-empire",
        bundleSlug: "omnichannel-empire",
        label: "Own my US brand on Shopify + Amazon + Walmart",
        description: "Everything in Lean Brand Tester plus marketplace approvals, brand registry, multichannel inventory sync, US returns 3PL.",
      },
    ],
  },
  addons: {
    id: "addons",
    title: "Add-ons",
    blurb: "These stack with anything above. Pick whatever applies.",
    kind: "checkbox",
    options: [
      {
        id: "eu-compliance-launchpad",
        bundleSlug: "eu-compliance-launchpad",
        label: "Clear EU customs (ESPR / Digital Product Passport)",
        description: "DPP mapping, NFC/QR tags on every SKU, product-liability cover.",
      },
      {
        id: "always-on-social-studio",
        bundleSlug: "always-on-social-studio",
        label: "Always-on social content",
        description: "Brand kit, product photo shoot, video pack, plus a monthly content engine across IG / FB / LinkedIn.",
      },
      {
        id: "us-market-intelligence",
        bundleSlug: "us-market-intelligence",
        label: "Know what to manufacture next",
        description: "Modeled WFS/FBA margins plus US demand research before you commit factory capacity.",
      },
      {
        id: "paid-ads-ignition",
        bundleSlug: "paid-ads-ignition",
        label: "Run paid ads (Google + Meta)",
        description: "Ad infrastructure wired to Klaviyo retention flows before the first dollar lands.",
        affinity: "Most useful when there's a destination to send traffic to — a Shopify store, a landing page, or your Amazon/Walmart listings.",
        affinitySatisfiedBy: ["lean-brand-tester", "omnichannel-empire", "dignitas-fast-track", "trust-foundation", "expo-domination-kit"],
      },
      {
        id: "amazon-growth-engine",
        bundleSlug: "amazon-growth-engine",
        label: "Grow on Amazon (A+ content, PPC, optimization)",
        description: "Turn listings into rankings on your top SKUs.",
        affinity: "Most useful when there's an Amazon listing to work on — your own via Omnichannel, or ours via Dignitas Fast-Track.",
        affinitySatisfiedBy: ["omnichannel-empire", "dignitas-fast-track"],
      },
    ],
  },
  orphans: {
    id: "orphans",
    title: "Anything else?",
    blurb: "A few one-off services that don't live in a bundle. Skip if nothing applies.",
    kind: "checkbox",
    options: [
      {
        id: "legacy-asset-audit-rescue",
        serviceSlug: "legacy-asset-audit-rescue",
        label: "Recover lost domains, hosting, or social accounts",
        description: "Track down old assets left behind by former employees or vendors.",
      },
      {
        id: "legacy-website-modernization",
        serviceSlug: "legacy-website-modernization",
        label: "Modernize an existing outdated website",
        description: "Port your legacy site onto a fast, mobile-responsive framework.",
      },
      {
        id: "b2b-size-run-matrix",
        serviceSlug: "b2b-size-run-matrix",
        label: "B2B size-run matrix portal (Shopify Wholesale)",
        description: "Grid-view portals so US buyers can order full size runs across colorways at once.",
      },
    ],
  },
};

export type StackInput = {
  foundationIds: string[]; // bundle slugs (0-2)
  routeId: string;          // bundle slug or "" for none
  addonIds: string[];       // bundle slugs
  orphanIds: string[];      // service slugs
};

export type StackResult = {
  bundles: Bundle[];        // in display order: foundation → route → add-ons
  orphanServices: Service[];
  totalUpfront: number;
  monthlyAfter: number;
};

export function buildStack({ foundationIds, routeId, addonIds, orphanIds }: StackInput): StackResult {
  const orderedSlugs = [...foundationIds, ...(routeId ? [routeId] : []), ...addonIds];
  const bundles = orderedSlugs.map((s) => getBundle(s)).filter((b): b is Bundle => !!b);
  const orphanServices = orphanIds.map((s) => getService(s)).filter((s): s is Service => !!s);
  const totalUpfront =
    bundles.reduce((sum, b) => sum + b.investment, 0) +
    orphanServices.reduce((sum, s) => sum + s.price.amount, 0);
  const monthlyAfter = bundles.reduce((sum, b) => sum + (b.monthlyAfter ?? 0), 0);
  return { bundles, orphanServices, totalUpfront, monthlyAfter };
}

// ============================================================
// Proposal builder v2: situation-first quiz, platform-aware,
// labor + pass-through split, volume discount, opt-in retainers.
// ============================================================

export type Situation = {
  id: string;
  label: string;
  description: string;
  primaryBundle: string;             // recommended bundle slug
  suggestedAddons: string[];         // bundle slugs to pre-flag
  suggestedPlatforms: string[];      // platform ids to pre-check
};

export const SITUATIONS: Situation[] = [
  {
    id: "credibility",
    label: "I look unprofessional to international buyers",
    description: "Your factory has no real online presence — buyers can't find or verify you.",
    primaryBundle: "trust-foundation",
    suggestedAddons: ["always-on-social-studio"],
    suggestedPlatforms: [],
  },
  {
    id: "expo",
    label: "I'm about to attend an international expo",
    description: "ISPO, Medica, Canton Fair, MAGIC — you need to walk in with a polished kit.",
    primaryBundle: "expo-domination-kit",
    suggestedAddons: ["trust-foundation"],
    suggestedPlatforms: ["alibaba-gold"],
  },
  {
    id: "eu-customs",
    label: "My goods are getting blocked at EU customs",
    description: "ESPR / Digital Product Passport enforcement is hitting your shipments.",
    primaryBundle: "eu-compliance-launchpad",
    suggestedAddons: [],
    suggestedPlatforms: [],
  },
  {
    id: "us-now",
    label: "I want US revenue fast \u2014 don't want to set up an LLC",
    description: "Skip the trademark and entity setup. Sell under our seller-of-record.",
    primaryBundle: "dignitas-fast-track",
    suggestedAddons: ["us-market-intelligence"],
    suggestedPlatforms: ["walmart", "amazon"],
  },
  {
    id: "own-brand",
    label: "I want to build my own US brand",
    description: "Your own LLC, EIN, trademark, and storefront. You own everything.",
    primaryBundle: "lean-brand-tester",
    suggestedAddons: ["paid-ads-ignition"],
    suggestedPlatforms: ["shopify"],
  },
  {
    id: "already-selling",
    label: "I'm already selling \u2014 I need growth",
    description: "You have listings live. You need rankings, ads, content, and retention.",
    primaryBundle: "amazon-growth-engine",
    suggestedAddons: ["always-on-social-studio", "paid-ads-ignition"],
    suggestedPlatforms: ["amazon", "shopify"],
  },
];

export type BudgetTier = {
  id: string;
  label: string;
  oneTimeMin: number;
  oneTimeMax: number;
  blurb: string;
};

export const BUDGET_TIERS: BudgetTier[] = [
  { id: "starter",   label: "Under $500",      oneTimeMin: 0,    oneTimeMax: 500,   blurb: "One focused bundle, no growth retainers." },
  { id: "small",     label: "$500 \u2013 $1,500", oneTimeMin: 500,  oneTimeMax: 1500,  blurb: "One bundle plus one platform, room for a small add-on." },
  { id: "mid",       label: "$1,500 \u2013 $3,500", oneTimeMin: 1500, oneTimeMax: 3500, blurb: "Multi-platform launch with one growth bundle layered in." },
  { id: "large",     label: "$3,500+",         oneTimeMin: 3500, oneTimeMax: Infinity, blurb: "Full stack \u2014 enterprise pricing, biggest volume discount." },
];

export type Platform = {
  id: string;
  label: string;
  category: "marketplace" | "d2c" | "b2b" | "social-commerce" | "vertical";
  laborFee: number;
  passThroughFee: number;           // annual or one-time, in USD
  passThroughLabel: string;         // "" if none
  passThroughNote: string;          // empty allowed
  growthBundleSlug?: string;        // the bundle/program we recommend for this platform
  growthRetainers?: { serviceSlug: string; label: string; monthly: number }[];
  blurb: string;
};

export const PLATFORMS: Platform[] = [
  {
    id: "amazon",
    label: "Amazon US (Seller Central)",
    category: "marketplace",
    laborFee: 499,
    passThroughFee: 0,
    passThroughLabel: "",
    passThroughNote: "Amazon's $39.99/mo Pro Seller plan is billed by Amazon directly. Brand Registry requires a registered trademark \u2014 USPTO filing add-on available.",
    growthBundleSlug: "amazon-growth-engine",
    growthRetainers: [
      { serviceSlug: "amazon-ppc-management", label: "Amazon PPC management", monthly: 300 },
      { serviceSlug: "marketplace-listing-optimization", label: "Listing optimization", monthly: 200 },
    ],
    blurb: "Largest US marketplace. Seller-of-record route available if you don't have a US LLC.",
  },
  {
    id: "walmart",
    label: "Walmart Marketplace (WFS)",
    category: "marketplace",
    laborFee: 399,
    passThroughFee: 0,
    passThroughLabel: "",
    passThroughNote: "Walmart takes commission per order. Dignitas seller-of-record route bypasses their 80%+ rejection rate on international applicants.",
    growthRetainers: [
      { serviceSlug: "marketplace-listing-optimization", label: "Walmart listing management", monthly: 200 },
    ],
    blurb: "US retail traffic at lower CPC than Amazon. Notoriously hard to get approved \u2014 we have the seat.",
  },
  {
    id: "shopify",
    label: "Shopify (your own D2C store)",
    category: "d2c",
    laborFee: 449,
    passThroughFee: 0,
    passThroughLabel: "Shopify subscription billed by Shopify",
    passThroughNote: "Shopify Basic is $39/mo, billed by Shopify directly to you.",
    growthBundleSlug: "paid-ads-ignition",
    growthRetainers: [
      { serviceSlug: "google-ads-management", label: "Google Ads management", monthly: 250 },
      { serviceSlug: "meta-ads-management", label: "Meta (FB+IG) Ads management", monthly: 250 },
    ],
    blurb: "Own your storefront, own your customer data. Pairs with Klaviyo + paid ads.",
  },
  {
    id: "ebay",
    label: "eBay",
    category: "marketplace",
    laborFee: 249,
    passThroughFee: 0,
    passThroughLabel: "",
    passThroughNote: "Store subscription optional, billed by eBay. Final-value fees per sale.",
    growthRetainers: [
      { serviceSlug: "marketplace-listing-optimization", label: "Promoted Listings management", monthly: 200 },
    ],
    blurb: "Underrated channel for refurb, factory-direct, and sport-goods categories.",
  },
  {
    id: "etsy",
    label: "Etsy",
    category: "marketplace",
    laborFee: 199,
    passThroughFee: 0,
    passThroughLabel: "Listing fees billed by Etsy",
    passThroughNote: "Roughly $0.20 per listing plus transaction fees, billed by Etsy.",
    growthRetainers: [
      { serviceSlug: "marketplace-listing-optimization", label: "Etsy Ads management", monthly: 180 },
    ],
    blurb: "Handmade and small-batch categories \u2014 leather goods, textiles, accessories.",
  },
  {
    id: "tiktok-shop",
    label: "TikTok Shop US",
    category: "social-commerce",
    laborFee: 349,
    passThroughFee: 0,
    passThroughLabel: "",
    passThroughNote: "Requires US LLC + EIN. If you don't have one, Clean Hands stack is needed first.",
    growthRetainers: [
      { serviceSlug: "social-content-pro", label: "TikTok creator content + ads", monthly: 300 },
    ],
    blurb: "Fastest-growing social-commerce channel in the US. Video-first.",
  },
  {
    id: "faire",
    label: "Faire (B2B wholesale)",
    category: "b2b",
    laborFee: 299,
    passThroughFee: 0,
    passThroughLabel: "",
    passThroughNote: "Faire takes commission per first-order and on reorders, billed by Faire.",
    growthRetainers: [
      { serviceSlug: "marketplace-listing-optimization", label: "Faire merchandising", monthly: 180 },
    ],
    blurb: "Reach 700k+ US independent retailers without an outside sales team.",
  },
  {
    id: "alibaba-gold",
    label: "Alibaba Gold Supplier",
    category: "b2b",
    laborFee: 499,
    passThroughFee: 1999,
    passThroughLabel: "Alibaba Gold Supplier membership (year 1)",
    passThroughNote: "Basic Gold Supplier tier is $1,999/yr billed by Alibaba. Renewal year 2+ is the same, paid directly to Alibaba.",
    growthRetainers: [
      { serviceSlug: "marketplace-listing-optimization", label: "Alibaba RFQ + keyword ads", monthly: 250 },
    ],
    blurb: "Required if you want serious B2B inbound from Alibaba. Verification + showcase setup included.",
  },
  {
    id: "alibaba-verified",
    label: "Alibaba Verified Supplier (upgrade)",
    category: "b2b",
    laborFee: 799,
    passThroughFee: 5999,
    passThroughLabel: "Alibaba Verified tier + third-party audit",
    passThroughNote: "Verified tier (with onsite audit by SGS/TUV) is roughly $5,999/yr billed by Alibaba. Strong trust signal for serious importers.",
    growthRetainers: [
      { serviceSlug: "marketplace-listing-optimization", label: "Alibaba RFQ + keyword ads", monthly: 250 },
    ],
    blurb: "Top-tier Alibaba badge \u2014 only worth it if Alibaba is a primary channel and budget is large.",
  },
];

export function getPlatform(id: string) {
  return PLATFORMS.find((p) => p.id === id);
}

// Volume discount tiers \u2014 applied to one-time LABOR subtotal only.
// Pass-throughs and recurring retainers are excluded.
export const VOLUME_DISCOUNT_TIERS: { min: number; pct: number; label: string }[] = [
  { min: 0,    pct: 0,  label: "" },
  { min: 1000, pct: 5,  label: "5% off at $1,000+" },
  { min: 2000, pct: 8,  label: "8% off at $2,000+" },
  { min: 3500, pct: 12, label: "12% off at $3,500+" },
  { min: 6000, pct: 15, label: "15% off at $6,000+" },
];

export function volumeTierFor(laborSubtotal: number) {
  let active = VOLUME_DISCOUNT_TIERS[0];
  for (const t of VOLUME_DISCOUNT_TIERS) {
    if (laborSubtotal >= t.min) active = t;
  }
  const next = VOLUME_DISCOUNT_TIERS.find((t) => t.min > laborSubtotal);
  return { active, next };
}

// ---------- Proposal v2 ----------

export type ProposalLineItem = {
  kind: "bundle" | "platform-labor" | "platform-passthrough" | "service" | "recurring";
  slug: string;
  label: string;
  sublabel?: string;
  amount: number;
  monthly?: number;
  passThrough?: boolean;
};

export type ProposalInput = {
  situationId?: string;
  budgetId?: string;
  primaryBundleSlug?: string;
  addonBundleSlugs: string[];
  platformIds: string[];
  customPlatform?: string;
  recurringSlugs: string[]; // service slugs of opt-in retainers
};

export type ProposalResult = {
  labor: ProposalLineItem[];
  passThrough: ProposalLineItem[];
  recurring: ProposalLineItem[];
  laborSubtotal: number;
  volumeDiscountPct: number;
  volumeDiscountAmt: number;
  passThroughSubtotal: number;
  oneTimeTotal: number;
  monthlyTotal: number;
  yearOneTotal: number; // oneTime + 11 * monthly (launch month is in setup)
  nextTier?: { min: number; pct: number; label: string };
  amountToNextTier?: number;
};

export function buildProposal(input: ProposalInput): ProposalResult {
  const labor: ProposalLineItem[] = [];
  const passThrough: ProposalLineItem[] = [];
  const recurring: ProposalLineItem[] = [];

  // Primary + add-on bundles
  const bundleSlugs = [
    ...(input.primaryBundleSlug ? [input.primaryBundleSlug] : []),
    ...input.addonBundleSlugs.filter((s) => s !== input.primaryBundleSlug),
  ];
  for (const slug of bundleSlugs) {
    const b = getBundle(slug);
    if (!b) continue;
    labor.push({
      kind: "bundle",
      slug: b.slug,
      label: b.name,
      sublabel: b.monthlyAfter ? "Launch month of active management included" : undefined,
      amount: b.investment,
    });
  }

  // Platforms
  for (const pid of input.platformIds) {
    const p = getPlatform(pid);
    if (!p) continue;
    labor.push({
      kind: "platform-labor",
      slug: p.id,
      label: `${p.label} \u2014 setup`,
      sublabel: p.passThroughNote || undefined,
      amount: p.laborFee,
    });
    if (p.passThroughFee > 0) {
      passThrough.push({
        kind: "platform-passthrough",
        slug: `${p.id}-passthrough`,
        label: p.passThroughLabel,
        sublabel: `Paid by you directly to ${p.label.split(" ")[0]}. Not collected by JITTS.`,
        amount: p.passThroughFee,
        passThrough: true,
      });
    }
  }

  if (input.customPlatform && input.customPlatform.trim()) {
    labor.push({
      kind: "platform-labor",
      slug: "custom-platform",
      label: `${input.customPlatform.trim()} \u2014 setup (quoted on call)`,
      sublabel: "We'll price this on your free consultation. Typically $200\u2013$600 labor depending on the platform.",
      amount: 0,
    });
  }

  // Opt-in recurring retainers
  for (const slug of input.recurringSlugs) {
    const svc = getService(slug);
    if (!svc || svc.price.type !== "monthly") continue;
    recurring.push({
      kind: "recurring",
      slug: svc.slug,
      label: svc.title,
      sublabel: "Starts month 2 \u2014 cancel anytime",
      amount: 0,
      monthly: svc.price.amount,
    });
  }

  const laborSubtotal = labor.reduce((s, i) => s + i.amount, 0);
  const { active, next } = volumeTierFor(laborSubtotal);
  const volumeDiscountAmt = Math.round((laborSubtotal * active.pct) / 100);
  const passThroughSubtotal = passThrough.reduce((s, i) => s + i.amount, 0);
  const monthlyTotal = recurring.reduce((s, i) => s + (i.monthly ?? 0), 0);
  const oneTimeTotal = laborSubtotal - volumeDiscountAmt + passThroughSubtotal;
  const yearOneTotal = oneTimeTotal + 11 * monthlyTotal;

  return {
    labor,
    passThrough,
    recurring,
    laborSubtotal,
    volumeDiscountPct: active.pct,
    volumeDiscountAmt,
    passThroughSubtotal,
    oneTimeTotal,
    monthlyTotal,
    yearOneTotal,
    nextTier: next,
    amountToNextTier: next ? Math.max(0, next.min - laborSubtotal) : undefined,
  };
}
