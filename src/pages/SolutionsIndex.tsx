import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { ArrowRight } from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { PRACTICES } from "@/data/practices";
import { getDeliverablesForPractice } from "@/data/deliverables";
import { BUNDLES } from "@/data/bundles";
import { breadcrumbLd } from "@/lib/seo";


/**
 * The "meet the practices" directory. Six tiles, each a traditional firm
 * archetype (law, CPA, customs, growth, brand, systems). This replaces the
 * pre-pivot 16-SKU dump — individual deliverables now live as anchored
 * rows inside each practice page.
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
        <section className="px-4 md:px-6 py-14 md:py-20 text-center border-b border-border/30">
          <div className="mx-auto max-w-3xl">
            <p className="mb-3 text-xs font-medium uppercase tracking-[0.25em] text-primary">Six practices, one roof</p>
            <h1 className="font-serif text-4xl md:text-5xl font-bold mb-4">Hire the firm you were already about to hire.</h1>
            <p className="text-muted-foreground">
              Whether you'd normally call a corporate lawyer, a CPA, a customs broker, a growth agency, a brand studio,
              or a Shopify systems shop — we run all six practices in-house, staffed for Pakistan-based owners.
            </p>
          </div>
        </section>

        <section className="px-4 md:px-6 mt-14">
          <div className="mx-auto max-w-6xl grid gap-5 md:grid-cols-2">
            {PRACTICES.map((p) => {
              const items = getDeliverablesForPractice(p.slug).slice(0, 5);
              return (
                <Link
                  key={p.slug}
                  to={`/solutions/${p.slug}`}
                  className="group flex flex-col rounded-2xl border border-border/50 bg-card/40 p-7 hover:border-primary/40 hover:bg-card transition-all"
                >
                  <p className="text-[11px] uppercase tracking-[0.24em] text-primary mb-2">{p.firmArchetype}</p>
                  <h2 className="font-serif text-xl md:text-2xl font-semibold leading-snug group-hover:text-primary transition-colors">
                    {p.name}
                  </h2>
                  <p className="mt-2 text-sm text-muted-foreground">{p.tagline}</p>

                  <ul className="mt-5 space-y-1.5 text-sm text-foreground/80">
                    {items.map((d) => (
                      <li key={d.slug} className="flex items-start gap-2">
                        <span className="mt-2 h-1 w-1 rounded-full bg-primary/70 flex-shrink-0" />
                        <span>{d.name}</span>
                      </li>
                    ))}
                  </ul>

                  <span className="mt-6 inline-flex items-center gap-1 text-xs font-medium text-primary">
                    Enter the practice <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                  </span>
                </Link>
              );
            })}
          </div>
        </section>

        {/* Cross-practice bundles */}
        <section className="px-4 md:px-6 mt-20">
          <div className="mx-auto max-w-6xl">
            <div className="mb-6 border-l-2 border-primary pl-5">
              <p className="text-[11px] uppercase tracking-[0.22em] text-primary mb-1">Cross-practice</p>
              <h2 className="font-serif text-2xl md:text-3xl font-bold">Bundles that span multiple firms.</h2>
              <p className="text-sm text-muted-foreground mt-1 max-w-2xl">
                When the job crosses disciplines — EU compliance, US brand rebuild, factory-to-buyer pipeline — we run one
                engagement across practices instead of quoting three separately.
              </p>
            </div>
            <div className="grid gap-4 md:grid-cols-3">
              {BUNDLES.map((b) => (
                <Link
                  key={b.slug}
                  to={`/bundles/${b.slug}`}
                  className="group flex flex-col rounded-xl border border-border/50 bg-card/40 p-5 hover:border-primary/40 hover:bg-card transition-all"
                >
                  <h3 className="font-serif text-base font-semibold leading-snug group-hover:text-primary transition-colors">{b.name}</h3>
                  <p className="mt-2 text-xs text-muted-foreground flex-1">{b.tagline}</p>
                  <span className="mt-4 text-[11px] text-muted-foreground">from ${b.startingAt.toLocaleString()}</span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* The atomic SKU catalog lives here now, not in the header nav. */}
        <section className="px-4 md:px-6 mt-16">
          <div className="mx-auto max-w-6xl rounded-xl border border-border/50 bg-card/30 p-6 md:flex md:items-center md:justify-between gap-6">
            <div>
              <h2 className="font-serif text-lg font-semibold">Looking for one specific line item?</h2>
              <p className="mt-1 text-sm text-muted-foreground max-w-2xl">
                Every practice is assembled from atomic services with published prices. Browse the full catalog if you
                already know the deliverable you need.
              </p>
            </div>
            <Link
              to="/services"
              className="mt-4 md:mt-0 inline-flex flex-shrink-0 items-center justify-center rounded-md border border-border/60 px-5 py-2.5 text-sm font-medium hover:border-primary/40"
            >
              Services catalog
            </Link>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
};

export default SolutionsIndex;
