import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import { ArrowRight, ShieldCheck, Check } from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { SymptomTriage } from "@/components/SymptomTriage";
import { RUNGS } from "@/data/rungs";
import { rungHref } from "@/data/practices";
import { useAnalytics } from "@/hooks/useAnalytics";
import { StatRow } from "@/components/ledger/StatRow";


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
    name: "Seven rungs — from Google listing to fully managed global brand",
    itemListElement: LADDER.map(({ s }, i) => {
      return {
        "@type": "ListItem",
        position: i + 1,
        url: `https://dignitas.pk${rungHref(s.id)}`,
        name: s.h1,
        description: s.sub,
      };
    }),
  };

  return (
    <div className="dark min-h-screen bg-background text-foreground">
      <Helmet>
        <title>Dignitas — Export infrastructure & buyer pipeline for Pakistani makers</title>
        <meta name="description" content="Dignitas installs the legal, storefront and logistics infrastructure Pakistani manufacturers need to sell in the West — and puts real Western buyers in front of them. Flat fees, you keep the brand." />
        <link rel="canonical" href="https://dignitas.pk/" />
        <meta property="og:site_name" content="Dignitas" />
        <meta property="og:title" content="Dignitas — Export infrastructure & buyer pipeline for Pakistani makers" />
        <meta property="og:description" content="Six practices under one roof — law, tax, customs, growth, brand, systems — plus a written guarantee on buyer conversations." />
        <meta property="og:url" content="https://dignitas.pk/" />
        <meta property="og:image" content="https://dignitas.pk/og/rung-01-credibility.jpg" />
        <script type="application/ld+json">{JSON.stringify(itemListLd)}</script>
      </Helmet>
      <SiteHeader />

      {/* Hero — one headline, one sentence, one button */}
      <section className="section-x relative overflow-hidden pt-28 pb-16 md:pt-36 md:pb-24">
        <img
          src={heroFactoryImg}
          alt=""
          width={1536}
          height={1024}
          className="absolute inset-0 h-full w-full object-cover opacity-55"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/85 to-background/40 pointer-events-none" />
        <div className="relative mx-auto max-w-6xl">
          <motion.p initial="hidden" animate="visible" variants={fadeUp} custom={0} className="eyebrow">
            Dignitas &middot; Sialkot to the West
          </motion.p>
          <motion.h1 initial="hidden" animate="visible" variants={fadeUp} custom={1} className="type-display mt-5 max-w-3xl">
            You make it. We make the West <span className="text-gold-gradient">buy it from you</span>.
          </motion.h1>
          <motion.p initial="hidden" animate="visible" variants={fadeUp} custom={2} className="type-lead mt-6 max-w-xl">
            We install the paperwork, storefront and shipping the West demands — then put real buyers in front of you.
          </motion.p>
          <motion.div initial="hidden" animate="visible" variants={fadeUp} custom={3} className="mt-9 flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:gap-7">
            <Link
              to="/get-customers"
              onClick={() => trackEvent("hero_cta_click", { target: "get-customers" })}
              className="btn-primary"
            >
              Get customers <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to="/solutions"
              onClick={() => trackEvent("hero_cta_click", { target: "solutions" })}
              className="link-quiet"
            >
              Meet the six practices <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Macro hook — three facts, not a paragraph */}
      <section className="section-x border-y border-border py-12 md:py-16">
        <div className="mx-auto max-w-6xl">
          <div className="mb-7 flex items-center gap-3">
            <ShieldCheck className="h-5 w-5 text-primary" />
            <p className="eyebrow">Why direct export works now</p>
          </div>
          <StatRow
            stats={[
              { value: "$5,000", label: "E-Form free", note: "No mandatory E-Form on B2C consignments under this value." },
              { value: "WeBOC", label: "Filed for you", note: "Registered couriers file your Goods Declaration directly." },
              { value: "1 roof", label: "Six practices", note: "Law, tax, customs, growth, brand and systems in-house." },
            ]}
          />
        </div>
      </section>


      {/* Guided practice selector — symptom chips */}
      <SymptomTriage onSelect={(id) => trackEvent("symptom_select", { symptom: id })} />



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
        const solutionHref = rungHref(s.id);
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
                    to={solutionHref}
                    onClick={() => trackEvent("rung_cta_click", { situation: s.id, rung: i + 1, target: "solution" })}
                    className="inline-flex items-center gap-1 font-medium text-primary hover:underline underline-offset-4"
                  >
                    See the practice <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </motion.div>
          </section>
        );
      })}

      {/* Quiet outro — explore everything, then talk. No upsell stack. */}
      <section className="py-16 md:py-20 px-4 md:px-6 border-t border-border/30 text-center">
        <div className="mx-auto max-w-2xl">
          <Link
            to="/solutions"
            onClick={() => trackEvent("footer_cta_click", { target: "solutions" })}
            className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:underline underline-offset-4"
          >
            Meet all six practices <ArrowRight className="h-4 w-4" />
          </Link>
          <p className="mt-6 text-sm text-muted-foreground">
            Or just <Link to="/contact" className="text-foreground/90 hover:text-primary underline underline-offset-4">say hi</Link>.
          </p>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
};

export default Index;
