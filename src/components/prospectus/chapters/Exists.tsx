import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { Link } from "react-router-dom";
import { ChevronRight, Nfc, ShieldCheck } from "lucide-react";
import { ChapterHead } from "../Chapters";
import { Chip, Closing, Panel } from "../shared";
import camera from "@/assets/prosp-camera.jpg";
import events from "@/assets/prosp-events.jpg";
import bag from "@/assets/prosp-nfc-bag.jpg";

const JOBS = {
  wedding: { label: "A wedding", crew: ["Creative director", "Lead photographer", "Cinema camera operator", "Gimbal & drone", "Lighting", "Colour grading", "Album design"] },
  product: { label: "A product shoot", crew: ["Art director", "Product photographer", "Set stylist", "Lighting", "Retoucher"] },
  commercial: { label: "A commercial film", crew: ["Director", "Producer", "Cinematographer", "Camera rental", "Sound", "Editor", "Colour grading"] },
} as const;
type Job = keyof typeof JOBS;
const FLOW = ["Brief", "Creative direction", "Production", "Finishing", "Delivery"];

/** 08 — a crew assembles around the outcome. */
export function ChapterPhotography() {
  const [job, setJob] = useState<Job>("wedding");
  const crew = JOBS[job].crew;
  return (
    <section className="section-x section-y">
      <div className="mx-auto max-w-7xl">
        <ChapterHead n="08" title="An Education in" gold="Photography." lead="A studio need not own every resource required to deliver excellent work." />
        <div className="mt-12 flex flex-wrap items-center gap-3">
          <span className="type-micro mr-2">The customer buys</span>
          {(Object.keys(JOBS) as Job[]).map((k) => <Chip key={k} active={job === k} onClick={() => setJob(k)}>{JOBS[k].label}</Chip>)}
        </div>
        <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_1fr]">
          <div className="relative h-[26rem] overflow-hidden rounded-2xl border border-border">
            <img src={job === "wedding" ? events : camera} alt="" className="absolute inset-0 h-full w-full object-cover opacity-50" />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />
            <div className="absolute inset-0 grid place-items-center">
              <div className="rounded-full border border-primary bg-background/80 px-6 py-3 font-serif text-xl">{JOBS[job].label}</div>
            </div>
          </div>
          <div>
            <p className="type-micro">Independent specialists, brought in for this job</p>
            <ul className="mt-4 grid grid-cols-2 gap-3">
              <AnimatePresence mode="popLayout">
                {crew.map((c, i) => (
                  <motion.li key={job + c} layout initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0 }} transition={{ delay: i * 0.07 }}
                    className="rounded-xl border border-border bg-card px-4 py-3 text-sm">
                    {c}
                    <span className="block text-xs text-muted-foreground">Independent · agreed scope</span>
                  </motion.li>
                ))}
              </AnimatePresence>
            </ul>
            <div className="mt-6 grid grid-cols-2 gap-3 text-sm">
              <Panel className="!p-4"><p className="type-micro">Studio owns it all</p><p className="mt-2 text-muted-foreground">{crew.length} people and their equipment paid for all year, busy or not.</p></Panel>
              <Panel className="!p-4 border-primary/50"><p className="type-micro text-primary">Organized crew</p><p className="mt-2 text-muted-foreground">{crew.length} specialists paid for this job, with clear handoffs.</p></Panel>
            </div>
          </div>
        </div>
        <ol className="mt-10 flex flex-wrap items-center gap-2 text-sm">
          {FLOW.map((f, i) => (
            <li key={f} className="flex items-center gap-2">
              <motion.span initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: i * 0.15 }} className="rounded-full border border-primary/50 px-4 py-2 uppercase tracking-widest text-xs">{f}</motion.span>
              {i < FLOW.length - 1 && <ChevronRight className="h-4 w-4 text-primary" />}
            </li>
          ))}
        </ol>
        <Closing line="The lesson extends far beyond photography: sophisticated work can be organized across independent enterprises." fine="Proposed operating model • Illustrative imagery" />
      </div>
    </section>
  );
}

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const WEDDING = [9, 8, 5, 2, 1, 1, 1, 2, 3, 6, 9, 10];
const EXTRA = {
  commercial: { label: "Commercial photography", add: [1, 1, 3, 4, 4, 3, 3, 3, 3, 2, 1, 0] },
  rental: { label: "Equipment rentals", add: [0, 1, 1, 2, 2, 3, 3, 2, 2, 1, 0, 0] },
  post: { label: "International post-production", add: [0, 0, 1, 2, 3, 3, 3, 3, 2, 1, 0, 0] },
} as const;
type Extra = keyof typeof EXTRA;

