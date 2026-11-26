import { motion, useScroll, useTransform, useInView, animate } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { Check, ChevronsRight, Megaphone, Armchair, Package, Factory, Cpu } from "lucide-react";
import customs from "@/assets/eu-customs.jpg";
import warehouse from "@/assets/us-warehouse.jpg";
import expo from "@/assets/rung-02-expo.jpg";
import skyline from "@/assets/sialkot-skyline.jpg";
import craft from "@/assets/craftsman-hands.jpg";
import tech from "@/assets/paid-ads-dashboard.jpg";
import studio from "@/assets/social-studio.jpg";
import growth from "@/assets/rung-06-growth.jpg";
import credibility from "@/assets/rung-01-credibility.jpg";
import dryport from "@/assets/prosp-dryport.jpg";
import airport from "@/assets/prosp-airport.jpg";
import aircraft from "@/assets/prosp-aircraft.jpg";
import cad from "@/assets/prosp-cad.jpg";
import salon from "@/assets/prosp-salon.jpg";
import retail from "@/assets/prosp-retail.jpg";
import software from "@/assets/prosp-software.jpg";
import events from "@/assets/prosp-events.jpg";
import research from "@/assets/prosp-research.jpg";
import stitching from "@/assets/prosp-stitching.jpg";
import shears from "@/assets/prosp-shears.jpg";

export function ChapterHead({ n, title, gold, lead }: { n: string; title: string; gold: string; lead: string }) {
  return (
    <div>
      <div className="flex items-center gap-4 type-micro">
        <motion.span initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }} transition={{ duration: 0.9 }} className="h-px w-16 origin-left bg-primary" />
        <span>The next chapter</span>
        <span className="border-l border-border pl-3 text-foreground">{n}</span>
      </div>
      <motion.h2 initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }} className="type-display mt-8 max-w-3xl">
        {title} <span className="text-gold-gradient">{gold}</span>
      </motion.h2>
      <p className="mt-6 max-w-xl font-serif text-xl italic text-foreground/85 md:text-2xl">{lead}</p>
    </div>
  );
}

export function Count({ to, prefix = "", suffix = "", decimals = 0 }: { to: number; prefix?: string; suffix?: string; decimals?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const [v, setV] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const c = animate(0, to, { duration: 1.6, ease: "easeOut", onUpdate: setV });
    return () => c.stop();
  }, [inView, to]);
  return <span ref={ref}>{prefix}{v.toLocaleString("en-US", { minimumFractionDigits: decimals, maximumFractionDigits: decimals })}{suffix}</span>;
}

const MILESTONES = [
  { year: "1984", label: "Sialkot Dry Port Trust", img: dryport, note: "52 exporters funded Asia's first private-sector dry port so goods could clear customs in Sialkot." },
  { year: "2001", label: "Sialkot International Airport project", img: airport, note: "With no state funding, the Chamber of Commerce won approval to build, own and operate an airport." },
  { year: "2015", label: "AirSial initiative", img: aircraft, note: "Chamber members conceived AirSial. It flew its first route in December 2020." },
];

export function ChapterTradition() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 70%", "end 60%"] });
  const fill = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);
  return (
    <section className="section-x section-y border-t border-border">
      <div className="mx-auto max-w-7xl">
        <ChapterHead n="02" title="Sialkot: A Tradition of" gold="Enterprise." lead="When the infrastructure did not exist, Sialkot's business community helped build it." />
        <div ref={ref} className="relative mt-16 grid gap-6 md:grid-cols-3">
          <div className="absolute left-0 right-0 top-0 hidden h-px bg-border md:block" />
          <motion.div style={{ width: fill }} className="absolute left-0 top-0 hidden h-px bg-primary md:block" />
          {MILESTONES.map((m, i) => (
            <motion.article key={m.year}
              initial={{ opacity: 0, clipPath: "polygon(0 0, 0 0, 0 100%, 0 100%)" }}
              whileInView={{ opacity: 1, clipPath: "polygon(0 0, 100% 0, 100% 100%, 0 100%)" }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.9, delay: i * 0.15, ease: [0.2, 0.7, 0.2, 1] }}
              className="group relative mt-6 h-96 overflow-hidden rounded-2xl border border-border">
              <img src={m.img} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover transition-transform duration-1000 group-hover:scale-110" />
              <div className="absolute inset-0 bg-gradient-to-t from-background via-background/70 to-background/10" />
              <div className="absolute inset-x-0 bottom-0 m-6 border-l-2 border-primary/70 pl-4">
                <p className="font-serif text-5xl leading-none text-primary">{m.year}</p>
                <p className="mt-2 font-serif text-xl">{m.label}</p>
                <p className="mt-2 text-sm text-muted-foreground">{m.note}</p>
              </div>
            </motion.article>
          ))}
        </div>
        <div className="mt-12 grid gap-6 border-t border-border pt-8 md:grid-cols-[14rem_1fr]">
          <p className="text-xs italic text-muted-foreground">Illustrative imagery. No institutional endorsement implied.</p>
          <p className="font-serif text-xl italic text-primary md:border-l md:border-border md:pl-8 md:text-2xl">
            The next opportunity is not simply to move more goods. It is to develop the products, technologies and enterprises that will shape what Pakistan sends into the world.
          </p>
        </div>
      </div>
    </section>
  );
}

