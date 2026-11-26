import { Helmet } from "react-helmet-async";
import { Link, Navigate, useNavigate, useParams } from "react-router-dom";
import { motion, useInView, useScroll, useTransform, animate } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { CHAPTERS, SECTIONS } from "@/components/prospectus/registry";
import { useProspectus } from "@/stores/prospectusStore";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { List } from "lucide-react";
import { PathFinder } from "@/components/prospectus/PathFinder";
import { LiveRails } from "@/components/prospectus/LiveRails";
import { ChapterPage } from "@/components/prospectus/ChapterPage";
import skyline from "@/assets/prosp-hero.jpg";
import studio from "@/assets/prosp-salon.jpg";
import product from "@/assets/prosp-cable.jpg";
import craft from "@/assets/prosp-stitching.jpg";
import expo from "@/assets/prosp-camera.jpg";
import tech from "@/assets/prosp-cad.jpg";
import port from "@/assets/prosp-port.jpg";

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

function Opening() {
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const imgY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const [open, setOpen] = useState<number | null>(null);

  return (
    <>
      <Helmet>
        <title>Dignitas Venture Prospectus — The business of building businesses</title>
        <meta name="description" content={DESC} />
        <link rel="canonical" href="https://dignitas.pk/prospectus" />
        <meta property="og:title" content="Dignitas Venture Prospectus" />
        <meta property="og:description" content={DESC} />
        <meta property="og:url" content="https://dignitas.pk/prospectus" />
      </Helmet>

      <section ref={heroRef} className="relative overflow-hidden">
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

      <Precedent />
      <LiveRails rails={["passport", "events", "clearing"]} />
      <PathFinder />
      <ChapterIndex />
    </>
  );
}

const PRECEDENT = [
  { y: "1984", t: "Sialkot Dry Port Trust", b: "52 exporters each gave a non-returnable contribution so goods could clear customs in Sialkot instead of Karachi. Asia's first private-sector dry port.", to: "/solutions/international-trade-customs", cta: "Customs and trade clearance today" },
  { y: "2001", t: "Sialkot International Airport", b: "The government could not fund an airport, so the Chamber of Commerce won approval to build, own and operate one. Buyers and cargo could now fly in and out of Sialkot directly.", to: "/store", cta: "Verify a product without travelling" },
  { y: "2015", t: "AirSial", b: "Chamber members conceived an airline on the airport's success. It flew its first route on 25 December 2020.", to: "/network", cta: "The sites we are building" },
];

function Precedent() {
  return (
    <section className="section-x section-y border-t border-border">
      <div className="mx-auto max-w-7xl">
        <p className="type-micro">When the infrastructure did not exist, Sialkot built it</p>
        <ol className="relative mt-10 grid gap-6 md:grid-cols-4">
          <motion.span aria-hidden initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }} transition={{ duration: 1.6 }} className="absolute left-0 right-0 top-6 hidden h-px origin-left bg-primary md:block" />
          {PRECEDENT.map((p, i) => (
            <motion.li key={p.y} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.3 + i * 0.3 }} className="relative">
              <span className="relative z-10 grid h-12 w-12 place-items-center rounded-full border border-primary bg-background font-serif text-primary">{i + 1}</span>
              <p className="mt-4 font-serif text-4xl text-primary">{p.y}</p>
              <p className="mt-1 font-serif text-xl">{p.t}</p>
              <p className="mt-1 text-sm text-muted-foreground">{p.b}</p>
              <Link to={p.to} className="mt-3 inline-flex items-center gap-1 text-xs text-primary hover:underline">{p.cta} <ArrowRight className="h-3 w-3" /></Link>
            </motion.li>
          ))}
          <motion.li initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 1.3 }} className="relative">
            <Link to="/founding" className="group block">
              <span className="relative z-10 grid h-12 w-12 place-items-center rounded-full border border-dashed border-primary bg-background">
                <span className="absolute inset-0 animate-ping rounded-full border border-primary/40" />
                <ArrowRight className="h-4 w-4 text-primary" />
              </span>
              <p className="mt-4 font-serif text-4xl text-primary">2026</p>
              <p className="mt-1 font-serif text-xl">In formation</p>
              <p className="mt-1 text-sm text-muted-foreground">Dignitas is founded as an institution for building enterprises. Where the founding stands <span className="text-primary transition-transform group-hover:translate-x-1">→</span></p>
            </Link>
          </motion.li>
        </ol>
      </div>
    </section>
  );
}

