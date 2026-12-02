import { z } from "zod";

/** Versioned portable contract between the offline compiler and the site renderer. */
export const SCHEMA_VERSION = 1;

export const COMPONENT_IDS = [
  "H_IMM", "H_ARCH", "H_FADE", "H_EXHIBIT", "H_ANALYSIS", "H_DISC", "H_DIRECT", "H_TYPE",
  "F_QUOTE", "F_PORTRAIT", "F_OBJECT", "F_CUTAWAY", "F_REL", "F_DIAGONAL", "F_SEQUENCE",
  "A_MAP", "A_RESOURCE", "A_COMPARE", "A_MATRIX", "A_CHECK", "A_CURVE", "A_INPUT", "A_TOOL",
  "D_MOSAIC", "D_INDEX", "D_BANDS", "CLOSE",
] as const;
export type ComponentId = (typeof COMPONENT_IDS)[number];

const text = z.string().min(1);
const image = z.object({ assetId: text, role: text, eager: z.boolean() }).strict().nullable();
const base = { component: z.enum(COMPONENT_IDS), tone: z.enum(["ivory", "dark", "mixed"]) };
const heading = { eyebrow: text, title: text };

const hero = z.object({
  ...base, kind: z.literal("hero"),
  props: z.object({
    variant: z.enum(["immersive", "architectural", "fade", "exhibit", "analytic", "discover", "direct", "type"]),
    eyebrow: text, title: text, intro: text, image,
    figure: z.object({ value: text, label: text }).strict().nullable(),
    related: z.array(text),
  }).strict(),
}).strict();
const quote = z.object({ ...base, kind: z.literal("quote"), props: z.object({ text }).strict() }).strict();
const capability = z.object({
  ...base, kind: z.literal("capability"),
  props: z.object({
    variant: z.enum(["portrait", "object", "cutaway", "resource"]),
    ...heading, lead: text, items: z.array(text).min(1), image, caption: z.string().nullable(),
  }).strict(),
}).strict();
const sequence = z.object({
  ...base, kind: z.literal("sequence"),
  props: z.object({
    variant: z.enum(["sequence", "diagonal", "relationship", "map"]),
    ...heading, itemLabel: text, items: z.array(z.object({ text, image }).strict()).min(1),
  }).strict(),
}).strict();
const collection = z.object({
  ...base, kind: z.literal("collection"),
  props: z.object({
    variant: z.enum(["mosaic", "index", "bands"]),
    ...heading, items: z.array(z.object({ slug: text, title: text, text, image }).strict()),
  }).strict(),
}).strict();
const compare = z.object({
  ...base, kind: z.literal("compare"),
  props: z.object({
    variant: z.enum(["columns", "matrix"]),
    ...heading, criteria: z.array(text).min(1),
    options: z.array(z.object({ name: text, values: z.array(text) }).strict()).min(1),
  }).strict(),
}).strict();
const checks = z.object({ ...base, kind: z.literal("checks"), props: z.object({ ...heading, items: z.array(text).min(1) }).strict() }).strict();
const scenario = z.object({
  ...base, kind: z.literal("scenario"),
  props: z.object({
    variant: z.enum(["curve", "ledger", "tool"]),
    ...heading,
    inputs: z.object({ capex: z.number().nonnegative(), receipts: z.number().nonnegative(), cost: z.number().nonnegative() }).strict().nullable(),
    /** Every figure is an authored assumption; this label must be shown wherever inputs are shown. */
    basis: z.literal("illustrative"),
    note: text,
  }).strict(),
}).strict();
const close = z.object({ ...base, kind: z.literal("close"), props: z.object({}).strict() }).strict();

export const blockSchema = z.discriminatedUnion("kind", [hero, quote, capability, sequence, collection, compare, checks, scenario, close]);

export const assetSchema = z.object({
  family: text, alt: text, width: z.number().int().positive(), height: z.number().int().positive(),
  focal: z.enum(["left", "center", "right"]), tone: z.enum(["light", "dark"]),
  provenance: z.literal("illustrative"),
  /** Paths relative to tools/landing-compiler, narrowest first. */
  files: z.array(z.object({ width: z.number().int().positive(), path: text }).strict()).min(1),
}).strict();

export const pageSchema = z.object({
  slug: z.string().regex(/^[a-z0-9-]+$/),
  subjectId: text, variant: z.number().int().positive(),
  status: z.enum(["draft", "approved"]), visibility: z.enum(["internal", "public"]),
  archetype: text, recipeId: text, title: text, description: text,
  alternates: z.array(text),
  blocks: z.array(blockSchema).min(3),
}).strict();

