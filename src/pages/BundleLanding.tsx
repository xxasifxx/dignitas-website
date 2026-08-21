import { Link, useParams, Navigate } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import { ArrowRight, Check } from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { getBundle, getBundleDeliverables } from "@/data/bundles";
import { getPractice } from "@/data/practices";
import { breadcrumbLd } from "@/lib/seo";


/**
 * Thin landing page for a cross-practice bundle. Explains what's inside,
 * routes into the shared Scope Pruner where the buyer can uncheck what
 * they already have.
 */
const BundleLanding = () => {
  const { slug = "" } = useParams();
  const bundle = getBundle(slug);
  if (!bundle) return <Navigate to="/solutions" replace />;

  const deliverables = getBundleDeliverables(bundle);
  const canonical = `https://dignitas.pk/bundles/${bundle.slug}`;
  const offerLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: bundle.name,
    description: bundle.metaDescription,
    url: canonical,
    provider: { "@type": "Organization", name: "Dignitas", url: "https://dignitas.pk" },
    areaServed: "Worldwide",
    offers: {
      "@type": "Offer",
      priceCurrency: "USD",
      price: bundle.startingAt,
      url: `https://dignitas.pk/scope/${bundle.slug}`,
    },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: bundle.name,
      itemListElement: deliverables.map((d) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: d.name, description: d.blurb },
        priceCurrency: "USD",
        price: d.startingAt,
      })),
    },
  };
  const crumbsLd = breadcrumbLd([
    { name: "Home", path: "/" },
    { name: "Practices", path: "/solutions" },
    { name: bundle.name, path: `/bundles/${bundle.slug}` },
  ]);

  return (
    <div className="dark min-h-screen bg-background text-foreground">
      <Helmet>
        <title>{bundle.metaTitle}</title>
        <meta name="description" content={bundle.metaDescription} />
        <link rel="canonical" href={canonical} />
        <meta property="og:title" content={bundle.metaTitle} />
        <meta property="og:description" content={bundle.metaDescription} />
        <meta property="og:url" content={canonical} />
        <meta property="og:type" content="website" />
        <meta property="og:site_name" content="Dignitas" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={bundle.metaTitle} />
        <meta name="twitter:description" content={bundle.metaDescription} />
        <script type="application/ld+json">{JSON.stringify(offerLd)}</script>
        <script type="application/ld+json">{JSON.stringify(crumbsLd)}</script>
      </Helmet>

      <SiteHeader />

      <main className="pt-24 md:pt-28">
        <section className="px-4 md:px-6 py-14 md:py-20 border-b border-border/30">
          <div className="mx-auto max-w-4xl">
            <Link to="/solutions" className="text-xs uppercase tracking-[0.18em] text-muted-foreground hover:text-primary">
              ← All practices
            </Link>
            <p className="mt-4 text-xs font-medium uppercase tracking-[0.25em] text-primary">{bundle.hero.eyebrow}</p>
            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="font-serif text-4xl md:text-6xl font-bold leading-[1.05] mt-3"
            >
              {bundle.hero.h1}
            </motion.h1>
            <p className="mt-5 text-base md:text-lg text-muted-foreground max-w-2xl">{bundle.hero.sub}</p>
            <div className="mt-7 flex flex-col sm:flex-row gap-3">
              <Link
                to={`/scope/${bundle.slug}`}
                className="inline-flex items-center justify-center gap-2 rounded-md bg-gold-gradient px-6 py-3 text-sm font-medium text-primary-foreground hover:opacity-90"
              >
                Scope this bundle <ArrowRight className="h-4 w-4" />
              </Link>
              <span className="inline-flex items-center text-sm text-muted-foreground">
                Starts at ${bundle.startingAt.toLocaleString()}
              </span>
            </div>
          </div>
        </section>

        {/* What's inside */}
        <section className="px-4 md:px-6 py-16 md:py-20">
          <div className="mx-auto max-w-4xl">
            <p className="text-xs font-medium uppercase tracking-[0.25em] text-primary mb-3">What's inside</p>
            <h2 className="font-serif text-2xl md:text-3xl font-bold mb-8">Deliverables across {new Set(deliverables.map((d) => d.practiceSlug)).size} practices.</h2>
            <ul className="divide-y divide-border/30 border-y border-border/30">
              {deliverables.map((d) => {
                const practice = getPractice(d.practiceSlug);
                return (
                  <li key={d.slug} className="py-5">
                    <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-3">
                      <div className="flex-1 min-w-0">
                        <p className="text-[11px] uppercase tracking-[0.22em] text-muted-foreground">{practice?.name}</p>
                        <h3 className="font-serif text-lg font-semibold mt-0.5">{d.name}</h3>
                        <p className="mt-1 text-sm text-muted-foreground">{d.blurb}</p>
                      </div>
                      <Link
                        to={`/solutions/${d.practiceSlug}#${d.slug}`}
                        className="inline-flex items-center gap-1 text-xs font-medium text-primary hover:underline underline-offset-4 whitespace-nowrap"
                      >
                        In-practice detail <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        </section>

        {/* Outcomes */}
        <section className="px-4 md:px-6 py-14 md:py-16 border-y border-border/30 bg-card/30">
          <div className="mx-auto max-w-3xl">
            <p className="text-xs font-medium uppercase tracking-[0.25em] text-primary mb-3">Outcomes</p>
            <h2 className="font-serif text-2xl md:text-3xl font-bold mb-6">After we ship the bundle.</h2>
            <ul className="space-y-3">
              {bundle.outcomes.map((o) => (
                <li key={o} className="flex items-start gap-3 text-sm text-foreground/90">
                  <Check className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                  <span>{o}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="px-4 md:px-6 py-16 md:py-24 pb-28 md:pb-24 text-center">
          <div className="mx-auto max-w-2xl">
            <h2 className="font-serif text-3xl md:text-4xl font-bold mb-4">Ready to scope it?</h2>
            <p className="text-muted-foreground mb-8">
              Three-step pruner: confirm outcomes, tell us what you already have, get an honest starting-at.
            </p>
            <Link
              to={`/scope/${bundle.slug}`}
              className="inline-flex items-center gap-2 rounded-md bg-gold-gradient px-7 py-3 text-sm font-medium text-primary-foreground hover:opacity-90"
            >
              Get a price <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </section>
      </main>

      {/* Sticky mobile CTA */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-border/50 bg-background/95 backdrop-blur px-4 py-3 md:hidden">
        <div className="flex items-center gap-3">
          <Link
            to="/contact"
            className="flex-1 inline-flex items-center justify-center rounded-md border border-border/60 px-3 py-2.5 text-xs font-medium"
          >
            Book a call
          </Link>
          <Link
            to={`/scope/${bundle.slug}`}
            className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-md bg-gold-gradient px-3 py-2.5 text-xs font-medium text-primary-foreground"
          >
            Get a price <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
      <SiteFooter />

    </div>
  );
};

export default BundleLanding;