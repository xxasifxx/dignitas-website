/**
 * Option sets + scoring for the "Bring Me Customers" lead intake wizard.
 *
 * The wizard qualifies three things, in this order:
 *  1. Pipeline readiness — do the assets exist that outbound needs to work?
 *  2. Product category   — what we're actually selling to Western buyers.
 *  3. Target markets     — where those buyers are.
 *
 * Scoring is deterministic and printed back to the buyer on the confirmation
 * screen, so the number we route on is the same number they see. No hidden
 * grading.
 */

export type Option = { id: string; label: string; hint?: string };

/** Step 1 — product category. Broad enough to cover Sialkot export reality. */
export const CATEGORIES: Option[] = [
  { id: "leather", label: "Leather goods & accessories" },
  { id: "sportswear", label: "Sportswear & activewear" },
  { id: "gloves", label: "Gloves & protective wear" },
  { id: "surgical", label: "Surgical & dental instruments" },
  { id: "textiles", label: "Home textiles & linens" },
  { id: "apparel", label: "Apparel & knitwear" },
  { id: "sports-equipment", label: "Sports equipment & balls" },
  { id: "cutlery", label: "Cutlery & hardware" },
  { id: "other", label: "Something else" },
];

/** Step 1 — wholesale price point. Drives which buyer tier is realistic. */
export const PRICE_POINTS: Option[] = [
  { id: "value", label: "Value", hint: "Under $10 wholesale per unit" },
  { id: "mid", label: "Mid-market", hint: "$10–40 wholesale per unit" },
  { id: "premium", label: "Premium", hint: "$40–120 wholesale per unit" },
  { id: "luxury", label: "Luxury", hint: "$120+ wholesale per unit" },
];

/** Step 1 — monthly capacity. A buyer conversation you can't fill is wasted. */
export const CAPACITIES: Option[] = [
  { id: "sample-only", label: "Samples only for now" },
  { id: "under-500", label: "Under 500 units / month" },
  { id: "500-5000", label: "500–5,000 units / month" },
  { id: "over-5000", label: "5,000+ units / month" },
];

/** Step 2 — target markets. Multi-select. */
export const MARKETS: Option[] = [
  { id: "us", label: "United States" },
  { id: "eu", label: "European Union" },
  { id: "uk", label: "United Kingdom" },
  { id: "gcc", label: "Gulf / GCC" },
  { id: "canada", label: "Canada" },
  { id: "aus", label: "Australia & NZ" },
  { id: "unsure", label: "Not sure yet" },
];

/** Step 3 — where demand comes from today. Multi-select. */
export const PIPELINE_SOURCES: Option[] = [
  { id: "none", label: "Nowhere — zero pipeline", hint: "No inbound, no outbound, no repeat buyers" },
  { id: "agents", label: "Trading agents / middlemen" },
  { id: "expos", label: "Trade shows & expos" },
  { id: "alibaba", label: "Alibaba / B2B marketplaces" },
  { id: "referrals", label: "Word of mouth & referrals" },
  { id: "repeat", label: "Repeat buyers we already have" },
  { id: "own-store", label: "Our own online store" },
];

/**
 * Step 3 — assets already in place. These are the actual preconditions for
 * outbound working; each one missing is work we install before we start.
 */
export const ASSETS: Option[] = [
  { id: "photography", label: "Product photography a Western buyer would accept", hint: "Non-negotiable" },
  { id: "linesheet", label: "A linesheet with real MOQs and prices" },
  { id: "website", label: "A website or showcase page to send buyers to" },
  { id: "mailbox", label: "A business domain and mailbox we can send from" },
  { id: "certs", label: "Compliance paperwork buyers ask for", hint: "ISO, CE, EPR, test reports" },
  { id: "us-entity", label: "A US or EU entity", hint: "Not required to get conversations" },
  { id: "team", label: "Someone on our side who answers buyer replies daily" },
];

/** Step 4 — budget band and timeline. */
export const BUDGET_BANDS: Option[] = [
  { id: "under-2k", label: "Under $2,000 / month" },
  { id: "2-5k", label: "$2,000–5,000 / month" },
  { id: "5-10k", label: "$5,000–10,000 / month" },
  { id: "over-10k", label: "$10,000+ / month" },
  { id: "unsure", label: "Need to see the numbers first" },
];

export const TIMELINES: Option[] = [
  { id: "now", label: "Ready to start now" },
  { id: "30-days", label: "Within 30 days" },
  { id: "quarter", label: "This quarter" },
  { id: "exploring", label: "Just exploring" },
];

