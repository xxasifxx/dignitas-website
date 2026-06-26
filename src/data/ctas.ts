/**
 * Single source of truth for cross-page CTA labels and destinations.
 * Anywhere a button or link says "open the wizard" / "WhatsApp us" /
 * "send a proposal", it should pull from here so the four audiences
 * (factory, foreign buyer, returning client, crawler) see one
 * consistent vocabulary across the site.
 */
export const WHATSAPP_NUMBER = "+92 309 161 7191";
export const WHATSAPP_HREF = "https://wa.me/923091617191";

/**
 * Build a WhatsApp deep link prefilled to claim a flat-rate offer.
 * Used on every /offers/:slug landing — paid traffic closes on WhatsApp,
 * not a cart.
 */
export function offerWhatsAppLink(args: {
  offerName: string;
  flatPrice: number;
  offerSlug: string;
}): string {
  const msg = `Hi — I want to claim the "${args.offerName}" offer for $${args.flatPrice}. (ref: ${args.offerSlug})`;
  return `https://wa.me/923091617191?text=${encodeURIComponent(msg)}`;
}

export const CTA = {
  /** Primary entry into the unified scoping wizard. */
  openWizard: "Build my export plan",
  /** Tight-spaces variant. */
  openWizardShort: "Build my plan",
  /** Lower-key variant: "skip the catalog and let us scope you." */
  skipToWizard: "Not sure where to start? Build my plan",

  /** Standard "talk to us on WhatsApp" label. */
  whatsapp: "Message on WhatsApp",
  /** Short variant for tight spaces. */
  whatsappShort: "WhatsApp",

  /** Submit the wizard-built proposal to Dignitas. */
  sendProposal: "Send proposal",
  /** Verbose variant used on the inquiry form CTA. */
  sendProposalFull: "Send proposal & book consultation",

  /** Generic contact form submit. */
  sendMessage: "Send message",

  /** @deprecated — the advanced editor was merged into the unified wizard. */
  openAdvancedEditor: "Build my export plan",
} as const;