const OPPORTUNITY = [
  { t: "Product Development", s: "From concept to market" },
  { t: "Process Upgradation", s: "Quality, efficiency & compliance" },
  { t: "Technology Integration", s: "Software, data & automation" },
  { t: "Brand & Market Development", s: "Differentiation & higher value" },
  { t: "International Commercialization", s: "Trade, distribution & partnerships" },
];

export function ChapterLeadership() {
  const [pos, setPos] = useState(50);
  const boxRef = useRef<HTMLDivElement>(null);
  const move = (x: number) => {
    const r = boxRef.current?.getBoundingClientRect();
    if (r) setPos(Math.max(0, Math.min(100, ((x - r.left) / r.width) * 100)));
  };
  return (
    <section className="section-x section-y border-t border-border">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.2fr] lg:items-end">
          <ChapterHead n="03" title="From Industrial Strength to" gold="Technological Leadership." lead="Building on Sialkot's manufacturing excellence to create higher-value products, technologies and global enterprises." />
          <p className="text-sm text-muted-foreground lg:max-w-md">
            Sialkot is known for quality, skill and reliability. The next step adds design, technology, compliance and commercial development, so the city competes as a source of branded, integrated products and not only as a producer.
          </p>
        </div>

        <div ref={boxRef}
          onPointerMove={(e) => e.buttons === 1 && move(e.clientX)}
          onPointerDown={(e) => move(e.clientX)}
          onKeyDown={(e) => { if (e.key === "ArrowLeft") setPos((p) => Math.max(0, p - 5)); if (e.key === "ArrowRight") setPos((p) => Math.min(100, p + 5)); }}
          role="slider" tabIndex={0} aria-label="Compare manufacturing capability with technological leadership" aria-valuenow={Math.round(pos)} aria-valuemin={0} aria-valuemax={100}
          className="relative mt-14 h-[26rem] cursor-ew-resize touch-none select-none overflow-hidden rounded-2xl border border-border">
          <img src={cad} alt="" className="absolute inset-0 h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-l from-background/90 via-background/30 to-transparent" />
          <div className="absolute bottom-8 right-8 text-right">
            <Cpu className="ml-auto h-8 w-8 text-primary" />
            <p className="mt-3 font-serif text-3xl text-primary">Technological Leadership</p>
            <p className="type-micro mt-2">Design · Engineering · IP · Global markets</p>
          </div>
          <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
            <img src={craft} alt="" className="absolute inset-0 h-full w-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-r from-background/90 via-background/30 to-transparent" />
            <div className="absolute bottom-8 left-8">
              <Factory className="h-8 w-8 text-primary" />
              <p className="mt-3 font-serif text-3xl">Manufacturing Capability</p>
              <p className="type-micro mt-2">Production · Skilled labor · Quality</p>
            </div>
          </div>
          <div className="absolute inset-y-0 w-px bg-primary" style={{ left: `${pos}%` }}>
            <div className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-primary bg-background p-2">
              <ChevronsRight className="h-4 w-4 text-primary" />
            </div>
          </div>
          <p className="type-micro absolute left-1/2 top-5 -translate-x-1/2">Drag to compare</p>
        </div>

        <div className="mt-14 grid gap-8 lg:grid-cols-[12rem_1fr]">
          <p className="type-micro border-l-2 border-primary pl-4 text-foreground">A broader<br />commercial<br />opportunity</p>
          <div className="grid grid-cols-1 overflow-hidden rounded-2xl border border-border sm:grid-cols-2 lg:grid-cols-5">
            {OPPORTUNITY.map((o, i) => (
              <motion.div key={o.t} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }} className="border-border p-6 lg:border-r last:border-r-0">
                <span className="font-serif text-4xl text-primary/40">{String(i + 1).padStart(2, "0")}</span>
                <p className="mt-4 font-serif text-lg leading-snug">{o.t}</p>
                <p className="type-micro mt-2">{o.s}</p>
              </motion.div>
            ))}
          </div>
        </div>
        <p className="mt-12 max-w-3xl font-serif text-xl italic text-primary md:text-2xl">
          The same industrious spirit that built Sialkot's global reputation can now build technology, brands and enterprises of international scale.
        </p>
        <p className="mt-6 text-xs italic text-muted-foreground">Illustrative imagery · Proposed commercial ambition</p>
      </div>
    </section>
  );
}

