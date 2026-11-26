import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { motion, useInView, useScroll, useTransform, animate } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { ArrowRight } from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { ChapterTradition, ChapterLeadership, ChapterInstitution, ChapterCustomer } from "@/components/prospectus/Chapters";
import skyline from "@/assets/sialkot-skyline.jpg";
import studio from "@/assets/social-studio.jpg";
import product from "@/assets/rung-05-own-brand.jpg";
import craft from "@/assets/craftsman-hands.jpg";
import expo from "@/assets/expo-booth.jpg";
import tech from "@/assets/paid-ads-dashboard.jpg";
import port from "@/assets/us-warehouse.jpg";

const PILLARS = [
  { title: "Enterprises", tag: "Business development", img: studio, body: "We work with existing businesses to formalise, finance and grow them." },
  { title: "Products", tag: "Design to market", img: product, body: "We originate products and take them from drawing to shelf." },
  { title: "Manufacturers", tag: "Capability & markets", img: craft, body: "We qualify factories and open buyers abroad for what they make." },
  { title: "Professional Work", tag: "Creative & technical services", img: expo, body: "We build service firms in photography, events and technical trades." },
  { title: "Technology", tag: "Software, data & automation", img: tech, body: "We build the systems the other divisions run on." },
  { title: "International Commerce", tag: "Trade, sourcing & distribution", img: port, body: "We move goods out of Pakistan under clear terms." },
];

const METRICS = [
  { n: 56, label: "Mapped opportunities" },
  { n: 26, label: "Capability hypotheses" },
  { n: 13, label: "Coupled systems" },
  { n: 32, label: "Conditional transfers" },
];

function Count({ to }: { to: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const [v, setV] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const c = animate(0, to, { duration: 1.4, ease: "easeOut", onUpdate: (x) => setV(Math.round(x)) });
    return () => c.stop();
  }, [inView, to]);
  return <span ref={ref}>{v}</span>;
}

const DESC = "Dignitas conceives, develops, finances and runs enterprises, products and technologies in Pakistan for global markets.";

export default function Prospectus() {
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const imgY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const [open, setOpen] = useState<number | null>(null);

  return (
    <div className="dark min-h-screen bg-background text-foreground">
      <Helmet>
        <title>Dignitas Venture Prospectus — The business of building businesses</title>
        <meta name="description" content={DESC} />
        <link rel="canonical" href="https://dignitas.pk/prospectus" />
        <meta property="og:title" content="Dignitas Venture Prospectus" />
        <meta property="og:description" content={DESC} />
        <meta property="og:url" content="https://dignitas.pk/prospectus" />
      </Helmet>
      <SiteHeader />

      <section ref={heroRef} className="relative overflow-hidden pt-16 md:pt-20">
        <motion.img
          src={skyline}
          alt="Sialkot at dusk"
          style={{ y: imgY }}
          initial={{ scale: 1.12 }}
          animate={{ scale: 1 }}
          transition={{ duration: 2.4, ease: "easeOut" }}
          className="absolute inset-0 h-[115%] w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/85 to-background/20" />
        <div className="relative mx-auto max-w-7xl section-x py-20 md:py-32">
          <div className="flex items-center justify-between type-micro">
            <span>Enterprise / Technology / Industry / Commerce</span>
            <span className="hidden sm:inline">The next chapter <span className="ml-3 border-l border-border pl-3 text-foreground">01</span></span>
          </div>
          <motion.h1
            initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.2 }}
            className="type-display mt-12 max-w-3xl"
          >
            The Business of Building <span className="text-gold-gradient">Businesses.</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8, delay: 0.5 }}
            className="mt-6 max-w-xl font-serif text-xl italic text-foreground/85 md:text-2xl"
          >
            Conceiving, developing, financing and executing enterprises, products and technologies in Pakistan for global markets.
          </motion.p>
          <motion.div initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 0.8, delay: 0.8 }} className="mt-10 h-px w-16 origin-left bg-primary" />
          <div className="mt-8 grid max-w-3xl gap-6 text-sm text-muted-foreground md:grid-cols-2 md:gap-10">
            <p><span className="text-foreground">Dignitas is an international commercial enterprise in formation.</span> It creates value by building, developing and operating businesses across industries.</p>
            <p className="md:border-l md:border-border md:pl-10">We work with existing firms, originate products, build technology and professional capability, and open routes to international markets.</p>
          </div>
        </div>
      </section>

      <section className="border-y border-border">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6">
          {PILLARS.map((p, i) => (
            <motion.button
              key={p.title}
              type="button"
              onClick={() => setOpen(open === i ? null : i)}
              onMouseEnter={() => setOpen(i)}
              onMouseLeave={() => setOpen(null)}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.08 }}
              className="group relative h-80 overflow-hidden border-border text-left lg:h-[26rem] lg:border-r last:border-r-0"
            >
              <img src={p.img} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-5">
                <p className="font-serif text-2xl leading-tight"><span className="italic">Developing</span><br />{p.title}</p>
                <p className="type-micro mt-3">{p.tag}</p>
                <motion.p
                  initial={false}
                  animate={{ height: open === i ? "auto" : 0, opacity: open === i ? 1 : 0 }}
                  className="overflow-hidden text-sm text-foreground/85"
                >
                  <span className="block pt-3">{p.body}</span>
                </motion.p>
              </div>
            </motion.button>
          ))}
        </div>
      </section>

      <section className="section-x py-14 md:py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-[1fr_auto_1fr]">
          <p className="type-micro border-l-2 border-primary pl-4 text-foreground">A multidisciplinary<br />commercial enterprise</p>
          <div className="grid grid-cols-2 gap-8 md:grid-cols-4 md:gap-0">
            {METRICS.map((m) => (
              <div key={m.label} className="md:border-l md:border-border md:px-8 first:border-l-0">
                <p className="font-serif text-5xl leading-none text-primary"><Count to={m.n} /></p>
                <p className="type-micro mt-3">{m.label}</p>
              </div>
            ))}
          </div>
          <p className="font-serif text-2xl italic text-primary lg:text-right">From Sialkot to the World.</p>
        </div>
      </section>

      <ChapterTradition />
      <ChapterLeadership />
      <ChapterInstitution />
      <ChapterCustomer />

      <section className="section-x section-y border-t border-border">
        <div className="mx-auto flex max-w-7xl flex-wrap gap-3">
          <Link to="/contact" className="btn-primary">Talk to us <ArrowRight className="h-4 w-4" /></Link>
          <Link to="/network" className="btn-quiet">See the network</Link>
        </div>
      </section>
      <SiteFooter />
    </div>
  );
}
