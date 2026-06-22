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
  Video, Sparkles, Star, Wand2, Image as ImageIcon, Inbox,
  Linkedin, Instagram, Tag, Package, Receipt, BarChart3, BookText,
  Stamp, Scale, ScrollText, Globe, ClipboardList, FileCheck,
} from "lucide-react";
import expoBoothImg from "@/assets/expo-booth.jpg";
import euCustomsImg from "@/assets/eu-customs.jpg";
import usWarehouseImg from "@/assets/us-warehouse.jpg";
import socialStudioImg from "@/assets/social-studio.jpg";
import paidAdsImg from "@/assets/paid-ads-dashboard.jpg";

// ============================================================
// New consultative taxonomy: 4 mega-phases × subgroups
// ============================================================
export type Phase = "foundation" | "storefront" | "market-access" | "growth";
export type Delivery = "one-time" | "recurring" | "per-unit" | "pass-through";
export type BundleRail = "foundation" | "sovereign" | "fast-track";
export type SituationId =
  | "credibility"
  | "expo"
  | "eu-customs"
  | "us-now"
  | "own-brand"
  | "already-selling";

export type SubgroupDef = {
  id: string;
  label: string;
  blurb: string;
};

export type PhaseDef = {
  id: Phase;
  label: string;
  oneLiner: string;          // wizard gate prompt
  blurb: string;             // /services intro
  subgroups: SubgroupDef[];
};

export const PHASES: PhaseDef[] = [
  {
    id: "foundation",
    label: "Foundation",
    oneLiner: "Exist credibly online and be reachable.",
    blurb: "Before a buyer wires you money they Google your factory, scroll your Instagram, and try to email you. This is the layer that decides whether they keep going or close the tab.",
    subgroups: [
      { id: "discoverability",  label: "Discoverability & local trust", blurb: "Where a buyer first lands — Google, sourcing platforms, WhatsApp." },
      { id: "brand-identity",   label: "Brand identity & guidelines",   blurb: "A logo and ruleset so every surface reads as one company." },
      { id: "email-domain",     label: "Email & domain infrastructure", blurb: "A .com inbox that lands in B2B inboxes instead of spam." },
      { id: "social-presence",  label: "Social presence & networking surfaces", blurb: "The accounts and tap-to-share cards buyers actually save." },
    ],
  },
  {
    id: "storefront",
    label: "Storefront",
    oneLiner: "Show the product the way a buyer needs to see it.",
    blurb: "Once a buyer is paying attention, your owned web, your imagery, and your expo kit have to do real selling work — not just look pretty.",
    subgroups: [
      { id: "owned-web",  label: "Owned web (Shopify / one-pager / B2B matrix)", blurb: "The site they'll judge you on and the wholesale portal that closes the order." },
      { id: "photo-video", label: "Photo & video production", blurb: "Studio shots and short-form video built to marketplace specs, priced per SKU." },
      { id: "expo-kit",    label: "Expo & buyer-meeting kit", blurb: "Everything that travels in the suitcase — catalog, sizzle reel, NFC cards, line sheet." },
    ],
  },
  {
    id: "market-access",
    label: "Market access",
    oneLiner: "Be legally and operationally allowed to sell where you want to sell.",
    blurb: "EU customs, US marketplace gatekeepers, and trademark offices each want a different paperwork stack. This is what unlocks each of those doors.",
    subgroups: [
      { id: "eu-compliance",    label: "EU compliance (DPP, EORI, authorised rep, liability)", blurb: "Everything ESPR enforcement asks for at the EU border." },
      { id: "us-clean-hands",   label: "US Clean Hands corporate stack", blurb: "LLC/EIN, isolated digital footprint, banking, telecom — your sovereign US identity." },
      { id: "marketplaces",     label: "Marketplace presence & listings", blurb: "Get approved, get listed, get paid — including the Dignitas seller-of-record route for factories that can't wait for their own LLC." },
    ],
  },
  {
    id: "growth",
    label: "Growth",
    oneLiner: "Get pulled toward demand once the above are live.",
    blurb: "With the foundation, storefront, and market access in place, growth becomes a question of which engines to turn on and at what cadence.",
    subgroups: [
      { id: "launch-programs", label: "Launch programs (one-time builds)", blurb: "The infrastructure builds that make a retainer worth running — ad accounts, Klaviyo flows, A+ libraries." },
      { id: "retainers",       label: "Always-on retainers",               blurb: "The monthly programs your launch month rolls into. Cancel anytime." },
      { id: "intelligence",    label: "Intelligence & research",           blurb: "Margin and demand analysis before you commit factory capacity." },
    ],
  },
];

export const PHASE_LABEL: Record<Phase, string> = {
  foundation: "Foundation",
  storefront: "Storefront",
  "market-access": "Market access",
  growth: "Growth",
};

export function getPhase(id: Phase) {
  return PHASES.find((p) => p.id === id);
}
export function getSubgroup(phase: Phase, sub: string) {
  return getPhase(phase)?.subgroups.find((s) => s.id === sub);
}

// ============================================================
// Service type
// ============================================================
export type Service = {
  slug: string;
  phase: Phase;
  subgroup: string;
  title: string;
  summary: string;
  description: string;
  price: { type: "flat" | "admin" | "perUnit" | "base" | "monthly"; amount: number; unit?: string; note?: string };
  delivery: Delivery;
  appliesTo?: { situations?: SituationId[]; platforms?: string[] };
  bundles: string[];
  icon: LucideIcon;
  clientPaysDirect?: string;
};

export type Bundle = {
  slug: string;
  tier: "essentials" | "beginner" | "enterprise" | "growth";
  rail: BundleRail;
  number: number;
  name: string;
  tagline: string;
  profile: string;
  deliverables: string[];
  investment: number;
  investmentNote: string;
  headline: string;
  narrative: string[];
  forYouIf: string[];
  notForYouIf: string[];
  stages: {
    phase: Phase;
    label: string;
    beats: string[];
    anchorSlugs: string[];
  }[];
  wizardSituation: SituationId;
  engagementNote: string;
  pitch?: string;
  proofPoint?: string;
  ctaLabel?: string;
  monthlyAfter?: number;
  image?: string;
  featured?: boolean;
  outcomes?: string[];
};

