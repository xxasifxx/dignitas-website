/**
 * Declarative wizard rules. Rules 1–12 of the Round 7 spec, plus the
 * UK/GCC short-circuit and SOR upfront/rev-share routing.
 *
 * Each rule is pure data:
 *   - `when`: DSL string evaluated against the full SolverInput
 *   - `seed`: SKU slugs (post-alias) injected into the cart
 *   - `notes`: human-readable rationale, surfaced in dev tooling
 *
 * The solver evaluates every rule whose `when` matches and merges seeds
 * into the cart before the prerequisite graph runs.
 */

export type WizardRule = {
  id: string;
  when: string;
  seed: string[];
  /** If true, after seeding skip steps 2–7 of the solver entirely. */
  shortCircuit?: boolean;
  notes?: string;
};

export const WIZARD_RULES: WizardRule[] = [
  // Rule 0 — UK/GCC off-ramp short-circuit
  {
    id: "uk-offramp",
    when: "objective:uk-market",
    seed: ["uk-scoping-deposit"],
    shortCircuit: true,
    notes: "UK is non-standard. Emit only the scoping deposit; skip remaining solver steps.",
  },
  {
    id: "gcc-offramp",
    when: "objective:gcc-market",
    seed: ["gcc-scoping-deposit"],
    shortCircuit: true,
    notes: "GCC is non-standard. Emit only the scoping deposit; skip remaining solver steps.",
  },

  // Rule 1 — PK factory sourcing first international order
  {
    id: "pk-factory-first-intl",
    when: "persona:pk-factory && objective:first-intl-order",
    seed: ["alibaba-gold-onboarding", "factory-walkthrough-video", "export-readiness-audit"],
  },

  // Rule 2 — PK brand → US Amazon (upfront, standard)
  {
    id: "pk-brand-us-amazon-upfront",
    when: "persona:pk-brand && objective:us-market && channel:amazon && capital:upfront && timeline:standard",
    seed: ["us-llc-formation", "us-ein-application", "amazon-walmart-approval"],
  },

  // Rule 3 — Diaspora US market entity structuring
  {
    id: "diaspora-us-entity",
    when: "persona:diaspora && objective:us-market",
    seed: ["us-llc-formation", "us-ein-application", "us-siloed-banking"],
  },

  // Rule 4 — Suspension defense omnibus
  {
    id: "suspension-defense",
    when: "objective:suspension-defense",
    seed: ["platform-reinstatement-appeal", "emergency-legal-consultation"],
  },

  // Rule 5 — Foreign brand → US market MoR (upfront, standard)
  {
    id: "foreign-brand-us-mor-upfront",
    when: "persona:foreign-brand && objective:us-market && capital:upfront",
    seed: ["sor-core-listing-flat-fee", "us-product-liability-insurance"],
  },

  // Rule 6 — MoR rev-share (any persona)
  {
    id: "mor-revshare",
    when: "objective:us-market && capital:revenue-share",
    seed: ["sor-omnichannel-listing", "us-product-liability-insurance"],
  },

  // Rule 7 — Diaspora with existing US entity → Amazon launch
  {
    id: "diaspora-existing-entity-amazon",
    when: "persona:diaspora && objective:us-market && channel:amazon",
    seed: ["bring-your-own-entity-audit", "amazon-engine-launch"],
    notes: "Suppresses formation via assets check; audit ships only if user owns us-entity.",
  },

  // Rule 8 — PK brand → EU market (standard only; Rule 9 = Phase 2 blocked at UI)
  {
    id: "pk-brand-eu-standard",
    when: "persona:pk-brand && objective:eu-market && timeline:standard",
    seed: ["eu-company-formation", "eu-vat-registration", "epr-compliance-audit"],
  },

  // Rule 10 — Domestic B2B
  {
    id: "pk-domestic-b2b",
    when: "objective:domestic-b2b",
    seed: ["pk-corporate-registration", "gst-ntn-enrollment", "local-banking-setup", "pk-local-b2b-matchmaking-profile"],
  },

  // Rule 11 — Foreign brand sourcing PK
  {
    id: "foreign-brand-sourcing",
    when: "persona:foreign-brand && objective:find-pk-manufacturer",
    seed: ["pk-factory-matchmaking", "sourcing-qc-retainer", "third-party-lab-testing-coordination"],
  },

  // Rule 12 — Walmart channel
  {
    id: "walmart-channel",
    when: "channel:walmart && objective:us-market",
    seed: ["walmart-marketplace-setup"],
  },
];