import { SITUATIONS, BUDGET_TIERS, type SituationId } from "./catalog";

// ============================================================
// Conversational wizard — one master script. Each question has
// a `skipIf` that prunes it for situations/branches that don't
// apply, so a typical user sees 5–7 questions out of ~25.
// ============================================================

export type ConvoPicks = {
  situationId?: SituationId;
  budgetId?: string;
  serviceSlugs: string[];
  platformIds: string[];
  customPlatform?: string;
  recurringSlugs: string[];
  notes: string[];
  flags: Record<string, string>;
};

export const EMPTY_CONVO_PICKS: ConvoPicks = {
  serviceSlugs: [],
  platformIds: [],
  recurringSlugs: [],
  notes: [],
  flags: {},
};

type Addition = {
  services?: string[];
  platforms?: string[];
  recurring?: string[];
  notes?: string[];
  flags?: Record<string, string>;
  customPlatform?: string;
  budgetId?: string;
  situationId?: SituationId;
};

const dedupe = (xs: string[]) => Array.from(new Set(xs));

function add(p: ConvoPicks, x: Addition): ConvoPicks {
  return {
    ...p,
    situationId: x.situationId ?? p.situationId,
    budgetId: x.budgetId ?? p.budgetId,
    serviceSlugs: dedupe([...p.serviceSlugs, ...(x.services ?? [])]),
    platformIds: dedupe([...p.platformIds, ...(x.platforms ?? [])]),
    recurringSlugs: dedupe([...p.recurringSlugs, ...(x.recurring ?? [])]),
    notes: [...p.notes, ...(x.notes ?? [])],
    flags: { ...p.flags, ...(x.flags ?? {}) },
    customPlatform: x.customPlatform ?? p.customPlatform,
  };
}

export type Option = {
  id: string;
  label: string;
  hint?: string;
  apply: (p: ConvoPicks) => ConvoPicks;
};

export type Question = {
  id: string;
  prompt: string;
  helper?: string;
  kind: "single" | "multi" | "yesno";
  options?: Option[];
  yes?: { label?: string; apply: (p: ConvoPicks) => ConvoPicks };
  no?: { label?: string; apply: (p: ConvoPicks) => ConvoPicks };
  skipIf?: (p: ConvoPicks) => boolean;
};

// Helper predicates
const isOwnBrand = (p: ConvoPicks) => p.situationId === "own-brand";
const isAlreadySelling = (p: ConvoPicks) => p.situationId === "already-selling";
const isCredibility = (p: ConvoPicks) => p.situationId === "credibility";
const isExpo = (p: ConvoPicks) => p.situationId === "expo";
const isEuCustoms = (p: ConvoPicks) => p.situationId === "eu-customs";
const isUsNow = (p: ConvoPicks) => p.situationId === "us-now";
const isIntegrity = (p: ConvoPicks) => p.situationId === "integrity";