// ============================================================
// SERVICES — atomic deliverables, one entry per discrete unit
// ============================================================
export const SERVICES: Service[] = [
  // ---------- FOUNDATION · Discoverability & local trust ----------
  {
    slug: "google-business-profile",
    phase: "foundation", subgroup: "discoverability",
    title: "Google Business Profile setup",
    summary: "Claim, verify, and optimize your Google Business listing.",
    description: "Claim and verify your Google Business Profile, set accurate hours and pin location, upload factory exterior/interior photos, and establish local search authority so international buyers searching Sialkot can find a credible listing.",
    price: { type: "flat", amount: 40 },
    delivery: "one-time",
    appliesTo: { situations: ["credibility", "expo"] },
    bundles: ["trust-foundation"],
    icon: MapPin,
  },
  {
    slug: "whatsapp-business-catalog",
    phase: "foundation", subgroup: "discoverability",
    title: "WhatsApp Business profile + catalog",
    summary: "Verified WhatsApp Business profile with browseable SKU catalog and quick replies.",
    description: "Verifies your WhatsApp Business profile, builds out a catalog of top SKUs with images and prices, and wires quick replies so expo and inbound leads convert in-chat.",
    price: { type: "flat", amount: 40 },
    delivery: "one-time",
    appliesTo: { situations: ["credibility", "expo"] },
    bundles: ["trust-foundation", "expo-domination-kit"],
    icon: MessageCircle,
  },
  {
    slug: "alibaba-gold-onboarding",
    phase: "foundation", subgroup: "discoverability",
    title: "Alibaba Gold Supplier onboarding",
    summary: "Profile build, verification submission, video tour, and showcase setup.",
    description: "We prepare the Gold Supplier application, supply verification materials, shoot or compile a short video tour, and structure your company showcase and product categories for trust.",
    price: { type: "flat", amount: 200 },
    delivery: "one-time",
    appliesTo: { situations: ["expo", "credibility"], platforms: ["alibaba-gold"] },
    bundles: ["expo-domination-kit", "alibaba-gold-launch"],
    icon: BadgeCheck,
    clientPaysDirect: "Alibaba Gold Supplier membership ($1,999/yr) billed by Alibaba.",
  },
  {
    slug: "tradekey-premium-listing",
    phase: "foundation", subgroup: "discoverability",
    title: "TradeKey premium listing",
    summary: "Premium profile build and listing structure on TradeKey.",
    description: "Audit and rebuild of your TradeKey premium profile — company info, structured product categories, and verification artifacts.",
    price: { type: "flat", amount: 150 },
    delivery: "one-time",
    bundles: [],
    icon: Globe,
  },
  {
    slug: "legacy-asset-audit-rescue",
    phase: "foundation", subgroup: "discoverability",
    title: "Legacy asset audit & rescue",
    summary: "Recover lost domains, hosting, and social accounts left behind by ex-staff or vendors.",
    description: "Track down registrars, recover passwords, migrate domains to secure control, and consolidate your digital assets in one place.",
    price: { type: "admin", amount: 200 },
    delivery: "one-time",
    bundles: [],
    icon: KeyRound,
  },

  // ---------- FOUNDATION · Brand identity & guidelines ----------
  {
    slug: "brand-identity-kit",
    phase: "foundation", subgroup: "brand-identity",
    title: "Brand identity kit",
    summary: "Primary + secondary logo, color tokens, typography pair, one-page usage sheet.",
    description: "A working brand kit: primary and secondary logo, color tokens, typography pair, and a one-page usage sheet — enough to keep your site, social, and packaging visually consistent.",
    price: { type: "flat", amount: 120 },
    delivery: "one-time",
    appliesTo: { situations: ["credibility", "expo", "own-brand"] },
    bundles: ["expo-domination-kit", "alibaba-gold-launch", "always-on-social-studio"],
    icon: Palette,
  },
  {
    slug: "brand-guidelines-doc",
    phase: "foundation", subgroup: "brand-identity",
    title: "Brand guidelines document",
    summary: "12–16 page guideline doc covering logo, color, type, voice, and applications.",
    description: "Long-form guidelines: clear-space rules, color usage in print and digital, type hierarchy, voice and tone, application examples for packaging, social, and marketplace listings.",
    price: { type: "flat", amount: 180 },
    delivery: "one-time",
    bundles: [],
    icon: BookText,
  },
  {
    slug: "packaging-label-system",
    phase: "foundation", subgroup: "brand-identity",
    title: "Packaging & label system",
    summary: "Sticker, hangtag, and inner-pack label templates derived from your brand kit.",
    description: "Print-ready templates for the packaging surfaces a factory actually controls: hangtags, woven labels, inner-pack stickers. Includes spec sheets for your printer.",
    price: { type: "flat", amount: 150 },
    delivery: "one-time",
    bundles: [],
    icon: Tag,
  },

  // ---------- FOUNDATION · Email & domain infrastructure ----------
  {
    slug: "corporate-domain-registration",
    phase: "foundation", subgroup: "email-domain",
    title: "Corporate domain registration & DNS",
    summary: "Procure the .com, lock it in your name, configure DNS and email records.",
    description: "We procure your .com domain in your name, lock the registrar, and configure A/MX/TXT records so the rest of your stack (email, site, links) wires up cleanly.",
    price: { type: "admin", amount: 60 },
    delivery: "one-time",
    appliesTo: { situations: ["credibility", "expo", "own-brand"] },
    bundles: ["trust-foundation", "lean-brand-tester", "omnichannel-empire"],
    icon: Globe2,
    clientPaysDirect: "Annual domain registration fee billed directly to you.",
  },
  {
    slug: "workspace-mailbox-provisioning",
    phase: "foundation", subgroup: "email-domain",
    title: "Google Workspace / Microsoft 365 mailbox provisioning",
    summary: "Tenant + named mailboxes (sales@, founder@, ops@) configured and tested.",
    description: "Set up Workspace or M365 tenant, provision named mailboxes, configure aliases and forwarding, and walk you through the admin console.",
    price: { type: "admin", amount: 90 },
    delivery: "one-time",
    appliesTo: { situations: ["credibility", "expo", "own-brand"] },
    bundles: ["trust-foundation"],
    icon: Inbox,
    clientPaysDirect: "Workspace/M365 seat subscriptions billed directly to you.",
  },
  {
    slug: "email-deliverability-tuning",
    phase: "foundation", subgroup: "email-domain",
    title: "Email deliverability tuning (SPF, DKIM, DMARC)",
    summary: "Strict SPF/DKIM/DMARC so your B2B emails land in inboxes, not spam.",
    description: "Configure and verify SPF, DKIM, and DMARC records, set up a DMARC aggregate report inbox, and run send-tests to Gmail, Outlook, and Yahoo.",
    price: { type: "admin", amount: 80 },
    delivery: "one-time",
    bundles: ["trust-foundation"],
    icon: FileCheck,
  },

  // ---------- FOUNDATION · Social presence & networking surfaces ----------
  {
    slug: "linkedin-company-page",
    phase: "foundation", subgroup: "social-presence",
    title: "LinkedIn Company Page setup",
    summary: "Branded Company Page with About copy, banners, and product showcase.",
    description: "Branded LinkedIn Company Page: header art, About copy aligned to your brand voice, contact info, and Product Showcase pages for your top SKUs.",
    price: { type: "flat", amount: 60 },
    delivery: "one-time",
    appliesTo: { situations: ["credibility", "expo"] },
    bundles: ["trust-foundation"],
    icon: Linkedin,
  },
  {
    slug: "instagram-business-setup",
    phase: "foundation", subgroup: "social-presence",
    title: "Instagram Business profile setup",
    summary: "Business account, branded bio, highlight covers, link-in-bio.",
    description: "Convert/create a Business account, set branded bio and avatar, design highlight covers, and configure a link-in-bio.",
    price: { type: "flat", amount: 60 },
    delivery: "one-time",
    bundles: ["trust-foundation"],
    icon: Instagram,
  },
  {
    slug: "facebook-page-setup",
    phase: "foundation", subgroup: "social-presence",
    title: "Facebook Page setup",
    summary: "Branded Facebook Page wired to Business Manager for future ads.",
    description: "Facebook Page creation with branded assets, About section, and Business Manager linkage so Meta Ads can run cleanly later.",
    price: { type: "flat", amount: 55 },
    delivery: "one-time",
    bundles: ["trust-foundation"],
    icon: Share2,
  },
  {
    slug: "nfc-card-founder",
    phase: "foundation", subgroup: "social-presence",
    title: "NFC smart business card — founder",
    summary: "Premium NFC card programmed to load your factory profile in one tap.",
    description: "Designed, programmed, and produced premium NFC-enabled card. One tap on a buyer's smartphone loads your digital profile and saves contact info.",
    price: { type: "flat", amount: 55, note: "Includes 1 physical card + programming" },
    delivery: "one-time",
    appliesTo: { situations: ["expo", "credibility"] },
    bundles: ["trust-foundation", "expo-domination-kit"],
    icon: Contact,
  },
  {
    slug: "nfc-card-sales-rep",
    phase: "foundation", subgroup: "social-presence",
    title: "NFC smart business card — additional rep",
    summary: "Additional programmed NFC card per team member.",
    description: "Each additional NFC card for sales reps, programmed to their individual contact and your shared catalog page.",
    price: { type: "perUnit", amount: 35, unit: "card" },
    delivery: "per-unit",
    bundles: ["expo-domination-kit", "alibaba-gold-launch"],
    icon: Contact,
  },

  // ---------- STOREFRONT · Owned web ----------
  {
    slug: "digital-business-card-site",
    phase: "storefront", subgroup: "owned-web",
    title: "1-page mobile-first landing site",
    summary: "Sleek single-page site with logo, About, contact form, and WhatsApp link.",
    description: "Mobile-optimized single-page site featuring your factory logo, brief About Us, contact form, and WhatsApp integration — a credible link to share.",
    price: { type: "base", amount: 200 },
    delivery: "one-time",
    appliesTo: { situations: ["credibility"] },
    bundles: ["trust-foundation"],
    icon: FileText,
  },
  {
    slug: "factory-showcase-site",
    phase: "storefront", subgroup: "owned-web",
    title: "5-page factory showcase website",
    summary: "Professional brochure site for capabilities, certifications, and product categories.",
    description: "Non-transactional digital footprint built to showcase factory capabilities, ISO/CE certifications, machinery, and product categories to international buyers.",
    price: { type: "base", amount: 600 },
    delivery: "one-time",
    appliesTo: { situations: ["expo", "credibility"] },
    bundles: ["expo-domination-kit", "alibaba-gold-launch"],
    icon: Building2,
  },
  {
    slug: "legacy-website-modernization",
    phase: "storefront", subgroup: "owned-web",
    title: "Legacy website modernization",
    summary: "Port an outdated site onto a modern, fast, mobile-responsive framework.",
    description: "Port your outdated, non-mobile-friendly website onto a modern, lightning-fast, mobile-responsive framework — preserving content while rebuilding structure for speed and SEO.",
    price: { type: "flat", amount: 200 },
    delivery: "one-time",
    bundles: [],
    icon: RefreshCw,
  },
  {
    slug: "shopify-base-build",
    phase: "storefront", subgroup: "owned-web",
    title: "Shopify base build (D2C)",
    summary: "Theme setup, product catalog, checkout, shipping zones, tax automation.",
    description: "Foundational Shopify storefront: theme customization, catalog import, checkout configuration, shipping zones, and tax automation (e.g. TaxJar/Avalara).",
    price: { type: "base", amount: 450 },
    delivery: "one-time",
    appliesTo: { situations: ["own-brand", "already-selling"], platforms: ["shopify"] },
    bundles: ["lean-brand-tester", "omnichannel-empire", "us-clean-hands-only"],
    icon: StoreIcon,
    clientPaysDirect: "Shopify subscription billed by Shopify.",
  },
  {
    slug: "shopify-use-in-commerce-evidence",
    phase: "storefront", subgroup: "owned-web",
    title: "Shopify \"Use in Commerce\" evidence pack",
    summary: "Compliance overlay so the storefront supports a USPTO Section 1(a) filing.",
    description: "Configures product pages, checkout, and order confirmations to generate the dated commercial-use evidence USPTO requires for a Section 1(a) trademark filing.",
    price: { type: "flat", amount: 150 },
    delivery: "one-time",
    appliesTo: { situations: ["own-brand"], platforms: ["shopify"] },
    bundles: ["lean-brand-tester"],
    icon: Stamp,
  },
  {
    slug: "b2b-size-run-matrix",
    phase: "storefront", subgroup: "owned-web",
    title: "B2B size-run matrix portal (Shopify Wholesale)",
    summary: "Grid-view portals letting US buyers order full size runs across colorways at once.",
    description: "Custom Size Run Matrix grid-view portals on Shopify Wholesale, allowing legacy US buyers to order full size runs across multiple colorways simultaneously — instead of fighting a variant dropdown.",
    price: { type: "base", amount: 600 },
    delivery: "one-time",
    bundles: [],
    icon: Grid3x3,
  },

  // ---------- STOREFRONT · Photo & video production ----------
  {
    slug: "studio-shoot-day-rate",
    phase: "storefront", subgroup: "photo-video",
    title: "Studio shoot — day rate",
    summary: "Booked studio day with lighting, set, and crew. SKUs priced separately.",
    description: "PK studio booked for a full shoot day — lighting, paper/cyc, stylist, and crew. Bookable in half-days for small catalogs.",
    price: { type: "flat", amount: 220 },
    delivery: "one-time",
    bundles: ["always-on-social-studio"],
    icon: Camera,
  },
  {
    slug: "per-sku-shot",
    phase: "storefront", subgroup: "photo-video",
    title: "Per-SKU shot",
    summary: "One white-background hero per SKU shot during your studio day.",
    description: "Each SKU shot during your studio day: one clean white-background hero, styled and lit to marketplace specs.",
    price: { type: "perUnit", amount: 4, unit: "SKU" },
    delivery: "per-unit",
    bundles: ["always-on-social-studio"],
    icon: Camera,
  },
  {
    slug: "hero-retouch",
    phase: "storefront", subgroup: "photo-video",
    title: "Hero image retouch",
    summary: "Premium retouch per hero image — dust, threads, color, edge cleanup.",
    description: "Per-image premium retouch: dust and thread removal, color truing, edge cleanup, marketplace-spec export.",
    price: { type: "perUnit", amount: 8, unit: "image" },
    delivery: "per-unit",
    bundles: [],
    icon: Wand2,
  },
  {
    slug: "lifestyle-composite",
    phase: "storefront", subgroup: "photo-video",
    title: "Lifestyle composite",
    summary: "On-model or in-context composite per SKU.",
    description: "Per-SKU lifestyle frame: on-model, in-use, or contextual composite using brand-aligned backdrops and props.",
    price: { type: "perUnit", amount: 25, unit: "image" },
    delivery: "per-unit",
    bundles: [],
    icon: ImageIcon,
  },
  {
    slug: "product-video-pack",
    phase: "storefront", subgroup: "photo-video",
    title: "Short-form product video pack (3 per SKU)",
    summary: "Three 9:16 vertical videos per SKU — hero, lifestyle, demo.",
    description: "Three 9:16 short-form videos per SKU — hero spotlight, lifestyle cut, feature demo — ready for Reels, TikTok, Shorts, and marketplace video slots.",
    price: { type: "perUnit", amount: 25, unit: "SKU (3 videos)" },
    delivery: "per-unit",
    bundles: ["always-on-social-studio", "amazon-growth-engine"],
    icon: Video,
  },
  {
    slug: "product-photography-direction",
    phase: "storefront", subgroup: "photo-video",
    title: "Photography direction & remote editing",
    summary: "Shot list, lighting brief, plus per-image cleanup if you're shooting in-house.",
    description: "We brief your in-house or local photographer with a shot list, lighting and background setup, then edit each image for marketplace and e-commerce specs.",
    price: { type: "base", amount: 40, note: "+ $0.75 per edited image" },
    delivery: "one-time",
    bundles: [],
    icon: Camera,
  },

  // ---------- STOREFRONT · Expo & buyer-meeting kit ----------
  {
    slug: "digital-catalog-pitch-deck",
    phase: "storefront", subgroup: "expo-kit",
    title: "Digital catalog / pitch deck",
    summary: "Branded, low-file-size PDF catalog or interactive flipbook for buyer phones.",
    description: "Convert your raw photos into a sleek, branded, low-file-size PDF catalog or interactive flipbook — designed for fast loading on buyers' phones at expos and over email.",
    price: { type: "flat", amount: 175 },
    delivery: "one-time",
    appliesTo: { situations: ["expo"] },
    bundles: ["expo-domination-kit", "alibaba-gold-launch"],
    icon: BookOpen,
  },
  {
    slug: "digital-line-sheet",
    phase: "storefront", subgroup: "expo-kit",
    title: "Digital line-sheet PDF (wholesale)",
    summary: "Wholesale line sheet — SKU grid, MOQs, wholesale and MSRP columns.",
    description: "Buyer-facing wholesale line sheet PDF: SKU grid with thumbnails, MOQs, wholesale and MSRP columns, terms block, and your contact line.",
    price: { type: "flat", amount: 120 },
    delivery: "one-time",
    appliesTo: { situations: ["expo"] },
    bundles: ["expo-domination-kit", "alibaba-gold-launch"],
    icon: ClipboardList,
  },
  {
    slug: "factory-walkthrough-video",
    phase: "storefront", subgroup: "expo-kit",
    title: "Factory walkthrough video (3–5 min)",
    summary: "Branded film of facility, machinery, and team for Alibaba/About/follow-ups.",
    description: "A 3–5 minute branded walkthrough film of your facility — machinery, QC stations, team — designed to anchor your Alibaba profile, About page, and expo follow-ups.",
    price: { type: "flat", amount: 200 },
    delivery: "one-time",
    bundles: ["expo-domination-kit", "alibaba-gold-launch"],
    icon: Film,
  },
  {
    slug: "expo-promo-reel",
    phase: "storefront", subgroup: "expo-kit",
    title: "Expo promo sizzle reel (60–90s)",
    summary: "Cinematic sizzle reel for ISPO, Medica, Canton booth screens.",
    description: "60–90 second cinematic sizzle reel built for booth screens and pre-expo outreach — product hero shots, factory b-roll, and a buyer-focused close.",
    price: { type: "flat", amount: 120 },
    delivery: "one-time",
    appliesTo: { situations: ["expo"] },
    bundles: ["expo-domination-kit", "alibaba-gold-launch"],
    icon: Sparkles,
  },

  // ---------- MARKET ACCESS · EU compliance ----------
  {
    slug: "dpp-data-audit",
    phase: "market-access", subgroup: "eu-compliance",
    title: "DPP data audit (ESPR readiness)",
    summary: "Audit your raw-material, origin, and sustainability data against ESPR fields.",
    description: "We audit your existing material, origin, and sustainability documentation against ESPR's mandatory DPP fields and produce a gap report with what's still needed.",
    price: { type: "flat", amount: 200 },
    delivery: "one-time",
    appliesTo: { situations: ["eu-customs"] },
    bundles: ["eu-compliance-launchpad"],
    icon: ClipboardList,
  },
  {
    slug: "dpp-schema-build",
    phase: "market-access", subgroup: "eu-compliance",
    title: "DPP schema build & ledger setup",
    summary: "Build the digital ledger that backs your Digital Product Passport.",
    description: "We map your audited data into a compliant DPP schema and stand up the hosted digital ledger that every QR/NFC scan resolves to.",
    price: { type: "flat", amount: 250 },
    delivery: "one-time",
    appliesTo: { situations: ["eu-customs"] },
    bundles: ["eu-compliance-launchpad"],
    icon: ShieldCheck,
  },
  {
    slug: "qr-nfc-tag-integration",
    phase: "market-access", subgroup: "eu-compliance",
    title: "Per-SKU QR/NFC tag (hardware + programming)",
    summary: "Tagged SKU with NFC patch or printed QR, programmed and attached.",
    description: "Per tagged SKU: NFC patch or printed QR sticker, dynamic tag data programmed, and attached to garments/packaging. Price includes hardware + programming + labor.",
    price: { type: "perUnit", amount: 1, unit: "tagged SKU" },
    delivery: "per-unit",
    appliesTo: { situations: ["eu-customs"] },
    bundles: ["eu-compliance-launchpad"],
    icon: QrCode,
  },
  {
    slug: "dpp-passport-hosting",
    phase: "market-access", subgroup: "eu-compliance",
    title: "DPP passport page hosting",
    summary: "Hosted public passport page each QR/NFC resolves to. Recurring.",
    description: "Ongoing hosting and uptime SLA for your public passport pages, including version history and field updates as ESPR rules evolve.",
    price: { type: "monthly", amount: 30 },
    delivery: "recurring",
    appliesTo: { situations: ["eu-customs"] },
    bundles: [],
    icon: Globe,
  },
  {
    slug: "eu-eori-registration",
    phase: "market-access", subgroup: "eu-compliance",
    title: "EU EORI registration",
    summary: "Apply for and obtain your EU EORI number for customs clearance.",
    description: "Prepare and submit your EORI application through a Member State customs authority so EU customs can process your shipments under a single identifier.",
    price: { type: "admin", amount: 180 },
    delivery: "one-time",
    appliesTo: { situations: ["eu-customs"] },
    bundles: [],
    icon: ScrollText,
  },
  {
    slug: "eu-authorised-representative",
    phase: "market-access", subgroup: "eu-compliance",
    title: "EU authorised representative (recurring)",
    summary: "Named EU-based representative of record for regulatory contact.",
    description: "Named EU-based representative listed on your packaging and DPP records as the regulatory point of contact required for non-EU manufacturers.",
    price: { type: "monthly", amount: 80 },
    delivery: "recurring",
    appliesTo: { situations: ["eu-customs"] },
    bundles: [],
    icon: Scale,
  },
  {
    slug: "product-liability-insurance",
    phase: "market-access", subgroup: "eu-compliance",
    title: "Product liability insurance — broker setup",
    summary: "Guide your application with digital brokers (e.g. NEXT) including exclusions advice.",
    description: "Guidance through digital broker applications (e.g. NEXT Insurance) to secure compliant coverage, with specific advice on policy exclusions that commonly trip up apparel and sport-goods exporters.",
    price: { type: "admin", amount: 120 },
    delivery: "one-time",
    appliesTo: { situations: ["eu-customs", "own-brand"] },
    bundles: ["eu-compliance-launchpad"],
    icon: ShieldCheck,
    clientPaysDirect: "Insurance premiums billed by the carrier.",
  },

  // ---------- MARKET ACCESS · US Clean Hands ----------
  {
    slug: "us-llc-formation",
    phase: "market-access", subgroup: "us-clean-hands",
    title: "US LLC formation",
    summary: "State filings + virtual lease for your single-member or multi-member LLC.",
    description: "State filings, operating agreement template, and clean virtual lease for your US LLC — the legal anchor for the rest of the Clean Hands stack.",
    price: { type: "admin", amount: 200 },
    delivery: "one-time",
    appliesTo: { situations: ["own-brand"] },
    bundles: ["lean-brand-tester", "omnichannel-empire", "us-clean-hands-only"],
    icon: Landmark,
    clientPaysDirect: "State filing fees and virtual lease subscription billed directly to you.",
  },
  {
    slug: "us-ccorp-formation",
    phase: "market-access", subgroup: "us-clean-hands",
    title: "US C-Corp formation",
    summary: "Delaware C-Corp filings for fundraising-track founders.",
    description: "Delaware C-Corp formation — Certificate of Incorporation, bylaws, founder stock structure — for founders planning to raise from US investors.",
    price: { type: "admin", amount: 280 },
    delivery: "one-time",
    bundles: [],
    icon: Landmark,
    clientPaysDirect: "Delaware filing and franchise tax billed directly to you.",
  },
  {
    slug: "us-ein-application",
    phase: "market-access", subgroup: "us-clean-hands",
    title: "US EIN application",
    summary: "File IRS Form SS-4 to obtain your EIN.",
    description: "We file and fax IRS Form SS-4 on your behalf to obtain the EIN required to open banking and seller accounts.",
    price: { type: "admin", amount: 150 },
    delivery: "one-time",
    appliesTo: { situations: ["own-brand"] },
    bundles: ["lean-brand-tester", "omnichannel-empire", "us-clean-hands-only"],
    icon: Hash,
  },
  {
    slug: "us-registered-agent",
    phase: "market-access", subgroup: "us-clean-hands",
    title: "US registered agent (recurring)",
    summary: "Service-of-process address in your state of formation.",
    description: "Named registered agent in your state of formation, receiving and forwarding legal mail and state notices.",
    price: { type: "monthly", amount: 20 },
    delivery: "recurring",
    bundles: ["us-clean-hands-only"],
    icon: Stamp,
  },
  {
    slug: "us-virtual-mailing-address",
    phase: "market-access", subgroup: "us-clean-hands",
    title: "US virtual mailing address (recurring)",
    summary: "Premium US street address with mail scanning.",
    description: "Premium US street address (not a PO box) with mail scan + forward — used for marketplace verification, banking KYC, and buyer trust.",
    price: { type: "monthly", amount: 15 },
    delivery: "recurring",
    bundles: ["us-clean-hands-only"],
    icon: Inbox,
  },
  {
    slug: "us-digital-silo",
    phase: "market-access", subgroup: "us-clean-hands",
    title: "Digital silo (antidetect browser + US proxy)",
    summary: "Antidetect browser + dedicated US residential proxy to isolate your footprint.",
    description: "Antidetect browser with a dedicated US residential proxy to isolate your digital footprint — keeps marketplace algorithms from cross-linking your account with other sellers.",
    price: { type: "admin", amount: 150 },
    delivery: "one-time",
    bundles: ["lean-brand-tester", "omnichannel-empire", "us-clean-hands-only"],
    icon: Globe2,
    clientPaysDirect: "Proxy subscription billed directly to you.",
  },
  {
    slug: "us-siloed-banking",
    phase: "market-access", subgroup: "us-clean-hands",
    title: "US siloed banking (Wise / Mercury)",
    summary: "Wise Business or Mercury account applications submitted on your behalf.",
    description: "Submit Wise Business or Mercury applications so payments from Shopify, Amazon, and Walmart land in a clean US-routed account separate from your Pakistani operations.",
    price: { type: "admin", amount: 175 },
    delivery: "one-time",
    appliesTo: { situations: ["own-brand"] },
    bundles: ["lean-brand-tester", "omnichannel-empire", "us-clean-hands-only"],
    icon: CreditCard,
  },
  {
    slug: "us-trust-telecom",
    phase: "market-access", subgroup: "us-clean-hands",
    title: "US business phone line + IVR",
    summary: "Dedicated US VoIP number with professional IVR greeting.",
    description: "Dedicated US VoIP phone line with professional IVR — required for marketplace verification calls and buyer trust signals.",
    price: { type: "admin", amount: 90 },
    delivery: "one-time",
    bundles: ["lean-brand-tester", "omnichannel-empire", "us-clean-hands-only"],
    icon: Phone,
  },

  // ---------- MARKET ACCESS · Marketplaces (incl. Dignitas) ----------
  {
    slug: "amazon-walmart-approval",
    phase: "market-access", subgroup: "marketplaces",
    title: "Amazon / Walmart seller approval",
    summary: "Seller registration + video verification prep on your isolated US IP.",
    description: "Navigating seller registration on Amazon Seller Central and Walmart Marketplace, and preparing you for video verification calls using your isolated US IP and US-routed identity.",
    price: { type: "admin", amount: 225 },
    delivery: "one-time",
    appliesTo: { situations: ["own-brand", "already-selling"], platforms: ["amazon", "walmart"] },
    bundles: ["omnichannel-empire"],
    icon: StoreIcon,
  },
  {
    slug: "tiktok-shop-seller-setup",
    phase: "market-access", subgroup: "marketplaces",
    title: "TikTok Shop seller setup",
    summary: "TikTok Shop US seller registration, taxonomy, and storefront tile.",
    description: "Register your TikTok Shop US seller account, configure product taxonomy and shipping templates, and build the storefront tile and first listings.",
    price: { type: "admin", amount: 250 },
    delivery: "one-time",
    appliesTo: { platforms: ["tiktok-shop"] },
    bundles: [],
    icon: Video,
  },
  {
    slug: "brand-registry-enrollment",
    phase: "market-access", subgroup: "marketplaces",
    title: "Amazon / Walmart Brand Registry enrollment",
    summary: "Connect a pending trademark to marketplace brand portals.",
    description: "Connect your pending USPTO trademark to Amazon and Walmart brand registry portals — unlocking brand protection tools and A+ content.",
    price: { type: "admin", amount: 100 },
    delivery: "one-time",
    appliesTo: { platforms: ["amazon", "walmart"] },
    bundles: ["omnichannel-empire"],
    icon: BadgeCheck,
  },
  {
    slug: "gs1-gtin-pack",
    phase: "market-access", subgroup: "marketplaces",
    title: "GS1 GTIN allocation pack (5 GTINs)",
    summary: "GS1 application, prefix setup, and 5 allocated GTINs.",
    description: "We handle the GS1 application, prefix setup, and initial GTIN allocations required by Walmart and Amazon. Includes 5 GTINs.",
    price: { type: "admin", amount: 50, note: "Includes 5 GTINs" },
    delivery: "one-time",
    appliesTo: { platforms: ["amazon", "walmart"] },
    bundles: ["dignitas-fast-track", "lean-brand-tester", "omnichannel-empire"],
    icon: Barcode,
    clientPaysDirect: "GS1 membership and per-GTIN fees billed directly to you.",
  },
  {
    slug: "amazon-listing-creation",
    phase: "market-access", subgroup: "marketplaces",
    title: "Marketplace listing — per SKU (generic)",
    summary: "Per-SKU listing draft + upload through Seller Central. Generic, no Dignitas branding.",
    description: "Per-SKU listing creation: title, bullets, description, keyword research, category mapping, and upload through Seller Central. For sellers using their own seller accounts.",
    price: { type: "perUnit", amount: 15, unit: "SKU listing" },
    delivery: "per-unit",
    appliesTo: { platforms: ["amazon", "walmart", "ebay"] },
    bundles: ["amazon-growth-engine", "lean-brand-tester", "omnichannel-empire"],
    icon: ListPlus,
  },
  {
    slug: "amazon-aplus-content",
    phase: "market-access", subgroup: "marketplaces",
    title: "Amazon A+ content design (per product)",
    summary: "Brand-registered A+ modules — banner, callouts, comparison chart, brand story.",
    description: "A+ content modules for a single product: hero banner, feature callouts, comparison chart, brand story — built around your registered brand to lift conversion and ranking.",
    price: { type: "perUnit", amount: 120, unit: "product" },
    delivery: "per-unit",
    appliesTo: { platforms: ["amazon"] },
    bundles: ["amazon-growth-engine"],
    icon: Layout,
  },
  {
    slug: "multichannel-inventory-sync-setup",
    phase: "market-access", subgroup: "marketplaces",
    title: "Multi-channel inventory sync — setup",
    summary: "Instant inventory sync across Shopify, Walmart, Amazon, eBay.",
    description: "Connect Shopify, Walmart, Amazon, and eBay through a sync engine so a sale on one channel decrements stock everywhere — eliminating overselling.",
    price: { type: "base", amount: 350 },
    delivery: "one-time",
    appliesTo: { platforms: ["amazon", "walmart", "shopify"] },
    bundles: ["omnichannel-empire"],
    icon: Network,
  },
  {
    slug: "multichannel-sync-retainer",
    phase: "market-access", subgroup: "marketplaces",
    title: "Multi-channel sync — monitoring (recurring)",
    summary: "Ongoing monitoring, mapping fixes, and SKU adds.",
    description: "Monthly monitoring of the sync engine, mapping fixes when new SKUs are added, and a monthly reconciliation report.",
    price: { type: "monthly", amount: 80 },
    delivery: "recurring",
    bundles: [],
    icon: RefreshCw,
  },
  {
    slug: "reverse-logistics-3pl",
    phase: "market-access", subgroup: "marketplaces",
    title: "Reverse-logistics 3PL setup",
    summary: "US 3PL account to receive and liquidate domestic returns.",
    description: "Setup of a US 3PL account to receive and liquidate your domestic returns — so customer returns never have to ship back to Pakistan.",
    price: { type: "admin", amount: 200 },
    delivery: "one-time",
    bundles: ["omnichannel-empire"],
    icon: RotateCcw,
  },
  {
    slug: "wholesale-syndication-faire-tundra",
    phase: "market-access", subgroup: "marketplaces",
    title: "Faire / Tundra wholesale syndication",
    summary: "API-integrate your catalog into US wholesale marketplaces.",
    description: "API integration of your catalog into US wholesale marketplaces like Faire and Tundra — capturing B2B buyers actively avoiding new US import duties.",
    price: { type: "flat", amount: 300 },
    delivery: "one-time",
    appliesTo: { platforms: ["faire"] },
    bundles: [],
    icon: Truck,
  },
  // ---- Dignitas seller-of-record route (lives inside Marketplaces) ----
  {
    slug: "dignitas-brand-licensing",
    phase: "market-access", subgroup: "marketplaces",
    title: "Dignitas™ brand licensing + liability firewall",
    summary: "License the Dignitas™ mark so we list under our trademark. Logo must be permanently affixed.",
    description: "Legal templating that lets your goods sell on US channels under our pre-approved Dignitas™ trademark. The Dignitas™ logo must be permanently affixed to every unit (woven label, heat transfer, engraving, or molded mark). Clean liability split included.",
    price: { type: "admin", amount: 750 },
    delivery: "one-time",
    appliesTo: { situations: ["us-now"] },
    bundles: ["dignitas-fast-track"],
    icon: Briefcase,
  },
  {
    slug: "cross-border-payment-routing",
    phase: "market-access", subgroup: "marketplaces",
    title: "Cross-border payment routing setup",
    summary: "Rails that route US marketplace payouts back to you (1.5–2.5% tech fee on sales).",
    description: "Sets up the corridors and reconciliation flow so Walmart and Amazon payouts collected under our seller account reach your account cleanly. A 1.5–2.5% technical routing fee applies on sales.",
    price: { type: "admin", amount: 150 },
    delivery: "one-time",
    appliesTo: { situations: ["us-now"] },
    bundles: ["dignitas-fast-track"],
    icon: ArrowRightLeft,
  },
  {
    slug: "dignitas-listing-creation",
    phase: "market-access", subgroup: "marketplaces",
    title: "Dignitas™-branded listing (per SKU)",
    summary: "Per-SKU listing drafted and uploaded under our seller account, Dignitas™-branded.",
    description: "Per-SKU listing under our Dignitas™ seller account: title, bullets, description, keywords, category, and upload. Trademark protection applied.",
    price: { type: "perUnit", amount: 15, unit: "SKU listing" },
    delivery: "per-unit",
    appliesTo: { situations: ["us-now"] },
    bundles: ["dignitas-fast-track"],
    icon: ListPlus,
  },

  // ---------- GROWTH · Launch programs (one-time builds) ----------
  {
    slug: "negative-cac-ads-setup",
    phase: "growth", subgroup: "launch-programs",
    title: "Negative-CAC ads infrastructure build",
    summary: "Architect campaigns to trigger Google's $500 New Advertiser Match.",
    description: "Architect campaign structure to trigger Google's $500 New Advertiser Match — turning your first month of ad spend into a net-positive CAC.",
    price: { type: "flat", amount: 400 },
    delivery: "one-time",
    appliesTo: { situations: ["own-brand", "already-selling"] },
    bundles: ["paid-ads-ignition"],
    icon: Megaphone,
  },
  {
    slug: "paid-ads-launch-build",
    phase: "growth", subgroup: "launch-programs",
    title: "Paid ads launch build (Google + Meta)",
    summary: "Account structure, pixel/CAPI, conversion events, creative starter pack.",
    description: "Stand up Google Ads + Meta Ads accounts: account structure, pixel and Conversions API, conversion event mapping, audience seeds, and a creative starter pack ready for launch month.",
    price: { type: "flat", amount: 300 },
    delivery: "one-time",
    bundles: [],
    icon: Target,
  },
  {
    slug: "klaviyo-flows-build",
    phase: "growth", subgroup: "launch-programs",
    title: "Klaviyo retention flows — build",
    summary: "Welcome, abandoned cart, post-purchase, winback wired into Shopify.",
    description: "Klaviyo account setup + 4 core lifecycle flows (welcome series, abandoned cart, post-purchase, winback) wired into Shopify with branded templates and segmentation.",
    price: { type: "flat", amount: 450 },
    delivery: "one-time",
    appliesTo: { platforms: ["shopify"] },
    bundles: ["paid-ads-ignition"],
    icon: Mail,
  },
  {
    slug: "amazon-engine-launch",
    phase: "growth", subgroup: "launch-programs",
    title: "Amazon growth engine — launch",
    summary: "Account structure, campaign skeleton, baseline keywords, brand store skeleton.",
    description: "Account structure across Sponsored Products / Brands / Display, baseline keyword harvest, brand store skeleton, and the first round of A+ uploads.",
    price: { type: "flat", amount: 400 },
    delivery: "one-time",
    appliesTo: { platforms: ["amazon"] },
    bundles: ["amazon-growth-engine"],
    icon: ShoppingBag,
  },
  {
    slug: "social-content-calendar-build",
    phase: "growth", subgroup: "launch-programs",
    title: "Social content calendar — build",
    summary: "90-day calendar, pillar buckets, brand voice doc, hashtag sets.",
    description: "First 90 days of content slotted into a calendar across your active platforms — pillar buckets, brand voice doc, hashtag sets, and posting cadence.",
    price: { type: "flat", amount: 200 },
    delivery: "one-time",
    bundles: ["always-on-social-studio"],
    icon: CalendarDays,
  },

  // ---------- GROWTH · Always-on retainers ----------
  {
    slug: "social-content-lite",
    phase: "growth", subgroup: "retainers",
    title: "Social content — Lite (recurring)",
    summary: "8 posts/month across 2 platforms with captions and basic graphics.",
    description: "Monthly content engine: 8 posts across 2 platforms (typically Instagram + LinkedIn or Facebook), with captions, hashtags, and basic on-brand graphics.",
    price: { type: "monthly", amount: 120 },
    delivery: "recurring",
    bundles: [],
    icon: CalendarDays,
  },
  {
    slug: "social-content-pro",
    phase: "growth", subgroup: "retainers",
    title: "Social content — Pro (recurring)",
    summary: "16 posts + 4 short-form video reels across 3 platforms.",
    description: "Done-for-you content program: 16 static/carousel posts and 4 short-form video reels across 3 platforms, plus monthly performance review.",
    price: { type: "monthly", amount: 300 },
    delivery: "recurring",
    bundles: ["always-on-social-studio"],
    icon: Film,
  },
  {
    slug: "google-ads-management",
    phase: "growth", subgroup: "retainers",
    title: "Google Ads management (recurring)",
    summary: "Search, Shopping, and Performance Max managed to ROAS.",
    description: "Ongoing Google Ads management: campaign build, keyword and negative-keyword grooming, bid management, conversion tracking, monthly report.",
    price: { type: "monthly", amount: 250 },
    delivery: "recurring",
    bundles: ["paid-ads-ignition"],
    icon: Target,
    clientPaysDirect: "Ad spend paid directly to Google.",
  },
  {
    slug: "meta-ads-management",
    phase: "growth", subgroup: "retainers",
    title: "Meta (FB+IG) ads management (recurring)",
    summary: "Prospecting and retargeting across Facebook and Instagram.",
    description: "Meta Ads management: audience builds, creative briefing, prospecting and retargeting campaigns, pixel/CAPI setup, monthly review.",
    price: { type: "monthly", amount: 250 },
    delivery: "recurring",
    bundles: ["paid-ads-ignition"],
    icon: Users,
    clientPaysDirect: "Ad spend paid directly to Meta.",
  },
  {
    slug: "amazon-ppc-management",
    phase: "growth", subgroup: "retainers",
    title: "Amazon PPC management (recurring)",
    summary: "Sponsored Products, Brands, Display managed to ACoS targets.",
    description: "Ongoing Amazon PPC: Sponsored Products / Brands / Display tuned to your ACoS target, with weekly bid/keyword grooming and a monthly report.",
    price: { type: "monthly", amount: 300 },
    delivery: "recurring",
    bundles: ["amazon-growth-engine"],
    icon: ShoppingBag,
    clientPaysDirect: "Ad spend paid directly to Amazon.",
  },
  {
    slug: "marketplace-listing-optimization",
    phase: "growth", subgroup: "retainers",
    title: "Marketplace listing optimization (recurring)",
    summary: "Ongoing A/B tests on titles, images, and copy across top SKUs.",
    description: "Monthly listing optimization: A/B tests on titles, hero images, bullets, and A+ blocks for top SKUs, plus review monitoring and response support.",
    price: { type: "monthly", amount: 200 },
    delivery: "recurring",
    bundles: ["amazon-growth-engine"],
    icon: TrendingUp,
  },
  {
    slug: "klaviyo-retainer",
    phase: "growth", subgroup: "retainers",
    title: "Klaviyo retainer (recurring)",
    summary: "Monthly campaigns, flow tweaks, and segmentation work.",
    description: "Monthly Klaviyo work: 2 campaigns, ongoing flow tuning, list cleaning, and a monthly performance report.",
    price: { type: "monthly", amount: 180 },
    delivery: "recurring",
    bundles: [],
    icon: Mail,
  },
  {
    slug: "seo-content-engine",
    phase: "growth", subgroup: "retainers",
    title: "SEO content engine (recurring)",
    summary: "4 long-form articles/month + on-page SEO + internal linking.",
    description: "Monthly SEO program: keyword research, 4 long-form articles, on-page optimization, internal linking.",
    price: { type: "monthly", amount: 180 },
    delivery: "recurring",
    bundles: [],
    icon: FileSearch,
  },
  {
    slug: "review-management",
    phase: "growth", subgroup: "retainers",
    title: "Review management (recurring)",
    summary: "Compliant Request-a-Review automation + monthly sentiment reporting.",
    description: "Pure white-hat review program: automated Amazon Request-a-Review sends, daily negative-review monitoring with drafted public responses, monthly sentiment reporting, escalation on policy-violating reviews.",
    price: { type: "monthly", amount: 80 },
    delivery: "recurring",
    bundles: [],
    icon: Star,
  },
  {
    slug: "ugc-creator-program",
    phase: "growth", subgroup: "retainers",
    title: "UGC creator program (recurring sourcing)",
    summary: "Source + brief 5 US-based creators each cycle. Creator fees pass-through.",
    description: "Each cycle we source 5 vetted US-based UGC creators in your niche, handle briefing and contracting, and deliver creator videos. Creator fees pass through to you at cost.",
    price: { type: "monthly", amount: 120 },
    delivery: "recurring",
    bundles: [],
    icon: Users,
    clientPaysDirect: "Creator fees billed at cost.",
  },

  // ---------- GROWTH · Intelligence & research ----------
  {
    slug: "us-competitor-margin-blueprint",
    phase: "growth", subgroup: "intelligence",
    title: "US competitor & margin blueprint",
    summary: "Mathematical verification of margins (WFS / FBA fees vs retail) before you manufacture.",
    description: "Mathematical verification of margins — Walmart WFS and Amazon FBA fee structures modeled against current retail prices — before you commit factory capacity.",
    price: { type: "flat", amount: 450 },
    delivery: "one-time",
    bundles: ["us-market-intelligence"],
    icon: Calculator,
  },
  {
    slug: "product-expansion-matrix",
    phase: "growth", subgroup: "intelligence",
    title: "Product expansion matrix",
    summary: "Licensed keyword + demand tools to find high-margin Blue Ocean gaps that fit your factory.",
    description: "Licensed keyword and demand-research tools (Helium 10, Jungle Scout, Semrush) used to identify high-margin Blue Ocean product gaps that fit your existing manufacturing capabilities.",
    price: { type: "flat", amount: 500 },
    delivery: "one-time",
    bundles: ["us-market-intelligence"],
    icon: Search,
  },
  {
    slug: "seo-technical-audit",
    phase: "growth", subgroup: "intelligence",
    title: "SEO technical audit",
    summary: "Crawl + Core Web Vitals + on-page review of your site.",
    description: "Full SEO technical audit: crawl, indexation, Core Web Vitals, schema, internal linking, and on-page recommendations.",
    price: { type: "flat", amount: 250 },
    delivery: "one-time",
    bundles: [],
    icon: BarChart3,
  },
];

