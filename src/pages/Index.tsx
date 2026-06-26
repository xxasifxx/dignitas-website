import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import { ArrowRight, ShieldCheck, Sparkles, Smartphone, Check } from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { RUNGS } from "@/data/rungs";
import { useAnalytics } from "@/hooks/useAnalytics";
import heroFactoryImg from "@/assets/hero-factory-night.jpg";
import rung01 from "@/assets/rung-01-credibility.jpg";
import rung02 from "@/assets/rung-02-expo.jpg";
import rung03 from "@/assets/rung-03-eu-customs.jpg";
import rung04 from "@/assets/rung-04-us-now.jpg";
import rung05 from "@/assets/rung-05-own-brand.jpg";
import rung06 from "@/assets/rung-06-growth.jpg";

const RUNG_IMAGES: Record<string, string> = {
  integrity: rung05,
  credibility: rung01,
  expo: rung02,
  "eu-customs": rung03,
  "us-now": rung04,
  "own-brand": rung05,
  "already-selling": rung06,
};

// Ladder order — lightest engagement to full end-to-end management.
// Each row alternates left/right on md+ to create the zig-zag rhythm.
const LADDER_ORDER: Array<{ id: typeof RUNGS[number]["id"]; rung?: string }> = [
  { id: "integrity", rung: "Start here →" },
  { id: "credibility" },
  { id: "expo" },
  { id: "eu-customs" },
  { id: "us-now" },
  { id: "own-brand" },
  { id: "already-selling", rung: "…all the way to here." },
];
const LADDER = LADDER_ORDER
  .map((r) => ({ ...r, s: RUNGS.find((x) => x.id === r.id)! }))
  .filter((r) => r.s);

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.5, ease: "easeOut" as const },
  }),
};

