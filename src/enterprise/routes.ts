export const PUBLIC_ROUTES = [
  "/",
  "/enterprise",
  "/undertakings",
  "/newsletter",
  "/prospectus",
  "/programmes",
  "/contact",
  "/participate",
  "/founding",
] as const;
/** Unpublished editorial drafts: reachable by link for review, never listed in the sitemap, and marked noindex. */
export const PREVIEW_ROUTES = ["/newsletter/why-build-another-school"] as const;
export const CONTACT = {
  email: "dignitas@dignitas.pk",
  whatsapp: "https://wa.me/923091617191",
  phone: "+92 309 161 7191",
  tel: "tel:+923091617191",
};
export const INTENTS = [
  "requirement",
  "capability",
  "opportunity",
  "professional",
  "leadership",
  "founding",
] as const;
export type Intent = (typeof INTENTS)[number];
export const intentLabels: Record<Intent, string> = {
  requirement: "Commission work",
  capability: "Offer a capability",
  opportunity: "Propose an opportunity",
  professional: "Professional interest",
  leadership: "Leadership interest",
  founding: "Private founding conversation",
};
export function parseIntent(value: string | null): Intent {
  return INTENTS.find((i) => i === value) ?? "requirement";
}
// Historical chapters resolve to the closest current editorial tab.
export const CHAPTER_TABS: Record<string, string> = {
  sialkot: "sialkot",
  technology: "capability",
  institution: "proposition",
  "impressions-salon": "capability",
  "beyond-export": "economics",
  photography: "capability",
  photographers: "capability",
  "technology-asset": "capability",
  discovery: "proposition",
  "product-development": "proposition",
  merit: "founding",
  capital: "founding",
  "shared-capabilities": "economics",
  "professional-standard": "capability",
  leadership: "founding",
  founding: "founding",
  programme: "proposition",
  prosperity: "proposition",
};
export function disposition(path: string): {
  kind: "public" | "admin" | "redirect" | "archived" | "missing";
  to?: string;
} {
  if (PUBLIC_ROUTES.some((p) => p === path) || PREVIEW_ROUTES.some((p) => p === path)) return { kind: "public" };
  if (path === "/admin") return { kind: "admin" };
  if (path === "/about") return { kind: "redirect", to: "/enterprise" };
  if (path === "/inquire" || path === "/custom")
    return { kind: "redirect", to: "/contact?intent=requirement" };
  const chapter = path.match(/^\/prospectus\/([^/]+)$/)?.[1];
  if (chapter && CHAPTER_TABS[chapter])
    return { kind: "redirect", to: `/prospectus?tab=${CHAPTER_TABS[chapter]}` };
  if (
    /^\/(services|solutions|bundles|scope|offers|pathways|store|shop|product|template|m|manufacturers|get-customers|network|how-it-works|infrastructure|export|find|provide|operate|build-with-dignitas|ventures|pakistan|dignitas|find-your-fit)(\/|$)/.test(
      path,
    ) ||
    chapter
  )
    return { kind: "archived" };
  return { kind: "missing" };
}
