import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, ShieldCheck, Sparkles, Smartphone, Compass } from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { BUNDLES, type BundleRail } from "@/data/catalog";
import { useDocumentTitle } from "@/hooks/useDocumentTitle";
import heroFactoryImg from "@/assets/hero-factory-night.jpg";
import craftsmanImg from "@/assets/craftsman-hands.jpg";

const RAIL_CARDS: { id: BundleRail; label: string; leadSlug: string; blurb: string }[] = [
  {
    id: "foundation",
    label: "Foundation",
    leadSlug: "trust-foundation",
    blurb: "Look legitimate to international buyers — Google, WhatsApp, .com inbox, factory site, NFC cards.",
  },
  {
    id: "sovereign",
    label: "Sovereign",
    leadSlug: "lean-brand-tester",
    blurb: "Own your US brand. Clean Hands LLC + Shopify + listings. 0% equity, every login transferred to you.",
  },
  {
    id: "fast-track",
    label: "Fast-Track & Growth",
    leadSlug: "dignitas-fast-track",
    blurb: "Ship now under Dignitas™, or turn on the ads, content, and Amazon engines that move you up the rankings.",
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.5, ease: "easeOut" as const },
  }),
};

const Index = () => {
  useDocumentTitle("Just In Time Tech Services — Sialkot to Global E-Commerce");
  return (
    <div className="dark min-h-screen bg-background text-foreground">
      <SiteHeader />

      {/* Hero */}
      <section className="relative pt-28 md:pt-36 pb-20 md:pb-28 px-4 md:px-6 text-center overflow-hidden">
        <img
          src={heroFactoryImg}
          alt=""
          width={1536}
          height={1024}
          className="absolute inset-0 h-full w-full object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/60 via-background/80 to-background pointer-events-none" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,hsl(var(--primary)/0.18),transparent_60%)] pointer-events-none" />
        <div className="relative mx-auto max-w-4xl">
          <motion.p initial="hidden" animate="visible" variants={fadeUp} custom={0} className="mb-4 text-xs font-medium uppercase tracking-[0.3em] text-primary">
            Just In Time Tech Services &middot; Sialkot to Global
          </motion.p>
          <motion.h1 initial="hidden" animate="visible" variants={fadeUp} custom={1} className="font-serif text-4xl md:text-6xl lg:text-7xl font-bold leading-[1.05] mb-6">
            We engineer the e-commerce pipeline for <span className="text-gold-gradient">Sialkot's manufacturers</span>.
          </motion.h1>
          <motion.p initial="hidden" animate="visible" variants={fadeUp} custom={2} className="mx-auto max-w-2xl text-base md:text-lg text-muted-foreground mb-8">
            Infrastructure-as-a-Service for export-oriented factories. <span className="text-foreground font-medium">0% equity. Flat fees. 100% brand sovereignty.</span>
          </motion.p>
          <motion.div initial="hidden" animate="visible" variants={fadeUp} custom={3} className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link to="/find-your-fit" className="inline-flex items-center justify-center gap-2 rounded-md bg-gold-gradient px-6 py-3 text-sm font-medium text-primary-foreground hover:opacity-90">
              Find your fit <ArrowRight className="h-4 w-4" />
            </Link>
            <Link to="/bundles" className="inline-flex items-center justify-center gap-2 rounded-md border border-border/50 px-6 py-3 text-sm font-medium hover:border-primary/40">
              Or browse all bundles
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Macro hook */}
      <section className="border-y border-border/30 bg-card/40">
        <div className="mx-auto max-w-5xl px-4 md:px-6 py-8 md:py-10 flex flex-col md:flex-row items-start md:items-center gap-4 md:gap-8">
          <ShieldCheck className="h-8 w-8 text-primary flex-shrink-0" />
          <div className="flex-1">
            <p className="text-sm md:text-base text-foreground/90">
              <span className="font-semibold">The macroeconomic moment:</span> the State Bank of Pakistan has abolished mandatory E-Forms for B2C consignments under $5,000.
              Registered couriers file your Goods Declaration directly via WeBOC. We build the rails so you can ship direct.
            </p>
          </div>
        </div>
      </section>

      {/* Rails */}
      <section className="py-20 md:py-28 px-4 md:px-6">
        <div className="mx-auto max-w-6xl">
          <div className="text-center mb-12">
            <p className="text-xs font-medium uppercase tracking-[0.25em] text-primary mb-2">Three flat-rate ways in</p>
            <h2 className="font-serif text-3xl md:text-4xl font-bold">Pick the rail that matches your situation.</h2>
            <p className="mt-3 text-sm text-muted-foreground max-w-2xl mx-auto">
              Each rail is a family of flat-priced bundles built from our atomic service catalog. Land here from an ad, or assemble a custom stack with the wizard.
            </p>
          </div>
          <div className="grid gap-5 md:grid-cols-3">
            {RAIL_CARDS.map((rail, i) => {
              const lead = BUNDLES.find((b) => b.slug === rail.leadSlug);
              return (
                <motion.div key={rail.id} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={i}>
                  <Link
                    to={`/bundles#${rail.id}`}
                    className="group flex flex-col h-full rounded-xl border border-border/50 bg-card/50 p-7 hover:border-primary/40 hover:bg-card transition-all hover:shadow-[0_0_40px_-12px_hsl(var(--primary)/0.25)]"
                  >
                    <div className="flex items-center gap-2 mb-4">
                      <span className="rounded-full bg-primary/10 px-2.5 py-0.5 text-[10px] uppercase tracking-wider font-medium text-primary">
                        Rail {i + 1}
                      </span>
                    </div>
                    <h3 className="font-serif text-2xl font-semibold mb-2">{rail.label}</h3>
                    <p className="text-sm text-muted-foreground mb-5 flex-1">{rail.blurb}</p>
                    {lead && (
                      <p className="text-xs uppercase tracking-wider text-muted-foreground/70 mb-2">
                        Lead bundle · <span className="text-foreground/85">{lead.name}</span> · ${lead.investment.toLocaleString()}
                      </p>
                    )}
                    <span className="inline-flex items-center gap-1 text-sm font-medium text-primary">
                      See the bundles <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </span>
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Quiz nudge */}
      <section className="relative py-16 md:py-20 px-4 md:px-6 border-t border-border/30 overflow-hidden">
        <img
          src={craftsmanImg}
          alt=""
          loading="lazy"
          width={1536}
          height={1024}
          className="absolute inset-0 h-full w-full object-cover opacity-15"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/90 via-background/85 to-background/90" />
        <div className="relative mx-auto max-w-3xl text-center">
          <Compass className="h-8 w-8 text-primary mx-auto mb-4" />
          <h2 className="font-serif text-3xl md:text-4xl font-bold mb-3">Not sure which route fits?</h2>
          <p className="text-muted-foreground mb-6 max-w-xl mx-auto">
            Four short steps — foundation, US go-to-market, add-ons, anything else. We assemble the right stack.
          </p>
          <Link to="/find-your-fit" className="inline-flex items-center gap-2 rounded-md bg-gold-gradient px-6 py-3 text-sm font-medium text-primary-foreground hover:opacity-90">
            Find your fit <ArrowRight className="h-4 w-4" />
          </Link>
          <p className="mt-4 text-xs text-muted-foreground">
            Or <Link to="/bundles" className="text-primary hover:underline">compare all bundles</Link>.
          </p>
        </div>
      </section>

      {/* Proof: Dignitas + DPP */}
      <section className="py-20 md:py-24 px-4 md:px-6">
        <div className="mx-auto max-w-5xl">
          <div className="text-center mb-12">
            <p className="text-xs font-medium uppercase tracking-[0.25em] text-primary mb-2">Proof of pipeline</p>
            <h2 className="font-serif text-3xl md:text-4xl font-bold mb-3">See what the rails actually produce.</h2>
          </div>
          <div className="grid gap-5 md:grid-cols-3">
            <Link to="/store" className="group rounded-xl border border-border/50 bg-card/50 p-6 hover:border-primary/40 transition-colors">
              <Sparkles className="h-6 w-6 text-primary mb-3" />
              <h3 className="font-serif text-lg font-semibold mb-1">Dignitas showcase</h3>
              <p className="text-sm text-muted-foreground">Our curated catalog of NFC-authenticated, EU-DPP-ready products.</p>
            </Link>
            <Link to="/template/chair-959-r" className="group rounded-xl border border-border/50 bg-card/50 p-6 hover:border-primary/40 transition-colors">
              <Smartphone className="h-6 w-6 text-primary mb-3" />
              <h3 className="font-serif text-lg font-semibold mb-1">Example DPP</h3>
              <p className="text-sm text-muted-foreground">A live Digital Product Passport &mdash; the page a buyer sees when they tap.</p>
            </Link>
            <Link to="/custom" className="group rounded-xl border border-border/50 bg-card/50 p-6 hover:border-primary/40 transition-colors">
              <ShieldCheck className="h-6 w-6 text-primary mb-3" />
              <h3 className="font-serif text-lg font-semibold mb-1">Made to Order</h3>
              <p className="text-sm text-muted-foreground">Brief &rarr; design &rarr; produce. Custom textiles and sport goods with NFC + DPP.</p>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 md:py-28 px-4 md:px-6 border-t border-border/30">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-serif text-3xl md:text-4xl font-bold mb-4">Ready to ship globally?</h2>
          <p className="text-muted-foreground mb-8">
            Tell us about your factory and what you want to export. We'll send a scope, a timeline, and a flat fee.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link to="/inquire" className="rounded-md bg-gold-gradient px-6 py-3 text-sm font-medium text-primary-foreground hover:opacity-90">
              Start an inquiry
            </Link>
            <a href="https://wa.me/923091617191" target="_blank" rel="noreferrer" className="rounded-md border border-border/50 px-6 py-3 text-sm font-medium hover:border-primary/40">
              WhatsApp +92 309 161 7191
            </a>
          </div>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
};

export default Index;
