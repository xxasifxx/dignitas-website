import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { ArrowRight } from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { PRACTICES } from "@/data/practices";
import { getDeliverablesForPractice } from "@/data/deliverables";
import { BUNDLES } from "@/data/bundles";
import { breadcrumbLd } from "@/lib/seo";
import { PracticeLedger, type LedgerRow } from "@/components/ledger/PracticeLedger";
import { SectionRule } from "@/components/ledger/SectionRule";

/**
 * The "meet the practices" directory, rebuilt as a numbered ledger: one row per
 * practice, a large index number, one sentence, three short items — with the
 * full deliverable list behind a disclosure. Content still comes from
 * src/data/*; only the presentation changed.
 */
const SolutionsIndex = () => {
  const canonical = "https://dignitas.pk/solutions";
  const description =
    "Six practices — corporate law, CPA, customs brokerage, growth agency, brand studio, and Shopify + 3PL systems shop — for Pakistani factories and brands selling in the US, EU, and UK.";
  const itemListLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Dignitas practices",
    itemListElement: PRACTICES.map((p, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: p.name,
      url: `https://dignitas.pk/solutions/${p.slug}`,
    })),
  };
  const crumbsLd = breadcrumbLd([
    { name: "Home", path: "/" },
    { name: "Practices", path: "/solutions" },
  ]);

  const rows: LedgerRow[] = PRACTICES.map((p) => {
    const items = getDeliverablesForPractice(p.slug);
    const from = items.length ? Math.min(...items.map((d) => d.startingAt)) : undefined;
    return {
      href: `/solutions/${p.slug}`,
      kicker: p.firmArchetype,
      name: p.name,
      summary: p.tagline,
      items: items.slice(0, 3).map((d) => d.name),
      allItems: items.map((d) => d.name),
      meta: from ? `from $${from.toLocaleString()}` : undefined,
    };
  });

  return (
    <div className="dark min-h-screen bg-background text-foreground">
      <Helmet>
        <title>Practices — Six Firms Under One Roof — Dignitas</title>
        <meta name="description" content={description} />
        <link rel="canonical" href={canonical} />
        <meta property="og:title" content="Practices — Dignitas" />
        <meta property="og:description" content="Six practices under one roof. Hire the discipline you need." />
        <meta property="og:url" content={canonical} />
        <meta property="og:type" content="website" />
        <meta property="og:site_name" content="Dignitas" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Practices — Dignitas" />
        <meta name="twitter:description" content="Six practices under one roof. Hire the discipline you need." />
        <script type="application/ld+json">{JSON.stringify(itemListLd)}</script>
        <script type="application/ld+json">{JSON.stringify(crumbsLd)}</script>
      </Helmet>

      <SiteHeader />

      <main className="pt-24 md:pt-28 pb-20">
        {/* Hero — one heading, one sentence, one button */}
        <section className="section-x border-b border-border py-14 md:py-20">
          <div className="mx-auto max-w-6xl">
            <p className="eyebrow">Six practices, one roof</p>
            <h1 className="type-display mt-5 max-w-3xl">Hire the firm you were already about to hire.</h1>
            <p className="type-lead mt-6 max-w-xl">
              A corporate lawyer, a CPA, a customs broker, a growth agency, a brand studio, a systems shop. We run all six
              in-house, for owners based in Pakistan.
            </p>
            <Link to="/contact" className="btn-primary mt-8">
              Book a scoping call <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </section>

        {/* The ledger */}
        <section className="section-x mt-14 md:mt-20">
          <div className="mx-auto max-w-6xl">
            <PracticeLedger rows={rows} />
          </div>
        </section>

        {/* Cross-practice bundles */}
        <section className="section-x mt-20 md:mt-28">
          <div className="mx-auto max-w-6xl">
            <SectionRule eyebrow="Cross-practice" heading="When the job crosses disciplines.">
              One engagement across several practices instead of three separate quotes.
            </SectionRule>
            <div className="hairline-grid mt-8 grid grid-cols-1 overflow-hidden rounded-2xl border border-border md:grid-cols-3">
              {BUNDLES.map((b) => (
                <Link key={b.slug} to={`/bundles/${b.slug}`} className="hairline-cell group p-6 md:p-7">
                  <h3 className="type-h3 group-hover:text-primary">{b.name}</h3>
                  <p className="mt-3 text-sm text-muted-foreground">{b.tagline}</p>
                  <p className="type-micro mt-5">from ${b.startingAt.toLocaleString()}</p>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* The atomic SKU catalog lives here now, not in the header nav. */}
        <section className="section-x mt-16">
          <div className="mx-auto max-w-6xl border-t border-border pt-8">
            <p className="text-sm text-muted-foreground">
              Know the exact line item you need?{" "}
              <Link to="/services" className="link-quiet">
                Browse the services catalog
              </Link>
            </p>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
};

export default SolutionsIndex;
