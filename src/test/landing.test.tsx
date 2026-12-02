import { describe, it, expect } from "vitest";
import { render, screen, within, fireEvent } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { readFileSync, readdirSync } from "fs";
import { resolve } from "path";
import { compileLandings, type RawInputs, type RawLayout } from "@/landing/compile";
import { COMPONENT_IDS, imageRefs, manifestSchema, type LandingManifest } from "@/landing/schema";
import { CTA_GREETING, CTA_LABEL, LandingView } from "@/landing/Blocks";
import { recoveryMonths, monthlyNet, formatRecovery } from "@/landing/scenario";
import { PUBLIC_ROUTES, disposition } from "@/enterprise/routes";

const root = resolve(__dirname, "../..");
const draft = (f: string) => JSON.parse(readFileSync(resolve(root, "content/landings/draft", f), "utf8"));
const tool = resolve(root, "tools/landing-compiler");
const files = ["assets", "site/assets"].flatMap((d) => readdirSync(resolve(tool, d)).filter((f) => f.endsWith(".webp")).sort().map((f) => `${d}/${f}`));
const layouts: RawLayout[] = draft("manifests.json").pages;
const inputs: RawInputs = draft("structured-inputs.json");
const committed: LandingManifest = draft("landings.v1.json");
const show = (m: LandingManifest, slug: string) => {
  const page = m.pages.find((p) => p.slug === slug)!;
  return render(<MemoryRouter><LandingView page={page} context={{ assets: m.assets, fileUrl: (p) => `/files/${p}`, basePath: "/preview" }} /></MemoryRouter>);
};

describe("landing manifest", () => {
  it("is valid, and recompiling the inputs reproduces the committed file exactly", () => {
    expect(manifestSchema.safeParse(committed).success).toBe(true);
    expect(compileLandings(layouts, inputs, files)).toEqual(committed);
  });
  it("chooses the same images and reports the same unfilled slots as the offline compiler", () => {
    const report = draft("build_report.json");
    committed.pages.forEach((p, i) => {
      expect(imageRefs(p).map((r) => r.assetId)).toEqual(report.pages[i].images.map((x: { asset_id: string }) => x.asset_id));
    });
    expect(committed.gaps.map((g) => [g.component, g.role, g.subject])).toEqual(
      report.visual_gaps.map((g: { component: string; role: string; subject: string }) => [g.component, g.role, g.subject]),
    );
  });
  it("keeps every page a private draft with one closing action", () => {
    for (const p of committed.pages) {
      expect([p.status, p.visibility]).toEqual(["draft", "internal"]);
      expect(p.blocks.filter((b) => b.kind === "close")).toHaveLength(1);
    }
  });
  it("rejects a manifest that references an image it does not catalogue", () => {
    const broken = structuredClone(committed);
    delete broken.assets[imageRefs(broken.pages[0])[0].assetId];
    expect(manifestSchema.safeParse(broken).success).toBe(false);
  });
  it("labels every figure illustrative", () => {
    for (const p of committed.pages) for (const b of p.blocks) if (b.kind === "scenario") expect(b.props.basis).toBe("illustrative");
  });
});

