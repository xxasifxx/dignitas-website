import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { Check, X } from "lucide-react";
import { ChapterHead } from "../Chapters";
import { BeltTracker, Chip, Closing, Panel } from "../shared";
import { useProspectus } from "@/stores/prospectusStore";
import s1 from "@/assets/belt-1-sketch.jpg";
import s2 from "@/assets/belt-2-materials.jpg";
import s3 from "@/assets/belt-3-prototype.jpg";
import s4 from "@/assets/belt-4-production.jpg";
import s5 from "@/assets/belt-5-finished.jpg";

function WithTracker({ children }: { children: React.ReactNode }) {
  return (
    <div className="mt-12 grid gap-8 lg:grid-cols-[1fr_17rem]">
      <div>{children}</div>
      <div className="lg:sticky lg:top-40 lg:self-start"><BeltTracker /></div>
    </div>
  );
}

const FACTS = [
  { q: "Is there established demand abroad?", a: "Yes — lumbar supports sell steadily in the US, UK and EU." },
  { q: "Can it be made in Pakistan?", a: "Yes — Sialkot already sews technical soft goods at scale." },
  { q: "Is the compliance route known?", a: "Partly — medical-device classification differs by market and must be checked." },
];
const OUTCOMES = {
  stop: { t: "Stop", b: "Preserve capital. Nothing is spent beyond the study." },
  pilot: { t: "Pilot", b: "Test a bounded proposition: one market, one small run." },
  full: { t: "Full feasibility", b: "Commission a deeper study before any production." },
} as const;
type Outcome = keyof typeof OUTCOMES;

/** 06 — test the belt, and be allowed to say no. */
export function ChapterDiscovery() {
  const pass = useProspectus((s) => s.passGate);
  const [checked, setChecked] = useState<number[]>([]);
  const [pick, setPick] = useState<Outcome>();
  const ready = checked.length === FACTS.length;
  const choose = (o: Outcome) => { setPick(o); pass("discovery", o === "stop" ? "Stopped — capital preserved" : OUTCOMES[o].t); };
  return (
    <section className="section-x section-y">
      <div className="mx-auto max-w-7xl">
        <ChapterHead n="06" title="The Art of" gold="Commercial Discovery." lead="A worthwhile opportunity is rarely a ready-made business plan." />
        <WithTracker>
          <p className="type-micro">Check the facts before deciding</p>
          <ul className="mt-4 space-y-3">
            {FACTS.map((f, i) => {
              const on = checked.includes(i);
              return (
                <li key={f.q}>
                  <button type="button" onClick={() => setChecked((c) => (on ? c : [...c, i]))}
                    className={`w-full rounded-xl border p-4 text-left transition-colors ${on ? "border-primary/60 bg-primary/5" : "border-border hover:border-primary/40"}`}>
                    <span className="font-serif text-lg">{f.q}</span>
                    {on ? <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mt-1 block text-sm text-muted-foreground">{f.a}</motion.span>
                        : <span className="mt-1 block text-xs text-primary">Check</span>}
                  </button>
                </li>
              );
            })}
          </ul>
          <p className="type-micro mt-10">Then authorize the next step</p>
          <div className="mt-4 grid gap-3 md:grid-cols-3">
            {(Object.keys(OUTCOMES) as Outcome[]).map((o) => (
              <button key={o} type="button" disabled={!ready} onClick={() => choose(o)}
                className={`rounded-xl border p-5 text-left transition-all disabled:opacity-40 ${pick === o ? "border-primary bg-primary/10" : "border-border hover:border-primary/50"}`}>
                <p className="font-serif text-2xl">{OUTCOMES[o].t}</p>
                <p className="mt-2 text-sm text-muted-foreground">{OUTCOMES[o].b}</p>
              </button>
            ))}
          </div>
          {!ready && <p className="mt-3 text-xs text-muted-foreground">Check all three facts first.</p>}
          <AnimatePresence>
            {pick && (
              <motion.p initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="mt-6 rounded-xl border border-primary/40 p-4 text-sm">
                {pick === "stop"
                  ? "Stopping is a valid result. The study cost little and saved the rest. You can keep following the belt to see how the next steps would run."
                  : "Authorized. The belt moves to product development."}
              </motion.p>
            )}
          </AnimatePresence>
          <div className="mt-10 grid gap-4 md:grid-cols-2 text-sm text-muted-foreground">
            <Panel><p className="type-micro">When the customer defines the problem</p><p className="mt-2">A 2025 public procurement inquiry explored utility-bill management, enterprise integrations, certification and continuing support. No contract awarded.</p></Panel>
            <Panel><p className="type-micro">When capability precedes the market</p><p className="mt-2">A November 2026 manufacturing pre-feasibility proposal examined productive capability, potential products and routes to market. Proposed engagement; not an awarded contract.</p></Panel>
          </div>
        </WithTracker>
        <Closing line="The guarantee is an independent process, not a positive conclusion." fine="Selected examples of commercial exploration and proposed work. Illustrative imagery." />
      </div>
    </section>
  );
}