function ChapterIndex() {
  return (
    <section className="section-x section-y border-t border-border">
      <div className="mx-auto max-w-7xl">
        <h2 className="type-display max-w-3xl">Four questions, <span className="text-gold-gradient">in order.</span></h2>
        <div className="mt-12 grid gap-10 lg:grid-cols-4">
          {SECTIONS.map((sec, si) => (
            <div key={sec.id}>
              <p className="font-serif text-5xl text-primary">{si + 1}</p>
              <p className="mt-2 font-serif text-2xl">{sec.label}</p>
              <ul className="mt-5 space-y-2">
                {CHAPTERS.filter((c) => c.section === sec.id).map((c) => (
                  <li key={c.slug}>
                    <Link to={`/prospectus/${c.slug}`} className="group flex gap-3 rounded-xl border border-border p-3 transition-colors hover:border-primary/60">
                      <img src={c.img} alt="" loading="lazy" className="h-14 w-14 shrink-0 rounded-lg object-cover" />
                      <span className="min-w-0"><span className="block text-sm leading-snug">{c.title}</span><span className="block text-xs text-muted-foreground">{c.summary}</span></span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Contents({ active }: { active?: string }) {
  return (
    <div className="space-y-6">
      {SECTIONS.map((sec, si) => (
        <div key={sec.id}>
          <p className="type-micro text-primary">{si + 1} · {sec.label}</p>
          <ul className="mt-2 space-y-1">
            {CHAPTERS.filter((c) => c.section === sec.id).map((c) => (
              <li key={c.slug}><Link to={`/prospectus/${c.slug}`} className={`block rounded-lg px-3 py-2 text-sm ${active === c.slug ? "bg-primary/15 text-primary" : "hover:bg-muted"}`}>{c.title}</Link></li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

function SectionBar({ active }: { active?: string }) {
  const cur = CHAPTERS.find((c) => c.slug === active);
  const visited = useProspectus((s) => s.visited);
  return (
    <nav aria-label="Prospectus sections" className="sticky top-16 z-30 border-b border-border bg-background/90 backdrop-blur md:top-20">
      <div className="mx-auto flex max-w-7xl items-center gap-3 section-x py-2">
        <Link to="/prospectus" className="type-micro shrink-0 hover:text-foreground">Prospectus</Link>
        <ol className="flex flex-1 items-center gap-1 overflow-x-auto">
          {SECTIONS.map((sec, si) => {
            const list = CHAPTERS.filter((c) => c.section === sec.id);
            const on = cur?.section === sec.id;
            const seen = list.filter((c) => visited.includes(c.slug)).length;
            return (
              <li key={sec.id} className="shrink-0">
                <Link to={`/prospectus/${list[0].slug}`} className={`flex items-center gap-2 rounded-full px-3 py-1.5 text-xs transition-colors ${on ? "bg-primary text-primary-foreground" : "hover:bg-muted"}`}>
                  <span className="font-serif">{si + 1}</span><span className="hidden md:inline">{sec.label}</span>
                  <span className={`h-1 w-8 overflow-hidden rounded-full ${on ? "bg-primary-foreground/30" : "bg-border"}`}><span className={`block h-full ${on ? "bg-primary-foreground" : "bg-primary"}`} style={{ width: `${(seen / list.length) * 100}%` }} /></span>
                </Link>
              </li>
            );
          })}
        </ol>
        <Sheet>
          <SheetTrigger className="btn-quiet shrink-0 !px-3 !py-1.5 text-xs"><List className="h-4 w-4" /> Contents</SheetTrigger>
          <SheetContent className="dark overflow-y-auto bg-background text-foreground">
            <SheetHeader><SheetTitle className="font-serif">The prospectus</SheetTitle></SheetHeader>
            <div className="mt-6"><Contents active={active} /></div>
          </SheetContent>
        </Sheet>
      </div>
    </nav>
  );
}

export default function Prospectus() {
  const { chapter } = useParams();
  const navigate = useNavigate();
  const idx = chapter ? CHAPTERS.findIndex((c) => c.slug === chapter) : -1;
  const current = idx >= 0 ? CHAPTERS[idx] : undefined;
  const prev = idx > 0 ? `/prospectus/${CHAPTERS[idx - 1].slug}` : idx === 0 ? "/prospectus" : undefined;
  const next = idx < CHAPTERS.length - 1 ? `/prospectus/${CHAPTERS[idx + 1].slug}` : undefined;

  const visit = useProspectus((s) => s.visit);
  useEffect(() => { window.scrollTo({ top: 0 }); if (chapter) visit(chapter); }, [chapter, visit]);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.target as HTMLElement)?.closest("input,textarea,[role=slider]")) return;
      if (e.key === "ArrowRight" && next) navigate(next);
      if (e.key === "ArrowLeft" && prev) navigate(prev);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [next, prev, navigate]);

  const nextCh = idx >= 0 ? CHAPTERS[idx + 1] : undefined;
  const handoff = current && nextCh && nextCh.section !== current.section ? SECTIONS.find((x) => x.id === current.section)?.handoff : undefined;

  if (chapter && !current) return <Navigate to="/prospectus" replace />;

  return (
    <div className="dark min-h-screen bg-background text-foreground">
      <SiteHeader />
      <div className="pt-16 md:pt-20">
        <SectionBar active={current?.slug} />
      </div>
      <motion.main key={chapter ?? "opening"} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
        {current ? (
          <>
            <Helmet>
              <title>{`${current.n} ${current.title} — Dignitas Venture Prospectus`}</title>
              <meta name="description" content={current.summary} />
              <link rel="canonical" href={`https://dignitas.pk/prospectus/${current.slug}`} />
              <meta property="og:title" content={`${current.title} — Dignitas Venture Prospectus`} />
              <meta property="og:description" content={current.summary} />
            </Helmet>
            <current.Component />
            <ChapterPage slug={current.slug} />
            {current.live && <LiveRails rails={current.live} />}
          </>
        ) : (
          <Opening />
        )}
      </motion.main>

      {current && (
        <section className="section-x">
          <div className="mx-auto max-w-7xl">
            <p className="inline-flex items-center gap-3 rounded-full border border-border px-4 py-2 text-xs text-muted-foreground"><span className="type-micro text-primary">Not claimed</span>{current.notClaimed}</p>
          </div>
        </section>
      )}
      {handoff && (
        <section className="section-x pt-12">
          <div className="mx-auto max-w-7xl"><p className="font-serif text-3xl italic">{handoff}</p></div>
        </section>
      )}
      <section className="section-x border-t border-border py-10 mt-10">
        <div className="mx-auto grid max-w-7xl items-center gap-4 sm:grid-cols-3">
          <div>{prev && <Link to={prev} className="btn-quiet"><ArrowLeft className="h-4 w-4" /> Previous</Link>}</div>
          <p className="type-micro hidden text-center sm:block">Use ← → to move between chapters</p>
          <div className="flex justify-end gap-3">
            {next ? <Link to={next} className="btn-primary">Next: {CHAPTERS[idx + 1].title} <ArrowRight className="h-4 w-4" /></Link>
                : current ? <a href="#register" className="btn-primary">Register interest</a> : <Link to="/contact" className="btn-primary">Talk to us <ArrowRight className="h-4 w-4" /></Link>}
          </div>
        </div>
      </section>
      <SiteFooter />
    </div>
  );
}