/** Photographers offer — filling the quiet months. */
export function ChapterPhotographers() {
  const [on, setOn] = useState<Extra[]>([]);
  const toggle = (k: Extra) => setOn((s) => (s.includes(k) ? s.filter((x) => x !== k) : [...s, k]));
  return (
    <section className="section-x section-y">
      <div className="mx-auto max-w-7xl">
        <p className="type-micro">For photographers & filmmakers</p>
        <h2 className="type-display mt-6 max-w-3xl">Your work establishes <span className="text-gold-gradient">your standing.</span></h2>
        <p className="mt-6 font-serif text-xl italic text-foreground/85">Be recognized for what you do, not the price you charge.</p>
        <div className="mt-12 grid gap-8 lg:grid-cols-[1fr_22rem]">
          <Panel>
            <p className="type-micro">Your year of work</p>
            <div className="mt-6 flex h-56 items-end gap-2">
              {MONTHS.map((m, i) => {
                const extra = on.reduce((a, k) => a + EXTRA[k].add[i], 0);
                return (
                  <div key={m} className="flex flex-1 flex-col items-center gap-2">
                    <div className="flex w-full flex-col-reverse overflow-hidden rounded-t" style={{ height: "12rem" }}>
                      <motion.div className="bg-primary" animate={{ height: `${(WEDDING[i] / 12) * 100}%` }} />
                      <motion.div className="bg-primary/40" initial={false} animate={{ height: `${(extra / 12) * 100}%` }} transition={{ type: "spring", stiffness: 90, damping: 18 }} />
                    </div>
                    <span className="text-[10px] text-muted-foreground">{m}</span>
                  </div>
                );
              })}
            </div>
            <div className="mt-6 flex flex-wrap gap-2">
              <span className="flex items-center gap-2 text-xs text-muted-foreground"><span className="h-3 w-3 rounded-sm bg-primary" />Wedding season</span>
              {(Object.keys(EXTRA) as Extra[]).map((k) => <Chip key={k} active={on.includes(k)} onClick={() => toggle(k)}>+ {EXTRA[k].label}</Chip>)}
            </div>
          </Panel>
          <ul className="space-y-4">
            {[
              ["Earn what your work deserves", "Professional rates that reflect your skill, experience and quality."],
              ["Protect your earnings", "Advance funding, clear payment terms and pay for extra work on managed productions."],
              ["Earn beyond wedding season", "Commercial photography, equipment rentals and international post-production."],
              ["Make your earnings go further", "Collective marketing, wholesale production resources and training."],
            ].map(([t, b]) => (
              <li key={t} className="border-l-2 border-primary pl-4"><p className="font-serif text-lg text-primary">{t}</p><p className="text-sm text-muted-foreground">{b}</p></li>
            ))}
            <a href="https://photo-studio.online" target="_blank" rel="noreferrer" className="btn-primary mt-2 inline-flex">Join at photo-studio.online</a>
          </ul>
        </div>
        <Closing line="Earned standing in commerce." fine="Illustrative season pattern. Work availability depends on bookings and qualification." />
      </div>
    </section>
  );
}

const PASSPORT = [
  ["Product details", "Full-grain leather duffel, hand-finished."],
  ["Manufacturer", "Identified Sialkot workshop, owner-verified."],
  ["Materials & origin", "Hide source and tannery recorded."],
  ["Production record", "Batch, date and inspection results."],
  ["Authentication", "Tag signature matches this unit."],
];
const CHAIN = ["Shop-floor records", "Enterprise data", "Product identity", "Authorized market access"];

/** 10 — tap the tag, open the passport. */
export function ChapterTechAsset() {
  const [tapped, setTapped] = useState(false);
  const [open, setOpen] = useState<number | null>(null);
  return (
    <section className="section-x section-y">
      <div className="mx-auto max-w-7xl">
        <ChapterHead n="10" title="Technology as a" gold="Productive Asset." lead="Build capabilities once. Adapt them to the work that follows." />
        <div className="mt-12 grid items-center gap-10 lg:grid-cols-2">
          <div className="relative h-[28rem] overflow-hidden rounded-2xl border border-border">
            <img src={bag} alt="Leather bag with an NFC tag" className="absolute inset-0 h-full w-full object-cover opacity-70" />
            <div className="absolute inset-0 bg-gradient-to-t from-background/90 to-transparent" />
            <button type="button" onClick={() => setTapped(true)} className="absolute bottom-8 left-1/2 flex -translate-x-1/2 items-center gap-3 rounded-full border border-primary bg-background/80 px-6 py-3">
              <span className="relative grid h-8 w-8 place-items-center">
                {!tapped && <span className="absolute inset-0 animate-ping rounded-full bg-primary/40" />}
                <Nfc className="relative h-5 w-5 text-primary" />
              </span>
              {tapped ? "Tag read" : "Tap the tag"}
            </button>
          </div>
          <div className="min-h-[28rem]">
            <AnimatePresence>
              {tapped ? (
                <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="mx-auto max-w-sm rounded-[2rem] border border-border bg-card p-5 shadow-2xl">
                  <p className="flex items-center gap-2 font-serif text-xl"><ShieldCheck className="h-5 w-5 text-primary" />Product passport</p>
                  <ul className="mt-4 divide-y divide-border">
                    {PASSPORT.map(([k, v], i) => (
                      <motion.li key={k} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.15 * i }}>
                        <button type="button" onClick={() => setOpen(open === i ? null : i)} className="flex w-full items-center justify-between py-3 text-left text-sm">
                          {k}<ChevronRight className={`h-4 w-4 transition-transform ${open === i ? "rotate-90" : ""}`} />
                        </button>
                        {open === i && <p className="pb-3 text-xs text-muted-foreground">{v}</p>}
                      </motion.li>
                    ))}
                  </ul>
                  <Link to="/store" className="btn-quiet mt-4 w-full justify-center">See live passported products</Link>
                </motion.div>
              ) : (
                <p className="grid h-full place-items-center text-center text-muted-foreground">The passport opens here.</p>
              )}
            </AnimatePresence>
          </div>
        </div>
        <p className="type-micro mt-14">The same record, reused at every step</p>
        <ol className="mt-4 grid gap-3 md:grid-cols-4">
          {CHAIN.map((c, i) => (
            <motion.li key={c} initial={{ opacity: 0.25 }} animate={{ opacity: tapped ? 1 : 0.25 }} transition={{ delay: tapped ? 0.3 + i * 0.25 : 0 }}
              className="rounded-xl border border-primary/50 p-4 font-serif text-lg">{i + 1}. {c}</motion.li>
          ))}
        </ol>
        <Closing line="Technology becomes valuable when it expands what an enterprise can reliably undertake." fine="Illustrative imagery. Proposed architecture; no deployed industrial system or compliance certification claimed." />
      </div>
    </section>
  );
}