const STREAMS = [
  { t: "E-Commerce & Global Retail", s: "Products · platforms · distribution", img: retail },
  { t: "Enterprise Software & Procurement", s: "Requirements · systems · tendering", img: software },
  { t: "Creative Production & Events", s: "Professional standards · managed contracts", img: events },
  { t: "Impressions Salon (U.S.)", s: "Marketing · operations", img: salon },
  { t: "Manufacturing & Product Development", s: "Sourcing · quality · market access", img: stitching },
  { t: "Commercial & Financial Research", s: "Opportunity mapping · feasibility", img: research },
];
const INSTITUTION = ["Commercial Discovery", "Product & Technology Development", "Industrial Coordination", "Professional Development", "International Commerce", "Investment & Enterprise Development"];
const GAINED = ["Market understanding, local and international", "Requirements and solution design", "Networked production and service delivery", "Commercial and financial evaluation", "The discipline to scale beyond the individual"];

export function ChapterInstitution() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-120px" });
  const path = (i: number) => `M0 ${50 + i * 100} C 180 ${50 + i * 100}, 220 300, 400 300`;
  return (
    <section className="section-x section-y border-t border-border">
      <div className="mx-auto max-w-7xl">
        <ChapterHead n="04" title="The Making of a" gold="Commercial Institution." lead="Two years of building propositions, testing markets and designing operating systems have shaped an enterprise built to do more than one founder could alone." />

        <div ref={ref} className="relative mt-16 grid items-center gap-8 lg:grid-cols-[22rem_1fr_16rem]">
          <ul className="space-y-3">
            {STREAMS.map((s, i) => (
              <motion.li key={s.t} initial={{ opacity: 0, x: -30 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ delay: i * 0.1, duration: 0.6 }}
                className="group relative overflow-hidden rounded-xl border border-border">
                <img src={s.img} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover opacity-30 transition-opacity group-hover:opacity-50" />
                <div className="relative bg-gradient-to-r from-background via-background/80 to-transparent p-4">
                  <p className="font-serif text-lg leading-tight">{s.t}</p>
                  <p className="type-micro mt-1">{s.s}</p>
                </div>
              </motion.li>
            ))}
          </ul>

          <div className="relative hidden h-full min-h-[28rem] lg:block">
            <svg viewBox="0 0 400 600" preserveAspectRatio="none" className="absolute inset-0 h-full w-full" aria-hidden>
              {STREAMS.map((_, i) => (
                <motion.path key={i} d={path(i)} fill="none" stroke="hsl(var(--primary))" strokeWidth="1.2"
                  initial={{ pathLength: 0, opacity: 0 }} animate={inView ? { pathLength: 1, opacity: 0.8 } : {}} transition={{ duration: 1.4, delay: 0.4 + i * 0.12, ease: "easeInOut" }} />
              ))}
              {inView && STREAMS.map((_, i) => (
                <circle key={`d${i}`} r="3" fill="hsl(var(--primary))">
                  <animateMotion dur={`${3 + i * 0.4}s`} repeatCount="indefinite" begin={`${1.8 + i * 0.2}s`} path={path(i)} />
                </circle>
              ))}
            </svg>
          </div>

          <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={inView ? { opacity: 1, scale: 1 } : {}} transition={{ delay: 1.6, duration: 0.8 }}
            className="relative rounded-2xl border border-primary/50 bg-card/70 p-6 shadow-[0_0_80px_-20px_hsl(var(--primary)/0.5)]">
            <p className="type-micro text-primary">Expanded possibilities</p>
            <ul className="mt-4 space-y-2 text-sm">
              {["New products", "New enterprises", "New markets", "Strategic partnerships", "Long-term value"].map((x) => (
                <li key={x} className="flex items-center gap-2"><span className="h-1.5 w-1.5 rounded-full bg-primary" />{x}</li>
              ))}
            </ul>
          </motion.div>
        </div>

        <div className="mt-20 text-center">
          <p className="type-micro text-primary">The emerging institution</p>
          <p className="mx-auto mt-4 max-w-2xl font-serif text-xl italic">A cross-industry commercial enterprise that can conceive, develop, finance and execute products, services and businesses for global markets.</p>
        </div>
        <div className="mt-10 grid grid-cols-2 overflow-hidden rounded-2xl border border-border md:grid-cols-3 lg:grid-cols-6">
          {INSTITUTION.map((x, i) => (
            <motion.div key={x} initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: i * 0.07 }} className="border-b border-r border-border p-5 text-center">
              <span className="font-serif text-3xl text-primary/40">{String(i + 1).padStart(2, "0")}</span>
              <p className="mt-3 font-serif text-base leading-snug">{x}</p>
            </motion.div>
          ))}
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-[14rem_1fr]">
          <p className="font-serif text-xl italic text-primary">Key capability gained</p>
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {GAINED.map((g) => (
              <li key={g} className="flex gap-2 text-sm text-foreground/85"><Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" />{g}</li>
            ))}
          </ul>
        </div>
        <p className="mx-auto mt-14 max-w-3xl text-center font-serif text-xl italic text-primary md:text-2xl">
          The next step is not simply to do more work. It is to build an organization that can originate and take on increasingly sophisticated work.
        </p>
        <p className="mt-6 text-xs italic text-muted-foreground">Illustrative imagery · Proposed institution; not a depiction of existing premises.</p>
      </div>
    </section>
  );
}

