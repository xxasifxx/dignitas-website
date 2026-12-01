import { describe, it, expect, afterEach } from "vitest";
import { render, screen, fireEvent, cleanup } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import Contact from "@/enterprise/Contact";
import { readFileSync } from "node:fs";
import { resolve, dirname } from "node:path";
Object.defineProperty(window, "scrollTo", { value: () => {}, writable: true });
afterEach(cleanup);
function mount(path = "/contact?intent=requirement") {
  render(
    <HelmetProvider>
      <MemoryRouter initialEntries={[path]}>
        <Contact />
      </MemoryRouter>
    </HelmetProvider>,
  );
}
describe("accessible local enquiry", () => {
  it("honours a direct capability entry and exposes relevant accessible fields", () => {
    mount("/contact?intent=capability");
    expect(screen.getByRole("radio", { name: "Offer a capability" })).toBeChecked();
    expect(
      screen.getByLabelText("Relevant experience or evidence"),
    ).toBeRequired();
    expect(screen.queryByLabelText(/Budget/)).not.toBeInTheDocument();
  });
  it("does not advance an invalid brief and associates its error state", () => {
    mount();
    fireEvent.click(screen.getByRole("button", { name: "Review brief" }));
    expect(screen.getByLabelText("Email")).toHaveAttribute(
      "aria-invalid",
      "true",
    );
    expect(
      screen.queryByRole("button", { name: "Choose handoff" }),
    ).not.toBeInTheDocument();
  });
  it("requires consent then reaches review and user-initiated export", () => {
    mount();
    fireEvent.change(screen.getByLabelText("Purpose and desired outcome"), {
      target: { value: "We need a scoped product specification review." },
    });
    fireEvent.change(screen.getByLabelText("Your name"), {
      target: { value: "Test Person" },
    });
    fireEvent.change(screen.getByLabelText("Email"), {
      target: { value: "test@example.org" },
    });
    fireEvent.click(screen.getByLabelText(/I agree to share/));
    fireEvent.click(screen.getByRole("button", { name: "Review brief" }));
    expect(
      screen.getByRole("button", { name: "Edit brief" }),
    ).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Choose handoff" }));
    expect(
      screen
        .getByRole("link", { name: "Open email draft" })
        .getAttribute("href"),
    ).toMatch(/^mailto:dignitas@dignitas.pk\?/);
    expect(
      screen.getByRole("button", { name: "Download brief" }),
    ).toBeInTheDocument();
  });
});
describe("inert historical public modules", () => {
  it("public shell import graph has no old pages, catalogue, cart or remote integrations", () => {
    const visited = new Set<string>();
    function visit(file: string) {
      if (visited.has(file)) return;
      visited.add(file);
      const text = readFileSync(file, "utf8");
      expect(file).not.toMatch(
        /\/pages\/|\/data\/(offers|practices|leadIntake)|\/lib\/shopify|useCart|integrations\/supabase/,
      );
      expect(text).not.toMatch(
        /\bfetch\s*\(|\.functions\.invoke\(|\.from\([^)]*\)\.insert\(|localStorage\.setItem/,
      );
      for (const match of text.matchAll(
        /(?:import|export)[\s\S]*?from\s+['"]([^'"]+)['"]/g,
      )) {
        const name = match[1];
        if (!name.startsWith(".") && !name.startsWith("@/")) continue;
        const base = name.startsWith("@/")
          ? resolve("src", name.slice(2))
          : resolve(dirname(file), name);
        if (/\.(css|jpg|png)$/.test(base)) continue;
        let found = "";
        for (const ext of ["", ".ts", ".tsx"]) {
          try {
            readFileSync(base + ext);
            found = base + ext;
            break;
          } catch {}
        }
        if (found) visit(found);
      }
    }
    visit(resolve("src/enterprise/Shell.tsx"));
    visit(resolve("src/enterprise/Pages.tsx"));
    visit(resolve("src/enterprise/Contact.tsx"));
    expect(visited.has(resolve("src/enterprise/brief.ts"))).toBe(true);
    expect(visited.has(resolve("src/components/ui/button.tsx"))).toBe(true);
    expect(visited.has(resolve("src/enterprise/content.ts"))).toBe(true);
  });
  it("router does not mount historical pages or cart and only lazy-loads administration", () => {
    const app = readFileSync("src/App.tsx", "utf8");
    expect(app).not.toMatch(
      /useCartSync|CartSyncWrapper|pages\/(Store|Prospectus|NetworkPage|ProductPassport|GetCustomers)/,
    );
    expect(app).toContain('lazy(() => import("./pages/AdminDashboard"))');
    expect(readFileSync("src/pages/AdminDashboard.tsx", "utf8")).not.toMatch(
      /storefrontApiRequest/,
    );
  });
});


describe("public claim exclusions and search surface", () => {
  it("excludes the specifically retired commercial assertions", () => {
    const publicText = ["src/enterprise/content.ts", "src/enterprise/Pages.tsx", "src/enterprise/Shell.tsx", "index.html", "public/sitemap.xml"].map(file => readFileSync(file, "utf8")).join("\n");
    for (const claim of [/30\+ brands/i, /56 ventures/i, /26 industries/i, /qualified.lead guarantee/i, /EU.compliant/i, /sovereign clearing house/i, /33%\s*(NROI|IRR)/i, /\$649/]) expect(publicText).not.toMatch(claim);
  });
  it("indexes exactly active routes and never infers modification dates", () => {
    const xml = readFileSync("public/sitemap.xml", "utf8");
    const locations = [...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map(m => m[1]);
    expect(locations).toEqual(["/", "/enterprise", "/undertakings", "/newsletter", "/prospectus", "/programmes", "/contact", "/participate", "/founding"].map(path => `https://dignitas.pk${path}`));
    expect(xml).not.toContain("<lastmod>");
  });
});