// ============================================================
// BUNDLES — flat-rate marketing landing pages, atomic-anchored
// ============================================================
export const BUNDLES: Bundle[] = [
  // ---------------- FOUNDATION RAIL ----------------
  {
    slug: "trust-foundation",
    tier: "essentials",
    rail: "foundation",
    number: 1,
    name: "Factory Credibility Starter",
    tagline: "Look legitimate to international buyers — fast.",
    profile: "A Sialkot manufacturer who already exports but loses every new buyer in the 90 seconds between business-card exchange and the buyer Googling your name.",
    deliverables: [
      "Google Business Profile + WhatsApp Business catalog",
      "Corporate domain registration + Workspace mailbox provisioning + deliverability tuning",
      "1-page mobile landing site",
      "LinkedIn / Instagram / Facebook profiles",
      "NFC smart business card for the founder",
    ],
    investment: 349,
    investmentNote: "Client pays domain, Workspace, and any seat fees directly to providers.",
    headline: "Make the factory legible to an international buyer — before you ever bring up price.",
    narrative: [
      "Most Sialkot factories lose deals in the 90 seconds between business-card exchange and the buyer Googling your name. The phone number works, the Gmail address replies, but the search results say 'small workshop'. That's the gap this bundle closes.",
      "We rebuild your discoverable surface — Google, WhatsApp, your inbox, your one-page site, your NFC card — so the buyer's quiet pre-meeting research returns the same answer everywhere: this is a real exporter we can write a PO to.",
    ],
    forYouIf: [
      "You already export, but every new buyer starts from zero trust",
      "You're emailing buyers from Gmail or Hotmail and it hurts deliverability",
      "Your factory has no Google listing or a wrong one you can't edit",
      "An expo is on the calendar and you need to look real before the booth opens",
    ],
    notForYouIf: [
      "You're ready to sell direct under your own US brand — see Lean Brand Tester",
      "You want US retail revenue this quarter without building a brand — see Dignitas Fast-Track",
    ],
    stages: [
      {
        phase: "foundation",
        label: "Become findable and reachable",
        beats: [
          "Verified Google listing with photos, hours, and the right pin",
          "Working WhatsApp Business catalog the sales team can actually share",
          "Your .com domain, role-based inboxes, SPF/DKIM/DMARC so you stop hitting spam",
        ],
        anchorSlugs: [
          "google-business-profile",
          "whatsapp-business-catalog",
          "corporate-domain-registration",
          "workspace-mailbox-provisioning",
          "email-deliverability-tuning",
        ],
      },
      {
        phase: "storefront",
        label: "A one-pager you'd open in front of a buyer",
        beats: [
          "Mobile-first single-page site a buyer opens from your NFC card mid-meeting",
          "Tap-to-save founder card so the contact actually gets saved",
        ],
        anchorSlugs: [
          "digital-business-card-site",
          "nfc-card-founder",
        ],
      },
      {
        phase: "foundation",
        label: "Be present on the surfaces buyers check",
        beats: [
          "LinkedIn, Instagram, and Facebook company profiles set up cleanly",
        ],
        anchorSlugs: [
          "linkedin-company-page",
          "instagram-business-setup",
          "facebook-business-page",
        ],
      },
    ],
    wizardSituation: "credibility",
    engagementNote: "Pick the atomic pieces you actually need and we'll send a flat-fee scope within one business day.",
    pitch: "International buyers do not wire $50,000 to a Gmail address. Before you can win US or EU exports, you need a flawless local digital identity.",
    proofPoint: "Built for expos like ISPO and Medica — one NFC tap, your full profile lands on the buyer's phone.",
    ctaLabel: "Start your digital rescue",
  },
  {
    slug: "expo-domination-kit",
    tier: "essentials",
    rail: "foundation",
    number: 2,
    name: "Expo Domination Kit",
    tagline: "Walk into ISPO, Medica, or Canton with a complete buyer-facing kit.",
    profile: "Factories about to attend a major international expo who need to walk in looking like a real exporter, not a workshop.",
    deliverables: [
      "Alibaba Gold Supplier onboarding",
      "Digital catalog + digital line sheet",
      "5-page factory showcase website",
      "Brand identity kit",
      "5 NFC smart cards (founder + reps)",
      "WhatsApp Business catalog",
      "Factory walkthrough video + 60–90s sizzle reel",
    ],
    investment: 799,
    investmentNote: "Hardware (NFC cards) included. Alibaba Gold membership billed by Alibaba.",
    headline: "Show up to your expo with a complete digital booth in hand.",
    narrative: [
      "Buyers decide in 90 seconds whether you look like a real exporter. They tap your card, they scroll your site, they search your name on Alibaba. Three doors, three first impressions, and they all need to land.",
      "This is the kit that travels in the suitcase: the verified Alibaba badge, the showcase site, the line sheet on a phone, the sizzle reel that plays before the handshake. Built once before the expo, used for every booth visit after.",
    ],
    forYouIf: [
      "You have an expo booked in the next 90 days",
      "You're already producing for export but presenting like a workshop",
      "Buyers ask 'what's your website?' and you don't have an answer",
      "You want Alibaba inbound after the expo, not just business cards",
    ],
    notForYouIf: [
      "You don't have a confirmed expo on the calendar — start with Factory Credibility Starter",
      "You're building your own US D2C brand — see Lean Brand Tester",
    ],
    stages: [
      {
        phase: "foundation",
        label: "Brand and identity ready for the booth",
        beats: [
          "Identity kit so every surface — banner, business card, catalog cover — reads as one company",
          "WhatsApp catalog so a buyer can browse SKUs the moment they leave the booth",
        ],
        anchorSlugs: [
          "brand-identity-kit",
          "brand-guidelines-doc",
          "whatsapp-business-catalog",
        ],
      },
      {
        phase: "storefront",
        label: "The kit a buyer experiences at the booth",
        beats: [
          "Five-page factory showcase site — about, capabilities, certifications, gallery, contact",
          "Digital catalog and line sheet on a phone or tablet",
          "60–90s sizzle reel that plays on the booth screen",
          "NFC cards for the founder and four sales reps",
        ],
        anchorSlugs: [
          "factory-showcase-site",
          "digital-catalog-pitch-deck",
          "factory-walkthrough-video",
          "expo-promo-reel",
          "nfc-card-founder",
          "nfc-card-sales-rep",
        ],
      },
      {
        phase: "market-access",
        label: "Inbound channel after the expo",
        beats: [
          "Alibaba Gold Supplier onboarding so the booth conversation continues as RFQs",
        ],
        anchorSlugs: [
          "alibaba-gold-onboarding",
        ],
      },
    ],
    wizardSituation: "expo",
    engagementNote: "Tell us which expo and which booth — we'll work backward from your travel date.",
    pitch: "Buyers decide in 90 seconds whether you look like a real exporter.",
    ctaLabel: "Get expo-ready",
    image: expoBoothImg,
  },
  {
    slug: "eu-compliance-launchpad",
    tier: "essentials",
    rail: "foundation",
    number: 3,
    name: "EU DPP Launchpad",
    tagline: "ESPR-ready DPP + tagged SKUs + liability cover.",
    profile: "Factories preparing apparel, leather, or textile shipments for the EU and getting questions about ESPR and Digital Product Passports.",
    deliverables: [
      "DPP data audit + schema build",
      "100 tagged SKUs with NFC/QR hardware",
      "Product liability insurance navigation",
    ],
    investment: 449,
    investmentNote: "Includes hardware for 100 tagged SKUs. Insurance premium billed by carrier. EORI and EU authorised rep available as add-ons.",
    headline: "Clear EU customs once, then keep shipping.",
    narrative: [
      "ESPR enforcement is here. Without a Digital Product Passport on every SKU, your container gets held at the port and your buyer eats the demurrage. Once. After that, they stop replying.",
      "This is the cleanest path to compliant: an audit of what data you already have, a passport schema built to spec, NFC or QR tags on the first 100 SKUs, and the liability paperwork lined up with a carrier who'll write the policy. Done before the next shipment.",
    ],
    forYouIf: [
      "You ship apparel, leather, or textiles into the EU",
      "A buyer has asked for DPP data and you're not sure what to send",
      "Your last container was held or queried at EU customs",
      "You're preparing to ship to a new EU buyer in the next quarter",
    ],
    notForYouIf: [
      "You only sell into the US — start with Factory Credibility Starter",
      "You haven't shipped to the EU yet and aren't planning to in the next 12 months",
    ],
    stages: [
      {
        phase: "market-access",
        label: "Get the data right before tagging anything",
        beats: [
          "Audit what supplier, material, and origin data you already capture",
          "Build the passport schema so it maps to ESPR's expected fields",
        ],
        anchorSlugs: [
          "dpp-data-audit",
          "dpp-schema-build",
        ],
      },
      {
        phase: "market-access",
        label: "Tag the units and host the passports",
        beats: [
          "NFC or QR tags integrated on the first 100 SKUs",
          "Passport hosting so the tap-to-verify URL stays live",
        ],
        anchorSlugs: [
          "qr-nfc-tag-integration",
          "dpp-passport-hosting",
        ],
      },
      {
        phase: "market-access",
        label: "Cover the liability side",
        beats: [
          "Product liability insurance navigation with a carrier who'll quote",
          "EORI and EU authorised representative available as add-ons",
        ],
        anchorSlugs: [
          "product-liability-insurance",
          "eu-eori-registration",
          "eu-authorised-representative",
        ],
      },
    ],
    wizardSituation: "eu-customs",
    engagementNote: "Send your SKU list and we'll size the schema and tag order to your actual catalog.",
    pitch: "ESPR enforcement is here. Without a DPP on every SKU, your container gets held.",
    ctaLabel: "Get EU-cleared",
    image: euCustomsImg,
    featured: true,
    outcomes: [
      "DPP schema mapped to ESPR's expected fields",
      "100 SKUs tagged with NFC or QR — passports live",
      "Liability carrier lined up before your next shipment",
    ],
  },
  {
    slug: "alibaba-gold-launch",
    tier: "essentials",
    rail: "foundation",
    number: 4,
    name: "Alibaba Gold Launch",
    tagline: "Get on Alibaba properly — Gold Supplier badge, catalog, and the assets that close inbound RFQs.",
    profile: "Factories who want serious B2B inbound from Alibaba and need the Gold Supplier badge plus the catalog and trust assets that convert RFQs into POs.",
    deliverables: [
      "Alibaba Gold Supplier onboarding",
      "Brand identity kit",
      "Digital catalog + digital line sheet",
      "5-page factory showcase site",
      "Studio shoot day + 8 hero SKU shots",
      "60–90s factory sizzle reel",
    ],
    investment: 729,
    investmentNote: "Alibaba Gold Supplier membership (~$1,999/yr) billed directly by Alibaba.",
    headline: "Alibaba isn't a listing — it's a sales channel. Build it that way.",
    narrative: [
      "Most Pakistani factories pay for Alibaba Gold, upload a few photos, and wonder why the RFQs don't come. The badge alone doesn't sell — the catalog, the company gallery, and the supporting site behind your storefront do.",
      "This launches the channel the way buyers actually evaluate it: Gold badge live, a brand identity that holds up under their procurement team's screenshot, studio shots of your hero SKUs, a showcase site they'll click through to verify you exist, and a 90-second factory reel that plays on autoplay in the storefront header.",
    ],
    forYouIf: [
      "Alibaba is your primary or planned primary B2B channel",
      "You're paying for or about to pay for Alibaba Gold Supplier",
      "Buyers find you on Alibaba but stop responding after the first message",
      "You don't yet have professional catalog imagery for your hero SKUs",
    ],
    notForYouIf: [
      "You're focused on US D2C retail — see the Sovereign rail",
      "Your buyers find you through expos, not online search — start with Expo Domination Kit",
    ],
    stages: [
      {
        phase: "foundation",
        label: "Identity that holds up under buyer scrutiny",
        beats: [
          "Brand identity kit so every Alibaba touch reads as one company",
          "Brand guidelines document so future content stays on-brand",
        ],
        anchorSlugs: [
          "brand-identity-kit",
          "brand-guidelines-doc",
        ],
      },
      {
        phase: "storefront",
        label: "The assets the storefront actually needs",
        beats: [
          "Studio shoot day with hero shots on your top SKUs",
          "Digital catalog and line sheet that match the Alibaba listing",
          "Five-page factory showcase site for the buyer who clicks through",
          "60–90 second factory sizzle reel for the storefront header",
        ],
        anchorSlugs: [
          "studio-shoot-day-rate",
          "per-sku-shot",
          "digital-catalog-pitch-deck",
          "factory-showcase-site",
          "expo-promo-reel",
        ],
      },
      {
        phase: "market-access",
        label: "Gold badge live and tuned",
        beats: [
          "Alibaba Gold Supplier onboarding — listing structure, keyword pass, RFQ routing",
        ],
        anchorSlugs: [
          "alibaba-gold-onboarding",
        ],
      },
    ],
    wizardSituation: "credibility",
    engagementNote: "Send your top 8 SKUs and we'll scope the shoot day and storefront build to your category.",
    pitch: "The Gold badge alone doesn't sell. The catalog, the gallery, and the showcase site behind it do.",
    ctaLabel: "Build the Alibaba channel",
  },

  // ---------------- SOVEREIGN RAIL ----------------
  {
    slug: "lean-brand-tester",
    tier: "beginner",
    rail: "sovereign",
    number: 5,
    name: "Lean Brand Tester",
    tagline: "Test your top products on a compliant Shopify store — sovereign, 0% equity.",
    profile: "A manufacturer minimizing capital risk while testing top products on a compliant, sovereign Shopify storefront under your own US LLC.",
    deliverables: [
      "Clean Hands Foundation: Domain, Workspace, LLC, EIN, Digital Silo, Banking, US Telecom",
      "Shopify base build + Use-in-Commerce evidence",
      "GS1 prefix with first 5 GTINs included",
      "Marketplace listings for your first 10 SKUs",
    ],
    investment: 999,
    investmentNote: "Includes 5 GTINs and 10 SKU listings. Additional GTINs at GS1 rates; additional SKU listings at $15 each.",
    headline: "Own your US brand. Minimize your capital risk.",
    narrative: [
      "The cheapest version of going to the US is a friend's LLC, a shared Mercury account, and a Shopify store that gets shut down in 90 days when the IP, the bank, and the device all trace back to Pakistan. The expensive version is doing it again, properly, after that happens.",
      "Lean Brand Tester is the proper version, done once and sized for testing. A clean LLC and EIN in your name, a digital silo so the device fingerprint matches the corporate address, banking and telecom that won't get frozen, a Shopify base build, and listings for your first 10 SKUs. 0% equity, every login transferred to you.",
    ],
    forYouIf: [
      "You want a US-registered brand you own outright",
      "You're testing the US D2C waters before committing to massive inventory",
      "You have 5–15 SKUs you want live this quarter",
      "You'll commit to a launch quarter, not just exploring",
    ],
    notForYouIf: [
      "You need revenue this quarter and can't wait on US incorporation — see Dignitas Fast-Track",
      "You're launching on Amazon and Walmart at the same time — see Omnichannel Export Empire",
    ],
    stages: [
      {
        phase: "foundation",
        label: "Brand and inbox the US side will see",
        beats: [
          "Brand identity and packaging designed for US shelf and thumbnails",
          ".com domain and US-domiciled inboxes per role",
        ],
        anchorSlugs: [
          "brand-identity-kit",
          "packaging-label-system",
          "corporate-domain-registration",
          "workspace-mailbox-provisioning",
          "email-deliverability-tuning",
        ],
      },
      {
        phase: "market-access",
        label: "The US corporate stack, properly siloed",
        beats: [
          "LLC, EIN, registered agent, and virtual mailing address in your name",
          "Antidetect browser + US proxy so the device fingerprint matches the address",
          "Banking and a US business phone line that won't tip off the platforms",
          "First 5 GTINs allocated from your own GS1 prefix",
        ],
        anchorSlugs: [
          "us-llc-formation",
          "us-ein-application",
          "us-registered-agent",
          "us-virtual-mailing-address",
          "us-digital-silo",
          "us-siloed-banking",
          "us-trust-telecom",
          "gs1-gtin-pack",
        ],
      },
      {
        phase: "storefront",
        label: "Shopify base, ready to take an order",
        beats: [
          "Shopify build with the apps that actually matter",
          "Use-in-Commerce evidence captured so the trademark side is clean",
          "First 10 SKU listings created",
        ],
        anchorSlugs: [
          "shopify-base-build",
          "shopify-use-in-commerce-evidence",
          "amazon-listing-creation",
        ],
      },
    ],
    wizardSituation: "own-brand",
    engagementNote: "Use the wizard to assemble the exact LLC + storefront stack for your launch quarter.",
    pitch: "Test your flagship products to the US consumer before committing to massive inventory runs. You own the LLC, domain, and brand equity.",
    proofPoint: "Sovereign Clean Hands model — every asset is yours. JITTS takes 0% equity.",
    ctaLabel: "Build your sovereign US brand",
    image: usWarehouseImg,
    featured: true,
    outcomes: [
      "Clean US LLC, EIN, banking, and digital silo in your name",
      "Shopify storefront live with your first 10 SKUs",
      "0% equity — every login transferred to you",
    ],
  },
  {
    slug: "omnichannel-empire",
    tier: "enterprise",
    rail: "sovereign",
    number: 6,
    name: "Omnichannel Export Empire",
    tagline: "Shopify + Amazon + Walmart — launched together, run as one.",
    profile: "Established manufacturers launching on Shopify, Amazon, and Walmart simultaneously with a catalog of 20+ SKUs.",
    deliverables: [
      "Complete Clean Hands Foundation",
      "Shopify + Amazon Seller Central + Walmart Marketplace approval",
      "Marketplace Brand Registry enrollment",
      "GS1 prefix with first 5 GTINs included",
      "Marketplace listings for your first 25 SKUs",
      "Reverse-logistics 3PL setup",
      "Multi-channel inventory sync setup",
    ],
    investment: 1599,
    investmentNote: "Includes 5 GTINs and 25 SKU listings. Additional at standard per-unit rates.",
    headline: "Dominate Shopify, Amazon, and Walmart simultaneously.",
    narrative: [
      "Most factories launch one channel at a time and watch the others atrophy while they figure out the first. Omnichannel is the opposite play: three channels approved, listed, and inventory-synced from day one, so the channel that proves out gets all your spend instead of all your patience.",
      "Same Clean Hands foundation as Lean Brand Tester, but sized for 25 SKUs across Shopify, Amazon Seller Central with Brand Registry, and a Walmart Marketplace seat we hold (80%+ of international applicants get rejected). Plus the 3PL and inventory sync so a Walmart order ships from the same pool as an Amazon one.",
    ],
    forYouIf: [
      "You have 20+ SKUs ready and US inventory in motion",
      "You want to test Shopify, Amazon, and Walmart in parallel",
      "You can fund a launch quarter without needing first-month revenue",
      "You'll commit to managing all three channels (we can run the engines, but the bandwidth has to exist)",
    ],
    notForYouIf: [
      "You have fewer than 10 SKUs — start with Lean Brand Tester",
      "You only want one channel live — see the wizard for a focused scope",
    ],
    stages: [
      {
        phase: "market-access",
        label: "Same Clean Hands stack, sized for three channels",
        beats: [
          "Full LLC, EIN, digital silo, banking, telecom",
          "GS1 prefix, Amazon Brand Registry, Walmart Marketplace approval",
        ],
        anchorSlugs: [
          "us-llc-formation",
          "us-ein-application",
          "us-digital-silo",
          "us-siloed-banking",
          "us-trust-telecom",
          "gs1-gtin-pack",
          "amazon-walmart-approval",
          "brand-registry-enrollment",
        ],
      },
      {
        phase: "storefront",
        label: "Three storefronts, one catalog",
        beats: [
          "Shopify base build with multi-channel sync hooks",
          "25 SKU listings across Amazon and Walmart",
          "B2B size-run portal if you also sell wholesale",
        ],
        anchorSlugs: [
          "shopify-base-build",
          "amazon-listing-creation",
          "b2b-size-run-portal",
        ],
      },
      {
        phase: "market-access",
        label: "Logistics that don't bottleneck the launch",
        beats: [
          "Reverse-logistics 3PL set up for returns",
          "Multi-channel inventory sync so the same SKU pool feeds all three",
        ],
        anchorSlugs: [
          "reverse-logistics-3pl",
          "multi-channel-inventory-sync",
        ],
      },
    ],
    wizardSituation: "own-brand",
    engagementNote: "Send your SKU sheet and target launch month — we'll back-plan the three-channel timeline.",
    pitch: "For established factories with proven catalogs ready to capture maximum US market share.",
    proofPoint: "Triple-platform approval, brand registry, and multi-channel inventory sync.",
    ctaLabel: "Scale your export empire",
    image: usWarehouseImg,
  },
  {
    slug: "us-clean-hands-only",
    tier: "beginner",
    rail: "sovereign",
    number: 7,
    name: "US Clean Hands — Foundation Only",
    tagline: "Just the LLC, EIN, banking, telecom, and digital silo — no storefront yet.",
    profile: "Factories who want US sovereignty in place — incorporated, bankable, marketplace-eligible — without yet committing to a Shopify build or marketplace launch.",
    deliverables: [
      "US LLC formation + EIN application",
      "Registered agent + virtual mailing address (year 1)",
      "Antidetect browser + US residential proxy (digital silo)",
      "Siloed Wise / Mercury banking introduction",
      "US business telecom number provisioning",
    ],
    investment: 649,
    investmentNote: "State filing fees, registered agent year-2 renewals, and banking minimums billed by providers directly.",
    headline: "Open the US company properly. Storefront can wait.",
    narrative: [
      "A US LLC isn't just paperwork — it's the precondition for getting paid by Stripe, getting approved on TikTok Shop, getting a Wise USD account, and getting your trademark registered in your own name. Most factories try to shortcut it with a friend's entity and lose the whole stack 90 days later.",
      "This bundle is just the foundation: LLC and EIN in your name, registered agent and US address that survive marketplace KYC, the antidetect browser and US proxy so your device fingerprint matches the company address, and banking and telecom that won't get frozen. When you're ready for the storefront, the rails are already there.",
    ],
    forYouIf: [
      "You want US sovereignty but aren't ready to commit to a launch this quarter",
      "You're applying for TikTok Shop, Stripe, or Wise USD and need a real US entity",
      "You want your US trademark application filed in your own name, not a partner's",
      "You're hiring a US-side fulfilment partner who needs a US-domiciled counterparty",
    ],
    notForYouIf: [
      "You're ready to launch a storefront this quarter — go straight to Lean Brand Tester",
      "You don't need US sovereignty yet — start with Factory Credibility Starter",
    ],
    stages: [
      {
        phase: "market-access",
        label: "The corporate shell, done in your name",
        beats: [
          "LLC formation in Wyoming or Delaware (your choice)",
          "EIN application filed with IRS",
          "Registered agent and virtual mailing address year 1",
        ],
        anchorSlugs: [
          "us-llc-formation",
          "us-ein-application",
          "us-registered-agent",
          "us-virtual-mailing-address",
        ],
      },
      {
        phase: "market-access",
        label: "The silo so the platforms believe you",
        beats: [
          "Antidetect browser + dedicated US residential proxy",
          "Wise or Mercury banking introduction, US business phone line",
        ],
        anchorSlugs: [
          "us-digital-silo",
          "us-siloed-banking",
          "us-trust-telecom",
        ],
      },
    ],
    wizardSituation: "own-brand",
    engagementNote: "Tell us your state preference and we'll sequence the filings so banking and EIN don't bottleneck.",
    pitch: "Get the US company right the first time. Storefront, listings, and ads layer on later — when you're ready.",
    ctaLabel: "Open the US company",
  },
  {
    slug: "us-market-intelligence",
    tier: "growth",
    rail: "sovereign",
    number: 8,
    name: "US Market Intelligence Pack",
    tagline: "Know which products to build before you build them.",
    profile: "Factories deciding what to manufacture next for the US market and tired of guessing which SKUs will move.",
    deliverables: [
      "US Competitor & Margin Blueprint",
      "Product Expansion Matrix",
    ],
    investment: 549,
    investmentNote: "One-time research engagement. Delivered as a written report plus a 60-minute walkthrough call.",
    headline: "Stop guessing which SKUs to ship.",
    narrative: [
      "Most factories pick the next product to manufacture based on a salesman's hunch and a single Amazon search. The expensive lessons come 90 days later when the container lands and the margin doesn't.",
      "This pack runs the numbers properly: who's selling the same category in the US right now, what their landed cost likely is, what your WFS and FBA margins look like at three price points, and which adjacent SKUs you could expand into with the same factory line. A written report plus a walkthrough call.",
    ],
    forYouIf: [
      "You're picking your next SKU line and want the math, not the hunch",
      "You're modeling WFS or FBA economics for the first time",
      "You're already selling and considering category expansion",
      "You want a second opinion before committing factory capacity",
    ],
    notForYouIf: [
      "You haven't built any US infrastructure yet — start with Lean Brand Tester or US Clean Hands",
      "You want execution, not analysis — see Omnichannel Export Empire",
    ],
    stages: [
      {
        phase: "growth",
        label: "Research that informs the next factory decision",
        beats: [
          "Competitor blueprint at your price point with margin estimates",
          "Expansion matrix mapping adjacent SKUs against US demand and your line capacity",
        ],
        anchorSlugs: [
          "us-competitor-margin-blueprint",
          "product-expansion-matrix",
        ],
      },
    ],
    wizardSituation: "already-selling",
    engagementNote: "Send your top-3 candidate SKUs and we'll scope the research within one business day.",
    pitch: "Modeled WFS and FBA margins plus US search demand.",
    ctaLabel: "Run the numbers",
  },

  // ---------------- FAST-TRACK & GROWTH RAIL ----------------
  {
    slug: "dignitas-fast-track",
    tier: "beginner",
    rail: "fast-track",
    number: 9,
    name: "Dignitas Fast-Track",
    tagline: "Seller-of-record fast-track — launch on US marketplaces without your own LLC.",
    profile: "Manufacturers who want immediate US retail volume without spending 8+ months on a US LLC, EIN, banking, and trademark.",
    deliverables: [
      "Dignitas™ Brand Licensing & Liability Firewall",
      "First 5 GS1 GTIN allocations included",
      "Cross-Border Payment & Routing integration",
      "Dignitas™-branded listings for your first 5 SKUs",
      "Per-platform setup line items added on top",
    ],
    investment: 799,
    investmentNote: "Includes 5 GTINs and 5 SKU listings. Per-platform setup fees added on top. 1.5–2.5% technical routing fee applies on sales. Logo must be permanently affixed to each unit.",
    headline: "Skip the LLC. Launch on the US marketplaces you choose.",
    narrative: [
      "Building your own US brand the right way takes a quarter. Some factories don't have a quarter — there's idle capacity right now, a buyer asking for FOB-US pricing, or a cashflow gap that won't wait.",
      "Dignitas is the fast lane. You produce; we list under our pre-approved US trademark with logo permanent-affixed to each unit. A liability firewall protects both sides, GS1 GTINs are issued from our pool, cross-border payments route through our rails, and a 1.5–2.5% technical routing fee applies on sales. When you graduate to your own brand, the cashflow you generated stays with you.",
    ],
    forYouIf: [
      "You have ESPR-ready product and idle capacity now",
      "You're fine listing under our trademark for the first 6–18 months",
      "You can permanent-affix our logo to each unit",
      "Speed-to-revenue matters more than brand equity at this stage",
    ],
    notForYouIf: [
      "Brand equity is the whole point of going to the US — use Lean Brand Tester instead",
      "You only sell B2B wholesale, not retail — start with Factory Credibility Starter",
    ],
    stages: [
      {
        phase: "foundation",
        label: "Just enough brand to look right on the listing",
        beats: [
          "Identity kit and packaging aligned to the Dignitas™ co-mark",
        ],
        anchorSlugs: [
          "brand-identity-kit",
          "packaging-label-system",
        ],
      },
      {
        phase: "market-access",
        label: "The Dignitas rails",
        beats: [
          "Brand licensing agreement and liability firewall",
          "GS1 GTINs allocated from our pool",
          "Cross-border payment routing end-to-end",
          "Per-SKU listing creation under the Dignitas™ trademark",
        ],
        anchorSlugs: [
          "dignitas-brand-licensing",
          "gs1-gtin-pack",
          "cross-border-payment-routing",
          "dignitas-listing-creation",
        ],
      },
      {
        phase: "market-access",
        label: "EU compliance if your SKUs ship there too",
        beats: [
          "DPP audit, schema, tags, and hosting sized to your SKU count",
          "Authorised rep and product-liability broker for ESPR enforcement",
        ],
        anchorSlugs: [
          "dpp-data-audit",
          "dpp-schema-build",
          "qr-nfc-tag-integration",
          "dpp-passport-hosting",
          "eu-authorised-representative",
          "product-liability-insurance",
        ],
      },
    ],
    wizardSituation: "us-now",
    engagementNote: "Open a Dignitas inquiry and we'll send the licensing terms, fee structure, and a unit-economics worksheet.",
    pitch: "Getting approved on Walmart, Amazon Brand Registry, or TikTok Shop is hard. We provide the operational bypass on any platform you want to be on.",
    proofPoint: "Over 80% of international Walmart applicants are rejected. We're already approved.",
    ctaLabel: "Pick your platforms",
    image: usWarehouseImg,
    featured: true,
    outcomes: [
      "Live on US marketplaces in weeks, not quarters — no LLC required",
      "Dignitas™ brand licensing + liability firewall protecting both sides",
      "GS1 GTINs and cross-border payment rails handled for you",
    ],
  },
  {
    slug: "always-on-social-studio",
    tier: "growth",
    rail: "fast-track",
    number: 10,
    name: "Always-On Social Studio",
    tagline: "Brand identity + content engine running every month.",
    profile: "Factories or brands that need consistent on-brand social presence between expos and product drops.",
    deliverables: [
      "Brand identity kit",
      "Social profiles across FB / IG / LinkedIn",
      "Studio shoot day + 10 per-SKU shots",
      "Short-form video pack for 3 SKUs",
      "Launch month of Social Content Pro",
    ],
    investment: 649,
    investmentNote: "Launch month included. Continuing is $300/mo Social Content Pro, opt-in, cancel anytime.",
    headline: "Stop ghosting your followers between expos.",
    narrative: [
      "Buyers vet you on Instagram before they reply to your email. An account that posts twice a year — once before ISPO, once after — tells them you're not really in the market. So does an account that posts daily but looks nothing like your catalog.",
      "This is the engine: a real identity kit so every post looks like the same company, a studio shoot day that fuels 90 days of content, short-form video on your three hero SKUs, and the launch month of an actual cadence on FB, IG, and LinkedIn. Continue at $300/mo or stop after the launch — your choice.",
    ],
    forYouIf: [
      "You post inconsistently or not at all between expos",
      "Your social grid looks nothing like your brand identity",
      "You want short-form video on your hero SKUs but don't have the kit",
      "You'd run a monthly content cadence if it didn't require an internal hire",
    ],
    notForYouIf: [
      "You haven't built basic credibility yet — start with Factory Credibility Starter",
      "You only sell wholesale and never to end consumers — skip this rail",
    ],
    stages: [
      {
        phase: "foundation",
        label: "Identity and profiles, properly set up",
        beats: [
          "Brand identity kit and guidelines",
          "FB, IG, and LinkedIn profiles set up to spec",
        ],
        anchorSlugs: [
          "brand-identity-kit",
          "brand-guidelines-doc",
          "facebook-business-page",
          "instagram-business-setup",
          "linkedin-company-page",
        ],
      },
      {
        phase: "storefront",
        label: "Content that fuels 90 days",
        beats: [
          "Studio shoot day with 10 per-SKU shots",
          "Short-form video pack on 3 hero SKUs",
        ],
        anchorSlugs: [
          "studio-shoot-day-rate",
          "per-sku-shot",
          "product-video-pack",
        ],
      },
      {
        phase: "growth",
        label: "The launch month of a real cadence",
        beats: [
          "Social Content Pro launch month — calendar built, posts scheduled, engagement managed",
        ],
        anchorSlugs: [
          "social-content-calendar-build",
          "social-content-pro",
        ],
      },
    ],
    wizardSituation: "credibility",
    engagementNote: "Send your top 3 SKUs and we'll storyboard the shoot day before booking the slot.",
    pitch: "Buyers vet you on Instagram before they reply to your email.",
    ctaLabel: "Turn on the content engine",
    monthlyAfter: 300,
    image: socialStudioImg,
  },
  {
    slug: "paid-ads-ignition",
    tier: "growth",
    rail: "fast-track",
    number: 11,
    name: "Paid Ads Ignition",
    tagline: "Google + Meta wired up with Klaviyo retention behind them.",
    profile: "Sovereign US storefronts (or Dignitas-listed brands) ready to spend on ads with retention captured properly.",
    deliverables: [
      "Negative-CAC Google Ads infrastructure",
      "Klaviyo retention flows build",
      "Launch month of Google Ads management",
      "Launch month of Meta Ads management",
    ],
    investment: 649,
    investmentNote: "Launch month included. Continuing is $250/mo per channel. Ad spend billed by platform.",
    headline: "Spend your first ad dollar with a retention flow already waiting.",
    narrative: [
      "Most factories burn their first $2k in ads with no email capture, no retargeting, and no welcome flow — then conclude that ads don't work. They worked. The funnel didn't.",
      "Ignition builds the funnel first: Klaviyo welcome, browse-abandon, and post-purchase flows, plus the Google and Meta account structure so every visitor either converts or gets remarketed. The launch month is included. After that it's $250/mo per channel, opt-in, cancel anytime.",
    ],
    forYouIf: [
      "Your storefront is live and ready to take ad traffic",
      "You haven't set up Klaviyo flows yet (or you have but they're stale)",
      "You want to spend on Google and Meta but haven't structured the accounts",
      "You're committing $1k+ in monthly ad spend",
    ],
    notForYouIf: [
      "Your storefront isn't live yet — see Lean Brand Tester first",
      "You're focused on marketplace traffic, not D2C ads — see Amazon Growth Engine",
    ],
    stages: [
      {
        phase: "growth",
        label: "Infrastructure first, spend second",
        beats: [
          "Negative-CAC Google Ads account structure",
          "Klaviyo welcome, browse-abandon, and post-purchase flows",
        ],
        anchorSlugs: [
          "paid-ads-launch-build",
          "klaviyo-flows-build",
        ],
      },
      {
        phase: "growth",
        label: "The launch month, both channels",
        beats: [
          "Google Ads management — campaigns built, bids managed",
          "Meta Ads management — creative variants, audience structure",
        ],
        anchorSlugs: [
          "google-ads-management",
          "meta-ads-management",
        ],
      },
    ],
    wizardSituation: "already-selling",
    engagementNote: "Send your storefront URL and monthly ad-spend target — we'll size the launch to it.",
    pitch: "Most factories burn their first $2k in ads with no email capture and no retargeting.",
    ctaLabel: "Ignite paid traffic",
    monthlyAfter: 240,
    image: paidAdsImg,
  },
  {
    slug: "amazon-growth-engine",
    tier: "growth",
    rail: "fast-track",
    number: 12,
    name: "Amazon Growth Engine",
    tagline: "A+ content + PPC + listing optimization on your top SKUs.",
    profile: "Sovereign sellers already live on Amazon who need to move from listed to ranking.",
    deliverables: [
      "Amazon engine launch build",
      "A+ content for 3 products",
      "Listings for 10 SKUs",
      "Short-form video pack for 3 SKUs",
      "Launch month of Amazon PPC + listing optimization",
    ],
    investment: 649,
    investmentNote: "Launch month included. Continuing is $300/mo PPC + $200/mo optimization, each opt-in.",
    headline: "Turn listings into rankings.",
    narrative: [
      "Amazon rewards velocity, content, and conversion — not just having a listing. A SKU with a thin description, three phone photos, and no PPC sits at page 12 forever, regardless of how good the product is.",
      "This is the engine that fixes that on your top 10 SKUs: A+ content on the three hero products, short-form video for the listing carousel, full listing pass with keywords and bullets, and the launch month of PPC plus listing optimization. After the launch, the retainers are opt-in.",
    ],
    forYouIf: [
      "You're already live on Amazon and not ranking",
      "Your top 10 SKUs deserve A+ content but don't have it",
      "You're spending on PPC without structure or want to start",
      "You'd run a monthly PPC retainer if the launch was built first",
    ],
    notForYouIf: [
      "You haven't gotten approved on Amazon yet — see Omnichannel Export Empire or Dignitas Fast-Track",
      "You're focused on D2C, not marketplace — see Paid Ads Ignition",
    ],
    stages: [
      {
        phase: "storefront",
        label: "Listings that convert before you spend on ads",
        beats: [
          "A+ content for your 3 hero products",
          "Full listing creation/refresh on 10 SKUs",
          "Short-form video pack for the listing carousel",
        ],
        anchorSlugs: [
          "amazon-aplus-content",
          "amazon-listing-creation",
          "product-video-pack",
        ],
      },
      {
        phase: "growth",
        label: "Engine launch + the first month of running it",
        beats: [
          "Amazon engine launch build",
          "Launch month of PPC management",
          "Launch month of marketplace listing optimization",
        ],
        anchorSlugs: [
          "amazon-engine-launch",
          "amazon-ppc-management",
          "marketplace-listing-optimization",
        ],
      },
    ],
    wizardSituation: "already-selling",
    engagementNote: "Send your top-10 ASINs and we'll audit them before quoting the launch.",
    pitch: "Amazon rewards velocity, content, and conversion.",
    ctaLabel: "Grow on Amazon",
    monthlyAfter: 230,
  },
];