// ============================================================
// The master script
// ============================================================
export const SCRIPT: Question[] = [
  // ---------- Q0: situation ----------
  {
    id: "situation",
    prompt: "What's actually blocking you right now?",
    helper: "Pick the one that fits best — everything else adapts to it.",
    kind: "single",
    options: SITUATIONS.map((s) => ({
      id: s.id,
      label: s.label,
      hint: s.description,
      apply: (p) => add(p, { situationId: s.id }),
    })),
  },

  // ---------- Q1: budget ----------
  {
    id: "budget",
    prompt: "What's a comfortable one-time budget for the setup?",
    helper: "Ongoing retainers are opt-in at the end and start after launch month.",
    kind: "single",
    // The integrity diagnostic ends in a recommendation; budget gets
    // answered implicitly by picking the upfront vs. equity recommendation.
    skipIf: (p) => isIntegrity(p),
    options: BUDGET_TIERS.map((b) => ({
      id: b.id,
      label: b.label,
      hint: b.blurb,
      apply: (p) => add(p, { budgetId: b.id }),
    })),
  },

  // ============================================================
  // INTEGRITY branch — diagnostic for suspension-anxious users.
  // Outputs a flag the done card reads to surface a recommendation
  // between the US Compliant Identity Anchor and a Ventures application.
  // ============================================================
  {
    id: "int-past",
    prompt: "Which platforms have already given you trouble — yours or someone you know?",
    helper: "Pick whichever you've seen burn — we'll harden the setup against it.",
    kind: "multi",
    skipIf: (p) => !isIntegrity(p),
    options: [
      { id: "payments", label: "US payment rails (Stripe / Shopify Payments / PayPal)", apply: (p) => add(p, { flags: { "int-past-payments": "yes" }, notes: ["Past pain on US payment rails — flagged."] }) },
      { id: "banking", label: "Business banking (Mercury / Wise / Relay)", apply: (p) => add(p, { flags: { "int-past-banking": "yes" }, notes: ["Past pain on business banking — flagged."] }) },
      { id: "marketplaces", label: "Marketplaces (Amazon / Walmart seller)", apply: (p) => add(p, { flags: { "int-past-marketplaces": "yes" }, notes: ["Past pain on marketplaces — flagged."] }) },
      { id: "none", label: "None yet — I just want to build it right the first time", apply: (p) => add(p, { flags: { "int-past-none": "yes" } }) },
    ],
  },
  {
    id: "int-address",
    prompt: "How is your US business address set up — or how do you plan to set it up?",
    kind: "single",
    skipIf: (p) => !isIntegrity(p),
    options: [
      { id: "registered-agent", label: "Standard registered-agent address on public filings", hint: "Shared with hundreds of other sellers — the #1 clustering risk.", apply: (p) => add(p, { flags: { "int-address": "registered-agent" } }) },
      { id: "dedicated", label: "Dedicated premium virtual address from day one", hint: "What we recommend for any active e-commerce brand.", apply: (p) => add(p, { flags: { "int-address": "dedicated" } }) },
      { id: "lease", label: "We already lease a real US commercial address", apply: (p) => add(p, { flags: { "int-address": "lease" } }) },
    ],
  },
  {
    id: "int-volume",
    prompt: "What monthly volume do you expect through the new setup in the first 6 months?",
    kind: "single",
    skipIf: (p) => !isIntegrity(p),
    options: [
      { id: "under-5k", label: "Under $5k / month — validation phase", apply: (p) => add(p, { flags: { "int-volume": "under-5k" } }) },
      { id: "5k-25k", label: "$5k – $25k / month — scaling", apply: (p) => add(p, { flags: { "int-volume": "5k-25k" } }) },
      { id: "over-25k", label: "Over $25k / month — high-volume from day one", apply: (p) => add(p, { flags: { "int-volume": "over-25k" } }) },
    ],
  },
  {
    id: "int-recommendation",
    prompt: "Two ways to pay for a setup that's actually built to survive.",
    helper: "Pick the structure that matches how you'd rather absorb the risk.",
    kind: "single",
    skipIf: (p) => !isIntegrity(p),
    options: [
      {
        id: "anchor",
        label: "Flat fee — US Compliant Identity Anchor ($2,499)",
        hint: "Own every login the day it's done. Five to six weeks. Setup Integrity Promise written into the contract.",
        apply: (p) => add(p, { flags: { "int-rec": "anchor" }, notes: ["Recommended: US Compliant Identity Anchor ($2,499 flat)."] }),
      },
      {
        id: "ventures",
        label: "Equity-aligned — apply to build under a venture agreement ($0 upfront)",
        hint: "We take a small percentage in exchange for taking on the setup risk. Only available if you can show real production capacity.",
        apply: (p) => add(p, { flags: { "int-rec": "ventures" }, notes: ["Recommended: Ventures application — equity-aligned setup."] }),
      },
    ],
  },

  // ============================================================
  // OWN-BRAND branch
  // ============================================================
  {
    id: "ob-origin",
    prompt: "Where are you starting from?",
    helper: "This decides which paperwork and brand work we actually need.",
    kind: "single",
    skipIf: (p) => !isOwnBrand(p),
    options: [
      {
        id: "pk-factory",
        label: "Pakistani factory — no brand yet (greenfield)",
        hint: "We build brand, LLC, trademark, and storefront from zero.",
        apply: (p) => add(p, {
          flags: { "ob-origin": "pk-factory" },
          services: ["brand-identity-kit", "us-llc-formation", "us-ein-application", "us-registered-agent", "us-siloed-banking", "shopify-base-build"],
          notes: ["Greenfield US brand build from a PK factory — entity, trademark, identity, and storefront all from scratch."],
        }),
      },
      {
        id: "pk-brand",
        label: "Pakistani brand with local or online sales",
        hint: "We reuse your existing brand assets; you skip brand-from-zero.",
        apply: (p) => add(p, {
          flags: { "ob-origin": "pk-brand" },
          services: ["us-llc-formation", "us-ein-application", "us-registered-agent", "us-siloed-banking", "brand-asset-migration-audit", "shopify-base-build"],
          notes: ["Existing PK brand expanding to US — migrating brand assets, standing up US entity."],
        }),
      },
      {
        id: "foreign-brand",
        label: "Established brand abroad (Canada / UK / AU / EU) entering the US",
        hint: "We reuse your brand, migrate the store, file Madrid extension instead of fresh trademark.",
        apply: (p) => add(p, {
          flags: { "ob-origin": "foreign-brand" },
          services: ["us-llc-formation", "us-ein-application", "us-registered-agent", "us-siloed-banking", "madrid-protocol-extension", "brand-asset-migration-audit", "shopify-locale-expansion"],
          notes: ["Foreign brand → US expansion. Reusing IP and customer data, standing up US entity in parallel."],
        }),
      },
      {
        id: "us-founder",
        label: "I'm US-based — building from product I source abroad",
        hint: "Skip the LLC build (assume you have one); add sourcing/QC retainer.",
        apply: (p) => add(p, {
          flags: { "ob-origin": "us-founder" },
          services: ["brand-identity-kit", "shopify-base-build", "sourcing-qc-retainer"],
          notes: ["US-based founder sourcing in Pakistan. Skipping LLC build; adding Sialkot-side QC."],
        }),
      },
    ],
  },
  {
    id: "ob-foreign-bridge",
    prompt: "While the LLC and trademark bake (6–12 months), do you want Dignitas to start selling in the US under our seat?",
    helper: "Revenue and reviews start accruing now; we transition listings to your entity when it's ready.",
    kind: "yesno",
    skipIf: (p) => !isOwnBrand(p) || p.flags["ob-origin"] !== "foreign-brand",
    yes: {
      label: "Yes — bridge with Dignitas",
      apply: (p) => add(p, {
        services: ["dignitas-bridge-with-parallel-llc"],
        notes: ["Bridge plan: Dignitas sells now under seller-of-record; listings transition to your LLC at month 6–12."],
      }),
    },
    no: { label: "No — wait for the LLC", apply: (p) => p },
  },
  {
    id: "ob-mfg-locked",
    prompt: "Do you already have manufacturing locked in?",
    helper: "If not, we add a sourcing & QC retainer with our Sialkot team.",
    kind: "yesno",
    skipIf: (p) => !isOwnBrand(p) || p.flags["ob-origin"] === "pk-factory" || p.flags["ob-origin"] === "us-founder",
    yes: { label: "Yes — manufacturing sorted", apply: (p) => p },
    no: {
      label: "No — need help sourcing",
      apply: (p) => add(p, {
        services: ["sourcing-qc-retainer"],
        notes: ["Need sourcing — adding Sialkot-side QC retainer."],
      }),
    },
  },
  {
    id: "ob-marketplaces",
    prompt: "Which US marketplaces should we open seats on?",
    helper: "Skip any you don't want yet — you can add later. Shopify is already included.",
    kind: "multi",
    skipIf: (p) => !isOwnBrand(p),
    options: [
      { id: "amazon", label: "Amazon US", apply: (p) => add(p, { platforms: ["amazon"], services: ["amazon-walmart-approval", "amazon-listing-creation"], notes: ["Amazon US seat."] }) },
      { id: "walmart", label: "Walmart", apply: (p) => add(p, { platforms: ["walmart"], notes: ["Walmart seat."] }) },
      { id: "tiktok-shop", label: "TikTok Shop US", apply: (p) => add(p, { platforms: ["tiktok-shop"], services: ["tiktok-shop-seller-setup"], notes: ["TikTok Shop US seat."] }) },
      { id: "faire", label: "Faire (wholesale)", apply: (p) => add(p, { platforms: ["faire"], notes: ["Faire wholesale seat."] }) },
      { id: "etsy", label: "Etsy", apply: (p) => add(p, { platforms: ["etsy"], notes: ["Etsy seat."] }) },
    ],
  },
  {
    id: "ob-photography",
    prompt: "Do you need product photography for the listings?",
    helper: "Marketplaces reject thin photo libraries; this is usually the conversion bottleneck.",
    kind: "yesno",
    skipIf: (p) => !isOwnBrand(p),
    yes: {
      label: "Yes — shoot it",
      apply: (p) => add(p, {
        services: ["studio-shoot-day-rate", "hero-retouch", "product-photography-direction"],
        notes: ["Studio photography day for listing imagery."],
      }),
    },
    no: { label: "No — I have assets", apply: (p) => p },
  },
  {
    id: "ob-retainers",
    prompt: "Which ongoing programs should we keep running after launch?",
    helper: "Each kicks in after your launch month. Cancel anytime.",
    kind: "multi",
    skipIf: (p) => !isOwnBrand(p),
    options: [
      { id: "amazon-ppc", label: "Amazon PPC management", apply: (p) => add(p, { recurring: ["amazon-ppc-management"] }) },
      { id: "meta-ads", label: "Meta (FB+IG) ads", apply: (p) => add(p, { recurring: ["meta-ads-management"] }) },
      { id: "google-ads", label: "Google Ads", apply: (p) => add(p, { recurring: ["google-ads-management"] }) },
      { id: "klaviyo", label: "Klaviyo email/SMS", apply: (p) => add(p, { recurring: ["klaviyo-retainer"], services: ["klaviyo-flows-build"] }) },
      { id: "social", label: "Social content production", apply: (p) => add(p, { recurring: ["social-content-pro"] }) },
    ],
  },

  // ============================================================
  // ALREADY-SELLING branch
  // ============================================================
  {
    id: "as-now",
    prompt: "Where are you selling today?",
    kind: "single",
    skipIf: (p) => !isAlreadySelling(p),
    options: [
      { id: "shopify-only", label: "Shopify only", apply: (p) => add(p, { flags: { "as-now": "shopify" }, platforms: ["shopify"] }) },
      { id: "amazon-us", label: "Amazon US", apply: (p) => add(p, { flags: { "as-now": "amazon-us" }, platforms: ["amazon"] }) },
      { id: "amazon-eu", label: "Amazon EU", apply: (p) => add(p, { flags: { "as-now": "amazon-eu" }, platforms: ["amazon"] }) },
      { id: "wholesale", label: "B2B / wholesale (Faire, retail, distributors)", apply: (p) => add(p, { flags: { "as-now": "wholesale" }, platforms: ["faire"] }) },
      { id: "multi", label: "Multi-channel — needs consolidation", apply: (p) => add(p, { flags: { "as-now": "multi" } }) },
    ],
  },
  {
    id: "as-next",
    prompt: "What's the next channel or market you want to add?",
    kind: "single",
    skipIf: (p) => !isAlreadySelling(p),
    options: [
      {
        id: "add-amazon", label: "Add Amazon",
        apply: (p) => add(p, {
          flags: { "as-next": "amazon" }, platforms: ["amazon"],
          services: ["amazon-walmart-approval", "amazon-listing-creation", "amazon-aplus-content", "brand-registry-enrollment"],
          notes: ["Adding Amazon: approval, listings, A+ content, brand registry."],
        }),
      },
      {
        id: "add-eu", label: "Expand to EU (from US)",
        apply: (p) => add(p, {
          flags: { "as-next": "eu" },
          services: ["eu-expansion-from-us", "eu-eori-registration", "eu-authorised-representative", "product-liability-insurance", "dpp-data-audit"],
          notes: ["EU expansion from US: EORI, auth rep, liability, DPP scaffold."],
        }),
      },
      {
        id: "add-walmart-tiktok", label: "Add Walmart / TikTok Shop",
        apply: (p) => add(p, {
          flags: { "as-next": "walmart-tiktok" }, platforms: ["walmart", "tiktok-shop"],
          services: ["tiktok-shop-seller-setup"],
          notes: ["Adding Walmart + TikTok Shop seats."],
        }),
      },
      {
        id: "add-wholesale", label: "Add wholesale (Faire)",
        apply: (p) => add(p, {
          flags: { "as-next": "wholesale" }, platforms: ["faire"],
          services: ["wholesale-syndication-faire-tundra"],
          notes: ["Adding wholesale channel."],
        }),
      },
      {
        id: "add-dtc-from-b2b", label: "Add DTC (I'm B2B / wholesale only today)",
        apply: (p) => add(p, {
          flags: { "as-next": "dtc" }, platforms: ["shopify"],
          services: ["b2b-to-dtc-sprint", "shopify-base-build"],
          notes: ["First DTC channel without abandoning wholesale."],
        }),
      },
      {
        id: "consolidate", label: "Consolidate / fix what's broken",
        apply: (p) => add(p, {
          flags: { "as-next": "consolidate" },
          services: ["seo-technical-audit", "marketplace-listing-optimization"],
          notes: ["Audit sprint instead of a launch — find the leaks."],
        }),
      },
    ],
  },
  {
    id: "as-photography",
    prompt: "Do you need fresh photography for the new channel?",
    kind: "yesno",
    skipIf: (p) => !isAlreadySelling(p) || p.flags["as-next"] === "consolidate",
    yes: { label: "Yes", apply: (p) => add(p, { services: ["studio-shoot-day-rate", "hero-retouch"] }) },
    no: { label: "No — reuse what I have", apply: (p) => p },
  },
  {
    id: "as-retainers",
    prompt: "Which ongoing programs do you want to run?",
    kind: "multi",
    skipIf: (p) => !isAlreadySelling(p),
    options: [
      { id: "amazon-ppc", label: "Amazon PPC management", apply: (p) => add(p, { recurring: ["amazon-ppc-management"] }) },
      { id: "meta-ads", label: "Meta ads", apply: (p) => add(p, { recurring: ["meta-ads-management"] }) },
      { id: "google-ads", label: "Google Ads", apply: (p) => add(p, { recurring: ["google-ads-management"] }) },
      { id: "klaviyo", label: "Klaviyo", apply: (p) => add(p, { recurring: ["klaviyo-retainer"] }) },
      { id: "social", label: "Social content", apply: (p) => add(p, { recurring: ["social-content-pro"] }) },
      { id: "listing-opt", label: "Marketplace listing optimization", apply: (p) => add(p, { recurring: ["marketplace-listing-optimization"] }) },
    ],
  },

  // ============================================================
  // CREDIBILITY branch
  // ============================================================
  {
    id: "cred-stack",
    prompt: "Which credibility surfaces do you need built?",
    helper: "Pre-selected the usual stack — uncheck anything you already have.",
    kind: "multi",
    skipIf: (p) => !isCredibility(p),
    options: [
      { id: "google", label: "Google Business Profile", apply: (p) => add(p, { services: ["google-business-profile"] }) },
      { id: "domain-email", label: ".com domain + Workspace email", apply: (p) => add(p, { services: ["corporate-domain-registration", "workspace-mailbox-provisioning", "email-deliverability-tuning"] }) },
      { id: "whatsapp", label: "WhatsApp Business catalog", apply: (p) => add(p, { services: ["whatsapp-business-catalog"] }) },
      { id: "one-pager", label: "1-page mobile-first site", apply: (p) => add(p, { services: ["digital-business-card-site"] }) },
      { id: "nfc", label: "NFC business card", apply: (p) => add(p, { services: ["nfc-card-founder"] }) },
      { id: "linkedin", label: "LinkedIn Company Page", apply: (p) => add(p, { services: ["linkedin-company-page"] }) },
    ],
  },

  // ============================================================
  // EXPO branch
  // ============================================================
  {
    id: "expo-rush",
    prompt: "Is this for an expo already on the calendar — less than two weeks away?",
    kind: "yesno",
    skipIf: (p) => !isExpo(p),
    yes: {
      label: "Yes — booth opens soon",
      apply: (p) => add(p, {
        flags: { "expo-rush": "yes" },
        services: ["rush-expo-sprint"],
        notes: ["Rush lane: compressed timeline, drops nice-to-haves."],
      }),
    },
    no: { label: "No — 3+ weeks of runway", apply: (p) => p },
  },
  {
    id: "expo-audience",
    prompt: "What's the audience?",
    kind: "single",
    skipIf: (p) => !isExpo(p),
    options: [
      {
        id: "b2b", label: "B2B sourcing buyers (ISPO, Canton, Medica, MAGIC)",
        apply: (p) => add(p, {
          platforms: ["alibaba-gold"],
          services: ["alibaba-gold-onboarding", "factory-showcase-site"],
          notes: ["B2B expo — Alibaba Gold expected for the hotel-room check."],
        }),
      },
      {
        id: "b2c", label: "B2C / retail (consumer-facing show)",
        apply: (p) => add(p, {
          services: ["digital-business-card-site"],
          notes: ["B2C-facing booth — landing site over Alibaba."],
        }),
      },
    ],
  },
  {
    id: "expo-kit",
    prompt: "Which kit pieces do you want?",
    kind: "multi",
    skipIf: (p) => !isExpo(p),
    options: [
      { id: "catalog", label: "Digital catalog / pitch deck", apply: (p) => add(p, { services: ["digital-catalog-pitch-deck"] }) },
      { id: "linesheet", label: "Line sheet", apply: (p) => add(p, { services: ["digital-line-sheet"] }) },
      { id: "sizzle", label: "Factory sizzle reel", apply: (p) => add(p, { services: ["expo-promo-reel", "factory-walkthrough-video"] }) },
      { id: "nfc", label: "NFC cards for sales reps", apply: (p) => add(p, { services: ["nfc-card-founder", "nfc-card-sales-rep"] }) },
      { id: "whatsapp", label: "WhatsApp catalog for follow-ups", apply: (p) => add(p, { services: ["whatsapp-business-catalog"] }) },
    ],
  },
  {
    id: "expo-followup",
    prompt: "Want a follow-up sprint to convert the leads after the expo?",
    kind: "yesno",
    skipIf: (p) => !isExpo(p),
    yes: { label: "Yes", apply: (p) => add(p, { services: ["klaviyo-flows-build"], recurring: ["klaviyo-retainer"], notes: ["Post-expo follow-up flows."] }) },
    no: { label: "No — we'll handle follow-ups", apply: (p) => p },
  },

  // ============================================================
  // EU-CUSTOMS branch
  // ============================================================
  {
    id: "eu-rush",
    prompt: "Is this for a specific shipment already booked?",
    kind: "yesno",
    skipIf: (p) => !isEuCustoms(p),
    yes: { label: "Yes — there's a shipment waiting", apply: (p) => add(p, { flags: { "eu-rush": "yes" }, services: ["rush-compliance-sprint"], notes: ["Rush lane for a specific shipment."] }) },
    no: { label: "No — building this ahead of demand", apply: (p) => p },
  },
  {
    id: "eu-stack",
    prompt: "Which pieces of the EU paperwork stack are you missing?",
    helper: "If you don't know, pick all of them — we'll de-scope on the call.",
    kind: "multi",
    skipIf: (p) => !isEuCustoms(p),
    options: [
      { id: "eori", label: "EORI number", apply: (p) => add(p, { services: ["eu-eori-registration"] }) },
      { id: "auth-rep", label: "EU authorised representative", apply: (p) => add(p, { services: ["eu-authorised-representative"] }) },
      { id: "liability", label: "Product liability insurance", apply: (p) => add(p, { services: ["product-liability-insurance"] }) },
      { id: "dpp", label: "DPP data model + hosting", apply: (p) => add(p, { services: ["dpp-data-audit", "dpp-schema-build", "dpp-passport-hosting"] }) },
      { id: "tags", label: "On-product QR/NFC tags", apply: (p) => add(p, { services: ["qr-nfc-tag-integration"] }) },
    ],
  },
  {
    id: "eu-maintenance",
    prompt: "Want us to keep maintaining the DPP data as you add SKUs?",
    kind: "yesno",
    skipIf: (p) => !isEuCustoms(p),
    yes: { label: "Yes", apply: (p) => add(p, { recurring: ["multichannel-sync-retainer"], notes: ["Ongoing DPP/data maintenance."] }) },
    no: { label: "No — we'll handle it in-house", apply: (p) => p },
  },

  // ============================================================
  // US-NOW (Dignitas) branch
  // ============================================================
  {
    id: "us-intent",
    prompt: "Is Dignitas the destination, or a bridge while you build your own US entity?",
    kind: "single",
    skipIf: (p) => !isUsNow(p),
    options: [
      {
        id: "destination", label: "Destination — I just want to sell, no entity ambitions",
        apply: (p) => add(p, {
          flags: { "us-intent": "destination" },
          services: ["dignitas-listing-creation"],
          notes: ["Dignitas as destination — selling under our seat indefinitely."],
        }),
      },
      {
        id: "bridge", label: "Bridge — I want my own US entity eventually",
        apply: (p) => add(p, {
          flags: { "us-intent": "bridge" },
          services: ["dignitas-bridge-with-parallel-llc", "dignitas-listing-creation", "us-llc-formation", "us-ein-application", "us-registered-agent"],
          notes: ["Bridge plan: Dignitas now, your LLC in parallel, transition at month 6–12."],
        }),
      },
    ],
  },
  {
    id: "us-brand",
    prompt: "Whose brand goes on the product?",
    kind: "single",
    skipIf: (p) => !isUsNow(p),
    options: [
      { id: "dignitas-mark", label: "Dignitas mark (fastest)", apply: (p) => add(p, { notes: ["Listings under the Dignitas mark."] }) },
      { id: "your-mark", label: "Your own mark, licensed to Dignitas", apply: (p) => add(p, { services: ["dignitas-brand-licensing"], notes: ["Your mark licensed to Dignitas — slower but accumulates equity in your name."] }) },
    ],
  },
  {
    id: "us-marketplaces",
    prompt: "Which marketplaces under our seat?",
    kind: "multi",
    skipIf: (p) => !isUsNow(p),
    options: [
      { id: "amazon", label: "Amazon US", apply: (p) => add(p, { platforms: ["amazon"] }) },
      { id: "walmart", label: "Walmart", apply: (p) => add(p, { platforms: ["walmart"] }) },
      { id: "tiktok-shop", label: "TikTok Shop", apply: (p) => add(p, { platforms: ["tiktok-shop"] }) },
      { id: "ebay", label: "eBay", apply: (p) => add(p, { platforms: ["ebay"] }) },
      { id: "etsy", label: "Etsy", apply: (p) => add(p, { platforms: ["etsy"] }) },
      { id: "faire", label: "Faire (wholesale)", apply: (p) => add(p, { platforms: ["faire"] }) },
    ],
  },
  {
    id: "us-ops",
    prompt: "Want us to run the ops (PPC, listing tweaks, customer service) after launch?",
    kind: "yesno",
    skipIf: (p) => !isUsNow(p),
    yes: {
      label: "Yes",
      apply: (p) => add(p, { recurring: ["amazon-ppc-management", "marketplace-listing-optimization"] }),
    },
    no: { label: "No — I'll handle ops", apply: (p) => p },
  },
];

