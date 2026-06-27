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
  | "integrity"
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

  icon: LucideIcon;
  clientPaysDirect?: string;
  /** Recurring management retainers we only run under joint-venture
   *  equity arrangements — surfaces the /ventures CTA on the service
   *  page instead of the standard "send proposal" path. */
  equityOnly?: boolean;
  /** Marks this service as one option within a mutually-exclusive or
   *  hierarchical family. The wizard uses this to render the family
   *  as a single picker (radio / upgrade / quantity) rather than as
   *  parallel checkboxes — so a user can't accidentally select the
   *  1-page site AND the 5-page site, or pay for "Shopify base" twice. */
  choiceGroup?: ChoiceGroupId;
  /** Position within the group. Higher tier = more comprehensive.
   *  When two members of a one-of group are both pulled in (e.g. via
   *  situation+platform cores) the higher tier wins. */
  choiceTier?: number;
};

// ============================================================
// Choice groups — declare which services are alternatives, not additions
// ============================================================
export type ChoiceGroupId =
  | "owned-web"
  | "brand-depth"
  | "entity-formation"
  | "trademark-path"
  | "nfc-cards"
  | "photo-approach"
  | "marketplace-listing";

export type ChoiceGroupKind = "one-of" | "upgrade" | "quantity";

export type ChoiceGroupDef = {
  id: ChoiceGroupId;
  label: string;
  kind: ChoiceGroupKind;
  blurb: string;
  /** For "upgrade" groups, the slug of the base requirement. */
  requires?: string;
};

export const CHOICE_GROUPS: Record<ChoiceGroupId, ChoiceGroupDef> = {
  "owned-web": {
    id: "owned-web", label: "Your website", kind: "one-of",
    blurb: "Pick one — they replace each other, not stack.",
  },
  "brand-depth": {
    id: "brand-depth", label: "Brand depth", kind: "upgrade",
    requires: "brand-identity-kit",
    blurb: "Start with the working kit. Add the full guidelines doc only if multiple teams will be applying the brand without you.",
  },
  "entity-formation": {
    id: "entity-formation", label: "US entity", kind: "one-of",
    blurb: "LLC for most. C-Corp only if you're planning to raise from US investors.",
  },
  "trademark-path": {
    id: "trademark-path", label: "Trademark route", kind: "one-of",
    blurb: "Fresh USPTO filing, or extend an existing foreign mark via Madrid.",
  },
  "nfc-cards": {
    id: "nfc-cards", label: "NFC cards", kind: "quantity",
    requires: "nfc-card-founder",
    blurb: "Founder card is one unit. Add cards for additional reps separately.",
  },
  "photo-approach": {
    id: "photo-approach", label: "Photo production approach", kind: "one-of",
    blurb: "Studio day with our crew, or remote direction over your in-house shooter. Per-SKU shots, retouch, and lifestyle are quantities added separately.",
  },
  "marketplace-listing": {
    id: "marketplace-listing", label: "Marketplace listing route", kind: "one-of",
    blurb: "Generic listings under your own seller account, or Dignitas-branded under ours. You can't run both for the same SKUs.",
  },
};

export function getChoiceGroup(id: ChoiceGroupId) { return CHOICE_GROUPS[id]; }
export function groupForSlug(slug: string): ChoiceGroupDef | undefined {
  const svc = SERVICES.find((s) => s.slug === slug);
  return svc?.choiceGroup ? CHOICE_GROUPS[svc.choiceGroup] : undefined;
}
export function membersOfGroup(id: ChoiceGroupId) {
  return SERVICES.filter((s) => s.choiceGroup === id);
}

/**
 * Defensive sanitiser — given a list of service slugs, collapse any
 * conflicts inside a one-of group (keep the highest tier; ties keep
 * the last-mentioned slug, which mirrors the user's most recent pick)
 * and drop "upgrade" members whose base requirement is absent.
 */
