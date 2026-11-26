// Runs before `vite dev` and `vite build` (predev/prebuild hooks); writes public/sitemap.xml.
//
// Routes are derived from the real data registries so adding a practice,
// bundle, or deliverable automatically adds its URLs. No fabricated
// <lastmod> — we have no per-page authoritative timestamp.

import { writeFileSync } from "fs";
import { resolve } from "path";
import { PRACTICES } from "../src/data/practices";
import { BUNDLES } from "../src/data/bundles";
import { DELIVERABLES } from "../src/data/deliverables";

const BASE_URL = "https://dignitas.pk";

interface SitemapEntry {
  path: string;
  changefreq?: "always" | "hourly" | "daily" | "weekly" | "monthly" | "yearly" | "never";
  priority?: string;
}

const STATIC_ROUTES: SitemapEntry[] = [
  { path: "/", changefreq: "weekly", priority: "1.0" },
  { path: "/how-it-works", changefreq: "monthly", priority: "0.9" },
  { path: "/how-it-works/trust-standard", changefreq: "monthly", priority: "0.8" },
  { path: "/how-it-works/commitment-and-recourse", changefreq: "monthly", priority: "0.8" },
  { path: "/how-it-works/shared-infrastructure", changefreq: "monthly", priority: "0.8" },
  { path: "/how-it-works/network-governance", changefreq: "monthly", priority: "0.8" },
  { path: "/network", changefreq: "weekly", priority: "0.9" },
  { path: "/find", changefreq: "weekly", priority: "0.9" },
  { path: "/provide", changefreq: "weekly", priority: "0.8" },
  { path: "/operate", changefreq: "monthly", priority: "0.7" },
  { path: "/build-with-dignitas", changefreq: "monthly", priority: "0.8" },
  { path: "/infrastructure", changefreq: "monthly", priority: "0.9" },
  { path: "/export", changefreq: "weekly", priority: "0.8" },
  { path: "/solutions", changefreq: "weekly", priority: "0.9" },
  { path: "/about", changefreq: "monthly", priority: "0.6" },
  { path: "/services", changefreq: "monthly", priority: "0.6" },
  { path: "/offers", changefreq: "monthly", priority: "0.6" },
  { path: "/ventures", changefreq: "monthly", priority: "0.5" },
  { path: "/prospectus", changefreq: "monthly", priority: "0.6" },
  { path: "/founding", changefreq: "monthly", priority: "0.7" },
  { path: "/prospectus/allocation", changefreq: "monthly", priority: "0.5" },
  { path: "/prospectus/sialkot", changefreq: "monthly", priority: "0.5" },
  { path: "/prospectus/technology", changefreq: "monthly", priority: "0.5" },
  { path: "/prospectus/institution", changefreq: "monthly", priority: "0.5" },
  { path: "/prospectus/impressions-salon", changefreq: "monthly", priority: "0.5" },
  { path: "/prospectus/beyond-export", changefreq: "monthly", priority: "0.5" },
  { path: "/prospectus/photography", changefreq: "monthly", priority: "0.5" },
  { path: "/prospectus/photographers", changefreq: "monthly", priority: "0.5" },
  { path: "/prospectus/technology-asset", changefreq: "monthly", priority: "0.5" },
  { path: "/prospectus/discovery", changefreq: "monthly", priority: "0.5" },
  { path: "/prospectus/product-development", changefreq: "monthly", priority: "0.5" },
  { path: "/prospectus/merit", changefreq: "monthly", priority: "0.5" },
  { path: "/prospectus/capital", changefreq: "monthly", priority: "0.5" },
  { path: "/prospectus/shared-capabilities", changefreq: "monthly", priority: "0.5" },
  { path: "/prospectus/professional-standard", changefreq: "monthly", priority: "0.5" },
  { path: "/prospectus/leadership", changefreq: "monthly", priority: "0.5" },
  { path: "/prospectus/founding", changefreq: "monthly", priority: "0.5" },
  { path: "/prospectus/programme", changefreq: "monthly", priority: "0.5" },
  { path: "/prospectus/prosperity", changefreq: "monthly", priority: "0.5" },
  { path: "/contact", changefreq: "monthly", priority: "0.6" },
  { path: "/store", changefreq: "weekly", priority: "0.6" },
  { path: "/pakistan", changefreq: "monthly", priority: "0.5" },
  { path: "/custom", changefreq: "monthly", priority: "0.5" },
  { path: "/manufacturers/apply", changefreq: "monthly", priority: "0.7" },
  { path: "/get-customers", changefreq: "weekly", priority: "0.9" },
];

const entries: SitemapEntry[] = [
  ...STATIC_ROUTES,
  ...PRACTICES.map((p) => ({
    path: `/solutions/${p.slug}`,
    changefreq: "weekly" as const,
    priority: "0.9",
  })),
  ...BUNDLES.map((b) => ({
    path: `/bundles/${b.slug}`,
    changefreq: "monthly" as const,
    priority: "0.8",
  })),
  ...DELIVERABLES.map((d) => ({
    path: `/scope/${d.slug}`,
    changefreq: "monthly" as const,
    priority: "0.7",
  })),
  ...BUNDLES.map((b) => ({
    path: `/scope/${b.slug}`,
    changefreq: "monthly" as const,
    priority: "0.7",
  })),
];

function generateSitemap(list: SitemapEntry[]) {
  const urls = list.map((e) =>
    [
      `  <url>`,
      `    <loc>${BASE_URL}${e.path}</loc>`,
      e.changefreq ? `    <changefreq>${e.changefreq}</changefreq>` : null,
      e.priority ? `    <priority>${e.priority}</priority>` : null,
      `  </url>`,
    ]
      .filter(Boolean)
      .join("\n"),
  );

  return [
    `<?xml version="1.0" encoding="UTF-8"?>`,
    `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">`,
    ...urls,
    `</urlset>`,
  ].join("\n");
}

writeFileSync(resolve("public/sitemap.xml"), generateSitemap(entries));
console.log(`sitemap.xml written (${entries.length} entries)`);
