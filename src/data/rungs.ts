import type { SituationId } from "./catalog";

/**
 * The six "rungs" of the homepage capability ladder.
 *
 * Previously this data was tangled into `situations.ts` alongside per-bundle
 * landing-page copy. With the move to `/offers/*` paid funnels, the homepage
 * ladder is a purely narrative surface — it links into the wizard, not into
 * a dedicated landing page per rung — so it gets its own thin data file.
 */
export type Rung = {
  id: SituationId;
  eyebrow: string;
  h1: string;
  sub: string;
  outcomes: string[];
};

export const RUNGS: Rung[] = [
  {
    id: "integrity",
    eyebrow: "For exporters who've watched a peer's account get torched",
    h1: "Get set up without getting suspended.",
    sub: "One client, one IP, one bank rail, one phone number — every account isolated by design, with the Setup Integrity Promise written into the contract.",
    outcomes: [
      "Address-clustering bans on Stripe, Mercury, and Walmart designed out from day one.",
      "Per-brand antidetect browser silos — no shared fingerprints with another client.",
      "Written contractual guarantee against suspensions traceable to our setup.",
    ],
  },
  {
    id: "credibility",
    eyebrow: "For Sialkot factories with no foreign sales yet",
    h1: "Look like a real company online — before the buyer Googles you.",
    sub: "Every international buyer does a quiet check between meeting you and wiring you money. Pass that check.",
    outcomes: [
      "A buyer's pre-meeting Google search returns the same answer everywhere: real exporter.",
      "Your sales emails stop landing in spam.",
      "Your factory has one tap-to-share contact card for every meeting.",
    ],
  },
  {
    id: "expo",
    eyebrow: "For factories about to attend ISPO, Medica, Canton, MAGIC",
    h1: "Walk into the expo with a complete buyer-facing kit.",
    sub: "Branded catalog, factory sizzle reel, NFC cards for every sales rep, and a Gold Supplier badge ready to back you up online.",
    outcomes: [
      "Every booth meeting ends with the buyer's phone holding your catalog and your contact.",
      "Your Alibaba profile passes the hotel-room sanity check.",
      "Every sales rep on the booth carries the same kit.",
    ],
  },
  {
    id: "eu-customs",
    eyebrow: "For factories shipping to EU customers — wholesale or DTC",
    h1: "Clear EU customs without surprises.",
    sub: "ESPR Digital Product Passports, EORI, authorised representative, product liability — the full paperwork stack EU border control now expects.",
    outcomes: [
      "Every shipment leaves Sialkot with a valid DPP scannable at the EU border.",
      "Your EU-side identity (EORI + rep + liability) is in place and renewable.",
      "New SKUs slot into the DPP system without re-engineering.",
    ],
  },
  {
    id: "us-now",
    eyebrow: "For factories that want US revenue without setting up a US LLC",
    h1: "Sell into the US this quarter — without an LLC, EIN, or trademark.",
    sub: "Ship under our Dignitas seller-of-record. You produce; we are the US company on the invoice, the Amazon seat, the customs broker, and the tax registration.",
    outcomes: [
      "Your product is live on a US marketplace within weeks, not quarters.",
      "No US LLC, EIN, trademark, or bank account required.",
      "Clean exit path: graduate to your own entity with listings intact.",
    ],
  },
  {
    id: "own-brand",
    eyebrow: "For factories and PK brands ready to own a US brand outright",
    h1: "Launch your own brand abroad — own every login.",
    sub: "Clean Hands US LLC, EIN, trademark, isolated digital footprint, banking, Shopify, marketplace listings. Zero equity. Every credential transferred to you.",
    outcomes: [
      "A US brand you own outright — LLC, trademark, bank, every login in your hands.",
      "An isolated digital identity no marketplace can confuse with another seller's.",
      "A storefront and listings ready for ads, retainers, and growth on day one.",
    ],
  },
  {
    id: "already-selling",
    eyebrow: "For brands already selling who need growth, not foundation",
    h1: "Grow what's already selling.",
    sub: "Amazon PPC, Google and Meta ads, Klaviyo flows, A+ content, social content production. Monthly retainers, cancel anytime.",
    outcomes: [
      "Weekly-managed ad accounts on every channel you sell through.",
      "Klaviyo flows recovering revenue from the email list you already paid to build.",
      "A content pipeline producing on schedule, not on panic.",
    ],
  },
];

export function getRung(id: SituationId) {
  return RUNGS.find((r) => r.id === id);
}