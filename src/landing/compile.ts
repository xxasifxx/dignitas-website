/**
 * Adapter: offline compiler output (layout manifests + structured inputs) -> versioned block-props manifest.
 * Every decision (image choice, copy assembly, variant) is made here, deterministically; the renderer makes none.
 * Image selection mirrors tools/landing-compiler/publish.py and is checked against its build report in tests.
 */
import { manifestSchema, SCHEMA_VERSION, type Block, type ComponentId, type ImageRef, type LandingAsset, type LandingManifest } from "./schema";

export type RawSubject = {
  id: string; title: string; intent: string; mode: string; tags: string; buyer: string; offer: string;
  resources: string; steps: string; income: string; constraint: string; options: string; checks: string;
  capex_usd: number | null; monthly_receipts_usd: number | null; monthly_cost_usd: number | null; related_tags: string;
};
export type RawAsset = {
  asset_id: string; family: string; tags: string; roles: string; focal: string; tone: string; alt: string;
  path: string; width: number; height: number; provenance: string; enabled: string;
};
export type RawLayout = { page_id: string; variant: number; intent: string; recipe_id: string; sequence: string[]; spreads: { component_id: string; tone: string }[] };
export type RawInputs = { subjects: RawSubject[]; assets: RawAsset[] };
/** Files available beside the compiler, relative to tools/landing-compiler (sources and width-specific derivatives). */
export type FileIndex = readonly string[];

const split = (x: string | null | undefined) => String(x ?? "").split("|").map((s) => s.trim()).filter(Boolean);
const BROAD = new Set(["product", "manufacturing", "workspace", "studio", "processing"]);
const count = <T,>(xs: Iterable<T>, f: (x: T) => boolean) => { let n = 0; for (const x of xs) if (f(x)) n++; return n; };

function topicScore(s: RawSubject, a: RawAsset): number {
  const st = split(s.tags), at = new Set(split(a.tags));
  const specific = new Set(st.filter((t) => !BROAD.has(t)));
  if (!st.length || !(count(specific, (t) => at.has(t)) || at.has(st[0]))) return 0;
  return 20 * +at.has(st[0]) + 5 * count(specific, (t) => at.has(t)) + count(new Set(st), (t) => at.has(t));
}
function relationScore(s: RawSubject, t: RawSubject): number {
  const tt = new Set(split(t.tags));
  return count(new Set(split(s.related_tags)), (x) => tt.has(x)) * 3 + count(new Set(split(s.tags).filter((x) => !BROAD.has(x))), (x) => tt.has(x));
}
const cmp = (a: string, b: string) => (a < b ? -1 : a > b ? 1 : 0);

const HEADS: Record<string, string> = { T04: "Establish the operation", T05: "Understand the economics", T07: "Plan the enterprise", T10: "Develop the product", T11: "Specify the purchase", T12: "Put capital to work" };
const HERO_ROLE: Partial<Record<ComponentId, string>> = { H_IMM: "panoramic", H_ARCH: "architectural", H_FADE: "hero", H_EXHIBIT: "object" };
const HERO_VARIANT = { H_IMM: "immersive", H_ARCH: "architectural", H_FADE: "fade", H_EXHIBIT: "exhibit", H_ANALYSIS: "analytic", H_DISC: "discover", H_DIRECT: "direct", H_TYPE: "type" } as const;
const ASSUMPTIONS = "Illustrative steady monthly cash receipts less operating cash costs; excludes tax, financing, residual value and working-capital changes. Not an observed return.";
const money = (n: number) => `$${Math.round(n).toLocaleString("en-US")}`;

export const slugFor = (pageId: string, variant: number) => (variant === 1 ? pageId : `${pageId}-v${variant}`);

