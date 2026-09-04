import { Link, useParams, Navigate } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import { ArrowRight, AlertTriangle, Check, Sparkles } from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { getPractice } from "@/data/practices";
import { getDeliverablesForPractice } from "@/data/deliverables";
import { getBundle } from "@/data/bundles";
import { LEGACY_SOLUTION_REDIRECTS } from "@/data/legacyRedirects";
import { PRACTICE_WALKAWAY, SUBPRACTICE_INTRO } from "@/data/practiceOutcomes";
import { breadcrumbLd } from "@/lib/seo";
import { SplitPanel, PanelFact } from "@/components/ledger/SplitPanel";



/**
 * Long-form practice landing page. Structured the way canonical firms
 * (Harbor Compliance, Flexport SME, CTC) present a service line:
 * hero → symptoms → menu (grouped by sub-practice) → bundles that route
 * here → differentiators → reference firms → FAQ → CTA.
 */
const PracticeLanding = () => {
  const { slug = "" } = useParams();

  // If someone hits an old solution slug, forward them.
  const legacy = LEGACY_SOLUTION_REDIRECTS[slug];
  if (legacy) return <Navigate to={legacy} replace />;

  const practice = getPractice(slug);
  if (!practice) return <Navigate to="/solutions" replace />;

  const deliverables = getDeliverablesForPractice(practice.slug);
  const bundles = (practice.bundleSlugs ?? []).map(getBundle).filter((b): b is NonNullable<typeof b> => !!b);

  const canonical = `https://dignitas.pk/solutions/${practice.slug}`;
  const serviceLd = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: `Dignitas — ${practice.name}`,
    description: practice.metaDescription,
    url: canonical,
    areaServed: "Worldwide",
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: practice.name,
      itemListElement: deliverables.map((d) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: d.name, description: d.blurb },
        priceCurrency: "USD",
        price: d.startingAt,
      })),
    },
  };
  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: practice.faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
  const crumbsLd = breadcrumbLd([
    { name: "Home", path: "/" },
    { name: "Practices", path: "/solutions" },
    { name: practice.name, path: `/solutions/${practice.slug}` },
  ]);

  const walkAway = PRACTICE_WALKAWAY[practice.slug] ?? [];
  const subGroups = practice.subPractices ?? [{ id: "", label: "" }];

  return (
    <div className="dark min-h-screen bg-background text-foreground">
      <Helmet>
        <title>{practice.metaTitle}</title>
        <meta name="description" content={practice.metaDescription} />
        <link rel="canonical" href={canonical} />
        <meta property="og:title" content={practice.metaTitle} />
        <meta property="og:description" content={practice.metaDescription} />
        <meta property="og:url" content={canonical} />
        <meta property="og:type" content="website" />
        <meta property="og:site_name" content="Dignitas" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={practice.metaTitle} />
        <meta name="twitter:description" content={practice.metaDescription} />
        <script type="application/ld+json">{JSON.stringify(serviceLd)}</script>
        <script type="application/ld+json">{JSON.stringify(faqLd)}</script>
        <script type="application/ld+json">{JSON.stringify(crumbsLd)}</script>
      </Helmet>

      <SiteHeader />

      <main className="pt-24 md:pt-28">
        {/* Hero */}
        <section className="section-x border-b border-border py-14 md:py-20">
          <div className="mx-auto max-w-6xl">
            <Link to="/solutions" className="type-micro hover:text-primary">
              ← All practices
            </Link>
            <p className="eyebrow mt-6">{practice.hero.eyebrow}</p>
            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="type-display mt-4 max-w-3xl"
            >
              {practice.hero.h1}
            </motion.h1>
            <p className="type-lead mt-6 max-w-xl">{practice.hero.sub}</p>
            <div className="mt-9 flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:gap-7">
              <a href="#menu" className="btn-primary">
                See what you get <ArrowRight className="h-4 w-4" />
              </a>
              <Link to="/contact" className="link-quiet">
                Book a scoping call <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </section>


        {/* Symptoms */}
        <section className="px-4 md:px-6 py-14 md:py-16 bg-card/40 border-b border-border/30">
          <div className="mx-auto max-w-4xl">
            <p className="text-xs font-medium uppercase tracking-[0.25em] text-primary mb-4">When you need {practice.firmArchetype}</p>
            <ul className="space-y-3">
              {practice.symptoms.map((s) => (
                <li key={s} className="flex items-start gap-3 text-sm md:text-base text-foreground/90">
                  <AlertTriangle className="h-5 w-5 text-amber-300/90 flex-shrink-0 mt-0.5" />
                  <span>{s}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* What you walk away with — outcomes in the client's language */}
        {walkAway.length > 0 && (
          <section className="px-4 md:px-6 py-16 md:py-20 border-b border-border/30">
            <div className="mx-auto max-w-5xl">
              <p className="text-xs font-medium uppercase tracking-[0.25em] text-primary mb-3">End to end</p>
              <h2 className="font-serif text-2xl md:text-3xl font-bold mb-3">What you walk away with.</h2>
              <p className="text-sm text-muted-foreground max-w-2xl mb-8">
                Not a list of filings — the things you can do once this practice has finished its work.
              </p>
              <div className="grid gap-4 sm:grid-cols-2">
                {walkAway.map((w) => (
                  <div key={w.title} className="rounded-xl border border-border/50 bg-card/40 p-5">
                    <div className="flex items-start gap-3">
                      <Check className="mt-0.5 h-5 w-5 flex-shrink-0 text-primary" />
                      <div>
                        <p className="font-serif text-base font-semibold">{w.title}</p>
                        <p className="mt-1.5 text-sm text-muted-foreground">{w.detail}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Service menu — sticky summary panel + scrolling detail */}
        <section id="menu" className="section-x scroll-mt-20 py-16 md:py-20">
          <SplitPanel
            panel={
              <>
                <p className="eyebrow">{practice.firmArchetype}</p>
                <h2 className="type-h3 mt-2">{practice.name}</h2>
                <p className="mt-3 text-sm text-muted-foreground">{practice.tagline}</p>
                <div className="mt-6">
                  <PanelFact label="Who it's for">Pakistan-based factories and brands selling in the US, EU and UK.</PanelFact>
                  <PanelFact label="Price from">
                    {deliverables.length
                      ? `$${Math.min(...deliverables.map((d) => d.startingAt)).toLocaleString()}`
                      : "On scoping"}
                  </PanelFact>
                  <PanelFact label="Lines available">{deliverables.length} priced deliverables</PanelFact>
                </div>
                <Link to="/contact" className="btn-primary mt-6 w-full">
                  Book a scoping call
                </Link>
              </>
            }
          >
            <p className="eyebrow">Service menu</p>
            <h2 className="type-h2 mt-3">Pick the piece you need today.</h2>
            <p className="type-lead mt-4 max-w-xl">
              Every line is priced and can be bought on its own. Third-party filing costs are itemised separately.
            </p>

            {subGroups.map((group) => {
              const rows = group.id
                ? deliverables.filter((d) => d.subPractice === group.label)
                : deliverables;
              if (rows.length === 0) return null;
              const intro = SUBPRACTICE_INTRO[`${practice.slug}:${group.label}`];
              return (
                <div key={group.id || "all"} className="mt-12">
                  {group.label && (
                    <div className="mb-4 border-b border-border pb-3">
                      <p className="eyebrow">{group.label}</p>
                      {intro && <p className="mt-2 text-sm text-muted-foreground">{intro}</p>}
                    </div>
                  )}
                  <ul className="hairline-grid grid grid-cols-1 overflow-hidden rounded-2xl border border-border">
                    {rows.map((d) => (
                      <li key={d.slug} id={d.slug} className="hairline-cell scroll-mt-24 p-5 md:p-6">
                        <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
                          <div className="min-w-0 flex-1">
                            <h3 className="type-h3">{d.name}</h3>
                            <p className="mt-2 text-sm text-muted-foreground">{d.blurb}</p>
                            <details className="group mt-3">
                              <summary className="cursor-pointer list-none text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground hover:text-primary">
                                What's included
                              </summary>
                              <ul className="mt-3 space-y-1.5">
                                {d.outcomes.map((o) => (
                                  <li key={o} className="flex items-start gap-2 text-sm text-foreground/85">
                                    <Check className="mt-0.5 h-3.5 w-3.5 flex-shrink-0 text-primary" />
                                    <span>{o}</span>
                                  </li>
                                ))}
                              </ul>
                            </details>
                          </div>
                          <div className="flex items-center justify-between gap-4 md:w-36 md:flex-col md:items-end md:justify-start md:text-right">
                            <span className="type-micro whitespace-nowrap">
                              from ${d.startingAt.toLocaleString()}
                            </span>
                            <Link to={`/scope/${d.slug}`} className="link-quiet whitespace-nowrap">
                              Get a price <ArrowRight className="h-3.5 w-3.5" />
                            </Link>
                          </div>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </SplitPanel>
        </section>



        {/* Bundles routing here */}
        {bundles.length > 0 && (
          <section className="px-4 md:px-6 py-12 border-y border-border/30 bg-card/30">
            <div className="mx-auto max-w-4xl">
              <div className="flex items-center gap-3 mb-5">
                <Sparkles className="h-5 w-5 text-primary" />
                <p className="text-xs uppercase tracking-[0.22em] text-primary">Often bundled with other practices</p>
              </div>
              <div className="grid gap-3 md:grid-cols-2">
                {bundles.map((b) => (
                  <Link
                    key={b.slug}
                    to={`/bundles/${b.slug}`}
                    className="group rounded-lg border border-border/50 bg-card/40 p-4 hover:border-primary/40 transition-colors"
                  >
                    <p className="font-serif text-base font-semibold group-hover:text-primary transition-colors">{b.name}</p>
                    <p className="mt-1 text-xs text-muted-foreground">{b.tagline}</p>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Differentiators + reference firms */}
        <section className="px-4 md:px-6 py-16 md:py-20">
          <div className="mx-auto max-w-4xl grid md:grid-cols-2 gap-10 md:gap-14">
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.25em] text-primary mb-3">Why us vs {practice.firmArchetype}</p>
              <h2 className="font-serif text-2xl md:text-3xl font-bold mb-5">Same discipline. Different economics.</h2>
              <ul className="space-y-3">
                {practice.differentiators.map((d) => (
                  <li key={d} className="flex items-start gap-3 text-sm text-foreground/90">
                    <Check className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                    <span>{d}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.25em] text-primary mb-3">If you're evaluating us against…</p>
              <h2 className="font-serif text-2xl md:text-3xl font-bold mb-5">The competitive set.</h2>
              <ul className="space-y-2 text-sm text-foreground/85">
                {practice.referenceFirms.map((r) => (
                  <li key={r} className="border-l-2 border-primary/40 pl-4 py-0.5">{r}</li>
                ))}
              </ul>
              <p className="mt-4 text-xs text-muted-foreground">
                We're in the same category. If you're already spending with one of these firms, you'll recognize what we hand back.
              </p>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="px-4 md:px-6 py-14 md:py-16 border-t border-border/30 bg-card/30">
          <div className="mx-auto max-w-3xl">
            <p className="text-xs font-medium uppercase tracking-[0.25em] text-primary mb-3">Questions we get</p>
            <h2 className="font-serif text-2xl md:text-3xl font-bold mb-8">FAQ</h2>
            <dl className="space-y-6">
              {practice.faqs.map((f) => (
                <div key={f.q} className="border-l-2 border-primary/40 pl-5">
                  <dt className="font-medium text-foreground">{f.q}</dt>
                  <dd className="mt-2 text-sm text-muted-foreground">{f.a}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* CTA */}
        <section className="px-4 md:px-6 py-16 md:py-24 pb-28 md:pb-24 text-center">
          <div className="mx-auto max-w-2xl">
            <h2 className="font-serif text-3xl md:text-4xl font-bold mb-4">Book a scoping call.</h2>
            <p className="text-muted-foreground mb-8">
              Pick the deliverable that matches today and we'll price the specific work on a 30-minute call.
            </p>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-md bg-gold-gradient px-7 py-3 text-sm font-medium text-primary-foreground hover:opacity-90"
            >
              Talk to us <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </section>
      </main>

      {/* Sticky mobile CTA — the ask stays reachable while they read the menu */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-border/50 bg-background/95 backdrop-blur px-4 py-3 md:hidden">
        <div className="flex items-center gap-3">
          <a
            href="#menu"
            className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-md border border-border/60 px-3 py-2.5 text-xs font-medium"
          >
            Service menu
          </a>
          <Link
            to="/contact"
            className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-md bg-gold-gradient px-3 py-2.5 text-xs font-medium text-primary-foreground"
          >
            Book a call <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
      <SiteFooter />

    </div>
  );
};

export default PracticeLanding;