const STAGES = [
  { t: "Concept & specification", b: "Market need, target use and functional requirements.", img: s1, uses: [0, 1] },
  { t: "Materials & design", b: "Performance materials, fit and durability.", img: s2, uses: [1, 2] },
  { t: "Prototyping & validation", b: "Samples, testing and design refinement.", img: s3, uses: [2, 4] },
  { t: "Production & quality", b: "Controlled manufacturing, inspection and compliance.", img: s4, uses: [3, 4] },
  { t: "Market & distribution", b: "Branding, certification, export and retail readiness.", img: s5, uses: [4, 5, 6] },
];
const CAPS = ["Market analysis", "Product definition", "Design & engineering", "Manufacturing coordination", "Compliance & certification", "Branding & packaging", "Market access"];

/** 07 — scrub the belt from sketch to box. */
export function ChapterDevelopment() {
  const pass = useProspectus((s) => s.passGate);
  const [i, setI] = useState(0);
  const set = (v: number) => { setI(v); if (v === STAGES.length - 1) pass("development", "Developed to retail-ready sample"); };
  const st = STAGES[i];
  return (
    <section className="section-x section-y">
      <div className="mx-auto max-w-7xl">
        <ChapterHead n="07" title="From an Idea to a" gold="Manufactured Product." lead="Turning market insight into qualified, manufacturable and commercially viable products." />
        <WithTracker>
          <div className="relative h-[24rem] overflow-hidden rounded-2xl border border-border">
            <AnimatePresence mode="wait">
              <motion.img key={st.img} src={st.img} alt={st.t} initial={{ opacity: 0, scale: 1.05 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.5 }} className="absolute inset-0 h-full w-full object-cover" />
            </AnimatePresence>
            <div className="absolute inset-0 bg-gradient-to-t from-background via-background/30 to-transparent" />
            <div className="absolute bottom-0 p-6">
              <p className="font-serif text-4xl text-primary">{i + 1}</p>
              <p className="font-serif text-2xl">{st.t}</p>
              <p className="text-sm text-foreground/80">{st.b}</p>
            </div>
          </div>
          <label className="mt-6 block">
            <span className="type-micro">Drag to develop the belt</span>
            <input type="range" min={0} max={STAGES.length - 1} value={i} onChange={(e) => set(Number(e.target.value))} className="mt-3 w-full accent-[hsl(var(--primary))]" aria-label="Development stage" />
          </label>
          <div className="mt-2 grid grid-cols-5 text-[11px] text-muted-foreground">{STAGES.map((s, k) => <span key={s.t} className={k === i ? "text-primary" : ""}>{k + 1}</span>)}</div>
          <p className="type-micro mt-8">Capabilities used at this stage</p>
          <ul className="mt-3 flex flex-wrap gap-2">
            {CAPS.map((c, k) => (
              <li key={c} className={`rounded-full border px-3 py-1.5 text-xs transition-all ${st.uses.includes(k) ? "border-primary bg-primary/15 text-foreground" : "border-border text-muted-foreground opacity-50"}`}>{c}</li>
            ))}
          </ul>
          <p className="mt-8 text-sm text-muted-foreground">Dignitas owns the requirement and the commercial rights. The workshop supplies production capability under contract.</p>
        </WithTracker>
        <Closing line="Sialkot's industrial depth, combined with structured product development, can create original products for international markets." fine="Illustrative example based on market research and publicly available information. Product, certification and market requirements are subject to detailed validation." />
      </div>
    </section>
  );
}