// ============================================================
// Helpers
// ============================================================
export function getService(slug: string) {
  return SERVICES.find((s) => s.slug === slug);
}
export function getBundle(slug: string) {
  return BUNDLES.find((b) => b.slug === slug);
}
export function servicesByPhase(phase: Phase) {
  return SERVICES.filter((s) => s.phase === phase);
}
export function servicesBySubgroup(phase: Phase, subgroup: string) {
  return SERVICES.filter((s) => s.phase === phase && s.subgroup === subgroup);
}
export function servicesByBundle(bundleSlug: string) {
  return SERVICES.filter((s) => s.bundles.includes(bundleSlug));
}

// Auto-included core, computed from steps 1–3 of the wizard.
export function getCoreServiceSlugs(input: {
  situationId?: SituationId;
  platformIds?: string[];
}): string[] {
  const out = new Set<string>();
  for (const s of SERVICES) {
    if (!s.appliesTo) continue;
    const sitMatch = !!input.situationId && (s.appliesTo.situations ?? []).includes(input.situationId);
    const platMatch =
      (input.platformIds ?? []).some((p) => (s.appliesTo!.platforms ?? []).includes(p));
    if (sitMatch || platMatch) out.add(s.slug);
  }
  return Array.from(out);
}

// ============================================================
// Bundle savings (preserved for marketing pages)
// ============================================================
type BundleExtras = Record<string, { qty?: number; monthMonths?: number; extraImages?: number }>;
const BUNDLE_EXTRAS: Record<string, BundleExtras> = {
  "trust-foundation": { "nfc-card-founder": { qty: 1 } },
  "expo-domination-kit": {
    "nfc-card-founder": { qty: 1 },
    "nfc-card-sales-rep": { qty: 4 },
  },
  "eu-compliance-launchpad": { "qr-nfc-tag-integration": { qty: 100 } },
  "always-on-social-studio": {
    "per-sku-shot": { qty: 10 },
    "product-video-pack": { qty: 3 },
    "social-content-pro": { monthMonths: 1 },
  },
  "paid-ads-ignition": {
    "google-ads-management": { monthMonths: 1 },
    "meta-ads-management": { monthMonths: 1 },
  },
  "amazon-growth-engine": {
    "amazon-aplus-content": { qty: 3 },
    "amazon-listing-creation": { qty: 10 },
    "product-video-pack": { qty: 3 },
    "amazon-ppc-management": { monthMonths: 1 },
    "marketplace-listing-optimization": { monthMonths: 1 },
  },
  "dignitas-fast-track": { "dignitas-listing-creation": { qty: 5 } },
  "lean-brand-tester": { "amazon-listing-creation": { qty: 10 } },
  "omnichannel-empire": { "amazon-listing-creation": { qty: 25 } },
  "alibaba-gold-launch": {},
  "us-clean-hands-only": {},
};