export type ReadinessTier = "ready" | "near-ready" | "groundwork";

export type Readiness = {
  score: number;
  tier: ReadinessTier;
  /** Plain-language verdict shown to the buyer. */
  verdict: string;
  /** What we install before the first send, derived from missing assets. */
  gaps: string[];
  /** CRM stage the lead lands in. */
  stage: "qualified" | "nurture" | "groundwork";
};

const ASSET_WEIGHTS: Record<string, number> = {
  photography: 22,
  linesheet: 16,
  website: 10,
  mailbox: 10,
  certs: 6,
  "us-entity": 2,
  team: 14,
};

const CAPACITY_WEIGHTS: Record<string, number> = {
  "sample-only": 2,
  "under-500": 8,
  "500-5000": 12,
  "over-5000": 10,
};

const BUDGET_WEIGHTS: Record<string, number> = {
  "under-2k": 2,
  "2-5k": 8,
  "5-10k": 10,
  "over-10k": 10,
  unsure: 4,
};

const TIMELINE_WEIGHTS: Record<string, number> = {
  now: 8,
  "30-days": 6,
  quarter: 3,
  exploring: 0,
};

const GAP_FIXES: Record<string, string> = {
  photography: "Product photography — we shoot before any outreach goes out",
  linesheet: "A wholesale linesheet with real MOQs, prices and lead times",
  website: "A factory showcase page so replies have somewhere to land",
  mailbox: "A sending domain and mailbox tuned to survive spam filters",
  certs: "The compliance paperwork your target market's buyers ask for",
  team: "A reply-handling routine on your side — this one we can't install for you",
};

/**
 * Deterministic readiness scoring. Same inputs always produce the same
 * verdict, and the buyer sees the score we route on.
 */
export function scoreReadiness(input: {
  assets: string[];
  capacity: string;
  budget: string;
  timeline: string;
  markets: string[];
}): Readiness {
  let score = 0;
  for (const a of input.assets) score += ASSET_WEIGHTS[a] ?? 0;
  score += CAPACITY_WEIGHTS[input.capacity] ?? 0;
  score += BUDGET_WEIGHTS[input.budget] ?? 0;
  score += TIMELINE_WEIGHTS[input.timeline] ?? 0;
  if (input.markets.length > 0 && !input.markets.includes("unsure")) score += 6;
  score = Math.max(0, Math.min(100, score));

  const gaps = Object.keys(GAP_FIXES)
    .filter((k) => !input.assets.includes(k))
    .map((k) => GAP_FIXES[k]);

  if (score >= 62) {
    return {
      score,
      tier: "ready",
      stage: "qualified",
      verdict:
        "You have what outbound needs. We can write a lead minimum against your category and start inside two weeks.",
      gaps,
    };
  }
  if (score >= 38) {
    return {
      score,
      tier: "near-ready",
      stage: "nurture",
      verdict:
        "Close. One or two assets are missing — we install those first, then the lead minimum starts counting.",
      gaps,
    };
  }
  return {
    score,
    tier: "groundwork",
    stage: "groundwork",
    verdict:
      "Outbound would burn money today. We'd start with the missing assets on a flat fee, and only write a lead guarantee once they exist.",
    gaps,
  };
}

/**
 * The make-good prerequisites. Printed on the intake form and repeated verbatim
 * in the confirmation email and WhatsApp thread — the buyer never sees a
 * different version of the deal after submitting.
 */
export const MAKE_GOOD_TERMS: string[] = [
  "We only start counting conversations once product photography a Western buyer would accept exists.",
  "A linesheet with real MOQs, prices and lead times has to exist before the first send.",
  "Someone on your side answers buyer replies within one working day — we cannot install that for you.",
  "If we miss the agreed minimum in a 90-day cycle, we keep working the cycle at no further fee until the minimum is met.",
  "We never promise purchase orders, revenue or a specific named buyer — only qualified conversations.",
];

/** CRM pipeline stages, in order. Used by the confirmation screen copy. */
export const CRM_STAGES: { id: string; label: string; blurb: string }[] = [
  { id: "new", label: "Received", blurb: "Your answers are in our pipeline board." },
  { id: "qualified", label: "Scored", blurb: "Readiness scored and gaps listed — automatic, no waiting." },
  { id: "call", label: "ICP call", blurb: "45 minutes on category, buyer titles, size floor and price reality." },
  { id: "proposal", label: "Written minimum", blurb: "A lead minimum per 90-day cycle, in writing, with the make-good terms." },
  { id: "running", label: "Cycle running", blurb: "Named accounts, sending live, shared lead ledger updated weekly." },
];
