import { Link, useParams, Navigate } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import { ArrowRight, Check, AlertTriangle, Sparkles } from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { getSolution, SOLUTION_FAMILIES } from "@/data/solutions";

const fmt = (n: number) => `$${n.toLocaleString()}`;

const SolutionLanding = () => {
  const { slug = "" } = useParams();
  const sol = getSolution(slug);
  if (!sol) return <Navigate to="/solutions" replace />;

  const family = SOLUTION_FAMILIES[sol.family];
  const canonical = `https://dignitas.pk/solutions/${sol.slug}`;
  const serviceLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: sol.shortLabel,
    description: sol.metaDescription,
    provider: { "@type": "Organization", name: "Just In Time Tech Services" },
    areaServed: "Worldwide",
    url: canonical,
    offers: { "@type": "Offer", priceCurrency: "USD", price: sol.startingAt, priceSpecification: { "@type": "PriceSpecification", priceCurrency: "USD", price: sol.startingAt, valueAddedTaxIncluded: false }, description: `Starts at ${fmt(sol.startingAt)}` },
  };
  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: sol.faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };

  return (
    <div className="dark min-h-screen bg-background text-foreground">
      <Helmet>
        <title>{sol.metaTitle}</title>
        <meta name="description" content={sol.metaDescription} />
        <link rel="canonical" href={canonical} />
        <meta property="og:title" content={sol.metaTitle} />
        <meta property="og:description" content={sol.metaDescription} />
        <meta property="og:url" content={canonical} />
        <meta property="og:type" content="website" />
        <script type="application/ld+json">{JSON.stringify(serviceLd)}</script>
        <script type="application/ld+json">{JSON.stringify(faqLd)}</script>
      </Helmet>
      <SiteHeader />

      <main className="pt-24 md:pt-28">
        {/* Hero */}
        <section className="px-4 md:px-6 py-14 md:py-20 border-b border-border/30">
          <div className="mx-auto max-w-4xl">
            <Link to="/solutions" className="text-xs uppercase tracking-[0.18em] text-muted-foreground hover:text-primary">
              ← {family.label}
            </Link>
            <p className="mt-4 text-xs font-medium uppercase tracking-[0.25em] text-primary">{sol.heroEyebrow}</p>
            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="font-serif text-4xl md:text-6xl font-bold leading-[1.05] mt-3"
            >
              {sol.heroH1}
            </motion.h1>
            <p className="mt-5 text-base md:text-lg text-muted-foreground max-w-2xl">{sol.heroSub}</p>
            <div className="mt-7 flex flex-col sm:flex-row gap-3">
              <Link
                to={`/scope/${sol.slug}`}
                className="inline-flex items-center justify-center gap-2 rounded-md bg-gold-gradient px-6 py-3 text-sm font-medium text-primary-foreground hover:opacity-90"
              >
                Scope your build <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/solutions"
                className="inline-flex items-center justify-center gap-2 rounded-md border border-border/50 px-6 py-3 text-sm font-medium hover:border-primary/40"
              >
                See all 16 solutions
              </Link>
            </div>
          </div>
        </section>

        {/* Symptom + failure modes */}
        <section className="px-4 md:px-6 py-16 md:py-20 bg-card/40 border-b border-border/30">
          <div className="mx-auto max-w-4xl">
            <p className="text-xs font-medium uppercase tracking-[0.25em] text-primary mb-2">The symptom</p>
            <p className="font-serif text-2xl md:text-3xl font-semibold leading-snug mb-10">{sol.symptom}</p>
            <p className="text-xs font-medium uppercase tracking-[0.25em] text-primary mb-3">What goes wrong without us</p>
            <ul className="space-y-3">
              {sol.failureModes.map((f) => (
                <li key={f} className="flex items-start gap-3 text-sm md:text-base text-foreground/90">
                  <AlertTriangle className="h-5 w-5 text-amber-300/90 flex-shrink-0 mt-0.5" />
                  <span>{f}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Outcomes + what we do */}
        <section className="px-4 md:px-6 py-16 md:py-20">
          <div className="mx-auto max-w-4xl grid md:grid-cols-2 gap-10 md:gap-14">
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.25em] text-primary mb-3">Outcomes</p>
              <h2 className="font-serif text-2xl md:text-3xl font-bold mb-5">After we ship.</h2>
              <ul className="space-y-3">
                {sol.outcomes.map((o) => (
                  <li key={o} className="flex items-start gap-3 text-sm text-foreground/90">
                    <Check className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                    <span>{o}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.25em] text-primary mb-3">What we actually do</p>
              <h2 className="font-serif text-2xl md:text-3xl font-bold mb-5">The deliverables.</h2>
              <ul className="space-y-3">
                {sol.whatWeDo.map((w) => (
                  <li key={w} className="flex items-start gap-3 text-sm text-foreground/90">
                    <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-primary flex-shrink-0" />
                    <span>{w}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Upsell tantalizer */}
        <section className="px-4 md:px-6 py-12 border-y border-border/30 bg-card/30">
          <div className="mx-auto max-w-4xl flex flex-col md:flex-row items-start md:items-center gap-4 md:gap-8">
            <Sparkles className="h-7 w-7 text-primary flex-shrink-0" />
            <div className="flex-1">
              <p className="text-xs uppercase tracking-[0.22em] text-primary mb-1">Often pairs with</p>
              <p className="font-serif text-lg md:text-xl">
                <span className="font-semibold">{sol.upsell.name}.</span>{" "}
                <span className="text-muted-foreground">{sol.upsell.blurb}</span>
              </p>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="px-4 md:px-6 py-16 md:py-20">
          <div className="mx-auto max-w-3xl">
            <p className="text-xs font-medium uppercase tracking-[0.25em] text-primary mb-3">Questions we get</p>
            <h2 className="font-serif text-2xl md:text-3xl font-bold mb-8">FAQ</h2>
            <dl className="space-y-6">
              {sol.faqs.map((f) => (
                <div key={f.q} className="border-l-2 border-primary/40 pl-5">
                  <dt className="font-medium text-foreground">{f.q}</dt>
                  <dd className="mt-2 text-sm text-muted-foreground">{f.a}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* CTA */}
        <section className="px-4 md:px-6 py-16 md:py-24 border-t border-border/30 text-center">
          <div className="mx-auto max-w-2xl">
            <h2 className="font-serif text-3xl md:text-4xl font-bold mb-4">Ready to scope it?</h2>
            <p className="text-muted-foreground mb-8">
              Three short steps. You'll see the third-party costs, our starting-at fee, and a calendar slot.
            </p>
            <Link
              to={`/scope/${sol.slug}`}
              className="inline-flex items-center gap-2 rounded-md bg-gold-gradient px-7 py-3 text-sm font-medium text-primary-foreground hover:opacity-90"
            >
              Scope your build <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
};

export default SolutionLanding;
