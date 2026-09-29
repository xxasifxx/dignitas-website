import type { LucideIcon } from "lucide-react";
import {
  BadgeCheck,
  Building2,
  Camera,
  ClipboardCheck,
  Factory,
  Globe2,
  Handshake,
  Landmark,
  Megaphone,
  PackageCheck,
  Scale,
  Search,
  ShieldCheck,
  Store,
  Truck,
  Users,
} from "lucide-react";

export type NetworkEntrance = {
  key: "find" | "provide" | "operate" | "build";
  number: string;
  title: string;
  description: string;
  action: string;
  href: string;
  icon: LucideIcon;
};

export const NETWORK_ENTRANCES: NetworkEntrance[] = [
  {
    key: "find",
    number: "01",
    title: "Find",
    description: "Source a verified product, specialist, facility or commercial outcome.",
    action: "Bring us a requirement",
    href: "/find",
    icon: Search,
  },
  {
    key: "provide",
    number: "02",
    title: "Provide",
    description: "Prove your capability and receive demand that fits what you can deliver.",
    action: "Join as a provider",
    href: "/provide",
    icon: Factory,
  },
  {
    key: "operate",
    number: "03",
    title: "Operate",
    description: "Run verification, facilities, logistics, finance, events or local execution.",
    action: "Become an operator",
    href: "/operate",
    icon: Users,
  },
  {
    key: "build",
    number: "04",
    title: "Build with Dignitas",
    description: "Launch a category market, export node or institutional partnership on shared infrastructure.",
    action: "Build with us",
    href: "/build-with-dignitas",
    icon: Building2,
  },
];

export const COMMITMENT_STEPS = [
  { number: "01", title: "Intent", description: "The requirement becomes a structured brief: scope, timing, market, budget and constraints." },
  { number: "02", title: "Verification", description: "Identity, authority, capability and required evidence are checked before a match is presented." },
  { number: "03", title: "Commitment", description: "Terms, responsibility, milestones and remedies are explicit before money or work moves." },
  { number: "04", title: "Execution", description: "Handoffs and acceptance are recorded. Exceptions have an owner and a route to resolution." },
];

export const INFRASTRUCTURE = [
  { number: "01", title: "Corporate & securities", description: "Entities, contracts, ownership, representation and market entry.", href: "/solutions/corporate-securities-law", icon: Scale },
  { number: "02", title: "Tax & accounting", description: "Registrations, filings, books, cross-border reporting and financial hygiene.", href: "/solutions/tax-accounting-bookkeeping", icon: Landmark },
  { number: "03", title: "Trade & customs", description: "Classification, border documents, product compliance and market clearance.", href: "/solutions/international-trade-customs", icon: Globe2 },
  { number: "04", title: "Buyer acquisition", description: "High-intent demand, outbound, qualified conversations and conversion systems.", href: "/get-customers", icon: Megaphone },
  { number: "05", title: "Brand & media", description: "Identity, catalogs, photography, packaging, exhibitions and commercial proof.", href: "/solutions/brand-creative-studio", icon: Camera },
  { number: "06", title: "Commerce & fulfillment", description: "Storefronts, inventory, 3PL, returns, product records and NFC passports.", href: "/solutions/ecommerce-systems-fulfillment", icon: Truck },
];

export const NETWORK_WINDOWS = [
  { label: "Domestic demand inlet", title: "Photography and production", description: "A category market for studios, crews, talent, locations, rights and delivery.", status: "First operating wedge", href: "/network/verticals", icon: Camera },
  { label: "Global proof node", title: "Products and passports", description: "Physical goods connected to maker, origin, materials, compliance and ownership records.", status: "Live infrastructure", href: "/store", icon: PackageCheck },
  { label: "Demand engine", title: "Qualified buyer conversations", description: "A written standard for accepted conversations, a shared decision ledger and make-good.", status: "Live offer", href: "/get-customers", icon: Handshake },
  { label: "Export node", title: "Events and exhibitions", description: "Every scan, meeting and product encounter persists as attributable commercial intent.", status: "Network expansion", href: "/network", icon: Store },
];

export const TRUST_MARKERS = [
  { icon: BadgeCheck, label: "Verified authority" },
  { icon: ClipboardCheck, label: "Recorded terms" },
  { icon: ShieldCheck, label: "Defined recourse" },
];

export type NetworkSite = {
  domain: string;
  role: string;
  description: string;
  status: string;
  href: string;
  external: boolean;
};

export const NETWORK_SITES: NetworkSite[] = [
  {
    domain: "dignitas.pk",
    role: "The root",
    description: "Product passports, verification and the shared record every network site settles through.",
    status: "Live",
    href: "/store",
    external: false,
  },
  {
    domain: "dignitas-events.com · photo-studio.online",
    role: "Events and photography",
    description: "Bookings with held deposits, written deliverables and payment on delivery.",
    status: "First operating site",
    href: "https://dignitas-events.com",
    external: true,
  },
  {
    domain: "Industry sites",
    role: "Leather, sports goods, surgical instruments",
    description: "Separate sites for specific industries. Each links back to and settles through dignitas.pk.",
    status: "Coming",
    href: "/build-with-dignitas",
    external: false,
  },
];

export const CLEARING_STEPS = [
  { number: "01", title: "Agree", description: "Scope, price, dates and acceptance are written down." },
  { number: "02", title: "Hold", description: "The deposit is held, not paid out on a promise." },
  { number: "03", title: "Deliver", description: "The work or goods are delivered and checked against the agreement." },
  { number: "04", title: "Release", description: "Payment is released. The record stays attached to the provider." },
];