describe("landing renderer", () => {
  it("renders every compiled page from data alone, each with one heading and one neutral conversation link", () => {
    expect(committed.pages).toHaveLength(20);
    for (const p of committed.pages) {
      const view = show(committed, p.slug);
      expect(screen.getAllByRole("heading", { level: 1 })).toHaveLength(1);
      expect(view.container.querySelectorAll("[data-component]")).toHaveLength(p.blocks.length);
      const links = [...view.container.querySelectorAll<HTMLAnchorElement>("a[data-direct='whatsapp']")];
      expect(links.length).toBeGreaterThanOrEqual(1);
      for (const a of links) {
        expect(a.textContent?.trim()).toBe(CTA_LABEL);
        expect(decodeURIComponent(a.href)).toContain(CTA_GREETING);
      }
      expect(view.container.querySelector("form")).toBeNull();
      view.unmount();
    }
  });
  it("renders a new subject added to the inputs with no renderer change", () => {
    const subject = { ...inputs.subjects[0], id: "tool-hire", title: "Tool hire counter", capex_usd: 9000, monthly_receipts_usd: 2000, monthly_cost_usd: 1400 };
    const layout = { ...layouts.find((l) => l.sequence.includes("A_CURVE"))!, page_id: "tool-hire", variant: 1 };
    const m = compileLandings([...layouts, layout], { ...inputs, subjects: [...inputs.subjects, subject] }, files);
    expect(m.pages).toHaveLength(21);
    show(m, "tool-hire");
    expect(screen.getByRole("heading", { level: 1, name: "Tool hire counter" })).toBeInTheDocument();
    expect(screen.getAllByText("15.0 months").length).toBeGreaterThan(0);
  });
  it("renders all 27 components, including the opening no subject uses yet", () => {
    const usedIds = new Set(committed.pages.flatMap((p) => p.blocks.map((b) => b.component)));
    const unused = COMPONENT_IDS.filter((c) => !usedIds.has(c));
    expect(unused).toEqual(["H_DISC"]);
    const layout: RawLayout = { page_id: inputs.subjects[0].id, variant: 3, intent: "T01", recipe_id: "fixture", sequence: ["H_DISC", "F_QUOTE", "CLOSE"], spreads: [] };
    const m = compileLandings([...layouts, layout], inputs, files);
    const view = show(m, `${inputs.subjects[0].id}-v3`);
    expect(within(view.container.querySelector(".lp-hero-related")!).getAllByRole("listitem").length).toBeGreaterThan(0);
  });
  it("gives no two pages the same block order and opening image", () => {
    const keys = committed.pages.map((p) => `${p.blocks.map((b) => b.component).join(">")}|${imageRefs(p)[0]?.assetId ?? "none"}|${p.subjectId}`);
    expect(new Set(keys).size).toBe(keys.length);
    const sequences = new Set(committed.pages.map((p) => p.blocks.map((b) => b.component).join(">")));
    expect(sequences.size).toBeGreaterThanOrEqual(15);
  });
  it("recalculates the worksheet when an assumption changes", () => {
    const page = committed.pages.find((p) => p.blocks.some((b) => b.kind === "scenario" && b.props.variant === "tool" && b.props.inputs))!;
    show(committed, page.slug);
    fireEvent.change(screen.getByLabelText("Monthly cash receipts (USD)"), { target: { value: "6800" } });
    expect(screen.getByText("4.0 months")).toBeInTheDocument();
  });
});

describe("capital recovery", () => {
  it("divides the initial outlay by monthly net cash", () => {
    const i = { capex: 18000, receipts: 2400, cost: 1650 };
    expect(monthlyNet(i)).toBe(750);
    expect(recoveryMonths(i)).toBe(24);
    expect(formatRecovery(recoveryMonths(i))).toBe("24.0 months");
  });
  it("reports no recovery when receipts do not exceed costs", () => {
    expect(recoveryMonths({ capex: 1000, receipts: 500, cost: 500 })).toBeNull();
    expect(formatRecovery(null)).toBe("No recovery");
  });
});

describe("draft landings stay private", () => {
  it("are not public routes and resolve to nothing on the published site", () => {
    expect(PUBLIC_ROUTES.some((r) => r.startsWith("/preview"))).toBe(false);
    expect(disposition("/preview/workwear-brand").kind).toBe("missing");
    expect(readFileSync(resolve(root, "public/sitemap.xml"), "utf8")).not.toContain("/preview");
  });
  it("are loaded by the site only behind the editing-preview check", () => {
    const app = readFileSync(resolve(root, "src/App.tsx"), "utf8");
    expect(app).toContain('import.meta.env.DEV ? lazy(() => import("./landing/Preview")) : null');
    const importers = readdirSync(resolve(root, "src/enterprise")).filter((f) => /\.tsx?$/.test(f))
      .filter((f) => /landing\/|content\/landings|landing-compiler/.test(readFileSync(resolve(root, "src/enterprise", f), "utf8")));
    expect(importers).toEqual([]);
  });
});
