export const PUBLIC_ROUTES = [
  "/",
  "/enterprise",
  "/undertakings",
  "/prospectus",
  "/programmes",
  "/contact",
  "/participate",
  "/founding",
] as const;
export const CONTACT = {
  email: "dignitas@dignitas.pk",
  whatsapp: "https://wa.me/923091617191",
  phone: "+92 309 161 7191",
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
export const CHAPTER_ANCHORS: Record<string, string> = {
  sialkot: "sialkot",
  technology: "technology",
  institution: "overview",
  "impressions-salon": "casework",
  "beyond-export": "economics",
  photography: "casework",
  photographers: "responsibility",
  "technology-asset": "technology",
  discovery: "formation",
  "product-development": "product",
  merit: "formation",
  capital: "capital",
  "shared-capabilities": "economics",
  "professional-standard": "responsibility",
  leadership: "leadership",
  founding: "leadership",
  programme: "priorities",
  prosperity: "overview",
};
export function disposition(path: string): {
  kind: "public" | "admin" | "redirect" | "archived" | "missing";
  to?: string;
} {
  if (PUBLIC_ROUTES.some((p) => p === path)) return { kind: "public" };
  if (path === "/admin") return { kind: "admin" };
  if (path === "/about") return { kind: "redirect", to: "/enterprise" };
  if (path === "/inquire" || path === "/custom")
    return { kind: "redirect", to: "/contact?intent=requirement" };
  const chapter = path.match(/^\/prospectus\/([^/]+)$/)?.[1];
  if (chapter && CHAPTER_ANCHORS[chapter])
    return { kind: "redirect", to: `/prospectus#${CHAPTER_ANCHORS[chapter]}` };
  if (
    /^\/(services|solutions|bundles|scope|offers|pathways|store|shop|product|template|m|manufacturers|get-customers|network|how-it-works|infrastructure|export|find|provide|operate|build-with-dignitas|ventures|pakistan|dignitas|find-your-fit)(\/|$)/.test(
      path,
    ) ||
    chapter
  )
    return { kind: "archived" };
  return { kind: "missing" };
}