export function compileLandings(layouts: RawLayout[], inputs: RawInputs, files: FileIndex): LandingManifest {
  const fileSet = new Set(files);
  const catalogue = inputs.assets.filter((a) => a.enabled === "yes" && a.provenance === "illustrative" && fileSet.has(a.path));
  const subjects = new Map(inputs.subjects.map((s) => [s.id, s]));
  const assets: Record<string, LandingAsset> = {};
  const gaps: LandingManifest["gaps"] = [];
  const variantsOf = (id: string) => layouts.filter((l) => l.page_id === id).map((l) => slugFor(l.page_id, l.variant));

  const pages = layouts.map((layout) => {
    const s = subjects.get(layout.page_id);
    if (!s) throw new Error(`No subject for ${layout.page_id}`);
    const slug = slugFor(layout.page_id, layout.variant);
    const used = new Map<string, number>(), families = new Map<string, number>();
    let section = "";

    const pick = (subject: RawSubject, role: string, avoid?: Set<string>): RawAsset | null => {
      let best: { score: number; a: RawAsset } | null = null;
      for (const a of catalogue) {
        if (!split(a.roles).includes(role) || avoid?.has(a.family)) continue;
        const n = topicScore(subject, a);
        if (!n) continue;
        const w = a.width, h = a.height, ratio = w / h;
        let fit = 0;
        if (["panoramic", "architectural", "hero"].includes(role)) fit = 8 * +(ratio >= 1.4) + 4 * +(w >= 1000) + 3 * +(a.tone === "dark");
        if (role === "portrait") fit = 7 * +(ratio < 1.05) + 2 * +(h >= 450);
        if (role === "object") fit = 3 * +(ratio >= 1) + 2 * +(w >= 550);
        if (role === "technical") fit = 5 * +(ratio >= 0.8);
        if (["collection", "thumbnail", "sequence", "multi-image"].includes(role)) fit = 3 * +(w >= 350);
        const score = n * 5 + fit - 5 * (used.get(a.asset_id) ?? 0) - 7 * (families.get(a.family) ?? 0);
        if (!best || score > best.score || (score === best.score && cmp(a.asset_id, best.a.asset_id) < 0)) best = { score, a };
      }
      if (!best) return null;
      used.set(best.a.asset_id, (used.get(best.a.asset_id) ?? 0) + 1);
      families.set(best.a.family, (families.get(best.a.family) ?? 0) + 1);
      return best.a;
    };
    const ref = (a: RawAsset, role: string, eager = false): NonNullable<ImageRef> => {
      if (!assets[a.asset_id]) {
        const escaped = a.asset_id.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
        const pattern = new RegExp(`^site/assets/${escaped}-(\\d+)\\.webp$`);
        const derived = files.flatMap((f) => { const m = f.match(pattern); return m ? [{ width: Number(m[1]), path: f }] : []; });
        const all = derived.length ? derived : [{ width: a.width, path: a.path }];
        assets[a.asset_id] = {
          family: a.family, alt: a.alt, width: a.width, height: a.height,
          focal: (["left", "right"].includes(a.focal) ? a.focal : "center") as LandingAsset["focal"],
          tone: a.tone === "dark" ? "dark" : "light", provenance: "illustrative",
          files: all.sort((x, y) => x.width - y.width),
        };
      }
      return { assetId: a.asset_id, role, eager };
    };
    const missing = (role: string, subject: RawSubject) => { gaps.push({ slug, component: section, role, subject: subject.title }); return null; };
    const photo = (subject: RawSubject, role: string, eager = false): ImageRef => {
      const a = pick(subject, role);
      return a ? ref(a, role, eager) : missing(role, subject);
    };
    const related = () => inputs.subjects
      .filter((t) => t.id !== s.id && relationScore(s, t) > 0)
      .sort((a, b) => relationScore(s, b) - relationScore(s, a) || cmp(a.id, b.id)).slice(0, 3);

    const resources = split(s.resources), steps = split(s.steps), checkItems = split(s.checks);
    const options = split(s.options).map((o) => o.split("~"));
    const intro = `${s.offer}. The customers are ${s.buyer.toLowerCase()}. The commercial model depends on ${s.constraint.toLowerCase()}.`;
    const hasModel = s.capex_usd !== null && s.monthly_receipts_usd !== null && s.monthly_cost_usd !== null;
    const scenarioInputs = hasModel ? { capex: Number(s.capex_usd), receipts: Number(s.monthly_receipts_usd), cost: Number(s.monthly_cost_usd) } : null;

    const block = (k: ComponentId, tone: Block["tone"]): Block => {
      section = k;
      const b = { component: k, tone };
      if (k in HERO_VARIANT) {
        const role = HERO_ROLE[k];
        const image = role ? photo(s, role, true) : null;
        return { ...b, kind: "hero", props: {
          variant: role && !image ? "type" : HERO_VARIANT[k as keyof typeof HERO_VARIANT],
          eyebrow: `${HEADS[s.intent] ?? "Explore the enterprise"} / Commercial study`, title: s.title, intro, image,
          figure: k === "H_ANALYSIS" && scenarioInputs ? { value: money(scenarioInputs.capex), label: "Illustrative initial capital" } : null,
          related: k === "H_DISC" ? related().map((t) => t.title) : [],
        } };
      }
      if (k === "F_QUOTE") return { ...b, kind: "quote", props: { text: `${s.constraint}. That is the variable to resolve before committing capital.` } };
      if (k === "F_PORTRAIT" || k === "F_OBJECT" || k === "F_CUTAWAY" || k === "A_RESOURCE") {
        const spec = {
          F_PORTRAIT: ["portrait", "portrait", "The people and capability behind the enterprise"],
          F_OBJECT: ["object", "object", "The offer takes a tangible form"],
          F_CUTAWAY: ["technical", "cutaway", "What the operation needs"],
          A_RESOURCE: ["object", "resource", "Resources to mobilize"],
        } as const;
        const [role, variant, title] = spec[k];
        const image = photo(s, role);
        return { ...b, kind: "capability", props: {
          variant, eyebrow: "Operating capability", title, lead: `${s.offer}. Revenue comes from ${s.income.toLowerCase()}.`,
          items: resources, image, caption: k === "F_CUTAWAY" && image ? "Conceptual illustration; not an existing facility or engineering plan." : null,
        } };
      }
      if (k === "F_REL" || k === "F_DIAGONAL" || k === "F_SEQUENCE" || k === "A_MAP") {
        const role = k === "F_SEQUENCE" ? "sequence" : "multi-image";
        const chosen = new Set<string>();
        const seq = k === "F_SEQUENCE" || k === "F_DIAGONAL" ? steps : [`Demand: ${s.buyer}`, `Capability: ${s.offer}`, `Commercial exchange: ${s.income}`];
        const items = seq.map((text) => {
          if (k === "A_MAP") return { text, image: null };
          const a = pick(s, role, chosen);
          if (!a) return { text, image: missing(role, s) };
          chosen.add(a.family);
          return { text, image: ref(a, role) };
        });
        return { ...b, kind: "sequence", props: {
          variant: ({ F_REL: "relationship", F_DIAGONAL: "diagonal", F_SEQUENCE: "sequence", A_MAP: "map" } as const)[k],
          eyebrow: "How value is created", title: "From requirement to outcome", itemLabel: k === "F_SEQUENCE" ? "Stage" : "Relationship", items,
        } };
      }
      if (k === "D_MOSAIC" || k === "D_INDEX" || k === "D_BANDS") {
        const role = k === "D_INDEX" ? "thumbnail" : "collection";
        return { ...b, kind: "collection", props: {
          variant: ({ D_MOSAIC: "mosaic", D_INDEX: "index", D_BANDS: "bands" } as const)[k],
          eyebrow: "Related directions", title: "Other ways to create value",
          items: related().map((t) => ({ slug: t.id, title: t.title, text: t.offer, image: k === "D_BANDS" ? null : photo(t, role) })),
        } };
      }
      if (k === "A_COMPARE" || k === "A_MATRIX") return { ...b, kind: "compare", props: {
        variant: k === "A_MATRIX" ? "matrix" : "columns", eyebrow: "Commercial arrangements", title: "Compare the operating alternatives",
        criteria: ["Capital focus", "Operating focus", "Main tradeoff"], options: options.map(([name, ...values]) => ({ name, values })),
      } };
      if (k === "A_CHECK") return { ...b, kind: "checks", props: { eyebrow: "Before committing", title: "Qualification and acceptance", items: checkItems } };
      if (k === "A_CURVE" || k === "A_INPUT" || k === "A_TOOL") {
        const variant = ({ A_CURVE: "curve", A_INPUT: "ledger", A_TOOL: "tool" } as const)[k];
        if (!scenarioInputs) return { ...b, kind: "scenario", props: { variant, eyebrow: "Planning inputs", title: "Establish the relevant assumptions", inputs: null, basis: "illustrative", note: s.constraint } };
        const title = ({ curve: "Cumulative net cash position", ledger: "The assumptions and what they produce", tool: "Change the assumptions" } as const)[variant];
        return { ...b, kind: "scenario", props: { variant, eyebrow: "Illustrative scenario", title, inputs: scenarioInputs, basis: "illustrative", note: ASSUMPTIONS } };
      }
      if (k === "CLOSE") return { ...b, kind: "close", props: {} };
      throw new Error(`No block for component ${k}`);
    };

    const blocks = layout.sequence.map((k, i) => block(k as ComponentId, (layout.spreads[i]?.tone ?? "ivory") as Block["tone"]));
    return {
      slug, subjectId: s.id, variant: layout.variant, status: "draft" as const, visibility: "internal" as const,
      archetype: layout.intent, recipeId: layout.recipe_id, title: s.title, description: intro,
      alternates: variantsOf(layout.page_id).filter((x) => x !== slug), blocks,
    };
  });

  const sorted = Object.fromEntries(Object.keys(assets).sort().map((k) => [k, assets[k]]));
  return manifestSchema.parse({ schemaVersion: SCHEMA_VERSION, assets: sorted, pages, gaps });
}
