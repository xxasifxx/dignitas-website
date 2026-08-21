/**
 * Symptom chips for the homepage triage row.
 *
 * Each entry is a sentence a buyer would actually say out loud, mapped to
 * the practice that fixes it and the 2–3 deliverables that do the fixing.
 * No scoring, no wizard — one click, one answer.
 *
 * Invariants (asserted in src/test/practices.test.ts):
 *  - `practiceSlug` exists in PRACTICES
 *  - every slug in `deliverableSlugs` exists in DELIVERABLES
 *  - `bundleSlug`, when present, exists in BUNDLES
 */
import type { PracticeSlug } from "./deliverables";

export type Symptom = {
  id: string;
  /** What the buyer says. Kept short enough to read as a chip. */
  chip: string;
  /** One sentence naming what actually gets installed. */
  answer: string;
  practiceSlug: PracticeSlug;
  deliverableSlugs: string[];
  /**
   * Optional primary destination that outranks the practice page — used
   * where the buyer wants the outcome, not the deliverable menu.
   */
  href?: string;
  hrefLabel?: string;
  bundleSlug?: string;
  /**
   * Optional escape hatch to an outcome-risk offer, for symptoms where the
   * buyer wants the result and not the deliverable list.
   */
  altHref?: string;
  altLabel?: string;
};

export const SYMPTOMS: Symptom[] = [
  {
    id: "amazon-suspended",
    chip: "Amazon suspended my seat",
    answer:
      "We draft the Plan of Action and, if the old seat can't be recovered, stand up a clean US entity and brand so the new one survives its first 60 days.",
    practiceSlug: "corporate-securities-law",
    deliverableSlugs: ["amazon-poa-reinstatement", "us-llc-formation", "amazon-brand-registry"],
    bundleSlug: "us-clean-hands-anchor",
  },
  {
    id: "no-us-entity",
    chip: "No US entity, no W-9, buyers won't onboard me",
    answer:
      "US LLC, EIN, registered agent, BOI filing, and the vendor paperwork enterprise procurement asks for before they'll cut a PO.",
    practiceSlug: "corporate-securities-law",
    deliverableSlugs: ["us-llc-formation", "boi-cta-filing", "enterprise-vendor-stack"],
    bundleSlug: "us-clean-hands-anchor",
  },
  {
    id: "eu-epr-dpp",
    chip: "EU buyer is asking for EPR and DPP",
    answer:
      "EPR IDs across the big-four EU markets, a Digital Product Passport data room for your launch SKUs, and a UK Responsible Person on file.",
    practiceSlug: "international-trade-customs",
    deliverableSlugs: ["eu-epr-registration", "dpp-data-room", "uk-responsible-person"],
    bundleSlug: "european-green-light-passport",
  },
  {
    id: "customs-holds",
    chip: "Customs keeps holding my shipments",
    answer:
      "HTS classification audit with a binding ruling where it pays for itself, plus the registrations the border is actually stopping you for.",
    practiceSlug: "international-trade-customs",
    deliverableSlugs: ["hts-code-audit", "section-321-advisory", "eu-vat-ioss"],
  },
  {
    id: "no-5472",
    chip: "Nobody has filed my US taxes",
    answer:
      "Form 5472 with a pro-forma 1120 (delinquent years included), sales-tax nexus mapped, and monthly books that actually close.",
    practiceSlug: "tax-accounting-bookkeeping",
    deliverableSlugs: ["form-5472-1120", "sales-tax-nexus", "monthly-bookkeeping"],
  },
  {
    id: "store-not-converting",
    chip: "My store looks cheap and doesn't convert",
    answer:
      "A Shopify build that loads fast on a Karachi 4G connection, wearing an identity system that reads as a Western brand.",
    practiceSlug: "ecommerce-systems-fulfillment",
    deliverableSlugs: ["shopify-premium-build", "brand-identity", "packaging-photography"],
  },
  {
    id: "ads-not-tracking",
    chip: "My ad numbers don't match my Shopify numbers",
    answer:
      "Server-side attribution wired end to end, then retention flows so paid traffic stops being the only revenue source.",
    practiceSlug: "growth-marketing-performance",
    deliverableSlugs: ["meta-capi", "klaviyo-retention", "amazon-ppc-management"],
  },
  {
    id: "wholesale-pipeline",
    chip: "I'm a factory with no buyer pipeline",
    answer:
      "We put real Western buyers in front of you: a stated minimum of qualified buyer conversations per 90-day cycle, written into the agreement. You need product photography and a wholesale linesheet — not a full rebrand.",
    href: "/get-customers",
    hrefLabel: "See the buyer-conversation guarantee",
    practiceSlug: "brand-creative-studio",
    deliverableSlugs: ["packaging-photography", "wholesale-linesheet-faire"],
    altHref: "/bundles/factory-to-faire-launch",
    altLabel: "Or build the brand assets first",
  },
  {
    id: "3pl-landed-cost",
    chip: "I don't know my true landed cost",
    answer:
      "US 3PL / WMS integration so inventory, freight, and per-order cost land in one system instead of three spreadsheets.",
    practiceSlug: "ecommerce-systems-fulfillment",
    deliverableSlugs: ["3pl-integration", "walmart-onboarding", "mercury-stripe-reconciliation"],
  },
  {
    id: "expo-next-month",
    chip: "I have a trade show next month",
    answer:
      "Expo-ready kit — booth collateral, linesheet, sample story, and a follow-up system that doesn't end in a Gmail address.",
    practiceSlug: "brand-creative-studio",
    deliverableSlugs: ["expo-ready-kit", "wholesale-linesheet-faire", "brand-identity"],
  },
];

export function getSymptom(id: string): Symptom | undefined {
  return SYMPTOMS.find((s) => s.id === id);
}