export type BundleSavings = {
  listPrice: number;
  savings: number;
  percent: number;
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

// ============================================================
// Pricing helpers
// ============================================================
export function formatPrice(p: Service["price"]): string {
  const amt = `$${p.amount.toLocaleString(undefined, { maximumFractionDigits: 2 })}`;
  switch (p.type) {
    case "flat": return `${amt} flat`;
    case "admin": return `${amt} admin`;
    case "base": return `${amt} base`;
    case "perUnit": return `${amt} per ${p.unit ?? "unit"}`;
    case "monthly": return `${amt} / month`;
  }
}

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

// ============================================================
// Wizard: situations, budget, platforms (unchanged shape)
// ============================================================
export type Situation = {
  id: SituationId;
  label: string;
  description: string;
  suggestedPlatforms: string[];
};

export const SITUATIONS: Situation[] = [
  {
    id: "credibility",
    label: "I look unprofessional to international buyers",
    description: "Your factory has no real online presence — buyers can't find or verify you.",
    suggestedPlatforms: [],
  },
  {
    id: "expo",
    label: "I'm about to attend an international expo",
    description: "ISPO, Medica, Canton Fair, MAGIC — you need to walk in with a polished kit.",
    suggestedPlatforms: ["alibaba-gold"],
  },
  {
    id: "eu-customs",
    label: "My goods are getting blocked at EU customs",
    description: "ESPR / Digital Product Passport enforcement is hitting your shipments.",
    suggestedPlatforms: [],
  },
  {
    id: "us-now",
    label: "I want US revenue fast — without setting up an LLC",
    description: "Skip the trademark and entity setup. Sell under our seller-of-record.",
    suggestedPlatforms: ["walmart", "amazon"],
  },
  {
    id: "own-brand",
    label: "I want to build my own US brand",
    description: "Your own LLC, EIN, trademark, and storefront. You own everything.",
    suggestedPlatforms: ["shopify"],
  },
  {
    id: "already-selling",
    label: "I'm already selling — I need growth",
    description: "You have listings live. You need rankings, ads, content, and retention.",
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
  { id: "starter", label: "Under $500",       oneTimeMin: 0,    oneTimeMax: 500,   blurb: "One focused need, no growth retainers." },
  { id: "small",   label: "$500 – $1,500",    oneTimeMin: 500,  oneTimeMax: 1500,  blurb: "One bundle plus one platform, room for a small add-on." },
  { id: "mid",     label: "$1,500 – $3,500",  oneTimeMin: 1500, oneTimeMax: 3500,  blurb: "Multi-platform launch with one growth program layered in." },
  { id: "large",   label: "$3,500+",          oneTimeMin: 3500, oneTimeMax: Infinity, blurb: "Full stack — biggest volume discount." },
];

export type Platform = {
  id: string;
  label: string;
  category: "marketplace" | "d2c" | "b2b" | "social-commerce" | "vertical";
  laborFee: number;
  passThroughFee: number;
  passThroughLabel: string;
  passThroughNote: string;
  growthBundleSlug?: string;
  growthRetainers?: { serviceSlug: string; label: string; monthly: number }[];
  blurb: string;
};

export const PLATFORMS: Platform[] = [
  {
    id: "amazon", label: "Amazon US (Seller Central)", category: "marketplace",
    laborFee: 499, passThroughFee: 0, passThroughLabel: "",
    passThroughNote: "Amazon's $39.99/mo Pro Seller plan billed by Amazon. Brand Registry requires a registered trademark.",
    growthBundleSlug: "amazon-growth-engine",
    growthRetainers: [
      { serviceSlug: "amazon-ppc-management", label: "Amazon PPC management", monthly: 300 },
      { serviceSlug: "marketplace-listing-optimization", label: "Listing optimization", monthly: 200 },
    ],
    blurb: "Largest US marketplace. Seller-of-record route available if you don't have a US LLC.",
  },
  {
    id: "walmart", label: "Walmart Marketplace (WFS)", category: "marketplace",
    laborFee: 399, passThroughFee: 0, passThroughLabel: "",
    passThroughNote: "Walmart takes commission per order. Dignitas seller-of-record route bypasses their 80%+ rejection rate.",
    growthRetainers: [
      { serviceSlug: "marketplace-listing-optimization", label: "Walmart listing management", monthly: 200 },
    ],
    blurb: "US retail traffic at lower CPC than Amazon. Hard to get approved — we have the seat.",
  },
  {
    id: "shopify", label: "Shopify (your own D2C store)", category: "d2c",
    laborFee: 449, passThroughFee: 0, passThroughLabel: "Shopify subscription billed by Shopify",
    passThroughNote: "Shopify Basic is $39/mo, billed by Shopify directly.",
    growthBundleSlug: "paid-ads-ignition",
    growthRetainers: [
      { serviceSlug: "google-ads-management", label: "Google Ads management", monthly: 250 },
      { serviceSlug: "meta-ads-management", label: "Meta (FB+IG) Ads management", monthly: 250 },
    ],
    blurb: "Own your storefront, own your customer data. Pairs with Klaviyo + paid ads.",
  },
  {
    id: "ebay", label: "eBay", category: "marketplace",
    laborFee: 249, passThroughFee: 0, passThroughLabel: "",
    passThroughNote: "Store subscription optional, billed by eBay. Final-value fees per sale.",
    growthRetainers: [
      { serviceSlug: "marketplace-listing-optimization", label: "Promoted Listings management", monthly: 200 },
    ],
    blurb: "Underrated channel for refurb, factory-direct, and sport-goods categories.",
  },
  {
    id: "etsy", label: "Etsy", category: "marketplace",
    laborFee: 199, passThroughFee: 0, passThroughLabel: "Listing fees billed by Etsy",
    passThroughNote: "Roughly $0.20 per listing plus transaction fees, billed by Etsy.",
    growthRetainers: [
      { serviceSlug: "marketplace-listing-optimization", label: "Etsy Ads management", monthly: 180 },
    ],
    blurb: "Handmade and small-batch categories.",
  },
  {
    id: "tiktok-shop", label: "TikTok Shop US", category: "social-commerce",
    laborFee: 349, passThroughFee: 0, passThroughLabel: "",
    passThroughNote: "Requires US LLC + EIN. If you don't have one, Clean Hands stack needed first.",
    growthRetainers: [
      { serviceSlug: "social-content-pro", label: "TikTok creator content + ads", monthly: 300 },
    ],
    blurb: "Fastest-growing social-commerce channel in the US.",
  },
  {
    id: "faire", label: "Faire (B2B wholesale)", category: "b2b",
    laborFee: 299, passThroughFee: 0, passThroughLabel: "",
    passThroughNote: "Faire commission per first-order and reorders, billed by Faire.",
    growthRetainers: [
      { serviceSlug: "marketplace-listing-optimization", label: "Faire merchandising", monthly: 180 },
    ],
    blurb: "Reach 700k+ US independent retailers.",
  },
  {
    id: "alibaba-gold", label: "Alibaba Gold Supplier", category: "b2b",
    laborFee: 499, passThroughFee: 1999, passThroughLabel: "Alibaba Gold Supplier membership (year 1)",
    passThroughNote: "Gold Supplier tier is $1,999/yr billed by Alibaba.",
    growthRetainers: [
      { serviceSlug: "marketplace-listing-optimization", label: "Alibaba RFQ + keyword ads", monthly: 250 },
    ],
    blurb: "Required if you want serious B2B inbound from Alibaba.",
  },
  {
    id: "alibaba-verified", label: "Alibaba Verified Supplier (upgrade)", category: "b2b",
    laborFee: 799, passThroughFee: 5999, passThroughLabel: "Alibaba Verified tier + third-party audit",
    passThroughNote: "Verified tier with onsite audit is ~$5,999/yr billed by Alibaba.",
    growthRetainers: [
      { serviceSlug: "marketplace-listing-optimization", label: "Alibaba RFQ + keyword ads", monthly: 250 },
    ],
    blurb: "Top-tier Alibaba badge — only worth it if Alibaba is a primary channel.",
  },
];

export function getPlatform(id: string) {
  return PLATFORMS.find((p) => p.id === id);
}

// Volume discount tiers — applied to one-time LABOR subtotal only.
export const VOLUME_DISCOUNT_TIERS: { min: number; pct: number; label: string }[] = [
  { min: 0,    pct: 0,  label: "" },
  { min: 1000, pct: 5,  label: "5% off at $1,000+" },
  { min: 2000, pct: 8,  label: "8% off at $2,000+" },
  { min: 3500, pct: 12, label: "12% off at $3,500+" },
  { min: 6000, pct: 15, label: "15% off at $6,000+" },
];

export function volumeTierFor(laborSubtotal: number) {
  let active = VOLUME_DISCOUNT_TIERS[0];
  for (const t of VOLUME_DISCOUNT_TIERS) if (laborSubtotal >= t.min) active = t;
  const next = VOLUME_DISCOUNT_TIERS.find((t) => t.min > laborSubtotal);
  return { active, next };
}

// ============================================================
// Proposal builder — atomic services + platforms + recurring
// ============================================================
export type ProposalLineItem = {
  kind: "service" | "platform-labor" | "platform-passthrough" | "recurring";
  slug: string;
  label: string;
  sublabel?: string;
  phase?: Phase;
  subgroup?: string;
  amount: number;
  monthly?: number;
  passThrough?: boolean;
};

export type ProposalInput = {
  situationId?: SituationId;
  budgetId?: string;
  serviceSlugs: string[];          // user-picked atomic services (incl. core ones)
  platformIds: string[];
  customPlatform?: string;
  recurringSlugs: string[];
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
  yearOneTotal: number;
  nextTier?: { min: number; pct: number; label: string };
  amountToNextTier?: number;
};

export function buildProposal(input: ProposalInput): ProposalResult {
  const labor: ProposalLineItem[] = [];
  const passThrough: ProposalLineItem[] = [];
  const recurring: ProposalLineItem[] = [];

  // Atomic services (skip recurring; those go in recurringSlugs)
  const seen = new Set<string>();
  for (const slug of input.serviceSlugs) {
    if (seen.has(slug)) continue;
    seen.add(slug);
    const svc = getService(slug);
    if (!svc) continue;
    if (svc.delivery === "recurring") {
      // Recurring services flow into recurring list automatically
      recurring.push({
        kind: "recurring",
        slug: svc.slug,
        label: svc.title,
        sublabel: "Starts month 2 — cancel anytime",
        phase: svc.phase,
        subgroup: svc.subgroup,
        amount: 0,
        monthly: svc.price.amount,
      });
      continue;
    }
    labor.push({
      kind: "service",
      slug: svc.slug,
      label: svc.title,
      sublabel: svc.summary,
      phase: svc.phase,
      subgroup: svc.subgroup,
      amount: svc.price.amount,
    });
  }

  // Platforms
  for (const pid of input.platformIds) {
    const p = getPlatform(pid);
    if (!p) continue;
    labor.push({
      kind: "platform-labor",
      slug: p.id,
      label: `${p.label} — setup`,
      sublabel: p.passThroughNote || undefined,
      amount: p.laborFee,
    });
    if (p.passThroughFee > 0) {
      passThrough.push({
        kind: "platform-passthrough",
        slug: `${p.id}-passthrough`,
        label: p.passThroughLabel,
        sublabel: `Paid by you directly. Not collected by JITTS.`,
        amount: p.passThroughFee,
        passThrough: true,
      });
    }
  }

  if (input.customPlatform && input.customPlatform.trim()) {
    labor.push({
      kind: "platform-labor",
      slug: "custom-platform",
      label: `${input.customPlatform.trim()} — setup (quoted on call)`,
      sublabel: "Priced on your free consultation. Typically $200–$600 labor.",
      amount: 0,
    });
  }

  // Opt-in extra recurring (over and above any auto from services)
  for (const slug of input.recurringSlugs) {
    if (recurring.some((r) => r.slug === slug)) continue;
    const svc = getService(slug);
    if (!svc || svc.price.type !== "monthly") continue;
    recurring.push({
      kind: "recurring",
      slug: svc.slug,
      label: svc.title,
      sublabel: "Starts month 2 — cancel anytime",
      phase: svc.phase,
      subgroup: svc.subgroup,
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
    labor, passThrough, recurring,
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