// ============================================================
// Driver: given an ordered log of choices, derive picks and the
// next question to ask. Editing a chip = truncate log + replay.
// ============================================================
export type LogEntry = { questionId: string; choiceIds: string[] };

export function picksFromLog(log: LogEntry[]): ConvoPicks {
  let p: ConvoPicks = { ...EMPTY_CONVO_PICKS, flags: {} };
  for (const entry of log) {
    const q = SCRIPT.find((x) => x.id === entry.questionId);
    if (!q) continue;
    if (q.kind === "yesno") {
      const v = entry.choiceIds[0];
      if (v === "yes" && q.yes) p = q.yes.apply(p);
      else if (v === "no" && q.no) p = q.no.apply(p);
    } else if (q.options) {
      for (const cid of entry.choiceIds) {
        const opt = q.options.find((o) => o.id === cid);
        if (opt) p = opt.apply(p);
      }
    }
  }
  return p;
}

export function nextQuestion(log: LogEntry[]): Question | null {
  const answered = new Set(log.map((e) => e.questionId));
  const picks = picksFromLog(log);
  for (const q of SCRIPT) {
    if (answered.has(q.id)) continue;
    if (q.skipIf && q.skipIf(picks)) continue;
    return q;
  }
  return null;
}

/** Re-derive log up to and including a given question — used when a
 * user taps a chip to change an earlier answer (downstream gets cleared). */
export function truncateLogTo(log: LogEntry[], questionId: string): LogEntry[] {
  const idx = log.findIndex((e) => e.questionId === questionId);
  return idx === -1 ? log : log.slice(0, idx);
}

export function getQuestion(id: string): Question | undefined {
  return SCRIPT.find((q) => q.id === id);
}