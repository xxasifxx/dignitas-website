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
    appliesTo: { platforms: ["alibaba-gold"] },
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
    appliesTo: { situations: ["expo"] },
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
    appliesTo: { platforms: ["shopify"] },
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
    appliesTo: { platforms: ["shopify"] },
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
    appliesTo: { platforms: ["amazon", "walmart"] },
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

  // ============================================================
  // STUBS — [STUB — confirm pricing] — added by the conversational
  // wizard to cover real client shapes not in the original catalog.
  // These are functional line items with placeholder prices; review
  // before any client-facing send.
  // ============================================================
  {
    slug: "madrid-protocol-extension",
    phase: "market-access", subgroup: "us-clean-hands",
    title: "Trademark — Madrid Protocol extension to US",
    summary: "[STUB — confirm pricing] Extend an existing foreign trademark into the US via WIPO.",
    description: "If you already hold a registered trademark in another jurisdiction, we file the US designation under the Madrid Protocol — cheaper and faster than filing fresh, and preserves your priority date.",
    price: { type: "flat", amount: 650 },
    delivery: "one-time",
    bundles: [],
    icon: Stamp,
  },
  {
    slug: "brand-asset-migration-audit",
    phase: "foundation", subgroup: "brand-identity",
    title: "Brand asset migration & audit",
    summary: "[STUB — confirm pricing] Audit existing brand assets and prepare them for a new market.",
    description: "Logo files, photography library, packaging artwork, and tone-of-voice docs reviewed for US-market fit. Outputs print-ready and web-ready versions; flags anything that needs reshoot or relicense before launch.",
    price: { type: "flat", amount: 280 },
    delivery: "one-time",
    bundles: [],
    icon: Palette,
  },
  {
    slug: "shopify-locale-expansion",
    phase: "storefront", subgroup: "owned-web",
    title: "Shopify locale expansion (.com from existing store)",
    summary: "[STUB — confirm pricing] Add a US storefront to an existing Shopify (.ca/.co.uk/etc).",
    description: "Configures Shopify Markets for the US locale on your existing store: USD pricing, US shipping zones, US tax automation, US-routed checkout, .com domain wiring. Preserves your existing customer data and reviews.",
    price: { type: "base", amount: 380 },
    delivery: "one-time",
    bundles: [],
    icon: Globe2,
  },
  {
    slug: "dignitas-bridge-with-parallel-llc",
    phase: "market-access", subgroup: "marketplaces",
    title: "Dignitas bridge — sell now, transition to your LLC",
    summary: "[STUB — confirm pricing] Revenue in weeks via Dignitas seller-of-record while your US entity bakes in parallel.",
    description: "We list under the Dignitas seller-of-record so you start collecting US revenue and reviews immediately. In parallel we stand up your own Clean Hands LLC, EIN, bank, and trademark. At month 6–12 we transition the listings, reviews, and ranking to your entity. Priced as a one-time setup; revenue-share governed by the standard Dignitas terms.",
    price: { type: "flat", amount: 750 },
    delivery: "one-time",
    bundles: [],
    icon: ArrowRightLeft,
  },
  {
    slug: "sourcing-qc-retainer",
    phase: "market-access", subgroup: "marketplaces",
    title: "Sourcing & QC retainer (Pakistan-side)",
    summary: "[STUB — confirm pricing] Boots-on-ground sourcing and quality control from our Sialkot team.",
    description: "For US-based or foreign founders sourcing from Pakistan: factory shortlisting, sample coordination, pre-production sample sign-off, and per-shipment QC inspection. Monthly retainer with a per-shipment inspection allowance.",
    price: { type: "monthly", amount: 450 },
    delivery: "recurring",
    bundles: [],
    icon: Truck,
  },
  {
    slug: "b2b-to-dtc-sprint",
    phase: "storefront", subgroup: "owned-web",
    title: "B2B → DTC launch sprint",
    summary: "[STUB — confirm pricing] Add your first DTC channel without abandoning your wholesale business.",
    description: "For factories or wholesale brands launching their first consumer-facing channel: SKU rationalization for DTC, MAP policy draft, Shopify build, initial paid ads spend, and a one-page playbook for keeping your wholesale buyers comfortable.",
    price: { type: "flat", amount: 950 },
    delivery: "one-time",
    bundles: [],
    icon: Briefcase,
  },
  {
    slug: "eu-expansion-from-us",
    phase: "market-access", subgroup: "eu-compliance",
    title: "EU expansion from an established US listing",
    summary: "[STUB — confirm pricing] Add EU as a second market for an existing US seller — paperwork bundle.",
    description: "For US-based sellers (Amazon, Shopify, Walmart) adding EU as a second market: EORI, EU authorised representative, product liability cover, DPP data scaffold, and Amazon EU marketplace approval. Re-uses your existing listings, photography, and reviews.",
    price: { type: "flat", amount: 1200 },
    delivery: "one-time",
    bundles: [],
    icon: Globe,
  },
  {
    slug: "rush-compliance-sprint",
    phase: "market-access", subgroup: "eu-compliance",
    title: "Rush EU compliance — single shipment",
    summary: "[STUB — confirm pricing] DPP + paperwork in time for a shipment already booked.",
    description: "Compressed timeline for factories with a buyer-mandated DPP or compliance demand for a specific shipment in the next 2–4 weeks. We drop nice-to-haves, focus on what border control actually scans, and ship the on-product tags by courier.",
    price: { type: "flat", amount: 1400 },
    delivery: "one-time",
    bundles: [],
    icon: Sparkles,
  },
  {
    slug: "rush-expo-sprint",
    phase: "storefront", subgroup: "expo-kit",
    title: "Rush expo kit — booth in <2 weeks",
    summary: "[STUB — confirm pricing] Compressed catalog + sizzle reel + NFC cards for a booked expo.",
    description: "For factories whose booth opens in less than two weeks: rush production of the catalog, a short factory sizzle reel cut from existing footage, NFC cards for every sales rep, and Alibaba Gold profile if the audience justifies it.",
    price: { type: "flat", amount: 1100 },
    delivery: "one-time",
    bundles: [],
    icon: Sparkles,
  },
];


