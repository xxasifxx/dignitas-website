/**
 * Setup Integrity Promise — the contractual moat we put under every
 * deliverable. Each platform we touch has a one-line headline, a plain-
 * spoken remedy, and a one-line exclusions clause so refunds aren't a
 * surprise on either side.
 *
 * This file is pure data — no JSX, no design tokens. Surfaced on offer
 * pages (per-platform accordion) and on /about (operational floor).
 */

export type PlatformId =
  | "amazon_walmart_seller"
  | "brand_registry"
  | "tiktok_shop"
  | "alibaba_gold"
  | "meta_bm"
  | "google_ads"
  | "stripe_mercury_wise"
  | "deliverability"
  | "shopify_payments"
  | "uspto_trademark";

export interface PlatformGuarantee {
  /** ~6-word headline shown on the accordion trigger. */
  headline: string;
  /** What we do if it goes wrong. One sentence, plain-spoken. */
  remedy: string;
  /** What we won't cover — calibrated so refunds aren't a fight. */
  exclusions: string;
}

export const UMBRELLA_PROMISE =
  "Setup Integrity Promise: if any account we set up gets restricted in its first 90 days because of how we set it up, we appeal and restore it on our dime — or refund the setup fee.";

/** Short, signable line we drop next to every GBP-related deliverable. */
export const GBP_GUARANTEE =
  "If Google suspends the profile in its first 90 days for any reason traceable to our setup, we restore it free or refund the setup fee — written into the contract.";

export const PLATFORM_GUARANTEES: Record<PlatformId, PlatformGuarantee> = {
  amazon_walmart_seller: {
    headline: "90-day marketplace setup",
    remedy:
      "If Amazon or Walmart suspends the seller account in its first 90 days for a setup error on our side, we run the appeal and restore it — or refund our setup fee.",
    exclusions:
      "Doesn't cover policy violations on your end, counterfeit listings, or ID documents that don't match your filings.",
  },
  brand_registry: {
    headline: "Brand Registry consistency",
    remedy:
      "If Brand Registry rejects the enrollment because of a mismatch we filed, we fix the records and re-submit — or refund our setup fee.",
    exclusions:
      "Doesn't cover live trademark disputes, prior rejections of the same mark, or you withdrawing the trademark mid-process.",
  },
  tiktok_shop: {
    headline: "30-day TikTok Shop setup-only guarantee",
    remedy:
      "If the TikTok Shop seller account isn't approved and active within 30 days of setup for a configuration reason we caused, we re-file and re-appeal — or refund the setup fee. Post-launch suspensions are filed under our compliance-defense SKU, not this guarantee.",
    exclusions:
      "Does NOT cover: post-30-day suspensions, category restrictions, late-shipment or product-quality strikes, claims-policy violations, beneficial-owner ID failures, or any creative we did not write. TikTok Shop policy enforcement is unusually aggressive — buy the compliance-defense SKU to extend coverage.",
  },
  alibaba_gold: {
    headline: "45-day Gold Supplier verification",
    remedy:
      "If your Gold Supplier verification gets blocked because of a document we prepared, we re-prepare and re-submit — or refund our setup fee.",
    exclusions:
      "Doesn't cover category-wide platform restrictions, IP infringement findings, or you not paying the Alibaba annual seat.",
  },
  meta_bm: {
    headline: "60-day Business Manager isolation",
    remedy:
      "If the Business Manager or ad account is restricted in its first 60 days for a setup issue on our side, we run the appeal — or refund our setup fee.",
    exclusions:
      "Doesn't cover creative policy violations, landing-page mismatch, payment card failures, or running restricted ad categories.",
  },
  google_ads: {
    headline: "60-day Google Ads account security",
    remedy:
      "If the account is suspended for 'Circumventing Systems' or billing in its first 60 days because of our setup, we appeal it — or refund our setup fee.",
    exclusions:
      "Doesn't cover landing-page malware, ad-text copyright issues, billing-name mismatch, or outstanding Google balances.",
  },
  stripe_mercury_wise: {
    headline: "90-day banking & payment uptime",
    remedy:
      "If Stripe, Mercury, or Wise restrict the account in its first 90 days for an address or entity mismatch we filed, we migrate the registration to a standalone address — or refund our setup fee.",
    exclusions:
      "Doesn't cover chargeback rates over 1.5%, fraud flags, or operating in high-risk categories that weren't disclosed at setup.",
  },
  deliverability: {
    headline: "60-day inbox deliverability",
    remedy:
      "If your domain emails land in spam in the first 60 days because of DNS we configured, we re-align the records — or refund our setup fee.",
    exclusions:
      "Doesn't cover blocklist hits caused by cold-emailing, bulk-sender abuse, or hosting flagged content under the same domain.",
  },
  shopify_payments: {
    headline: "90-day Shopify Payments uptime",
    remedy:
      "If Shopify Payments freezes in the first 90 days for proof-of-occupancy reasons we set up, we submit the documentation and appeal — or refund our setup fee.",
    exclusions:
      "Doesn't cover chargeback thresholds, large unfulfilled-order backlogs, counterfeit listings, or restricted-category sales.",
  },
  uspto_trademark: {
    headline: "USPTO administrative refusal cover",
    remedy:
      "If the USPTO refuses the filing for an administrative defect we created, we file the amended submission — or refund our administrative filing fee.",
    exclusions:
      "Doesn't cover likelihood-of-confusion rejections, descriptive-mark refusals, or failure to produce acceptable specimens of use.",
  },
};

/**
 * The "operational floor" — the things we do on every single setup
 * that local agencies skip. Shown on /about. Written as the answer to
 * "why are you 4x the price of a Lahore shop?" — because we don't share
 * IPs, addresses, phone numbers, or login chains across clients.
 */
export const OPERATIONAL_FLOOR: { title: string; detail: string }[] = [
  {
    title: "One client, one IP",
    detail:
      "Static residential proxies per brand — we never share fingerprints between clients. Cross-account association is the #1 reason marketplace bans cluster across local agencies.",
  },
  {
    title: "GBP Agency Dashboard",
    detail:
      "Your Google Business Profile is created and managed from our agency dashboard, not a personal Gmail. One client's verification dispute can't drag down the rest.",
  },
  {
    title: "Character-by-character filing review",
    detail:
      "Every state, IRS, and bank filing is cross-audited for spelling and punctuation before it goes out. A single mismatched comma between LLC paperwork and your bank application is enough to bounce both.",
  },
  {
    title: "No shared address clustering",
    detail:
      "Active e-commerce brands move to dedicated premium US addresses on day one. We don't run multiple sellers through the same virtual mailbox tier — that's how Walmart, Stripe, and Mercury detect 'farm' setups.",
  },
  {
    title: "Dedicated US phone numbers",
    detail:
      "Every setup gets a fresh, never-recycled US virtual number. Recycled numbers carry someone else's spam history and trigger SMS-verification rejections.",
  },
  {
    title: "Sialkot-shot original media",
    detail:
      "Real photography and walkthrough video from our Sialkot base. Stock imagery and AI-generated 'factory' shots fail Brand Registry and Alibaba Gold reviews more often than not.",
  },
];