/**
 * Third-party operational costs we surface honestly in the Scope Pruner.
 *
 * These are not Dignitas line items — they're real fees clients pay to
 * Wyoming, USPTO, Shopify, Meta, Stripe, etc. We list them so the
 * "Starting at $X,XXX" anchor is unambiguously *our* fee, not a bundled
 * pass-through. Numbers are USD and rounded to typical ranges.
 */
export type HardCostCadence = "one-time" | "monthly" | "yearly" | "per-tx" | "variable";

export type HardCost = {
  id: string;
  label: string;
  amount: string;
  cadence: HardCostCadence;
  note?: string;
};

export const HARD_COSTS: Record<string, HardCost> = {
  "wy-llc-filing": { id: "wy-llc-filing", label: "Wyoming LLC filing fee", amount: "$100", cadence: "one-time", note: "State of Wyoming, paid once at formation." },
  "wy-registered-agent": { id: "wy-registered-agent", label: "Wyoming registered agent", amount: "$50–$120", cadence: "yearly" },
  "wy-annual-report": { id: "wy-annual-report", label: "Wyoming annual report", amount: "$60", cadence: "yearly" },
  "irs-ein": { id: "irs-ein", label: "IRS EIN issuance", amount: "$0", cadence: "one-time", note: "Free, but takes 4–8 weeks without an ITIN." },
  "form-5472": { id: "form-5472", label: "Form 5472 + 1120 (foreign-owned LLC)", amount: "$400–$900", cadence: "yearly", note: "Filed by your CPA; penalty is $25,000 if missed." },
  "boi-report": { id: "boi-report", label: "BOI report (FinCEN)", amount: "$0", cadence: "one-time" },
  "us-virtual-address": { id: "us-virtual-address", label: "US business address + mail scan", amount: "$15–$30", cadence: "monthly" },
  "us-voip-number": { id: "us-voip-number", label: "US VoIP business line", amount: "$10–$25", cadence: "monthly" },
  "uspto-tm-fee": { id: "uspto-tm-fee", label: "USPTO trademark filing fee (TEAS Plus)", amount: "$350 / class", cadence: "one-time" },
  "uspto-office-action": { id: "uspto-office-action", label: "USPTO office action response (if any)", amount: "$0–$600", cadence: "variable" },
  "shopify-basic": { id: "shopify-basic", label: "Shopify Basic plan", amount: "$39", cadence: "monthly" },
  "shopify-plus": { id: "shopify-plus", label: "Shopify Plus plan", amount: "$2,300+", cadence: "monthly", note: "Required for headless / Hydrogen builds." },
  "shopify-theme": { id: "shopify-theme", label: "Premium Shopify theme", amount: "$280–$420", cadence: "one-time" },
  "domain-name": { id: "domain-name", label: ".com domain", amount: "$12–$20", cadence: "yearly" },
  "google-workspace": { id: "google-workspace", label: "Google Workspace (email + drive)", amount: "$7 / seat", cadence: "monthly" },
  "stripe-fees": { id: "stripe-fees", label: "Stripe processing", amount: "2.9% + 30¢", cadence: "per-tx" },
  "klaviyo": { id: "klaviyo", label: "Klaviyo (email + SMS)", amount: "$45+", cadence: "monthly", note: "Scales with list size." },
  "meta-ads-spend": { id: "meta-ads-spend", label: "Meta / Google ad spend", amount: "client budget", cadence: "monthly", note: "Paid directly to the platform on your card." },
  "amazon-pro": { id: "amazon-pro", label: "Amazon Professional seller plan", amount: "$39.99", cadence: "monthly" },
  "walmart-fees": { id: "walmart-fees", label: "Walmart referral fees", amount: "6–15%", cadence: "per-tx" },
  "tiktok-shop-fees": { id: "tiktok-shop-fees", label: "TikTok Shop commission", amount: "5–8%", cadence: "per-tx" },
  "wfs-storage": { id: "wfs-storage", label: "Walmart WFS / Amazon FBA storage", amount: "variable", cadence: "monthly" },
  "3pl-pick-pack": { id: "3pl-pick-pack", label: "3PL pick-pack-ship", amount: "$3–$6 / order", cadence: "per-tx" },
  "freight-import": { id: "freight-import", label: "PK→US freight + customs", amount: "variable", cadence: "variable", note: "Air vs sea, with duty under HTS code." },
  "eu-eori": { id: "eu-eori", label: "EU EORI registration", amount: "$0–$250", cadence: "one-time" },
  "eu-ior-rep": { id: "eu-ior-rep", label: "EU Authorised Representative", amount: "$80–$200", cadence: "monthly" },
  "eu-vat-registration": { id: "eu-vat-registration", label: "EU VAT / IOSS registration", amount: "$300–$800 / country", cadence: "one-time" },
  "eu-vat-filing": { id: "eu-vat-filing", label: "EU VAT quarterly filing", amount: "$80–$250", cadence: "variable" },
  "epr-registration": { id: "epr-registration", label: "EPR registration (packaging, textiles)", amount: "$200–$1,200", cadence: "yearly" },
  "product-liability": { id: "product-liability", label: "EU/US product liability insurance", amount: "$60–$300", cadence: "monthly" },
  "klaviyo-sms-credits": { id: "klaviyo-sms-credits", label: "SMS credits", amount: "$0.015 / msg", cadence: "per-tx" },
  "recharge-app": { id: "recharge-app", label: "Recharge / Skio subscription app", amount: "$99+", cadence: "monthly" },
  "bookkeeping-software": { id: "bookkeeping-software", label: "Xero / QuickBooks", amount: "$15–$45", cadence: "monthly" },
  "cpa-review": { id: "cpa-review", label: "Independent CPA review (M&A)", amount: "$1,500–$4,000", cadence: "one-time" },
  "mercury-bank": { id: "mercury-bank", label: "Mercury / Relay business banking", amount: "$0", cadence: "monthly", note: "Free tier; FX and wire fees apply." },
  "antidetect-browser": { id: "antidetect-browser", label: "Multilogin / antidetect browser silo", amount: "$30–$100", cadence: "monthly" },
  "alibaba-gold": { id: "alibaba-gold", label: "Alibaba Gold Supplier", amount: "$2,500+", cadence: "yearly" },
  "faire-onboarding": { id: "faire-onboarding", label: "Faire / Joor onboarding", amount: "$0", cadence: "one-time", note: "Free to list; Faire takes 15–25% on first orders." },
  "fda-registration": { id: "fda-registration", label: "FDA facility registration + Prior Notice", amount: "$0–$200 / shipment", cadence: "variable", note: "FDA doesn't charge for registration; broker filing fees apply." },
  "dpp-platform": { id: "dpp-platform", label: "DPP platform (SKU-level records)", amount: "$50–$400", cadence: "monthly", note: "Scales with SKU count and update cadence." },
  "uk-opss-rp": { id: "uk-opss-rp", label: "UK Responsible Person + OPSS filing", amount: "$150–$400", cadence: "monthly" },
  "hts-ruling": { id: "hts-ruling", label: "USCBP HTS binding ruling request", amount: "$0", cadence: "one-time", note: "Free to file; response 30–90 days." },
  "linkedin-sales-nav": { id: "linkedin-sales-nav", label: "LinkedIn Sales Navigator", amount: "$99", cadence: "monthly" },
  "cold-email-infra": { id: "cold-email-infra", label: "Cold-email infra (Instantly / Smartlead + inboxes)", amount: "$150–$400", cadence: "monthly" },
};

export function getHardCosts(ids: string[]) {
  return ids.map((id) => HARD_COSTS[id]).filter(Boolean);
}
