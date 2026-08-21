/**
 * End-to-end "what you get" copy for each practice page, written in the
 * client's language: the thing they can now do, not the artifact we file.
 *
 * Kept out of practices.ts so the firm definitions stay structural and the
 * marketing copy has one home. Keyed by PracticeSlug.
 */
import type { PracticeSlug } from "./deliverables";

export type WalkAway = { title: string; detail: string };

export const PRACTICE_WALKAWAY: Record<PracticeSlug, WalkAway[]> = {
  "corporate-securities-law": [
    {
      title: "A US company that's actually yours",
      detail:
        "Entity, EIN, registered agent, and BOI filed — the paperwork a US buyer, bank, or marketplace asks for before they take you seriously.",
    },
    {
      title: "A brand nobody can list on top of",
      detail:
        "Trademark filed and Brand Registry enrolled, so hijackers get removed instead of being argued with.",
    },
    {
      title: "A route back after a suspension",
      detail:
        "A Plan of Action written the way Amazon reads them — and a clean rebuild path if the old seat is gone for good.",
    },
    {
      title: "Procurement-ready paperwork",
      detail:
        "W-9, ACH details, insurance and MSA templates in one folder, so onboarding takes days instead of quarters.",
    },
  ],
  "tax-accounting-bookkeeping": [
    {
      title: "No IRS letter waiting for you",
      detail:
        "Form 5472 and the pro-forma 1120 filed on time — including catching up the years nobody filed.",
    },
    {
      title: "Sales tax you can answer for",
      detail:
        "A nexus map of the states FBA put your inventory in, and registrations where you actually owe.",
    },
    {
      title: "Books that close every month",
      detail:
        "Xero or QuickBooks reconciled against Stripe, Mercury, and payout reports — not WhatsApp screenshots.",
    },
    {
      title: "Numbers a buyer would trust",
      detail:
        "Clean-books diligence pack, so raising money or selling the business isn't a six-week archaeology project.",
    },
  ],
  "international-trade-customs": [
    {
      title: "Shipments that clear the first time",
      detail:
        "Correct HTS classification, documentation your carrier will accept, and a binding ruling where duty rates justify it.",
    },
    {
      title: "Permission to sell into the EU and UK",
      detail:
        "EPR IDs, VAT / IOSS, and a UK Responsible Person on file — the things a European buyer checks before their first PO.",
    },
    {
      title: "A product passport ready before it's mandatory",
      detail:
        "A DPP data room for your launch SKUs, so 2027 rules are already handled when your buyer asks in 2026.",
    },
    {
      title: "Unit economics after de minimis",
      detail:
        "A landed-cost model that tells you which lane and which fulfilment shape still makes money at the new tariff floor.",
    },
  ],
  "growth-marketing-performance": [
    {
      title: "One number you can believe",
      detail:
        "Server-side tracking wired through Meta, GA4, and Shopify so ad platforms and your bank agree on what happened.",
    },
    {
      title: "Revenue that isn't rented",
      detail:
        "Klaviyo flows and subscription mechanics doing the repeat purchase, so paid media stops being the whole business.",
    },
    {
      title: "Amazon spend under management",
      detail:
        "PPC and DSP run against margin targets, with weekly reporting you can read in five minutes.",
    },
    {
      title: "Meetings with real buyers",
      detail:
        "LinkedIn outbound into US and EU wholesale buyers — sequenced, replied to, and booked into your calendar.",
    },
  ],
  "brand-creative-studio": [
    {
      title: "A brand that reads as Western",
      detail:
        "Identity system, type, colour, and usage rules — so nothing about your storefront signals \"middleman\".",
    },
    {
      title: "Photography that sells the product",
      detail:
        "Packaging design plus product and lifestyle photography built for Shopify, Amazon, and Faire specs at once.",
    },
    {
      title: "Sales material buyers will keep",
      detail:
        "A wholesale linesheet and Faire / Joor listings that pass review instead of bouncing back.",
    },
    {
      title: "A trade show you can close from",
      detail:
        "Booth collateral, sample story, and follow-up system ready for ISPO, Medica, Canton, or MAGIC.",
    },
  ],
  "ecommerce-systems-fulfillment": [
    {
      title: "A storefront that loads fast anywhere",
      detail:
        "Shopify Premium or Headless build, tuned for Core Web Vitals so your ad spend doesn't bounce.",
    },
    {
      title: "Wholesale without email ping-pong",
      detail:
        "A Shopify B2B portal with per-buyer pricing, net terms, and reorder history.",
    },
    {
      title: "Every marketplace seat actually live",
      detail:
        "Walmart and TikTok Shop catalogues loaded, categorised, and shippable — not approved-and-empty.",
    },
    {
      title: "Inventory and cost in one system",
      detail:
        "3PL and WMS integration so stock, freight, and per-order cost reconcile without a spreadsheet.",
    },
  ],
};

/**
 * Plain-language intro for each sub-practice group on the practice page.
 * Keyed by `${practiceSlug}:${subPracticeLabel}`.
 */
export const SUBPRACTICE_INTRO: Record<string, string> = {
  "corporate-securities-law:Formation & governance":
    "Standing up the company and keeping it in good standing.",
  "corporate-securities-law:Brand protection":
    "Owning the name, and being able to enforce it.",
  "corporate-securities-law:Enforcement & recovery":
    "When a marketplace has already shut the door.",
  "corporate-securities-law:Procurement readiness":
    "The paperwork a retailer or enterprise buyer wants before a PO.",
  "tax-accounting-bookkeeping:Compliance filings":
    "The federal and state filings that carry penalties if they're missed.",
  "tax-accounting-bookkeeping:Bookkeeping & advisory":
    "Ongoing books, reconciliation, and diligence prep.",
  "international-trade-customs:Customs & classification":
    "Getting the goods across the border correctly the first time.",
  "international-trade-customs:Regulatory clearance":
    "Product-level approvals your buyer's compliance team will ask for.",
  "international-trade-customs:Tax registrations":
    "Indirect-tax registrations that let you collect and remit legally.",
  "growth-marketing-performance:Attribution & tracking":
    "Knowing which spend produced which order.",
  "growth-marketing-performance:Retention & email":
    "Making the second and third purchase happen.",
  "growth-marketing-performance:Paid media":
    "Managed spend against a margin target, not a vanity ROAS.",
  "growth-marketing-performance:B2B pipeline":
    "Outbound into the buyers who write wholesale POs.",
  "brand-creative-studio:Identity":
    "How the brand looks and sounds before anyone reads a price.",
  "brand-creative-studio:Creative production":
    "The packaging and photography that carry the product.",
  "brand-creative-studio:Sales enablement":
    "What you hand a buyer at a show or on a call.",
  "ecommerce-systems-fulfillment:Storefront":
    "The owned site — built, fast, and yours.",
  "ecommerce-systems-fulfillment:Marketplaces":
    "Getting each channel from approved to actually selling.",
  "ecommerce-systems-fulfillment:Fulfillment":
    "Warehousing, shipping, and cost visibility.",
};