const Index = () => {
  const { trackEvent, observeSection } = useAnalytics("/");
  const rungRefs = useRef<Record<string, HTMLElement | null>>({});

  useEffect(() => {
    LADDER.forEach(({ s }) => {
      const el = rungRefs.current[s.id];
      if (el) observeSection(el, `rung_${s.id}`);
    });
  }, [observeSection]);

  const itemListLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    itemListOrder: "https://schema.org/ItemListOrderAscending",
    name: "Six rungs — from Google listing to fully managed global brand",
    itemListElement: LADDER.map(({ s }, i) => ({
      "@type": "ListItem",
      position: i + 1,
      url: `https://dignitas.pk/find-your-fit?situation=${s.id}`,
      name: s.h1,
      description: s.sub,
    })),
  };

  return (
    <div className="dark min-h-screen bg-background text-foreground">
      <Helmet>
        <title>Just In Time Tech Services — Sialkot to Global E-Commerce</title>
        <meta name="description" content="Infrastructure-as-a-Service for Sialkot exporters. From a Google listing to a global brand we run for you. 0% equity, flat fees, EU DPP, US marketplaces." />
        <link rel="canonical" href="https://dignitas.pk/" />
        <meta property="og:title" content="Just In Time Tech Services — Sialkot to Global E-Commerce" />
        <meta property="og:description" content="From a Google listing to a global brand we run for you. Six rungs. One ladder." />
        <meta property="og:url" content="https://dignitas.pk/" />
        <meta property="og:image" content="https://dignitas.pk/og/rung-01-credibility.jpg" />
        <script type="application/ld+json">{JSON.stringify(itemListLd)}</script>
      </Helmet>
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
            <Link
              to="/find-your-fit?source=hero"
              onClick={() => trackEvent("hero_cta_click", { target: "wizard" })}
              className="inline-flex items-center justify-center gap-2 rounded-md bg-gold-gradient px-6 py-3 text-sm font-medium text-primary-foreground hover:opacity-90"
            >
              Build my export plan <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to="/offers"
              onClick={() => trackEvent("hero_cta_click", { target: "offers" })}
              className="inline-flex items-center justify-center gap-2 rounded-md border border-border/50 px-6 py-3 text-sm font-medium hover:border-primary/40"
            >
              Or browse flat-rate offers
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
              Registered couriers file your Goods Declaration directly via WeBOC. We build the infrastructure so you can ship direct.
            </p>
          </div>
        </div>
      </section>

      {/* Ladder intro */}
      <section className="pt-20 md:pt-28 pb-6 md:pb-10 px-4 md:px-6">
        <div className="mx-auto max-w-4xl text-center">
          <p className="text-xs font-medium uppercase tracking-[0.3em] text-primary mb-3">What we actually do</p>
          <h2 className="font-serif text-3xl md:text-5xl font-bold leading-tight">
            From a <span className="text-gold-gradient">Google listing</span> to a <span className="text-gold-gradient">global brand</span> we run for you.
          </h2>
          <p className="mt-4 text-sm md:text-base text-muted-foreground max-w-2xl mx-auto">
            Six rungs of the same ladder. Step on at whichever one matches today — we can carry you all the way up.
          </p>
        </div>
      </section>

      {/* Zig-zag ladder */}
      {LADDER.map(({ s, rung }, i) => {
        const imageLeft = i % 2 === 0; // row 1 image-left, row 2 image-right, ...
        const altBg = i % 2 === 1;
        const num = String(i + 1).padStart(2, "0");
        return (
          <section
            key={s.id}
            id={`rung-${s.id}`}
            ref={(el) => { rungRefs.current[s.id] = el; }}
            className={`relative px-4 md:px-6 py-16 md:py-24 ${altBg ? "bg-card/40 border-y border-border/30" : ""}`}
          >
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              variants={fadeUp}
              custom={0}
              className="mx-auto max-w-6xl grid md:grid-cols-2 gap-10 md:gap-14 items-center"
            >
              {/* Visual — order controls left/right on md+, but image always renders first on mobile */}
              <div className={`order-1 ${imageLeft ? "md:order-1" : "md:order-2"}`}>
                <div className="relative aspect-[4/5] md:aspect-square w-full rounded-2xl border border-primary/30 overflow-hidden bg-card/40">
                  <img
                    src={RUNG_IMAGES[s.id]}
                    alt={s.h1}
                    loading="lazy"
                    width={1024}
                    height={1536}
                    className="h-full w-full object-cover"
                  />
                  {/* readability scrim for the rung pill */}
                  <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-background/70 to-transparent pointer-events-none" />
                  <div className="absolute top-4 left-4 inline-flex items-center gap-2 rounded-full border border-primary/40 bg-background/60 backdrop-blur px-3 py-1 text-[10px] uppercase tracking-[0.3em] text-primary">
                    Rung {num} / {String(LADDER.length).padStart(2, "0")}
                  </div>
                </div>
              </div>

              {/* Copy */}
              <div className={`order-2 ${imageLeft ? "md:order-2" : "md:order-1"}`}>
                {rung && (
                  <p className="mb-3 text-[11px] font-medium uppercase tracking-[0.3em] text-primary">{rung}</p>
                )}
                <p className="text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground mb-3">{s.eyebrow}</p>
                <h3 className="font-serif text-2xl md:text-4xl font-bold leading-tight mb-4">
                  {s.h1}
                </h3>
                <p className="text-base text-muted-foreground mb-6">{s.sub}</p>
                <ul className="space-y-2.5 mb-7">
                  {s.outcomes.map((o) => (
                    <li key={o} className="flex items-start gap-3 text-sm text-foreground/90">
                      <Check className="h-4 w-4 text-primary flex-shrink-0 mt-0.5" />
                      <span>{o}</span>
                    </li>
                  ))}
                </ul>
                <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
                  <Link
                    to={`/find-your-fit?situation=${s.id}&source=rung_${i + 1}`}
                    onClick={() => trackEvent("rung_cta_click", { situation: s.id, rung: i + 1, target: "wizard" })}
                    className="inline-flex items-center gap-1 font-medium text-primary hover:underline underline-offset-4"
                  >
                    Scope this in the wizard <ArrowRight className="h-4 w-4" />
                  </Link>
                  <Link
                    to="/offers"
                    onClick={() => trackEvent("rung_cta_click", { situation: s.id, rung: i + 1, target: "offers" })}
                    className="inline-flex items-center gap-1 text-muted-foreground hover:text-primary underline-offset-4 hover:underline"
                  >
                    Or see our flat-rate offers →
                  </Link>
                </div>
              </div>
            </motion.div>
          </section>
        );
      })}

      {/* Proof: Dignitas + DPP */}
      <section className="py-20 md:py-24 px-4 md:px-6">
        <div className="mx-auto max-w-5xl">
          <div className="text-center mb-12">
            <p className="text-xs font-medium uppercase tracking-[0.25em] text-primary mb-2">Proof of pipeline</p>
            <h2 className="font-serif text-3xl md:text-4xl font-bold mb-3">See what we actually produce.</h2>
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
            Take the wizard — it scopes the work for you and pre-fills a proposal. Or just say hi.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              to="/find-your-fit?source=footer_cta"
              onClick={() => trackEvent("footer_cta_click", { target: "wizard" })}
              className="rounded-md bg-gold-gradient px-6 py-3 text-sm font-medium text-primary-foreground hover:opacity-90"
            >
              Build my export plan
            </Link>
            <Link
              to="/contact"
              onClick={() => trackEvent("footer_cta_click", { target: "contact" })}
              className="rounded-md border border-border/50 px-6 py-3 text-sm font-medium hover:border-primary/40"
            >
              Contact
            </Link>
            <a href="https://wa.me/923091617191" target="_blank" rel="noreferrer" className="rounded-md border border-border/50 px-6 py-3 text-sm font-medium hover:border-primary/40">
              Message on WhatsApp
            </a>
          </div>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
};

export default Index;
