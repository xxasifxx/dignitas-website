import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { useAnalytics } from "@/hooks/useAnalytics";
import { CLEARING_STEPS, INFRASTRUCTURE, NETWORK_SITES } from "@/data/network";
import heroFactoryImg from "@/assets/hero-factory-night.jpg";
import craftsmanImg from "@/assets/craftsman-hands.jpg";

const fadeUp = {
  hidden: { opacity: 0, y: 18 },
  visible: (i: number) => ({ opacity: 1, y: 0, transition: { delay: i * 0.09, duration: 0.5 } }),
};

const DESCRIPTION = "Dignitas is a founder-led multidisciplinary enterprise in formation. Agreed terms, verified delivery, and a record that lasts.";

export default function Index() {
  const { trackEvent } = useAnalytics("/");
  const organizationLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Dignitas",
    url: "https://dignitas.pk/",
    description: DESCRIPTION,
    sameAs: ["https://dignitas-events.com", "https://photo-studio.online"],
  };

  return (
    <div className="dark min-h-screen bg-background text-foreground">
      <Helmet>
        <title>Dignitas — A multidisciplinary enterprise in formation</title>
        <meta name="description" content={DESCRIPTION} />
        <link rel="canonical" href="https://dignitas.pk/" />
        <meta property="og:title" content="Dignitas — A multidisciplinary enterprise in formation" />
        <meta property="og:description" content={DESCRIPTION} />
        <meta property="og:url" content="https://dignitas.pk/" />
        <script type="application/ld+json">{JSON.stringify(organizationLd)}</script>
      </Helmet>
      <SiteHeader />

      <main>
        <section className="section-x relative flex min-h-[680px] items-end overflow-hidden pb-16 pt-32 md:pb-24">
          <img src={heroFactoryImg} alt="Pakistani manufacturing floor" className="absolute inset-0 h-full w-full object-cover opacity-60" />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/55 to-background/10" />
          <div className="absolute inset-0 bg-gradient-to-r from-background/90 via-background/35 to-transparent" />
          <div className="relative mx-auto w-full max-w-6xl">
            <motion.h1 initial="hidden" animate="visible" variants={fadeUp} custom={0} className="type-display max-w-4xl">
              A multidisciplinary <span className="text-gold-gradient">enterprise in formation.</span>
            </motion.h1>
            <motion.p initial="hidden" animate="visible" variants={fadeUp} custom={1} className="type-lead mt-6 max-w-2xl text-foreground/80">
              Agreed terms, verified delivery, and a record that lasts. For events at home and products sold abroad.
            </motion.p>
            <motion.div initial="hidden" animate="visible" variants={fadeUp} custom={2} className="mt-9 flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:gap-7">
              <Link to="/store" onClick={() => trackEvent("hero_cta_click", { target: "passports" })} className="btn-primary">Verify a product <ArrowRight className="h-4 w-4" /></Link>
              <a href="https://dignitas-events.com" target="_blank" rel="noopener" onClick={() => trackEvent("hero_cta_click", { target: "events" })} className="link-quiet">Book through Dignitas Events <ArrowUpRight className="h-4 w-4" /></a>
            </motion.div>
          </div>
        </section>

        <section className="section-x section-y">
          <div className="mx-auto max-w-6xl">
            <p className="eyebrow">Where Dignitas operates today</p>
            <div className="mt-10 grid hairline-grid md:grid-cols-3">
              {NETWORK_SITES.map((site) => {
                const body = (
                  <>
                    <p className="type-micro text-primary">{site.status}</p>
                    <h2 className="type-h3 mt-6 break-words group-hover:text-primary">{site.domain}</h2>
                    <p className="mt-2 text-sm text-foreground/80">{site.role}</p>
                    <p className="mt-3 text-sm text-muted-foreground">{site.description}</p>
                  </>
                );
                return site.external ? (
                  <a key={site.domain} href={site.href} target="_blank" rel="noopener" className="hairline-cell group p-7 md:p-9">{body}</a>
                ) : (
                  <Link key={site.domain} to={site.href} className="hairline-cell group p-7 md:p-9">{body}</Link>
                );
              })}
            </div>
          </div>
        </section>

        <section className="section-x section-y border-y border-border bg-card">
          <div className="mx-auto max-w-6xl">
            <p className="eyebrow">How a transaction clears</p>
            <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {CLEARING_STEPS.map((step) => (
                <div key={step.number} className="border-t border-border pt-6">
                  <span className="ledger-number">{step.number}</span>
                  <h3 className="type-h3 mt-4">{step.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{step.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="border-b border-border">
          <div className="grid lg:grid-cols-2">
            <div className="relative min-h-[420px]"><img src={craftsmanImg} alt="A Pakistani maker at work" className="absolute inset-0 h-full w-full object-cover" /></div>
            <div className="section-x flex items-center py-16 lg:py-20">
              <div className="max-w-xl lg:pl-10">
                <p className="eyebrow">Product passports</p>
                <h2 className="type-h2 mt-4">Scan the tag. See who made it and how.</h2>
                <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:gap-7">
                  <Link to="/store" className="link-quiet">See passported products <ArrowRight className="h-4 w-4" /></Link>
                  <Link to="/manufacturers/apply" className="link-quiet">Register your products <ArrowRight className="h-4 w-4" /></Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="section-x py-12">
          <div className="mx-auto max-w-6xl">
            <p className="eyebrow">Services every network site uses</p>
            <div className="mt-5 flex flex-wrap gap-x-7 gap-y-3 text-sm">
              {INFRASTRUCTURE.map((s) => (
                <Link key={s.href} to={s.href} className="text-foreground/75 hover:text-primary">{s.title}</Link>
              ))}
            </div>
          </div>
        </section>

        <section className="section-x border-t border-border py-16 md:py-20">
          <div className="mx-auto flex max-w-6xl flex-col gap-8 md:flex-row md:items-end md:justify-between">
            <h2 className="type-h2 max-w-2xl">Tell us what needs to be bought, made or delivered.</h2>
            <Link to="/find" className="btn-primary shrink-0">Bring us a requirement <ArrowRight className="h-4 w-4" /></Link>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