// ============================================================
// Helpers
// ============================================================
export function getService(slug: string) {
  return SERVICES.find((s) => s.slug === slug);
}
export function servicesByPhase(phase: Phase) {
  return SERVICES.filter((s) => s.phase === phase);
}
export function servicesBySubgroup(phase: Phase, subgroup: string) {
  return SERVICES.filter((s) => s.phase === phase && s.subgroup === subgroup);
}

/**
 * Atomic services flagged as "core" for a given situation or platform stack —
 * used by the wizard and the bundle landing pages to pre-fill a starting stack.
 */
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

/**
 * Like getCoreServiceSlugs but also returns the human-readable reason(s)
 * each core slug was pulled in — so the wizard can show "Because you picked …".
 */
export function getCoreReasons(input: {
   situationId?: SituationId;
   platformIds?: string[];
}): { slug: string; reasons: string[] }[] {
   const sit = SITUATIONS.find((x) => x.id === input.situationId);
   const platformLabels: Record<string, string> = {};
   for (const pid of input.platformIds ?? []) {
     const p = PLATFORMS.find((x) => x.id === pid);
     if (p) platformLabels[pid] = p.label;
   }
   const out: { slug: string; reasons: string[] }[] = [];
   for (const s of SERVICES) {
     if (!s.appliesTo) continue;
     const reasons: string[] = [];
     if (sit && (s.appliesTo.situations ?? []).includes(sit.id)) {
       reasons.push(`Your situation: ${sit.label}`);
     }
     for (const pid of input.platformIds ?? []) {
       if ((s.appliesTo.platforms ?? []).includes(pid)) {
         reasons.push(`Platform you picked: ${platformLabels[pid] ?? pid}`);
       }
     }
     if (reasons.length) out.push({ slug: s.slug, reasons });
   }
   return out;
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
    label: "I want to launch or relocate a brand into a new market",
    description: "Whether you're a PK factory going greenfield, a PK brand expanding abroad, an established foreign brand (Canada/UK/AU/EU) entering the US, or a US-based founder sourcing abroad — this is the build-it-yourself path. Your own LLC, trademark, storefront, every login.",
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
  { min: 500,  pct: 10, label: "10% off at $500+" },
  { min: 1000, pct: 18, label: "18% off at $1,000+" },
  { min: 2000, pct: 25, label: "25% off at $2,000+" },
  { min: 3500, pct: 35, label: "35% off at $3,500+" },
  { min: 6000, pct: 45, label: "45% off at $6,000+" },
];