const CRITERIA = ["Stitching quality", "Material sourcing", "Capacity", "Price", "Compliance readiness"];
const BIDS = [
  { id: "Workshop A", owner: "A large, well-connected exporter", scores: [3, 4, 5, 3, 2] },
  { id: "Workshop B", owner: "A family firm with 40 staff", scores: [5, 4, 3, 4, 5] },
  { id: "Workshop C", owner: "A company related to a Dignitas founder", scores: [4, 3, 3, 4, 3] },
];
const total = (s: number[]) => s.reduce((a, b) => a + b, 0);

/** 13 — score blind, then see who owns whom. */
export function ChapterMerit() {
  const pass = useProspectus((s) => s.passGate);
  const [awarded, setAwarded] = useState<string>();
  const best = BIDS.reduce((a, b) => (total(b.scores) > total(a.scores) ? b : a));
  return (
    <section className="section-x section-y">
      <div className="mx-auto max-w-7xl">
        <ChapterHead n="13" title="Business on" gold="Merit." lead="Opportunity through open competition, clear standards and impartial execution." />
        <WithTracker>
          <p className="type-micro">Three anonymous responses to the belt's request for proposal</p>
          <div className="mt-4 overflow-x-auto rounded-2xl border border-border">
            <table className="w-full min-w-[34rem] text-sm">
              <thead><tr className="border-b border-border text-left"><th className="p-4 font-normal text-muted-foreground">Criterion</th>{BIDS.map((b) => <th key={b.id} className="p-4 font-serif text-lg font-normal">{b.id}</th>)}</tr></thead>
              <tbody>
                {CRITERIA.map((c, r) => (
                  <tr key={c} className="border-b border-border/60">
                    <td className="p-4 text-muted-foreground">{c}</td>
                    {BIDS.map((b) => <td key={b.id} className="p-4"><span className="flex gap-1">{[1, 2, 3, 4, 5].map((d) => <span key={d} className={`h-2 w-4 rounded-sm ${d <= b.scores[r] ? "bg-primary" : "bg-border"}`} />)}</span></td>)}
                  </tr>
                ))}
                <tr><td className="p-4 type-micro">Total</td>{BIDS.map((b) => <td key={b.id} className="p-4 font-serif text-2xl text-primary">{total(b.scores)}</td>)}</tr>
                <tr><td className="p-4" />{BIDS.map((b) => (
                  <td key={b.id} className="p-4">
                    <button type="button" disabled={!!awarded} onClick={() => { setAwarded(b.id); pass("merit", `${b.id} — ${total(b.scores)}/25`); }}
                      className={`rounded-full border px-3 py-1.5 text-xs ${awarded === b.id ? "border-primary bg-primary text-primary-foreground" : "border-border hover:border-primary/60"} disabled:cursor-default`}>
                      {awarded === b.id ? "Awarded" : "Award"}
                    </button>
                  </td>))}
                </tr>
              </tbody>
            </table>
          </div>
          <AnimatePresence>
            {awarded && (
              <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="mt-6 space-y-3">
                <p className="type-micro">Owners revealed after the award</p>
                {BIDS.map((b) => <p key={b.id} className="text-sm"><span className="font-serif text-lg">{b.id}</span> <span className="text-muted-foreground">— {b.owner}</span></p>)}
                <p className="rounded-xl border border-primary/40 p-4 text-sm">
                  {awarded === best.id ? "You awarded the highest score. Ownership played no part." : `The highest score was ${best.id}. Under a merit process, an award to anyone else must be justified in writing against the criteria.`}
                </p>
              </motion.div>
            )}
          </AnimatePresence>
          <ol className="mt-10 flex flex-wrap gap-2 text-xs uppercase tracking-widest">
            {["Define requirement", "Source & qualify", "Evaluate & select", "Contract & execute", "Verify & close"].map((s, k) => (
              <li key={s} className={`rounded-full border px-4 py-2 ${awarded && k <= 2 ? "border-primary text-primary" : "border-border text-muted-foreground"}`}>{s}</li>
            ))}
          </ol>
        </WithTracker>
        <Closing line="Commercial participation is independent of company ownership." fine="Proposed operating model. Processes and participation terms may vary by engagement. Illustrative workshops and scores." />
      </div>
    </section>
  );
}