const manifestShape = z.object({
  schemaVersion: z.literal(SCHEMA_VERSION),
  assets: z.record(assetSchema),
  pages: z.array(pageSchema),
  gaps: z.array(z.object({ slug: text, component: text, role: text, subject: text }).strict()),
}).strict().superRefine((m, ctx) => {
  const slugs = new Set<string>();
  for (const p of m.pages) {
    if (slugs.has(p.slug)) ctx.addIssue({ code: "custom", message: `duplicate slug ${p.slug}` });
    slugs.add(p.slug);
    if (p.blocks.filter((b) => b.kind === "close").length !== 1 || p.blocks[p.blocks.length - 1].kind !== "close")
      ctx.addIssue({ code: "custom", message: `${p.slug}: exactly one closing block, last` });
    if (p.blocks[0].kind !== "hero") ctx.addIssue({ code: "custom", message: `${p.slug}: must open with a hero` });
    for (const ref of imageRefs(p as unknown as LandingPage)) if (!m.assets[ref.assetId]) ctx.addIssue({ code: "custom", message: `${p.slug}: unknown asset ${ref.assetId}` });
  }
  for (const p of m.pages) {
    for (const a of p.alternates) if (!slugs.has(a)) ctx.addIssue({ code: "custom", message: `${p.slug}: unknown alternate ${a}` });
    for (const b of p.blocks) if (b.kind === "collection") for (const i of b.props.items) if (!slugs.has(i.slug)) ctx.addIssue({ code: "custom", message: `${p.slug}: link to unknown page ${i.slug}` });
  }
});

/** Validates unknown data and returns it typed. Throws with the list of problems when it does not conform. */
export const manifestSchema = {
  parse: (data: unknown) => manifestShape.parse(data) as unknown as LandingManifest,
  safeParse: (data: unknown) => manifestShape.safeParse(data) as { success: boolean },
};

// Types are written out by hand: the project compiles without strict null checks, where inferred schema types lose required fields.
export type ImageRef = { assetId: string; role: string; eager: boolean } | null;
type Base = { component: ComponentId; tone: "ivory" | "dark" | "mixed" };
type Heading = { eyebrow: string; title: string };
export type Block =
  | (Base & { kind: "hero"; props: { variant: "immersive" | "architectural" | "fade" | "exhibit" | "analytic" | "discover" | "direct" | "type"; eyebrow: string; title: string; intro: string; image: ImageRef; figure: { value: string; label: string } | null; related: string[] } })
  | (Base & { kind: "quote"; props: { text: string } })
  | (Base & { kind: "capability"; props: Heading & { variant: "portrait" | "object" | "cutaway" | "resource"; lead: string; items: string[]; image: ImageRef; caption: string | null } })
  | (Base & { kind: "sequence"; props: Heading & { variant: "sequence" | "diagonal" | "relationship" | "map"; itemLabel: string; items: { text: string; image: ImageRef }[] } })
  | (Base & { kind: "collection"; props: Heading & { variant: "mosaic" | "index" | "bands"; items: { slug: string; title: string; text: string; image: ImageRef }[] } })
  | (Base & { kind: "compare"; props: Heading & { variant: "columns" | "matrix"; criteria: string[]; options: { name: string; values: string[] }[] } })
  | (Base & { kind: "checks"; props: Heading & { items: string[] } })
  | (Base & { kind: "scenario"; props: Heading & { variant: "curve" | "ledger" | "tool"; inputs: { capex: number; receipts: number; cost: number } | null; basis: "illustrative"; note: string } })
  | (Base & { kind: "close"; props: Record<string, never> });
export type BlockOf<K extends Block["kind"]> = Extract<Block, { kind: K }>;
export type LandingAsset = { family: string; alt: string; width: number; height: number; focal: "left" | "center" | "right"; tone: "light" | "dark"; provenance: "illustrative"; files: { width: number; path: string }[] };
export type LandingPage = { slug: string; subjectId: string; variant: number; status: "draft" | "approved"; visibility: "internal" | "public"; archetype: string; recipeId: string; title: string; description: string; alternates: string[]; blocks: Block[] };
export type LandingManifest = { schemaVersion: 1; assets: Record<string, LandingAsset>; pages: LandingPage[]; gaps: { slug: string; component: string; role: string; subject: string }[] };

export function imageRefs(page: { blocks: Block[] }): NonNullable<ImageRef>[] {
  const out: NonNullable<ImageRef>[] = [];
  for (const b of page.blocks) {
    if (b.kind === "hero" || b.kind === "capability") { if (b.props.image) out.push(b.props.image); }
    else if (b.kind === "sequence" || b.kind === "collection") for (const i of b.props.items) if (i.image) out.push(i.image);
  }
  return out;
}
