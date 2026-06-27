/**
 * Canonical slug aliases. Researcher rounds 5–7 referenced many slug
 * variants that already exist under different names in the catalog.
 * Rather than duplicating SKUs, the solver resolves any alias to its
 * canonical slug before emission.
 */
export const SLUG_ALIASES: Record<string, string> = {
  // SOR / MoR
  "dignitas-mor-onboarding": "sor-core-listing-flat-fee",
  "sor-core-listing": "sor-core-listing-flat-fee",

  // Aliases that already exist in legacy catalog
  "corporate-portfolio-design": "digital-catalog-pitch-deck",
  "business-email-domain": "workspace-mailbox-provisioning",
  "eu-responsible-person": "eu-authorised-representative",
  "export-logistics-framework": "eu-compliant-logistics-framework",
  "account-reinstatement-audit": "platform-reinstatement-appeal",
  "suspension-defense-omnibus": "platform-reinstatement-appeal",
  "independent-stripe-setup": "cross-border-payment-routing",
  "omnichannel-inventory-management": "multichannel-sync-retainer",
  "tiktok-shop-integration": "tiktok-shop-seller-setup",
  "channel-strategy-consultation": "diagnostic-scoping-consultation",
  "custom-scoping-consult": "diagnostic-scoping-consultation",
  "registered-agent-service": "us-address-lifecycle",
  "trademark-monitoring": "uspto-maintenance-monitoring",
  "a-plus-content-design": "amazon-aplus-content",
  "amazon-account-management": "amazon-engine-launch",
  "amazon-fba-launch-bundle": "amazon-engine-launch",
  "eu-vat-oss-enrollment": "eu-vat-registration",
  "walmart-wfs-onboarding": "walmart-marketplace-setup",
};

export function canonical(slug: string): string {
  return SLUG_ALIASES[slug] ?? slug;
}