const NEEDS = [
  { id: "team", t: "Build the team and shared systems", right: "equity" },
  { id: "proto", t: "Engineer and test prototypes", right: "dev" },
  { id: "order", t: "Fund the first authorized order", right: "trade" },
] as const;
const CAPITAL = {
  equity: { t: "Founding equity", b: "Builds the institution: leadership, systems and shared capabilities." },
  dev: { t: "Development capital", b: "Commissions research, engineering, prototypes and market validation." },
  trade: { t: "Transaction finance", b: "Funds authorized orders and working-capital cycles against defined terms." },
} as const;
type Cap = keyof typeof CAPITAL;
const WHY_NOT: Record<string, string> = {
  "team:dev": "Development capital is for a specific product. A team serves every product.",
  "team:trade": "Transaction finance is repaid from one order. A team is not.",
  "proto:equity": "Founding equity builds the institution. One product's prototypes should carry their own budget.",
  "proto:trade": "There is no order yet to finance a prototype against.",
  "order:equity": "Using founding equity for one order ties up long-term money in short-term stock.",
  "order:dev": "The order is already authorized. Development money is for what is not yet proven.",
};

/** 14 — match each need to the right money. */
export function ChapterCapital() {
  const pass = useProspectus((s) => s.passGate);
  const [sel, setSel] = useState<string>();
  const [placed, setPlaced] = useState<Record<string, Cap>>({});
  const [msg, setMsg] = useState<string>();
  const place = (c: Cap) => {
    if (!sel) return;
    const need = NEEDS.find((n) => n.id === sel)!;
    if (need.right === c) {
      const next = { ...placed, [sel]: c };
      setPlaced(next); setMsg(undefined); setSel(undefined);
      if (Object.keys(next).length === NEEDS.length) pass("capital", "Three needs, three kinds of money");
    } else setMsg(WHY_NOT[`${sel}:${c}`]);
  };
  return (
    <section className="section-x section-y">
      <div className="mx-auto max-w-7xl">
        <ChapterHead n="14" title="The Architecture of" gold="Commercial Investment." lead="Different undertakings require different capital, obligations and measures of success." />
        <WithTracker>
          <p className="type-micro">1. Pick one of the belt's needs</p>
          <div className="mt-3 flex flex-wrap gap-2">
            {NEEDS.filter((n) => !placed[n.id]).map((n) => <Chip key={n.id} active={sel === n.id} onClick={() => { setSel(n.id); setMsg(undefined); }}>{n.t}</Chip>)}
            {Object.keys(placed).length === NEEDS.length && <p className="text-sm text-primary">All matched.</p>}
          </div>
          <p className="type-micro mt-8">2. Place it with the right capital</p>
          <div className="mt-3 grid gap-3 md:grid-cols-3">
            {(Object.keys(CAPITAL) as Cap[]).map((c) => (
              <button key={c} type="button" onClick={() => place(c)} disabled={!sel}
                className={`min-h-[12rem] rounded-2xl border p-5 text-left transition-colors ${sel ? "border-primary/50 hover:bg-primary/5" : "border-border"} disabled:cursor-default`}>
                <p className="font-serif text-2xl">{CAPITAL[c].t}</p>
                <p className="mt-2 text-sm text-muted-foreground">{CAPITAL[c].b}</p>
                <div className="mt-4 space-y-2">
                  {NEEDS.filter((n) => placed[n.id] === c).map((n) => (
                    <motion.p key={n.id} initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="flex items-center gap-2 rounded-lg bg-primary/15 px-3 py-2 text-xs"><Check className="h-3.5 w-3.5 text-primary" />{n.t}</motion.p>
                  ))}
                </div>
              </button>
            ))}
          </div>
          <AnimatePresence>{msg && <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="mt-4 flex items-start gap-2 rounded-xl border border-destructive/50 p-4 text-sm"><X className="mt-0.5 h-4 w-4 shrink-0 text-destructive" />{msg}</motion.p>}</AnimatePresence>
          <p className="mt-8 text-sm text-muted-foreground">Before any money is committed: evidence and alternatives, a defined mandate, an authorized commitment, then measured outcomes.</p>
        </WithTracker>
        <Closing line="Capital should expand the capacity to create value, not merely the volume of activity." fine="Proposed investment architecture. No funding commitments or returns guaranteed. Illustrative imagery." />
      </div>
    </section>
  );
}

