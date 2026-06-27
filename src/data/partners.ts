/**
 * White-label partner allowlist. Tagged via `?partner=<id>` URL param.
 *
 * Partners are contractually responsible for upstream KYC (Master Partner
 * Agreement) — the wizard skips the Asset Inventory and Lead Capture
 * screens when a recognised partner ID is present.
 */

export type Partner = {
  id: string;
  displayName: string;
  /** Who runs end-customer KYC for this partner. */
  kycHandledBy: "partner" | "dignitas";
  /** Personas this partner is contracted to route. */
  allowedPersonas: ("pk-factory" | "pk-brand" | "foreign-brand" | "diaspora")[];
  /** Multiplier on list price, e.g. 0.85 = 15% partner discount. */
  priceOverrideMultiplier: number;
  /** Internal contact for ops escalations. */
  contactEmail: string;
};

export const PARTNERS: Partner[] = [
  {
    id: "tdap",
    displayName: "Trade Development Authority of Pakistan",
    kycHandledBy: "partner",
    allowedPersonas: ["pk-factory", "pk-brand"],
    priceOverrideMultiplier: 0.85,
    contactEmail: "partners@dignitas.pk",
  },
  {
    id: "sialkot-chamber",
    displayName: "Sialkot Chamber of Commerce",
    kycHandledBy: "partner",
    allowedPersonas: ["pk-factory"],
    priceOverrideMultiplier: 0.9,
    contactEmail: "partners@dignitas.pk",
  },
  {
    id: "smeda",
    displayName: "Small & Medium Enterprises Development Authority",
    kycHandledBy: "partner",
    allowedPersonas: ["pk-factory", "pk-brand"],
    priceOverrideMultiplier: 0.88,
    contactEmail: "partners@dignitas.pk",
  },
];

export function getPartner(id?: string): Partner | undefined {
  if (!id) return undefined;
  return PARTNERS.find((p) => p.id === id.toLowerCase());
}