const STAGES = [
  { k: "Existing work", items: ["Digital marketing", "Website development"], img: salon },
  { k: "Requirements identified", items: ["Service capacity", "Booking and payment integration", "Operational controls"], img: tech },
  { k: "Potential commercial development", items: ["Professional tool specifications", "Qualified manufacturing in Pakistan", "Product development", "International distribution"], img: shears },
];

export function ChapterCustomer() {
  const [active, setActive] = useState(0);
  return (
    <section className="section-x section-y border-t border-border">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            <ChapterHead n="05" title="A Customer Beyond a Single" gold="Discipline." lead="The opportunity is not confined to the service that first brought us together." />
            <p className="type-micro mt-10 text-foreground">Impressions Salon / New Jersey, USA</p>
            <p className="mt-1 text-xs italic text-muted-foreground">Public release subject to client approval</p>
            <div className="mt-8 divide-y divide-border rounded-2xl border border-border bg-card/40">
              {[
                { v: <Count to={1470} />, l: "tracked ad conversions" },
                { v: <Count to={2.31} prefix="$" decimals={2} />, l: "approx. cost per tracked conversion" },
                { v: <Count to={126.4} prefix="+" suffix="%" decimals={1} />, l: "year-on-year direction requests" },
              ].map((m, i) => (
                <div key={i} className="flex items-baseline gap-5 p-5">
                  <p className="w-40 font-serif text-4xl leading-none text-primary">{m.v}</p>
                  <p className="text-sm text-muted-foreground">{m.l}</p>
                </div>
              ))}
            </div>
            <p className="mt-3 text-xs italic text-muted-foreground">Reported platform measures, not paid appointments or revenue.</p>
          </div>

          <div className="space-y-4 lg:pt-24">
            {STAGES.map((s, i) => (
              <motion.button type="button" key={s.k} onMouseEnter={() => setActive(i)} onFocus={() => setActive(i)} onClick={() => setActive(i)}
                initial={{ opacity: 0, x: 40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.15 }}
                className={`relative block w-full overflow-hidden rounded-2xl border text-left transition-colors ${active === i ? "border-primary/70" : "border-border"}`}>
                <img src={s.img} alt="" loading="lazy" className={`absolute inset-y-0 right-0 h-full w-1/2 object-cover transition-opacity duration-500 ${active === i ? "opacity-60" : "opacity-20"}`} />
                <div className="relative bg-gradient-to-r from-background via-background/90 to-transparent p-6">
                  <p className="type-micro text-primary">{s.k}</p>
                  <ul className="mt-3 space-y-1.5">
                    {s.items.map((x) => <li key={x} className="flex items-center gap-2 text-sm"><span className="h-1.5 w-1.5 rounded-full bg-primary" />{x}</li>)}
                  </ul>
                </div>
              </motion.button>
            ))}
          </div>
        </div>

        <div className="mt-14 flex flex-wrap items-center gap-4 border-l-2 border-primary pl-6">
          {[{ i: Megaphone, t: "Digital Demand" }, { i: Armchair, t: "Service Delivery" }, { i: Package, t: "Products & Markets" }].map((x, i, arr) => (
            <div key={x.t} className="flex items-center gap-4">
              <motion.div initial={{ opacity: 0.2 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: 0.3 + i * 0.4 }} className="flex items-center gap-3">
                <x.i className="h-7 w-7 text-primary" /><span className="font-serif text-lg">{x.t}</span>
              </motion.div>
              {i < arr.length - 1 && <ChevronsRight className="h-5 w-5 text-primary/60" />}
            </div>
          ))}
        </div>
        <p className="mt-12 font-serif text-xl italic text-primary md:text-2xl">A commercial relationship can reveal opportunities that no single discipline could capture alone.</p>
        <p className="mt-6 text-xs italic text-muted-foreground">Illustrative imagery. Platform actions are not verified sales. Further engagements subject to authorization and feasibility.</p>
      </div>
    </section>
  );
}