/** Hard ceiling on combined labor discount (volume + preset bundle bonus). */
export const MAX_COMBINED_LABOR_DISCOUNT_PCT = 60;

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
  /** Extra % off labor when the user is on a curated preset bundle stack. */
  bundleBonusPct?: number;
  /** Whether the preset bundle gate is satisfied (kept enough modules). */
  bundleGateMet?: boolean;
};

export type ProposalResult = {
  labor: ProposalLineItem[];
  passThrough: ProposalLineItem[];
  recurring: ProposalLineItem[];
  laborSubtotal: number;
  volumeDiscountPct: number;
  volumeDiscountAmt: number;
  bundleBonusPct: number;
  bundleBonusAmt: number;
  combinedDiscountPct: number;
  combinedDiscountAmt: number;
  capReached: boolean;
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

  // Preset bundle bonus stacks on top of the volume discount, applied to the
  // *remaining* labor after volume comes off. Only active when the gate is met.
  const bonusPctRequested =
    input.bundleGateMet && input.bundleBonusPct ? input.bundleBonusPct : 0;
  const laborAfterVolume = laborSubtotal - volumeDiscountAmt;
  let bundleBonusAmt = Math.round((laborAfterVolume * bonusPctRequested) / 100);

  // Hard cap on combined labor discount.
  const maxCombined = Math.round((laborSubtotal * MAX_COMBINED_LABOR_DISCOUNT_PCT) / 100);
  let combinedDiscountAmt = volumeDiscountAmt + bundleBonusAmt;
  let capReached = false;
  if (combinedDiscountAmt > maxCombined) {
    bundleBonusAmt = Math.max(0, maxCombined - volumeDiscountAmt);
    combinedDiscountAmt = volumeDiscountAmt + bundleBonusAmt;
    capReached = true;
  }
  const bundleBonusPct = bonusPctRequested; // displayed pct (cap shown separately)
  const combinedDiscountPct =
    laborSubtotal > 0 ? Math.round((combinedDiscountAmt / laborSubtotal) * 100) : 0;

  const passThroughSubtotal = passThrough.reduce((s, i) => s + i.amount, 0);
  const monthlyTotal = recurring.reduce((s, i) => s + (i.monthly ?? 0), 0);
  const oneTimeTotal = laborSubtotal - combinedDiscountAmt + passThroughSubtotal;
  const yearOneTotal = oneTimeTotal + 11 * monthlyTotal;

  return {
    labor, passThrough, recurring,
    laborSubtotal,
    volumeDiscountPct: active.pct,
    volumeDiscountAmt,
    bundleBonusPct,
    bundleBonusAmt,
    combinedDiscountPct,
    combinedDiscountAmt,
    capReached,
    passThroughSubtotal,
    oneTimeTotal,
    monthlyTotal,
    yearOneTotal,
    nextTier: next,
    amountToNextTier: next ? Math.max(0, next.min - laborSubtotal) : undefined,
  };
}
