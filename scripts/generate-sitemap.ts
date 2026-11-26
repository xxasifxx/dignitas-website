// Existing static generator retained; indexable routes come from the public route registry.
// No lastmod: no authoritative page-specific modification timestamps are available.
import { writeFileSync } from "fs";
import { resolve } from "path";
import { PUBLIC_ROUTES } from "../src/enterprise/routes";
const BASE_URL = "https://dignitas.pk";
const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${PUBLIC_ROUTES.map((path) => `  <url><loc>${BASE_URL}${path}</loc></url>`).join("\n")}
</urlset>
`;
writeFileSync(resolve("public/sitemap.xml"), xml);
console.log(`sitemap.xml written (${PUBLIC_ROUTES.length} entries)`);
