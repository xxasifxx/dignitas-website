// Adapts the offline compiler's draft output into the versioned manifest the site renders.
// Run: bun scripts/compile-landings.ts   (deterministic; commit the result)
import { readFileSync, readdirSync, writeFileSync } from "fs";
import { resolve } from "path";
import { compileLandings } from "../src/landing/compile";

const root = resolve(__dirname, "..");
const tool = resolve(root, "tools/landing-compiler");
const draft = resolve(root, "content/landings/draft");
const list = (dir: string) => { try { return readdirSync(resolve(tool, dir)).filter((f) => f.endsWith(".webp")).sort().map((f) => `${dir}/${f}`); } catch { return []; } };
const read = (f: string) => JSON.parse(readFileSync(resolve(draft, f), "utf8"));

const manifest = compileLandings(read("manifests.json").pages, read("structured-inputs.json"), [...list("assets"), ...list("site/assets")]);
writeFileSync(resolve(draft, "landings.v1.json"), JSON.stringify(manifest, null, 1) + "\n");
console.log(`${manifest.pages.length} pages, ${Object.keys(manifest.assets).length} assets, ${manifest.gaps.length} unfilled image slots`);
