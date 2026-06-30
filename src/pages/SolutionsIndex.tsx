import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { ArrowRight } from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { SOLUTIONS, SOLUTION_FAMILIES, type SolutionFamily } from "@/data/solutions";

const FAMILY_ORDER: SolutionFamily[] = ["legal-compliance", "owned-web", "marketplaces", "logistics"];

const SolutionsIndex = () => {
  const canonical = "https://dignitas.pk/solutions";

  return (
    <div className="dark min-h-screen bg-background text-foreground">
      <Helmet>
        <title>All Solutions — Cross-Border E-Commerce Infrastructure — Dignitas</title>
        <meta
          name="description"
          content="Sixteen productized solutions for Pakistani factories, brands, and foreign operators selling in the US, EU, and UK. Pick the one that matches today; scope on the call."
        />
        <link rel="canonical" href={canonical} />
        <meta property="og:title" content="All Solutions — Dignitas" />
        <meta property="og:description" content="Sixteen productized solutions. Pick the one that matches today." />
        <meta property="og:url" content={canonical} />
      </Helmet>
      <SiteHeader />

      <main className="pt-24 md:pt-28 pb-20">
        <section className="px-4 md:px-6 py-12 md:py-16 text-center border-b border-border/30">
          <div className="mx-auto max-w-3xl">
            <p className="mb-3 text-xs font-medium uppercase tracking-[0.25em] text-primary">Sixteen solutions, four families</p>
            <h1 className="font-serif text-4xl md:text-5xl font-bold mb-4">Pick the one that matches today.</h1>
            <p className="text-muted-foreground">
              Each solution is a productized engagement with its own scope, starting price, and consultation flow.
              Don't pick more than one — start where the pain is loudest.
            </p>
          </div>
        </section>

        {FAMILY_ORDER.map((famId) => {
          const family = SOLUTION_FAMILIES[famId];
          const items = SOLUTIONS.filter((s) => s.family === famId);
          return (
            <section key={famId} className="px-4 md:px-6 mt-14">
              <div className="mx-auto max-w-6xl">
                <div className="mb-6 border-l-2 border-primary pl-5">
                  <p className="text-[11px] uppercase tracking-[0.22em] text-primary mb-1">Family</p>
                  <h2 className="font-serif text-2xl md:text-3xl font-bold">{family.label}</h2>
                  <p className="text-sm text-muted-foreground mt-1 max-w-2xl">{family.blurb}</p>
                </div>
                <div className="grid gap-4 md:grid-cols-2">
                  {items.map((s) => (
                    <Link
                      key={s.slug}
                      to={`/solutions/${s.slug}`}
                      className="group flex flex-col rounded-xl border border-border/50 bg-card/40 p-6 hover:border-primary/40 hover:bg-card transition-all"
                    >
                      <div className="flex items-baseline justify-between gap-3 mb-1">
                        <h3 className="font-serif text-lg font-semibold leading-snug group-hover:text-primary transition-colors">
                          {s.shortLabel}
                        </h3>
                        <span className="text-xs text-muted-foreground whitespace-nowrap">from ${s.startingAt.toLocaleString()}</span>
                      </div>
                      <p className="text-sm text-muted-foreground flex-1">{s.tagline}</p>
                      <span className="mt-4 inline-flex items-center gap-1 text-xs font-medium text-primary">
                        See the solution <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            </section>
          );
        })}
      </main>
      <SiteFooter />
    </div>
  );
};

export default SolutionsIndex;