export function enforceChoiceGroups(slugs: string[]): string[] {
  const set = new Set(slugs);
  // 1. one-of conflicts
  const byGroup: Record<string, string[]> = {};
  for (const slug of slugs) {
    const svc = SERVICES.find((s) => s.slug === slug);
    if (!svc?.choiceGroup) continue;
    const def = CHOICE_GROUPS[svc.choiceGroup];
    if (def.kind !== "one-of") continue;
    (byGroup[def.id] ||= []).push(slug);
  }
  for (const [gid, members] of Object.entries(byGroup)) {
    if (members.length <= 1) continue;
    // Keep highest tier (last wins on ties — reflects most-recent toggle)
    let keep = members[0];
    let keepTier = SERVICES.find((s) => s.slug === keep)?.choiceTier ?? 0;
    for (let i = 1; i < members.length; i++) {
      const t = SERVICES.find((s) => s.slug === members[i])?.choiceTier ?? 0;
      if (t >= keepTier) { keep = members[i]; keepTier = t; }
    }
    for (const m of members) if (m !== keep) set.delete(m);
  }
  // 2. upgrade requirements
  for (const slug of Array.from(set)) {
    const svc = SERVICES.find((s) => s.slug === slug);
    if (!svc?.choiceGroup) continue;
    const def = CHOICE_GROUPS[svc.choiceGroup];
    if (def.kind === "upgrade" && def.requires && !set.has(def.requires)) {
      set.delete(slug);
    }
  }
  // 3. preserve input order
  return slugs.filter((s) => set.has(s));
}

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
    appliesTo: { situations: ["credibility"] },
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
    icon: Globe,
  },
  {
    slug: "legacy-asset-audit-rescue",
    phase: "foundation", subgroup: "discoverability",
    title: "Legacy asset audit & rescue",
    summary: "Recover lost domains, hosting, and social accounts left behind by ex-staff or vendors.",
    description: "Track down registrars, recover passwords, migrate domains to secure control, and consolidate your digital assets in one place.",
    price: { type: "admin", amount: 350 },
    delivery: "one-time",
    icon: KeyRound,
  },

  // ---------- FOUNDATION · Brand identity & guidelines ----------
  {
    slug: "brand-identity-kit",
    phase: "foundation", subgroup: "brand-identity",
    title: "Brand identity kit",
    summary: "Primary + secondary logo, color tokens, typography pair, one-page usage sheet.",
    description: "A working brand kit: primary and secondary logo, color tokens, typography pair, and a one-page usage sheet — enough to keep your site, social, and packaging visually consistent.",
    price: { type: "flat", amount: 180 },
    delivery: "one-time",
    appliesTo: { situations: ["credibility", "expo", "own-brand"] },
    icon: Palette,
    choiceGroup: "brand-depth", choiceTier: 1,
  },
  {
    slug: "brand-guidelines-doc",
    phase: "foundation", subgroup: "brand-identity",
    title: "Brand guidelines document",
    summary: "12–16 page guideline doc covering logo, color, type, voice, and applications.",
    description: "Long-form guidelines: clear-space rules, color usage in print and digital, type hierarchy, voice and tone, application examples for packaging, social, and marketplace listings.",
    price: { type: "flat", amount: 180 },
    delivery: "one-time",
    icon: BookText,
    choiceGroup: "brand-depth", choiceTier: 2,
  },
  {
    slug: "packaging-label-system",
    phase: "foundation", subgroup: "brand-identity",
    title: "Packaging & label system",
    summary: "Sticker, hangtag, and inner-pack label templates derived from your brand kit.",
    description: "Print-ready templates for the packaging surfaces a factory actually controls: hangtags, woven labels, inner-pack stickers. Includes spec sheets for your printer.",
    price: { type: "flat", amount: 150 },
    delivery: "one-time",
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
    appliesTo: { situations: ["credibility"] },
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
    icon: Contact,
    choiceGroup: "nfc-cards", choiceTier: 1,
  },
  {
    slug: "nfc-card-sales-rep",
    phase: "foundation", subgroup: "social-presence",
    title: "NFC smart business card — additional rep",
    summary: "Additional programmed NFC card per team member.",
    description: "Each additional NFC card for sales reps, programmed to their individual contact and your shared catalog page.",
    price: { type: "perUnit", amount: 35, unit: "card" },
    delivery: "per-unit",
    icon: Contact,
    choiceGroup: "nfc-cards", choiceTier: 2,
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
    icon: FileText,
    choiceGroup: "owned-web", choiceTier: 1,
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
    icon: Building2,
    choiceGroup: "owned-web", choiceTier: 3,
  },
  {
    slug: "legacy-website-modernization",
    phase: "storefront", subgroup: "owned-web",
    title: "Legacy website modernization",
    summary: "Port an outdated site onto a modern, fast, mobile-responsive framework.",
    description: "Port your outdated, non-mobile-friendly website onto a modern, lightning-fast, mobile-responsive framework — preserving content while rebuilding structure for speed and SEO.",
    price: { type: "flat", amount: 400 },
    delivery: "one-time",
    icon: RefreshCw,
    choiceGroup: "owned-web", choiceTier: 2,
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
    icon: StoreIcon,
    clientPaysDirect: "Shopify subscription billed by Shopify.",
    choiceGroup: "owned-web", choiceTier: 4,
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
    appliesTo: { situations: ["expo"] },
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
    icon: Camera,
    choiceGroup: "photo-approach", choiceTier: 2,
  },
  {
    slug: "per-sku-shot",
    phase: "storefront", subgroup: "photo-video",
    title: "Per-SKU shot",
    summary: "One white-background hero per SKU shot during your studio day.",
    description: "Each SKU shot during your studio day: one clean white-background hero, styled and lit to marketplace specs.",
    price: { type: "perUnit", amount: 4, unit: "SKU", note: "15-SKU MOQ or $150 project minimum" },
    delivery: "per-unit",
    icon: Camera,
  },
  {
    slug: "hero-retouch",
    phase: "storefront", subgroup: "photo-video",
    title: "Hero image retouch",
    summary: "Premium retouch per hero image — dust, threads, color, edge cleanup.",
    description: "Per-image premium retouch: dust and thread removal, color truing, edge cleanup, marketplace-spec export.",
    price: { type: "perUnit", amount: 8, unit: "image", note: "15-image MOQ or $150 project minimum" },
    delivery: "per-unit",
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
    icon: ImageIcon,
  },
  {
    slug: "product-video-pack",
    phase: "storefront", subgroup: "photo-video",
    title: "Short-form product video pack (3 per SKU)",
    summary: "Three 9:16 vertical videos per SKU — hero, lifestyle, demo.",
    description: "Three 9:16 short-form videos per SKU — hero spotlight, lifestyle cut, feature demo — ready for Reels, TikTok, Shorts, and marketplace video slots.",
    price: { type: "perUnit", amount: 50, unit: "SKU (3 videos)" },
    delivery: "per-unit",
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
    icon: Camera,
    choiceGroup: "photo-approach", choiceTier: 1,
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
    icon: ClipboardList,
  },
  {
    slug: "factory-walkthrough-video",
    phase: "storefront", subgroup: "expo-kit",
    title: "Factory walkthrough video (3–5 min)",
    summary: "Branded film of facility, machinery, and team for Alibaba/About/follow-ups.",
    description: "A 3–5 minute branded walkthrough film of your facility — machinery, QC stations, team — designed to anchor your Alibaba profile, About page, and expo follow-ups.",
    price: { type: "flat", amount: 350 },
    delivery: "one-time",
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
    icon: ShieldCheck,
  },
  {
    slug: "qr-nfc-tag-integration",
    phase: "market-access", subgroup: "eu-compliance",
    title: "Per-SKU QR/NFC tag (hardware + programming)",
    summary: "Tagged SKU with NFC patch or printed QR, programmed and attached.",
    description: "Per tagged SKU: NFC patch or printed QR sticker, dynamic tag data programmed, and attached to garments/packaging. Price includes hardware + programming + labor.",
    price: { type: "perUnit", amount: 1, unit: "tagged SKU", note: "500-unit minimum; $1.50/SKU below 500" },
    delivery: "per-unit",
    appliesTo: { situations: ["eu-customs"] },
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
    icon: ScrollText,
  },
  {
    slug: "eu-authorised-representative",
    phase: "market-access", subgroup: "eu-compliance",
    title: "EU authorised representative (recurring)",
    summary: "Named EU-based representative of record for regulatory contact.",
    description: "Named EU-based representative listed on your packaging and DPP records as the regulatory point of contact required for non-EU manufacturers.",
    price: { type: "monthly", amount: 120 },
    delivery: "recurring",
    appliesTo: { situations: ["eu-customs"] },
    icon: Scale,
  },
  {
    slug: "eu-product-liability-insurance",
    phase: "market-access", subgroup: "eu-compliance",
    title: "EU product liability insurance — broker setup",
    summary: "Guide your EU product-liability application with digital brokers (e.g. NEXT) including exclusions advice.",
    description: "Guidance through digital broker applications (e.g. NEXT Insurance) to secure EU-compliant coverage, with specific advice on policy exclusions that commonly trip up apparel and sport-goods exporters.",
    price: { type: "admin", amount: 120 },
    delivery: "one-time",
    appliesTo: { situations: ["eu-customs", "own-brand"] },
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
    icon: Landmark,
    clientPaysDirect: "State filing fees and virtual lease subscription billed directly to you.",
    choiceGroup: "entity-formation", choiceTier: 1,
  },
  {
    slug: "us-ccorp-formation",
    phase: "market-access", subgroup: "us-clean-hands",
    title: "US C-Corp formation",
    summary: "Delaware C-Corp filings for fundraising-track founders.",
    description: "Delaware C-Corp formation — Certificate of Incorporation, bylaws, founder stock structure — for founders planning to raise from US investors.",
    price: { type: "admin", amount: 280 },
    delivery: "one-time",
    icon: Landmark,
    clientPaysDirect: "Delaware filing and franchise tax billed directly to you.",
    choiceGroup: "entity-formation", choiceTier: 2,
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
    icon: Hash,
  },
  {
    slug: "us-address-lifecycle",
    phase: "market-access", subgroup: "us-clean-hands",
    title: "US address lifecycle — registered agent + virtual mailing address",
    summary: "Service-of-process registered agent plus premium US street address with mail scanning — banking compliance needs both.",
    description: "Combined registered agent (state-of-formation service of process) and premium US street address (not a PO box) with mail scan and forwarding. Banking KYC and marketplace verification both require a real US street address, so we deliver these as a single locked unit rather than two separate SKUs you might accidentally split.",
    price: { type: "monthly", amount: 35 },
    delivery: "recurring",
    icon: Stamp,
  },
  {
    slug: "us-digital-silo",
    phase: "market-access", subgroup: "us-clean-hands",
    title: "Digital silo (antidetect browser + US proxy)",
    summary: "Antidetect browser + dedicated US residential proxy to isolate your footprint.",
    description: "Antidetect browser with a dedicated US residential proxy to isolate your digital footprint — keeps marketplace algorithms from cross-linking your account with other sellers.",
    price: { type: "admin", amount: 150 },
    delivery: "one-time",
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
    icon: Phone,
  },

  // ---------- MARKET ACCESS · Marketplaces (incl. Dignitas) ----------
  {
    slug: "amazon-walmart-approval",
    phase: "market-access", subgroup: "marketplaces",
    title: "Amazon / Walmart seller approval",
    summary: "Seller registration + video verification prep on your isolated US IP.",
    description: "Navigating seller registration on Amazon Seller Central and Walmart Marketplace, and preparing you for video verification calls using your isolated US IP and US-routed identity.",
    price: { type: "admin", amount: 350 },
    delivery: "one-time",
    appliesTo: { platforms: ["amazon", "walmart"] },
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
    icon: Barcode,
    clientPaysDirect: "GS1 membership and per-GTIN fees billed directly to you.",
  },
  {
    slug: "amazon-listing-creation",
    phase: "market-access", subgroup: "marketplaces",
    title: "Marketplace listing — per SKU (generic)",
    summary: "Per-SKU listing draft + upload through Seller Central. Generic, no Dignitas branding.",
    description: "Per-SKU listing creation: title, bullets, description, keyword research, category mapping, and upload through Seller Central. For sellers using their own seller accounts.",
    price: { type: "perUnit", amount: 30, unit: "SKU listing", note: "10-SKU minimum" },
    delivery: "per-unit",
    appliesTo: { platforms: ["amazon", "walmart", "ebay"] },
    icon: ListPlus,
    choiceGroup: "marketplace-listing", choiceTier: 1,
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
    appliesTo: { situations: ["us-now"] },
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
    icon: Briefcase,
  },
  {
    slug: "cross-border-payment-routing",
    phase: "market-access", subgroup: "marketplaces",
    title: "Cross-border payment routing setup",
    summary: "Setup + tiered routing fee: 3.5% ≤ $15k/mo · 2.5% to $50k/mo · 1.5% above. Liability premium billed separately when Dignitas is seller-of-record.",
    description: "Sets up the corridors and reconciliation flow so Walmart and Amazon payouts collected under our seller account reach your account cleanly. Routing fee tiered by monthly GMV: 3.5% on the first $15,000, 2.5% from $15,001 to $50,000, and 1.5% above $50,000 — competitive with Stripe + Wise stacked end-to-end. When Dignitas is the named seller-of-record, a separate Liability Premium (covering US product-liability cover, reverse-logistics overhead, and Form 5472 cost-recovery) is itemized on your invoice so the routing fee stays honest.",
    price: { type: "admin", amount: 150 },
    delivery: "one-time",
    appliesTo: { situations: ["us-now"] },
    icon: ArrowRightLeft,
  },
  {
    slug: "dignitas-listing-creation",
    phase: "market-access", subgroup: "marketplaces",
    title: "Dignitas™-branded listing (per SKU)",
    summary: "Per-SKU listing drafted and uploaded under our seller account, Dignitas™-branded.",
    description: "Per-SKU listing under our Dignitas™ seller account: title, bullets, description, keywords, category, and upload. Trademark protection applied.",
    price: { type: "perUnit", amount: 30, unit: "SKU listing", note: "10-SKU minimum" },
    delivery: "per-unit",
    appliesTo: { situations: ["us-now"] },
    icon: ListPlus,
    choiceGroup: "marketplace-listing", choiceTier: 2,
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
    icon: Megaphone,
  },
  {
    slug: "paid-ads-launch-build",
    phase: "growth", subgroup: "launch-programs",
    title: "Paid ads launch build (Google + Meta)",
    summary: "Account structure, pixel/CAPI, conversion events, creative starter pack.",
    description: "Stand up Google Ads + Meta Ads accounts: account structure, pixel and Conversions API, conversion event mapping, audience seeds, and a creative starter pack ready for launch month.",
    price: { type: "flat", amount: 500 },
    delivery: "one-time",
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
    icon: Target,
    clientPaysDirect: "Ad spend paid directly to Google.",
    equityOnly: true,
  },
  {
    slug: "meta-ads-management",
    phase: "growth", subgroup: "retainers",
    title: "Meta (FB+IG) ads management (recurring)",
    summary: "Prospecting and retargeting across Facebook and Instagram.",
    description: "Meta Ads management: audience builds, creative briefing, prospecting and retargeting campaigns, pixel/CAPI setup, monthly review.",
    price: { type: "monthly", amount: 250 },
    delivery: "recurring",
    icon: Users,
    clientPaysDirect: "Ad spend paid directly to Meta.",
    equityOnly: true,
  },
  {
    slug: "amazon-ppc-management",
    phase: "growth", subgroup: "retainers",
    title: "Amazon PPC management (recurring)",
    summary: "Sponsored Products, Brands, Display managed to ACoS targets.",
    description: "Ongoing Amazon PPC: Sponsored Products / Brands / Display tuned to your ACoS target, with weekly bid/keyword grooming and a monthly report.",
    price: { type: "monthly", amount: 300 },
    delivery: "recurring",
    icon: ShoppingBag,
    clientPaysDirect: "Ad spend paid directly to Amazon.",
    equityOnly: true,
  },
  {
    slug: "marketplace-listing-optimization",
    phase: "growth", subgroup: "retainers",
    title: "Marketplace listing optimization (recurring)",
    summary: "Ongoing A/B tests on titles, images, and copy across top SKUs.",
    description: "Monthly listing optimization: A/B tests on titles, hero images, bullets, and A+ blocks for top SKUs, plus review monitoring and response support.",
    price: { type: "monthly", amount: 200 },
    delivery: "recurring",
    appliesTo: { situations: ["already-selling"] },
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
    icon: Star,
  },
  {
    slug: "ugc-creator-program",
    phase: "growth", subgroup: "retainers",
    title: "UGC creator program (recurring sourcing)",
    summary: "Source + brief 5 US-based creators each cycle. Creator fees pass-through.",
    description: "Each cycle we source 5 vetted US-based UGC creators in your niche, handle briefing and contracting, and deliver creator videos. Creator fees pass through to you at cost.",
    price: { type: "monthly", amount: 250 },
    delivery: "recurring",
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
    icon: BarChart3,
  },

  // ============================================================
  // STUBS — — added by the conversational
  // wizard to cover real client shapes not in the original catalog.
  // These are functional line items with placeholder prices; review
  // before any client-facing send.
  // ============================================================
  {
    slug: "madrid-protocol-extension",
    phase: "market-access", subgroup: "us-clean-hands",
    title: "Trademark — Madrid Protocol extension to US",
    summary: "Extend an existing foreign trademark into the US via WIPO. Admin fee only; WIPO/USPTO fees are pass-through.",
    description: "If you already hold a registered trademark in another jurisdiction, we file the US designation under the Madrid Protocol — cheaper and faster than filing fresh, and preserves your priority date.",
    price: { type: "admin", amount: 350 },
    delivery: "one-time",
    icon: Stamp,
    clientPaysDirect: "WIPO basic fee (~653 CHF / ~$730 USD) and USPTO designation fees billed by WIPO.",
    choiceGroup: "trademark-path", choiceTier: 2,
  },
  {
    slug: "brand-asset-migration-audit",
    phase: "foundation", subgroup: "brand-identity",
    title: "Brand asset migration & audit",
    summary: "Audit existing brand assets and prepare them for a new market.",
    description: "Logo files, photography library, packaging artwork, and tone-of-voice docs reviewed for US-market fit. Outputs print-ready and web-ready versions; flags anything that needs reshoot or relicense before launch.",
    price: { type: "flat", amount: 280 },
    delivery: "one-time",
    icon: Palette,
  },
  {
    slug: "shopify-locale-expansion",
    phase: "storefront", subgroup: "owned-web",
    title: "Shopify locale expansion (.com from existing store)",
    summary: "Add a US storefront to an existing Shopify (.ca/.co.uk/etc).",
    description: "Configures Shopify Markets for the US locale on your existing store: USD pricing, US shipping zones, US tax automation, US-routed checkout, .com domain wiring. Preserves your existing customer data and reviews.",
    price: { type: "base", amount: 380 },
    delivery: "one-time",
    icon: Globe2,
  },
  {
    slug: "dignitas-bridge-with-parallel-llc",
    phase: "market-access", subgroup: "marketplaces",
    title: "Dignitas bridge — sell now, transition to your LLC",
    summary: "Revenue in weeks via Dignitas seller-of-record while your US entity bakes in parallel.",
    description: "We list under the Dignitas seller-of-record so you start collecting US revenue and reviews immediately. In parallel we stand up your own Clean Hands LLC, EIN, bank, and trademark. At month 6–12 we transition the listings, reviews, and ranking to your entity. Priced as a one-time setup; revenue-share governed by the standard Dignitas terms.",
    price: { type: "flat", amount: 750 },
    delivery: "one-time",
    icon: ArrowRightLeft,
  },
  {
    slug: "sourcing-qc-retainer",
    phase: "market-access", subgroup: "marketplaces",
    title: "Sourcing & QC retainer (Pakistan-side)",
    summary: "Boots-on-ground sourcing and quality control from our Sialkot team.",
    description: "For US-based or foreign founders sourcing from Pakistan: factory shortlisting, sample coordination, pre-production sample sign-off, and per-shipment QC inspection. Monthly retainer with a per-shipment inspection allowance.",
    price: { type: "monthly", amount: 450 },
    delivery: "recurring",
    icon: Truck,
  },
  {
    slug: "b2b-to-dtc-sprint",
    phase: "storefront", subgroup: "owned-web",
    title: "B2B → DTC launch sprint",
    summary: "Add your first DTC channel without abandoning your wholesale business.",
    description: "For factories or wholesale brands launching their first consumer-facing channel: SKU rationalization for DTC, MAP policy draft, Shopify build, initial paid ads spend, and a one-page playbook for keeping your wholesale buyers comfortable.",
    price: { type: "flat", amount: 950 },
    delivery: "one-time",
    icon: Briefcase,
  },
  {
    slug: "eu-expansion-from-us",
    phase: "market-access", subgroup: "eu-compliance",
    title: "EU expansion from an established US listing",
    summary: "Add EU as a second market for an existing US seller — paperwork bundle.",
    description: "For US-based sellers (Amazon, Shopify, Walmart) adding EU as a second market: EORI, EU authorised representative, product liability cover, DPP data scaffold, and Amazon EU marketplace approval. Re-uses your existing listings, photography, and reviews.",
    price: { type: "flat", amount: 1200 },
    delivery: "one-time",
    icon: Globe,
  },
  {
    slug: "rush-compliance-sprint",
    phase: "market-access", subgroup: "eu-compliance",
    title: "Rush EU compliance — single shipment",
    summary: "DPP + paperwork in time for a shipment already booked.",
    description: "Compressed timeline for factories with a buyer-mandated DPP or compliance demand for a specific shipment in the next 2–4 weeks. We drop nice-to-haves, focus on what border control actually scans, and ship the on-product tags by courier.",
    price: { type: "flat", amount: 1400 },
    delivery: "one-time",
    icon: Sparkles,
  },
  {
    slug: "rush-expo-sprint",
    phase: "storefront", subgroup: "expo-kit",
    title: "Rush expo kit — booth in <2 weeks",
    summary: "Compressed catalog + sizzle reel + NFC cards for a booked expo.",
    description: "For factories whose booth opens in less than two weeks: rush production of the catalog, a short factory sizzle reel cut from existing footage, NFC cards for every sales rep, and Alibaba Gold profile if the audience justifies it.",
    price: { type: "flat", amount: 1100 },
    delivery: "one-time",
    icon: Sparkles,
  },

  // ============================================================
  // NEW — catalog gaps surfaced by researcher audit
  // ============================================================
  {
    slug: "uspto-trademark-filing",
    phase: "market-access", subgroup: "us-clean-hands",
    title: "USPTO trademark filing (per class)",
    summary: "File a US trademark application (TEAS) under our admin oversight.",
    description: "Specimen prep, identification-of-goods drafting, class selection, and the actual TEAS submission to USPTO. Section 1(a) use-in-commerce or Section 1(b) intent-to-use, your choice. Office action responses billed separately if they arise.",
    price: { type: "admin", amount: 250 },
    delivery: "one-time",
    appliesTo: { situations: ["own-brand"] },
    icon: Stamp,
    clientPaysDirect: "USPTO base fee $350 per class billed by USPTO.",
    choiceGroup: "trademark-path", choiceTier: 1,
  },
  {
    slug: "pk-pre-shipment-inspection",
    phase: "market-access", subgroup: "marketplaces",
    title: "Pakistan pre-shipment inspection (per day)",
    summary: "Boots-on-ground QC day at the factory before a shipment leaves Sialkot.",
    description: "Our Sialkot inspector visits the factory floor, audits AQL on the finished lot, checks packaging and labelling against the buyer's spec, and issues a photo-documented report before the container is sealed. Priced per inspection day.",
    price: { type: "perUnit", amount: 250, unit: "inspection day" },
    delivery: "per-unit",
    icon: FileSearch,
  },
  {
    slug: "third-party-lab-testing-coordination",
    phase: "market-access", subgroup: "eu-compliance",
    title: "Third-party lab testing coordination",
    summary: "Brief, ship, and chase the lab (CE / CPSC / OEKO-TEX / REACH / Prop 65).",
    description: "We translate the buyer or regulator's testing demand into the right lab scope, ship samples to an accredited lab, manage the back-and-forth, and deliver clean reports the buyer or border can accept. Lab fees are pass-through at cost.",
    price: { type: "admin", amount: 150 },
    delivery: "one-time",
    icon: ShieldCheck,
    clientPaysDirect: "CE / CPSC / OEKO-TEX / REACH lab fees billed by the lab.",
  },

  // ============================================================
  // NEW (research round 3) — Domestic PK B2B, Etsy stealth,
  // TikTok Shop ops, EU DPP maintenance, return-customer migration,
  // regulatory hygiene, scoping fallback, baseline floor.
  // ============================================================

  // ---------- Baseline floor ----------
  {
    slug: "diagnostic-scoping-consultation",
    phase: "foundation", subgroup: "discoverability",
    title: "Diagnostic scoping consultation (90 min)",
    summary: "Paid 90-minute working session to scope an unusual situation. Credited to any engagement booked within 30 days.",
    description: "When the situation doesn't fit a standard track (mixed-origin teams, regulated categories, joint ventures, distressed transitions), we sit down for a paid 90-minute working session. You leave with a written diagnosis and a quoted shortlist. The full $199 is credited toward any engagement booked within 30 days, so the only people who pay are tire-kickers.",
    price: { type: "flat", amount: 199 },
    delivery: "one-time",
    icon: ClipboardList,
  },

  // ---------- Domestic PK B2B ----------
  {
    slug: "pk-local-b2b-matchmaking-profile",
    phase: "foundation", subgroup: "discoverability",
    title: "Domestic PK B2B matchmaking profile",
    summary: "Localized capability profile so established Pakistani exporters can find and OEM with you.",
    description: "A focused capability profile (English + Urdu) listing your machinery, certifications, MOQs, and lead times in the format established Sialkot / Lahore / Karachi exporters actually scan when looking for an OEM partner. Distributed through TDAP, FPCCI, and our direct relationships with five tier-1 Pakistani exporters.",
    price: { type: "flat", amount: 150 },
    delivery: "one-time",
    appliesTo: { situations: ["credibility"] },
    icon: Users,
  },
  {
    slug: "pk-factory-to-factory-contract-template",
    phase: "market-access", subgroup: "marketplaces",
    title: "PK factory-to-factory OEM contract template",
    summary: "Reviewed bilingual OEM/private-label contract template for domestic B2B.",
    description: "A bilingual (English/Urdu) OEM and private-label master contract template, reviewed by a Pakistani commercial lawyer, with the price-protection, IP, and quality clauses local exporters actually fight over. One round of inline edits included.",
    price: { type: "flat", amount: 200 },
    delivery: "one-time",
    icon: ScrollText,
  },

  // ---------- Etsy stealth ----------
  {
    slug: "etsy-stealth-onboarding",
    phase: "market-access", subgroup: "marketplaces",
    title: "Etsy stealth onboarding (handmade-friendly setup)",
    summary: "Etsy seller account on a clean US-routed footprint — survives Etsy's PK-IP auto-suspension.",
    description: "Opens an Etsy seller account on your isolated US IP, US-routed banking, and US telecom — the setup that survives Etsy's automated PK-IP suspension wave. Includes shop policies tuned to Etsy's handmade definition and a first product upload.",
    price: { type: "admin", amount: 350 },
    delivery: "one-time",
    appliesTo: { platforms: ["etsy"] },
    icon: StoreIcon,
  },
  {
    slug: "etsy-handmade-defense-video-prep",
    phase: "market-access", subgroup: "marketplaces",
    title: "Etsy handmade-defense video prep",
    summary: "Scripted craftsperson video + sourcing affidavit for Etsy 'handmade' challenges.",
    description: "A scripted 60–90 second video shoot at the bench, plus a notarised sourcing affidavit and process documentation, packaged in the format Etsy's Trust & Safety team accepts when challenging a 'handmade' claim. Submitted on your behalf at the first challenge.",
    price: { type: "flat", amount: 250 },
    delivery: "one-time",
    appliesTo: { platforms: ["etsy"] },
    icon: Video,
  },
  {
    slug: "etsy-seo-listing-pack",
    phase: "market-access", subgroup: "marketplaces",
    title: "Etsy SEO listing pack (10 listings)",
    summary: "Etsy-specific tag, title, and category research for 10 listings.",
    description: "Etsy SEO is its own dialect. We build the 13-tag stacks, long-tail titles, attribute matrices, and category placements that survive Etsy's relevance ranking, for 10 listings.",
    price: { type: "perUnit", amount: 25, unit: "listing", note: "10-listing pack" },
    delivery: "per-unit",
    appliesTo: { platforms: ["etsy"] },
    icon: ListPlus,
  },

  // ---------- TikTok Shop ops ----------
  {
    slug: "tiktok-creator-affiliate-program-setup",
    phase: "growth", subgroup: "launch-programs",
    title: "TikTok Shop creator-affiliate program setup",
    summary: "Open Collaboration plan + sample logistics + first 25 creator outreach.",
    description: "Configures your TikTok Shop affiliate program: commission tiers, Open Collaboration plan, sample-shipping logistics, brief templates, and first 25 personalised creator outreach messages. The single highest-leverage acquisition lever on TikTok Shop.",
    price: { type: "flat", amount: 400 },
    delivery: "one-time",
    appliesTo: { platforms: ["tiktok-shop"] },
    icon: Users,
  },
  {
    slug: "tiktok-live-shopping-launch",
    phase: "growth", subgroup: "launch-programs",
    title: "TikTok LIVE shopping launch (first 3 shows)",
    summary: "Studio setup, run-of-show scripts, and live ops for your first 3 LIVE shopping events.",
    description: "Hardware list, studio setup checklist, three rundowns, host briefs, moderator playbooks, and live ops support for your first three LIVE shopping events. Includes a post-show debrief and pinned-comment templates.",
    price: { type: "flat", amount: 500 },
    delivery: "one-time",
    appliesTo: { platforms: ["tiktok-shop"] },
    icon: Video,
  },
  {
    slug: "tiktok-shop-compliance-defense",
    phase: "market-access", subgroup: "marketplaces",
    title: "TikTok Shop compliance + suspension defense",
    summary: "Pre-launch compliance audit + one suspension appeal package.",
    description: "Pre-launch audit of category restrictions, claims, and creative against the current TikTok Shop policy — the document we file first when (not if) you receive a violation notice. Includes one suspension appeal package.",
    price: { type: "flat", amount: 350 },
    delivery: "one-time",
    appliesTo: { platforms: ["tiktok-shop"] },
    icon: ShieldCheck,
  },

  // ---------- EU DPP maintenance ----------
  {
    slug: "dpp-annual-maintenance",
    phase: "market-access", subgroup: "eu-compliance",
    title: "DPP annual maintenance + data refresh",
    summary: "Keep your Digital Product Passport data current against ESPR delegated-act updates.",
    description: "ESPR delegated acts evolve. Each year we refresh the data fields, regenerate the QR/NFC payloads if the schema changed, re-issue updated tags for new production lots, and confirm continued compliance for one product family.",
    price: { type: "flat", amount: 350 },
    delivery: "recurring",
    icon: RefreshCw,
  },
  {
    slug: "eu-authorised-rep-annual",
    phase: "market-access", subgroup: "eu-compliance",
    title: "EU Authorised Representative — annual seat",
    summary: "Named EU authorised representative on file for one product family.",
    description: "ESPR and the GPSR require a named EU authorised representative for non-EU sellers. We name a vetted partner on your behalf for one product family, including the formal mandate, the contact address printed on packaging, and forwarding of regulator correspondence.",
    price: { type: "flat", amount: 600 },
    delivery: "recurring",
    icon: BadgeCheck,
    clientPaysDirect: "Pass-through to authorised-rep partner.",
  },

  // ---------- Return-customer migration ----------
  {
    slug: "shopify-to-dignitas-bridge-migration",
    phase: "market-access", subgroup: "marketplaces",
    title: "Shopify → Dignitas bridge migration",
    summary: "Move an existing self-managed Shopify store onto the Dignitas seller-of-record stack.",
    description: "For sellers who launched solo on Shopify and hit a payment-processor or marketplace wall: we audit the existing store, migrate customer data, port reviews, transition the storefront onto our Dignitas seller-of-record corridor, and re-verify pixels / Klaviyo. No revenue gap.",
    price: { type: "flat", amount: 750 },
    delivery: "one-time",
    icon: ArrowRightLeft,
  },
  {
    slug: "dignitas-to-own-llc-graduation",
    phase: "market-access", subgroup: "us-clean-hands",
    title: "Dignitas → your own LLC graduation",
    summary: "Transition listings, reviews, and ranking from the Dignitas seller-of-record to your own Clean Hands LLC.",
    description: "Once revenue justifies it, we move listings, reviews, ad accounts, and ranking from the Dignitas seller-of-record onto your own Clean Hands LLC and seller account — preserving rank and review velocity. Includes 30 days of dual-listing overlap.",
    price: { type: "flat", amount: 900 },
    delivery: "one-time",
    icon: ArrowRightLeft,
  },

  // ---------- Regulatory hygiene ----------
  {
    slug: "form-5472-annual-filing",
    phase: "market-access", subgroup: "us-clean-hands",
    title: "IRS Form 5472 annual filing — $25k IRS penalty protection",
    summary: "Mandatory annual IRS filing for foreign-owned single-member US LLCs. The IRS imposes an automatic $25,000 penalty per year per entity for non-filing.",
    description: "Every foreign-owned single-member US LLC must file Form 5472 with a pro-forma Form 1120 every year. The IRS penalty for missing it is an automatic $25,000 per year per entity, with additional $25,000 penalties every 30 days if a notice is ignored. We prepare and submit the filing, including reportable-transactions summary and recordkeeping checklist. Priced as risk transfer, not paperwork volume.",
    price: { type: "flat", amount: 1500 },
    delivery: "recurring",
    appliesTo: { situations: ["own-brand"] },
    icon: FileCheck,
  },
  {
    slug: "uspto-maintenance-monitoring",
    phase: "market-access", subgroup: "us-clean-hands",
    title: "USPTO maintenance & docket monitoring",
    summary: "Tracks Section 8/9/15 deadlines and Office Action windows so your trademark doesn't lapse.",
    description: "Once your trademark is registered, USPTO requires Section 8 (year 5–6), Section 9 renewal (year 9–10), and optional Section 15 incontestability filings. We docket the deadlines, monitor the USPTO TSDR feed, and file the maintenance documents on time. USPTO fees pass-through.",
    price: { type: "monthly", amount: 25 },
    delivery: "recurring",
    appliesTo: { situations: ["own-brand"] },
    icon: FileSearch,
    clientPaysDirect: "USPTO Section 8/9/15 government fees billed by USPTO.",
  },
  {
    slug: "us-product-liability-insurance",
    phase: "market-access", subgroup: "us-clean-hands",
    title: "US product liability insurance (annual)",
    summary: "$1M aggregate product liability cover — required by Amazon, Walmart, and any Dignitas SOR engagement.",
    description: "$1M/$2M aggregate product liability insurance through a US carrier — the same policy Amazon, Walmart, and the Dignitas seller-of-record corridor require to keep your listings live. Includes certificate-of-insurance issuance to marketplaces and an annual renewal.",
    price: { type: "flat", amount: 850 },
    delivery: "recurring",
    icon: ShieldCheck,
    clientPaysDirect: "Carrier premium pass-through; admin fee included in price.",
  },

  // ---------- New SKUs from researcher (Round 2) ----------
  {
    slug: "tiktok-shop-us-business-representative",
    phase: "market-access", subgroup: "marketplaces",
    title: "TikTok Shop US Business Representative — annual retainer",
    summary: "Verified US Business Representative for TikTok Shop INFORM Act compliance (foreign-owned shops).",
    description: "TikTok's INFORM Consumers Act enforcement requires foreign-owned shops to designate a verified US Business Representative who can provide a US passport or driver's license plus a US utility bill. Without one, your shop is suspended within days of going live. We provide the verified representative under retainer and handle the annual re-verification.",
    price: { type: "monthly", amount: 95 },
    delivery: "recurring",
    appliesTo: { platforms: ["tiktok-shop"] },
    icon: BadgeCheck,
  },
  {
    slug: "platform-reinstatement-appeal",
    phase: "market-access", subgroup: "marketplaces",
    title: "Marketplace reinstatement appeal (Amazon / Walmart / TikTok)",
    summary: "Drafting and submission of a Plan of Action appeal for a suspended marketplace account. Effort-based; no reinstatement guarantee.",
    description: "We draft your Plan of Action, gather the supporting documents, and submit through the relevant marketplace channel. Includes one re-submission if the first POA is rejected. Effort-based pricing — reinstatement depends on the underlying violation, your history, and the marketplace's discretion. We do not guarantee an outcome.",
    price: { type: "flat", amount: 600 },
    delivery: "one-time",
    icon: RotateCcw,
  },
  {
    slug: "export-readiness-dpp-gap-analysis",
    phase: "market-access", subgroup: "eu-compliance",
    title: "Export readiness & DPP gap analysis (EU)",
    summary: "Audit of your product line against ESPR Digital Product Passport requirements before you commit to schema build.",
    description: "A scoped audit of your top SKUs against current ESPR DPP enforcement: data-points required, supply-chain documentation gaps, substance declarations, and conformity assessment route. Output is a prioritized remediation plan you can hand to your factory or use to scope the full DPP schema build.",
    price: { type: "flat", amount: 450 },
    delivery: "one-time",
    icon: FileSearch,
  },
  // ---------- Wedge fallbacks (per-persona diagnostic floors) ----------
  {
    slug: "diaspora-launch-diagnostic",
    phase: "foundation", subgroup: "discoverability",
    title: "Diaspora launch diagnostic",
    summary: "60-min strategy session for diaspora founders relocating a brand into PK manufacturing or US/EU markets.",
    description: "A paid scoping session for diaspora founders: we map your home-country entity, target market, and PK manufacturing partner — and you walk away with a written plan. Fully credited toward any engagement you book within 30 days.",
    price: { type: "flat", amount: 199 },
    delivery: "one-time",
    icon: ClipboardList,
  },
  {
    slug: "foreign-buyer-sourcing-diagnostic",
    phase: "foundation", subgroup: "discoverability",
    title: "Foreign buyer sourcing diagnostic",
    summary: "60-min sourcing scope for foreign brands evaluating Pakistan as a manufacturing base.",
    description: "A paid scoping session for foreign-brand buyers: we audit your spec, shortlist candidate Sialkot factories, and map the QC + compliance lift. Fully credited toward any sourcing or QC retainer you book within 30 days.",
    price: { type: "flat", amount: 199 },
    delivery: "one-time",
    icon: FileSearch,
  },
  {
    slug: "digital-brand-rails-diagnostic",
    phase: "foundation", subgroup: "discoverability",
    title: "Digital brand rails diagnostic",
    summary: "60-min payments + platform diagnostic for PK brands hitting bank, Stripe, or marketplace blocks.",
    description: "A paid scoping session for PK brands: we audit what's been bouncing — Stripe, Mercury, Walmart, Amazon — and map the Clean Hands or SOR path that unblocks revenue. Fully credited toward any engagement you book within 30 days.",
    price: { type: "flat", amount: 199 },
    delivery: "one-time",
    icon: CreditCard,
  },

  // ============================================================
  // Round 7 net-new SKUs — researcher-spec, deterministic rules
  // ============================================================

  // ---- Scoping / off-ramp deposits ----
  {
    slug: "uk-scoping-deposit",
    phase: "foundation", subgroup: "discoverability",
    title: "UK market scoping deposit",
    summary: "Paid scoping session for UK expansion — credited toward any engagement we propose.",
    description: "A dedicated $199 deposit for scoping UK market entry. UK is not yet a standard track at Dignitas; this session maps your specific path (Companies House, VAT, IOSS, marketplace approvals) and is fully credited toward whatever engagement we ultimately propose.",
    price: { type: "flat", amount: 199 },
    delivery: "one-time",
    icon: FileSearch,
  },
  {
    slug: "gcc-scoping-deposit",
    phase: "foundation", subgroup: "discoverability",
    title: "GCC market scoping deposit",
    summary: "Paid scoping session for UAE / Saudi / wider GCC expansion — fully credited.",
    description: "A dedicated $199 deposit for scoping GCC entry. GCC is not yet a standard track; this session covers free-zone vs onshore, GCC trademark, Noon/Amazon.ae onboarding, and Halal cert routing. Credited 1:1 toward the engagement we propose.",
    price: { type: "flat", amount: 199 },
    delivery: "one-time",
    icon: FileSearch,
  },

  // ---- Asset-aware entity audits ----
  {
    slug: "bring-your-own-entity-audit",
    phase: "foundation", subgroup: "us-clean-hands",
    title: "Bring-your-own-entity audit",
    summary: "Compliance review of your existing US LLC/C-Corp before we plug it into the rest of the stack.",
    description: "If you already have a US entity, we audit its standing, registered agent, EIN status, banking, and digital footprint to make sure it's actually 'clean hands' before we file trademarks, open Amazon, or run Stripe through it. Replaces the formation SKU; everything downstream still ships.",
    price: { type: "flat", amount: 150 },
    delivery: "one-time",
    icon: ShieldCheck,
  },

  // ---- SOR tier ----
  {
    slug: "sor-core-listing-flat-fee",
    phase: "market-access", subgroup: "marketplaces",
    title: "Dignitas SOR — core listing (upfront)",
    summary: "Upfront flat-fee Merchant-of-Record placement under Dignitas. We become the seller of record for your SKUs.",
    description: "Flat-fee path to Dignitas seller-of-record placement on a single marketplace. We carry the seller account, the product liability, and the buyer relationship; you ship to our 3PL and get paid net of MoR take-rate. Upfront fee replaces the rev-share tier.",
    price: { type: "flat", amount: 2400 },
    delivery: "one-time",
    icon: ShieldCheck,
  },
  {
    slug: "sor-omnichannel-listing",
    phase: "market-access", subgroup: "marketplaces",
    title: "Dignitas SOR — omnichannel (rev-share)",
    summary: "Rev-share Merchant-of-Record placement across Amazon, Shopify, TikTok Shop, and Walmart.",
    description: "Zero-upfront MoR placement across multiple channels. Dignitas is the seller of record everywhere. You pay only the tiered GMV take-rate (18 / 12 / 8 / 5% by monthly bracket); we cover setup, liability, and ongoing seller-side ops.",
    price: { type: "flat", amount: 0, note: "Tiered GMV take-rate: 18% (<$25k), 12% (<$100k), 8% (<$400k), 5% (≥$400k)" },
    delivery: "one-time",
    icon: ShieldCheck,
  },

  // ---- Amazon POA ----
  {
    slug: "amazon-poa-development",
    phase: "market-access", subgroup: "marketplaces",
    title: "Amazon Plan-of-Action drafting",
    summary: "Best-effort POA drafting for suspended Amazon accounts. 50% credit on final rejection.",
    description: "Forensic teardown of your suspension notice, root-cause mapping, and a Plan of Action drafted against Amazon's current reviewer criteria. Best-effort guarantee: if Amazon issues a final POA rejection within 30 days of submission, you receive 50% of this SKU's list price as wallet credit (post-volume-discount, non-stackable, 180-day expiry).",
    price: { type: "flat", amount: 800 },
    delivery: "one-time",
    icon: Stamp,
  },
  {
    slug: "emergency-legal-consultation",
    phase: "market-access", subgroup: "marketplaces",
    title: "Emergency marketplace legal consultation",
    summary: "Priority triage with marketplace counsel — usually within 24h.",
    description: "A 60-min triage session with marketplace-experienced counsel for accounts under suspension or IP attack. We formulate the defensive strategy and hand the next steps back to your account team.",
    price: { type: "flat", amount: 150 },
    delivery: "one-time",
    icon: Scale,
  },

  // ---- EU stack ----
  {
    slug: "eu-company-formation",
    phase: "market-access", subgroup: "eu-compliance",
    title: "EU company formation",
    summary: "Incorporation in an EU member state (typically NL or IE) with localized banking intro.",
    description: "End-to-end EU incorporation via our partner network: choice of jurisdiction (typically NL/IE), registered office, local director nominee where required, OSS-eligible structure, and a curated intro to a local banking partner. Replaces the parallel-LLC path for true EU operations.",
    price: { type: "flat", amount: 1200 },
    delivery: "one-time",
    icon: Building2,
  },
  {
    slug: "eu-vat-registration",
    phase: "market-access", subgroup: "eu-compliance",
    title: "EU VAT / OSS registration",
    summary: "Registration in the EU One-Stop-Shop VAT scheme.",
    description: "Registers your EU entity (or Pakistani exporter via IOSS) into the EU OSS VAT framework so you can sell B2C across the bloc without registering in every member state.",
    price: { type: "flat", amount: 400 },
    delivery: "one-time",
    icon: Receipt,
  },
  {
    slug: "epr-compliance-audit",
    phase: "market-access", subgroup: "eu-compliance",
    title: "EU EPR compliance audit",
    summary: "Audit of packaging, batteries, and WEEE under EU Extended Producer Responsibility.",
    description: "Reviews your packaging, batteries, electronics, and textile inputs against EU EPR registers (Germany Verpackungsregister, France Triman, etc.) and produces the country-by-country registration plan.",
    price: { type: "flat", amount: 600 },
    delivery: "one-time",
    icon: ClipboardList,
  },
  {
    slug: "eu-compliant-logistics-framework",
    phase: "market-access", subgroup: "eu-compliance",
    title: "EU 3PL pass-through setup",
    summary: "Setup of EU 3PL receiving via Bring / Rhenus / similar. Ongoing storage billed direct.",
    description: "Sets up your inbound EU 3PL relationship with one of our network partners (Bring, Rhenus, or similar) including the IOR / customs broker handshake. The $850 is a one-time setup; ongoing storage, pick & pack, and freight are billed by the 3PL direct to you.",
    price: { type: "flat", amount: 850, note: "Setup only. Ongoing 3PL fees billed direct." },
    delivery: "one-time",
    icon: Truck,
  },
  {
    slug: "eu-customs-brokerage-setup",
    phase: "market-access", subgroup: "eu-compliance",
    title: "EU customs brokerage setup",
    summary: "Establishes a dedicated EU customs brokerage account for high-volume importers.",
    description: "Sets up a recurring EU customs brokerage relationship for brands moving multiple containers a year — bypasses the per-shipment broker fee structure and unlocks faster clearance.",
    price: { type: "flat", amount: 500 },
    delivery: "one-time",
    icon: Truck,
  },

  // ---- PK domestic stack ----
  {
    slug: "pk-corporate-registration",
    phase: "foundation", subgroup: "discoverability",
    title: "PK SECP corporate registration",
    summary: "Local SECP corporate entity registration in Pakistan.",
    description: "Files your local Pakistani corporate entity with the SECP (PLC, SMC, or partnership), including memorandum/articles, NTN linkage, and bank account introductions for domestic B2B work.",
    price: { type: "flat", amount: 200 },
    delivery: "one-time",
    icon: Building2,
  },
  {
    slug: "gst-ntn-enrollment",
    phase: "foundation", subgroup: "discoverability",
    title: "FBR NTN + GST enrollment",
    summary: "Federal Board of Revenue (FBR) registration for NTN and GST compliance.",
    description: "Registers your entity with the Federal Board of Revenue for an active National Tax Number and GST file — required for any clean domestic B2B invoicing and for export tax refunds.",
    price: { type: "flat", amount: 100 },
    delivery: "one-time",
    icon: Receipt,
  },
  {
    slug: "local-banking-setup",
    phase: "foundation", subgroup: "discoverability",
    title: "PK corporate banking intro",
    summary: "Curated introductions to PK corporate / supply-chain financing banking partners.",
    description: "Free curated introductions to our PK banking partners for a corporate account or supply-chain financing line. We don't charge for the intro; the bank's account fees are theirs.",
    price: { type: "flat", amount: 0 },
    delivery: "one-time",
    icon: Landmark,
  },
  {
    slug: "pk-factory-matchmaking",
    phase: "foundation", subgroup: "discoverability",
    title: "PK factory matchmaking",
    summary: "Targeted introductions to vetted PK manufacturers for foreign buyers.",
    description: "Curated 1:1 introductions to vetted, audited PK manufacturers in your target category. Includes brief due-diligence dossiers on each factory.",
    price: { type: "flat", amount: 500 },
    delivery: "one-time",
    icon: Users,
  },
  {
    slug: "export-readiness-audit",
    phase: "foundation", subgroup: "discoverability",
    title: "Factory export-readiness audit",
    summary: "Physical + paper audit of factory export capability and QC standards.",
    description: "On-site (or remote-led) audit of factory conditions, documentation, QC procedures, and export capability. Produces a readiness scorecard and a gap-closure plan before we connect you to foreign buyers.",
    price: { type: "flat", amount: 300 },
    delivery: "one-time",
    icon: ClipboardList,
  },

  // ---- US ongoing ops ----
  {
    slug: "multi-state-nexus-reconciliation",
    phase: "market-access", subgroup: "us-clean-hands",
    title: "Multi-state sales tax nexus reconciliation",
    summary: "Quarterly economic nexus monitoring across all 50 US states.",
    description: "Monitors your Amazon, Shopify, and TikTok GMV against each state's economic nexus threshold, registers where triggered, and reconciles filings quarterly. Sized for D2C brands clearing $25k/mo+.",
    price: { type: "flat", amount: 600 },
    delivery: "one-time",
    icon: Calculator,
  },
  {
    slug: "walmart-marketplace-setup",
    phase: "market-access", subgroup: "marketplaces",
    title: "Walmart Marketplace setup",
    summary: "End-to-end Walmart Marketplace seller approval and listing optimization.",
    description: "Walmart-specific approval shepherding (category gating is stricter than Amazon), seller central setup, and the first round of listing optimization. Pairs naturally with our Amazon engine.",
    price: { type: "flat", amount: 800 },
    delivery: "one-time",
    icon: StoreIcon,
  },

  // ---- TikTok Shop management retainer ----
  {
    slug: "tiktok-shop-management",
    phase: "growth", subgroup: "retainers",
    title: "TikTok Shop management",
    summary: "Monthly retainer for TikTok Shop affiliate outreach, content, and fulfillment ops.",
    description: "Retained monthly management of your TikTok Shop: affiliate outreach, creator briefing, live shopping cadence, listing optimization, and fulfillment ops. Sized for active US sellers.",
    price: { type: "monthly", amount: 750 },
    delivery: "recurring",
    icon: Video,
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
  // Collapse one-of conflicts before returning — e.g. if the situation
  // pulls in the 5-page showcase AND the platform pulls in shopify-base,
  // pick the higher tier so the wizard never recommends two websites.
  return enforceChoiceGroups(Array.from(out));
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
    id: "integrity",
    label: "I'm worried our accounts will get suspended",
    description:
      "You've seen a peer's Stripe / Mercury / Walmart get torched. You want the setup done so you don't end up in the same queue.",
    suggestedPlatforms: [],
  },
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
};

