/**
 * Cross-practice bundles. Each bundle spans deliverables across 2–3
 * practices and gets its own thin landing page under /bundles/:slug.
 * Bundles are valid targets for /scope/:slug via the same pruner.
 */
import { DELIVERABLES, type Deliverable } from "./deliverables";

export type Bundle = {
  slug: string;
  name: string;
  tagline: string;
  hero: { eyebrow: string; h1: string; sub: string };
  deliverableSlugs: string[];
  startingAt: number;
  outcomes: string[];
  scopeBlurb: string;
  metaTitle: string;
  metaDescription: string;
};

export const BUNDLES: Bundle[] = [
  {
    slug: "european-green-light-passport",
    name: "European Green-Light Passport",
    tagline: "EPR + DPP + UK RP + VAT — everything you need to keep shipping into the EU and UK.",
    hero: {
      eyebrow: "For factories and brands shipping into the EU / UK",
      h1: "Clear the EU and UK borders — permanently.",
      sub: "Extended Producer Responsibility across the big-four EU countries, a Digital Product Passport data room, UK Responsible Person, and EU VAT / IOSS. Ship without the next shipment being held at customs.",
    },
    deliverableSlugs: ["eu-epr-registration", "dpp-data-room", "uk-responsible-person", "eu-vat-ioss"],
    startingAt: 6200,
    outcomes: [
      "EPR IDs in DE / FR / IT / ES.",
      "DPP data-room live for launch SKUs.",
      "UK RP contracted and OPSS notifications filed.",
      "EORI + IOSS + OSS registered.",
    ],
    scopeBlurb: "Bundle discount applied on the call once we know which registrations you already have.",
    metaTitle: "European Green-Light Passport — EPR, DPP, UK RP, VAT — Dignitas",
    metaDescription: "Full EU + UK compliance stack for cross-border sellers: EPR, DPP data room, UK Responsible Person, EU VAT / IOSS. One coordinated engagement.",
  },
  {
    slug: "us-clean-hands-anchor",
    name: "US Clean-Hands Anchor",
    tagline: "Fresh US identity: LLC + EIN + trademark + Brand Registry + Amazon reinstatement path.",
    hero: {
      eyebrow: "For sellers rebuilding after a suspension — or launching cleanly from day one",
      h1: "Anchor a US brand that survives its first 60 days.",
      sub: "A US LLC with clean identity signals across banking, address, phone, IP, and operator fingerprint. Trademark, Brand Registry, and a Section 3 reinstatement fallback if the old account can't be recovered.",
    },
    deliverableSlugs: ["us-llc-formation", "form-5472-1120", "uspto-trademark", "amazon-brand-registry", "amazon-poa-reinstatement"],
    startingAt: 6400,
    outcomes: [
      "US LLC + EIN + BOI filed.",
      "USPTO trademark filed and Brand Registry enrolled on serial.",
      "Amazon POA drafted (if suspended) or clean seat launched (if new).",
      "Federal 5472 filing on the calendar.",
    ],
    scopeBlurb: "Bundle-eligible. Manual discount applied on the call for any pieces you already have.",
    metaTitle: "US Clean-Hands Anchor — LLC, Trademark, Amazon Brand Registry — Dignitas",
    metaDescription: "Fresh US brand identity: LLC, EIN, trademark, Amazon Brand Registry, and Section 3 reinstatement fallback. Modeled for Pakistan-owned businesses.",
  },
  {
    slug: "factory-to-faire-launch",
    name: "Factory-to-Faire Launch",
    tagline: "Brand identity + wholesale linesheet + Faire / Joor + LinkedIn outbound.",
    hero: {
      eyebrow: "For Sialkot factories going direct to US / EU wholesale buyers",
      h1: "Skip the middleman. Go direct to Faire, Joor, and wholesale buyers.",
      sub: "Brand identity, wholesale linesheet, Faire and Joor onboarding, and a LinkedIn outbound engine into the buyers already on those platforms. B2B pipeline in the buyer's language.",
    },
    deliverableSlugs: ["brand-identity", "wholesale-linesheet-faire", "linkedin-outbound", "expo-ready-kit"],
    startingAt: 7800,
    outcomes: [
      "Brand identity system delivered.",
      "Wholesale linesheet + Faire / Joor listings live.",
      "LinkedIn outbound sequence booking meetings.",
      "Optional: Expo-ready kit for the next trade show.",
    ],
    scopeBlurb: "Uncheck what you've got. Expo kit is optional depending on your show calendar.",
    metaTitle: "Factory-to-Faire Launch — Wholesale B2B Pipeline for PK Factories — Dignitas",
    metaDescription: "Brand identity, wholesale linesheet, Faire + Joor onboarding, and LinkedIn outbound to US / EU buyers. Skip the middleman.",
  },
];

export function getBundle(slug: string): Bundle | undefined {
  return BUNDLES.find((b) => b.slug === slug);
}

export function getBundleDeliverables(bundle: Bundle): Deliverable[] {
  return bundle.deliverableSlugs
    .map((s) => DELIVERABLES.find((d) => d.slug === s))
    .filter((d): d is Deliverable => !!d);
}

export function getBundlesFeaturing(deliverableSlug: string): Bundle[] {
  return BUNDLES.filter((b) => b.deliverableSlugs.includes(deliverableSlug));
}