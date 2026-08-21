/**
 * The 16 pre-pivot `/solutions/:slug` SKU landing pages were collapsed into
 * six practice pages. External links from ads, emails, and search still
 * hit the old slugs — map them here to the practice anchor or bundle they
 * now live under.
 *
 * Extend when we retire more slugs; never delete an entry.
 */
export const LEGACY_SOLUTION_REDIRECTS: Record<string, string> = {
  "b2b-direct-export-foundation": "/bundles/factory-to-faire-launch",
  "expo-ready-kit": "/solutions/brand-creative-studio#expo-ready-kit",
  "clean-hands-amazon-shield": "/bundles/us-clean-hands-anchor",
  "sales-tax-nexus-bookkeeping": "/solutions/tax-accounting-bookkeeping#sales-tax-nexus",
  "uspto-trademark-brand-registry": "/solutions/corporate-securities-law#uspto-trademark",
  "enterprise-vendor-stack": "/solutions/corporate-securities-law#enterprise-vendor-stack",
  "premium-d2c-ecosystem": "/solutions/ecommerce-systems-fulfillment#shopify-premium-build",
  "headless-hydrogen-rebuild": "/solutions/ecommerce-systems-fulfillment#headless-hydrogen",
  "klaviyo-retention-build": "/solutions/growth-marketing-performance#klaviyo-retention",
  "meta-capi-tracking-stack": "/solutions/growth-marketing-performance#meta-capi",
  "subscription-recurring-revenue-stack": "/solutions/growth-marketing-performance#subscription-stack",
  "walmart-marketplace-onboarding": "/solutions/ecommerce-systems-fulfillment#walmart-onboarding",
  "tiktok-shop-us-onboarding": "/solutions/ecommerce-systems-fulfillment#tiktok-shop",
  "wholesale-shopify-b2b-portal": "/solutions/ecommerce-systems-fulfillment#wholesale-b2b-portal",
  "us-3pl-wms-integration": "/solutions/ecommerce-systems-fulfillment#3pl-integration",
  "eu-uk-market-entry": "/bundles/european-green-light-passport",
  "ma-ready-clean-books-package": "/solutions/tax-accounting-bookkeeping#ma-clean-books",
};

/**
 * Offer slugs we renamed. The $649 ad offer used to be `expo-ready-kit`,
 * which collided with the $2,400 `expo-ready-kit` deliverable. Inbound ad
 * links still hit the old slug — map them forward.
 */
export const LEGACY_OFFER_REDIRECTS: Record<string, string> = {
  "expo-ready-kit": "expo-starter-kit",
};