export type ProposalResult = {
  labor: ProposalLineItem[];
  passThrough: ProposalLineItem[];
  recurring: ProposalLineItem[];
  laborSubtotal: number;
  volumeDiscountPct: number;
  volumeDiscountAmt: number;
  combinedDiscountPct: number;
  combinedDiscountAmt: number;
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
  // Defensive: never quote two members of a one-of group, and never
  // quote an upgrade without its base — regardless of what the caller
  // passed in.
  const cleanedSlugs = enforceChoiceGroups(input.serviceSlugs);
  for (const slug of cleanedSlugs) {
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

  // Split labor by volume-discount eligibility. SOR, scoping deposits,
  // pass-through 3PL setup, and similar carve-outs participate in the
  // total but never reduce against the volume discount.
  const EXCLUDED = new Set<string>([
    "sor-core-listing-flat-fee",
    "sor-omnichannel-listing",
    "uk-scoping-deposit",
    "gcc-scoping-deposit",
    "diagnostic-scoping-consultation",
    "diaspora-launch-diagnostic",
    "foreign-buyer-sourcing-diagnostic",
    "digital-brand-rails-diagnostic",
    "eu-compliant-logistics-framework",
    "local-banking-setup",
    "freight-forwarding-intro",
    "us-product-liability-insurance",
    "eu-product-liability-insurance",
  ]);
  const discountableLabor = labor.reduce((s, i) => s + (EXCLUDED.has(i.slug) ? 0 : i.amount), 0);
  const laborSubtotal = labor.reduce((s, i) => s + i.amount, 0);
  const { active, next } = volumeTierFor(discountableLabor);
  const volumeDiscountAmt = Math.round((discountableLabor * active.pct) / 100);

  // Wizard discount is now pure volume-based. Flat-rate `/offers/*` landings
  // are a separate paid-traffic surface and do not stack with wizard discounts.
  const combinedDiscountAmt = volumeDiscountAmt;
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
    combinedDiscountPct,
    combinedDiscountAmt,
    passThroughSubtotal,
    oneTimeTotal,
    monthlyTotal,
    yearOneTotal,
    nextTier: next,
    amountToNextTier: next ? Math.max(0, next.min - laborSubtotal) : undefined,
  };
}