const A = [9, 8, 6, 3, 2, 2, 3, 4, 6, 8, 9, 9];
const B = [2, 3, 4, 7, 9, 9, 8, 6, 4, 3, 2, 2];

/** 09 — two busy seasons, one lab. */
export function ChapterShared() {
  const pass = useProspectus((s) => s.passGate);
  const [shared, setShared] = useState(false);
  const toggle = () => { const v = !shared; setShared(v); if (v) pass("shared", "Testing lab shared with Enterprise B"); };
  const w = 600, h = 200, step = w / 11;
  const line = (d: number[]) => d.map((v, i) => `${i ? "L" : "M"}${i * step},${h - v * 20}`).join(" ");
  const idleA = A.reduce((a, v) => a + (10 - v), 0), idleB = B.reduce((a, v) => a + (10 - v), 0);
  const idleShared = A.reduce((a, v, i) => a + Math.max(0, 12 - v - B[i]), 0);
  return (
    <section className="section-x section-y">
      <div className="mx-auto max-w-7xl">
        <ChapterHead n="09" title="The Economics of" gold="Shared Capabilities." lead="Own what makes sense. Access what makes more possible." />
        <WithTracker>
          <p className="text-sm text-muted-foreground">The belt needs a testing lab. Enterprise B, a sports-goods maker, needs one too, but its busy months are the belt's quiet ones.</p>
          <div className="mt-6 flex gap-2">
            <Chip active={!shared} onClick={() => shared && toggle()}>Each owns a lab</Chip>
            <Chip active={shared} onClick={() => !shared && toggle()}>One shared lab</Chip>
          </div>
          <Panel className="mt-6">
            <svg viewBox={`0 0 ${w} ${h + 20}`} className="w-full" role="img" aria-label="Monthly lab demand for two enterprises">
              <line x1="0" x2={w} y1={h - (shared ? 12 : 10) * 20} y2={h - (shared ? 12 : 10) * 20} className="stroke-muted-foreground" strokeDasharray="4 4" />
              <motion.path d={line(A)} fill="none" className="stroke-primary" strokeWidth="3" />
              <motion.path animate={{ d: shared ? line(A.map((v, i) => v + B[i])) : line(B) }} fill="none" className="stroke-foreground/60" strokeWidth="3" />
            </svg>
            <div className="mt-3 flex flex-wrap gap-4 text-xs text-muted-foreground">
              <span className="flex items-center gap-2"><span className="h-1 w-5 bg-primary" />Belt (Enterprise A)</span>
              <span className="flex items-center gap-2"><span className="h-1 w-5 bg-foreground/60" />{shared ? "A + B combined" : "Enterprise B"}</span>
              <span>Dashed: lab capacity</span>
            </div>
          </Panel>
          <div className="mt-6 grid gap-3 md:grid-cols-2">
            <Panel><p className="type-micro">Labs to fund</p><p className="mt-2 font-serif text-4xl text-primary">{shared ? 1 : 2}</p></Panel>
            <Panel><p className="type-micro">Idle lab-months (illustrative)</p><p className="mt-2 font-serif text-4xl text-primary">{shared ? idleShared : idleA + idleB}</p></Panel>
          </div>
          <p className="mt-6 rounded-xl bg-primary px-5 py-3 text-sm text-primary-foreground">Capacity, quality, access rights and total cost must be verified.</p>
        </WithTracker>
        <Closing line="The objective is not to own everything. It is to expand what an enterprise can credibly undertake." fine="Proposed operating principles • Illustrative imagery • No realized savings claimed." />
      </div>
    </section>
  );
}
