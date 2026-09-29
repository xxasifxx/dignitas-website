import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, Network } from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { useAnalytics } from "@/hooks/useAnalytics";
import { COMMITMENT_STEPS, INFRASTRUCTURE, NETWORK_ENTRANCES, NETWORK_WINDOWS, TRUST_MARKERS } from "@/data/network";
import heroFactoryImg from "@/assets/hero-factory-night.jpg";
import craftsmanImg from "@/assets/craftsman-hands.jpg";
import expoImg from "@/assets/expo-booth.jpg";

const fadeUp = {
  hidden: { opacity: 0, y: 18 },
  visible: (i: number) => ({ opacity: 1, y: 0, transition: { delay: i * 0.09, duration: 0.5 } }),
};

export default function Index() {
  const { trackEvent } = useAnalytics("/");
  const organizationLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Dignitas",
    url: "https://dignitas.pk/",
    description: "A Pakistani export consortium and trusted transaction network.",
    areaServed: ["Pakistan", "United States", "European Union", "United Kingdom"],
  };

  return (
    <div className="dark min-h-screen bg-background text-foreground">
      <Helmet>
        <title>Dignitas — Pakistan’s trusted commercial network</title>
        <meta name="description" content="Dignitas turns high-intent demand in low-trust markets into verified, recorded commitments—and makes Pakistani capability easier to buy worldwide." />
        <link rel="canonical" href="https://dignitas.pk/" />
        <meta property="og:site_name" content="Dignitas" />
        <meta property="og:title" content="Dignitas — Pakistan’s trusted commercial network" />
        <meta property="og:description" content="Shared trust, export infrastructure and transaction systems for a growing network of Pakistani markets." />
        <meta property="og:url" content="https://dignitas.pk/" />
        <script type="application/ld+json">{JSON.stringify(organizationLd)}</script>
      </Helmet>
      <SiteHeader />

      <main>
        <section className="section-x relative flex min-h-[720px] items-end overflow-hidden pb-16 pt-32 md:min-h-[760px] md:pb-24">
          <img src={heroFactoryImg} alt="Pakistani manufacturing floor" className="absolute inset-0 h-full w-full object-cover opacity-65" />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/55 to-background/10" />
          <div className="absolute inset-0 bg-gradient-to-r from-background/90 via-background/35 to-transparent" />
          <div className="relative mx-auto w-full max-w-6xl">
            <motion.p initial="hidden" animate="visible" variants={fadeUp} custom={0} className="eyebrow">Built in Pakistan · open to the world</motion.p>
            <motion.h1 initial="hidden" animate="visible" variants={fadeUp} custom={1} className="type-display mt-5 max-w-4xl md:max-w-5xl">
              Demand is everywhere. <span className="text-gold-gradient">Trust is the missing infrastructure.</span>
            </motion.h1>
            <motion.p initial="hidden" animate="visible" variants={fadeUp} custom={2} className="type-lead mt-6 max-w-2xl text-foreground/80">
              Dignitas turns high-intent searches into verified, recorded commitments—and makes Pakistani capability easier to buy worldwide.
            </motion.p>
            <motion.div initial="hidden" animate="visible" variants={fadeUp} custom={3} className="mt-9 flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:gap-7">
              <Link to="/find" onClick={() => trackEvent("hero_cta_click", { target: "find" })} className="btn-primary">Bring us a requirement <ArrowRight className="h-4 w-4" /></Link>
              <Link to="/how-it-works" className="link-quiet">See how commitment works <ArrowRight className="h-4 w-4" /></Link>
            </motion.div>
          </div>
        </section>

        <section className="section-x border-y border-border bg-card">
          <div className="mx-auto grid max-w-6xl md:grid-cols-3">
            {TRUST_MARKERS.map(({ icon: Icon, label }) => (
              <div key={label} className="flex items-center gap-3 border-b border-border py-5 last:border-b-0 md:border-b-0 md:border-r md:px-7 first:md:pl-0 last:md:border-r-0">
                <Icon className="h-4 w-4 text-primary" />
                <span className="type-micro text-foreground/80">{label}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="section-x section-y">
          <div className="mx-auto max-w-6xl grid gap-12 lg:grid-cols-[0.78fr_1.22fr]">
            <div>
              <p className="eyebrow">One commercial standard</p>
              <h2 className="type-h2 mt-4 max-w-md">From search to commitment, without blind trust.</h2>
              <p className="mt-5 max-w-md text-muted-foreground">The parties know who is responsible, what was verified, when the agreement binds and what happens if it fails.</p>
              <Link to="/how-it-works" className="link-quiet mt-7">Read the trust standard <ArrowRight className="h-4 w-4" /></Link>
            </div>
            <div>
              {COMMITMENT_STEPS.map((step) => (
                <article key={step.number} className="grid grid-cols-[4.5rem_1fr] gap-4 border-t border-border py-7 last:border-b">
                  <span className="ledger-number">{step.number}</span>
                  <div><h3 className="type-h3">{step.title}</h3><p className="mt-2 text-sm text-muted-foreground">{step.description}</p></div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section-x section-y border-y border-border bg-card">
          <div className="mx-auto max-w-6xl">
            <div className="grid gap-7 md:grid-cols-[0.7fr_1.3fr] md:items-end">
              <div><p className="eyebrow">Shared export infrastructure</p><Network className="mt-5 h-9 w-9 text-primary" /></div>
              <div><h2 className="type-h2 max-w-3xl">Six capabilities every market in the network can draw on.</h2><p className="type-lead mt-4 max-w-2xl">Not a menu of agency services. A reusable operating backbone from Pakistani supply to domestic and global demand.</p></div>
            </div>
            <div className="mt-12 grid hairline-grid md:grid-cols-2 lg:grid-cols-3">
              {INFRASTRUCTURE.map(({ number, title, description, href, icon: Icon }) => (
                <Link key={number} to={href} className="hairline-cell group min-h-[245px] p-7">
                  <div className="flex items-start justify-between"><span className="ledger-number">{number}</span><Icon className="h-5 w-5 text-primary" /></div>
                  <h3 className="type-h3 mt-8 group-hover:text-primary">{title}</h3>
                  <p className="mt-3 text-sm text-muted-foreground">{description}</p>
                </Link>
              ))}
            </div>
            <Link to="/infrastructure" className="link-quiet mt-8">See the shared backbone <ArrowRight className="h-4 w-4" /></Link>
          </div>
        </section>

        <section className="section-x section-y">
          <div className="mx-auto max-w-6xl">
            <p className="eyebrow">Enter Dignitas</p>
            <h2 className="type-h2 mt-4 max-w-3xl">One network. Different reasons to enter.</h2>
            <div className="mt-10 grid hairline-grid md:grid-cols-2">
              {NETWORK_ENTRANCES.map(({ number, title, description, action, href, icon: Icon }) => (
                <Link key={number} to={href} className="hairline-cell group p-7 md:p-9">
                  <div className="flex justify-between"><span className="ledger-number">{number}</span><Icon className="h-5 w-5 text-primary" /></div>
                  <h3 className="type-h3 mt-7 group-hover:text-primary">{title}</h3>
                  <p className="mt-3 max-w-md text-sm text-muted-foreground">{description}</p>
                  <span className="link-quiet mt-6">{action} <ArrowRight className="h-4 w-4" /></span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section className="border-y border-border">
          <div className="grid lg:grid-cols-2">
            <div className="relative min-h-[460px]"><img src={craftsmanImg} alt="A Pakistani maker at work" className="absolute inset-0 h-full w-full object-cover" /></div>
            <div className="section-x flex items-center bg-card py-16 lg:py-20"><div className="max-w-xl lg:pl-10"><p className="eyebrow">The economic thesis</p><h2 className="type-h2 mt-4">Pakistan does not lack capability. It lacks a trusted route to demand.</h2><p className="type-lead mt-5">Dignitas makes productive capacity discoverable, legible, verifiable, purchasable and exportable—then lets every completed transaction strengthen the next.</p><Link to="/pakistan" className="link-quiet mt-7">Why Pakistan <ArrowRight className="h-4 w-4" /></Link></div></div>
          </div>
        </section>

        <section className="section-x section-y">
          <div className="mx-auto max-w-6xl">
            <div className="grid gap-8 md:grid-cols-[0.7fr_1.3fr]"><p className="eyebrow">Network windows</p><div><h2 className="type-h2">The network grows through complete markets, not more service pages.</h2><p className="type-lead mt-4 max-w-2xl">Each vertical can own its domain, search surface, advertising, workflow and economics while sharing Dignitas trust.</p></div></div>
            <div className="mt-12 grid gap-px border border-border bg-border md:grid-cols-2">
              {NETWORK_WINDOWS.map(({ label, title, description, status, href, icon: Icon }, index) => (
                <Link key={title} to={href} className="group relative min-h-[330px] overflow-hidden bg-background p-7 md:p-9">
                  {index === 3 && <img src={expoImg} alt="Pakistani export exhibition" className="absolute inset-0 h-full w-full object-cover opacity-25" />}
                  <div className="relative flex h-full flex-col"><div className="flex items-center justify-between"><p className="type-micro text-primary">{label}</p><Icon className="h-5 w-5 text-primary" /></div><h3 className="type-h3 mt-auto pt-20 group-hover:text-primary">{title}</h3><p className="mt-3 max-w-md text-sm text-muted-foreground">{description}</p><p className="type-micro mt-6">{status}</p></div>
                </Link>
              ))}
            </div>
            <Link to="/network" className="btn-primary mt-10">Explore the network <ArrowRight className="h-4 w-4" /></Link>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}