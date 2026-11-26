import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { Link } from "react-router-dom";
import { Check } from "lucide-react";
import { ChapterHead } from "../Chapters";
import { Chip, Closing, Panel } from "../shared";
import { supabase } from "@/integrations/supabase/client";
import { useProspectus, type Seat } from "@/stores/prospectusStore";
import machinist from "@/assets/prosp-machinist.jpg";
import camera from "@/assets/prosp-camera.jpg";
import research from "@/assets/prosp-research.jpg";
import boardroom from "@/assets/prosp-boardroom.jpg";

const LEVELS = [
  { t: "Junior", b: "Defined tasks under direction." },
  { t: "Associate", b: "Independent technical execution." },
  { t: "Senior", b: "Judgment and accountable outcomes." },
  { t: "Lead", b: "Coordinating interdependent work." },
  { t: "Master", b: "Demonstrated organizational capability." },
];
const TRADES = {
  machinist: { label: "Machinist", img: machinist, ev: ["Runs set-ups from a drawing", "Holds tolerance without supervision", "Signs off first-article inspection", "Plans a cell's weekly production", "Runs a qualified workshop others contract"] },
  director: { label: "Film director", img: camera, ev: ["Operates on a directed shoot", "Delivers a shoot to an agreed brief", "Owns the creative result for a client", "Runs a multi-specialist production", "Runs a studio others rely on"] },
  coordinator: { label: "Trade coordinator", img: research, ev: ["Prepares shipping documents", "Clears a consignment alone", "Resolves a disputed delivery", "Coordinates a multi-supplier order", "Runs a trade desk with its own clients"] },
} as const;
type Trade = keyof typeof TRADES;

/** 11 — same five rungs in any trade. */
export function ChapterStandard() {
  const [trade, setTrade] = useState<Trade>("machinist");
  const [lvl, setLvl] = useState(0);
  const t = TRADES[trade];
  return (
    <section className="section-x section-y">
      <div className="mx-auto max-w-7xl">
        <ChapterHead n="11" title="A New Standard of" gold="Professional Excellence." lead="Skill earns a living. Verified responsibility opens new possibilities." />
        <div className="mt-12 flex flex-wrap gap-2">
          {(Object.keys(TRADES) as Trade[]).map((k) => <Chip key={k} active={trade === k} onClick={() => setTrade(k)}>{TRADES[k].label}</Chip>)}
        </div>
        <div className="mt-8 grid gap-8 lg:grid-cols-[18rem_1fr]">
          <div className="relative h-80 overflow-hidden rounded-2xl border border-border lg:h-auto">
            <img src={t.img} alt="" className="absolute inset-0 h-full w-full object-cover opacity-70" />
            <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent" />
            <p className="absolute bottom-4 left-4 font-serif text-2xl">{t.label}</p>
          </div>
          <div>
            <ol className="grid grid-cols-5 gap-2">
              {LEVELS.map((l, i) => (
                <li key={l.t}>
                  <button type="button" onClick={() => setLvl(i)} aria-pressed={lvl === i}
                    style={{ height: `${6 + i * 1.6}rem` }}
                    className={`flex w-full flex-col justify-end rounded-xl border p-3 text-left transition-colors ${i <= lvl ? "border-primary bg-primary/15" : "border-border"} ${i === 4 ? "bg-primary/25" : ""}`}>
                    <span className="text-[11px] uppercase tracking-widest">{l.t}</span>
                  </button>
                </li>
              ))}
            </ol>
            <AnimatePresence mode="wait">
              <motion.div key={trade + lvl} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="mt-6">
                <p className="font-serif text-2xl">{LEVELS[lvl].t}: <span className="italic text-muted-foreground">{LEVELS[lvl].b}</span></p>
                <p className="mt-3 text-sm"><span className="type-micro mr-2 text-primary">Evidence</span>{t.ev[lvl]}</p>
                {lvl === 4 && <p className="mt-2 text-xs text-muted-foreground">Master means house or organizational capability, not merely seniority.</p>}
              </motion.div>
            </AnimatePresence>
            <p className="mt-8 text-sm text-muted-foreground">Each rung is earned through evidence of work, a role-specific assessment and, where appropriate, recognized credentials. Technical mastery and managerial responsibility are separate, and both are recognized.</p>
          </div>
        </div>
        <Closing line="Make professional responsibility verifiable, commercially valuable and transferable across industries." fine="Illustrative imagery. Proposed framework; no external accreditation or endorsement claimed." />
      </div>
    </section>
  );
}

const LOOP = [
  { t: "Originate", alone: "Find the idea yourself", within: "Bring the idea; others help test it" },
  { t: "Evaluate", alone: "Judge it alone", within: "Independent evaluation against standards" },
  { t: "Authorize", alone: "Bet your own savings", within: "Approved with defined decision rights and capital" },
  { t: "Execute", alone: "Hire, buy and build everything", within: "Draw on shared specialists, capital and systems" },
  { t: "Learn", alone: "Lessons stay with you", within: "Lessons improve the next undertaking" },
];

/** 15 — build alone or within. */
export function ChapterLeaders() {
  const [within, setWithin] = useState(false);
  return (
    <section className="section-x section-y">
      <div className="mx-auto max-w-7xl">
        <ChapterHead n="15" title="Experienced Leadership," gold="Expanded Possibilities." lead="An institution should multiply entrepreneurial judgment, not merely execute the founder's ideas." />
        <div className="mt-12 flex gap-2">
          <Chip active={!within} onClick={() => setWithin(false)}>Build alone</Chip>
          <Chip active={within} onClick={() => setWithin(true)}>Develop within an institution</Chip>
        </div>
        <ol className="mt-8 grid gap-3 md:grid-cols-5">
          {LOOP.map((s, i) => (
            <li key={s.t} className={`rounded-2xl border p-5 transition-colors ${within ? "border-primary/60 bg-primary/5" : "border-border"}`}>
              <p className="font-serif text-3xl text-primary">{i + 1}</p>
              <p className="mt-2 font-serif text-xl">{s.t}</p>
              <AnimatePresence mode="wait"><motion.p key={String(within)} initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mt-2 text-sm text-muted-foreground">{within ? s.within : s.alone}</motion.p></AnimatePresence>
            </li>
          ))}
        </ol>
        <Panel className="mt-6 flex items-center gap-6">
          <p className="type-micro">Carried by you</p>
          <div className="h-2 flex-1 overflow-hidden rounded-full bg-border"><motion.div className="h-full bg-primary" animate={{ width: within ? "35%" : "100%" }} transition={{ type: "spring", stiffness: 70, damping: 15 }} /></div>
          <p className="font-serif text-2xl text-primary">{within ? "Your judgment" : "Everything"}</p>
        </Panel>
        <Closing line="The institution must be more valuable to capable people than what they could build independently." fine="Proposed leadership model • Illustrative imagery • No appointments or commitments implied." />
      </div>
    </section>
  );
}

const ROLES = [
  { t: "Founding shareholders", gives: "Initial capital, strategic direction and long-term stewardship.", oversees: "Appoint the board." },
  { t: "Board of directors", gives: "Experience, networks and independent oversight.", oversees: "Approve strategy and hold executives to account." },
  { t: "Executive leadership", gives: "Originate, structure and execute approved undertakings.", oversees: "Run the programme day to day." },
  { t: "Institutional capital", gives: "Development, scale and market expansion through structured investment.", oversees: "Agreed reporting on the undertakings it funds." },
];
const ROADMAP = ["Form the company", "Establish governance", "Capitalize the platform", "Launch priority undertakings", "Scale and reinvest"];

/** 16 — tap a role in the structure. */
export function ChapterFounding() {
  const [r, setR] = useState(0);
  return (
    <section className="section-x section-y">
      <div className="mx-auto max-w-7xl">
        <ChapterHead n="16" title="The Founding" gold="Proposition." lead="A shared platform to originate, build and scale commercially viable undertakings across industries and markets." />
        <div className="mt-12 grid gap-8 lg:grid-cols-[1fr_1fr]">
          <div className="relative overflow-hidden rounded-2xl border border-border p-6">
            <img src={boardroom} alt="" className="absolute inset-0 h-full w-full object-cover opacity-20" />
            <div className="relative grid gap-3">
              {ROLES.map((x, i) => (
                <button key={x.t} type="button" onClick={() => setR(i)} aria-pressed={r === i} style={{ marginLeft: `${i % 2 ? 8 : 0}%` }}
                  className={`rounded-xl border bg-background/80 p-4 text-left font-serif text-xl transition-colors ${r === i ? "border-primary text-primary" : "border-border hover:border-primary/50"}`}>{x.t}</button>
              ))}
            </div>
          </div>
          <AnimatePresence mode="wait">
            <motion.div key={r} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0 }}>
              <Panel className="h-full">
                <p className="font-serif text-3xl">{ROLES[r].t}</p>
                <p className="type-micro mt-6 text-primary">Gives</p><p className="mt-1 text-muted-foreground">{ROLES[r].gives}</p>
                <p className="type-micro mt-6 text-primary">Oversees</p><p className="mt-1 text-muted-foreground">{ROLES[r].oversees}</p>
              </Panel>
            </motion.div>
          </AnimatePresence>
        </div>
        <p className="type-micro mt-12">Formation roadmap</p>
        <ol className="mt-4 grid gap-3 md:grid-cols-5">
          {ROADMAP.map((s, i) => (
            <li key={s} className={`rounded-xl border p-4 ${i === 0 ? "border-primary bg-primary/10" : "border-border text-muted-foreground"}`}>
              <p className="font-serif text-2xl">{i + 1}</p><p className="text-sm">{s}</p>
              {i === 0 && <p className="mt-2 flex items-center gap-1 text-xs text-primary"><span className="h-2 w-2 animate-pulse rounded-full bg-primary" />Now</p>}
            </li>
          ))}
        </ol>
        <Closing line="A professionally governed enterprise for enduring commercial value." fine="Proposed structure and roadmap. No offer of shares, no investment solicitation, and no guarantees of performance." />
      </div>
    </section>
  );
}

const AREAS = [
  { t: "Product development & manufacturing", prep: "Samples, tooling capability and production capacity records." },
  { t: "Technology & computing", prep: "Software, systems and compute you can supply, with references." },
  { t: "Facilities & equipment", prep: "Premises and operational infrastructure available to share or lease." },
  { t: "Research & testing", prep: "Engineering, validation and compliance testing you can perform." },
  { t: "Trade & market development", prep: "Sourcing, branding and distribution experience by market." },
  { t: "Professional development", prep: "Qualifications, assessment and training you can deliver." },
];
const STEPS = ["Define requirements", "Authorize expenditure", "Invite proposals", "Evaluate impartially", "Award contracts"];

/** 17 — pick your area, see what to prepare. */
export function ChapterProgramme() {
  const [a, setA] = useState<number>();
  return (
    <section className="section-x section-y">
      <div className="mx-auto max-w-7xl">
        <ChapterHead n="17" title="The Commercial" gold="Programme." lead="From institutional ambition to defined commercial requirements." />
        <p className="type-micro mt-12">Which area would you supply?</p>
        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {AREAS.map((x, i) => (
            <button key={x.t} type="button" onClick={() => setA(i)} aria-pressed={a === i}
              className={`rounded-2xl border p-5 text-left transition-colors ${a === i ? "border-primary bg-primary/10" : "border-border hover:border-primary/50"}`}>
              <p className="font-serif text-xl">{x.t}</p>
              {a === i && <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mt-3 text-sm"><span className="type-micro mr-2 text-primary">Prepare</span>{x.prep}</motion.p>}
            </button>
          ))}
        </div>
        <p className="type-micro mt-10">Where the proposed December 2026 programme stands</p>
        <ol className="mt-4 grid gap-3 md:grid-cols-5">
          {STEPS.map((s, i) => (
            <li key={s} className={`rounded-xl border p-4 text-sm ${i === 0 ? "border-primary bg-primary/10" : "border-border text-muted-foreground"}`}>
              {s}{i === 0 && <span className="mt-1 block text-xs text-primary">In progress</span>}
            </li>
          ))}
        </ol>
        <Closing line="The programme is an invitation to prepare for worthwhile work, not a promise of contracts." fine="Proposed December 2026 programme • Subject to authorization and resources • Advance notice, not an invitation to bid • Illustrative imagery." />
      </div>
    </section>
  );
}

const OUTCOMES = [
  { t: "Viable enterprises", to: "discovery" },
  { t: "Professional advancement", to: "professional-standard" },
  { t: "Technological leadership", to: "technology-asset" },
  { t: "Global opportunity", to: "beyond-export" },
  { t: "Productive communities", to: "shared-capabilities" },
  { t: "Enduring value", to: "founding" },
];
const SEATS: Record<Seat, { t: string; next: string }> = {
  capital: { t: "Capital partner", next: "Be informed of the founding round when it opens." },
  leadership: { t: "Leadership or board", next: "A conversation about a founding or executive role." },
  supplier: { t: "Supplier or manufacturer", next: "Advance notice of programme requirements in your area." },
  professional: { t: "Professional", next: "Information on qualification and managed work." },
  client: { t: "Client", next: "A conversation about work you need done." },
};

/** 18 — outcomes lead back; seat leads forward. */
export function ChapterProsperity() {
  const { seat, setSeat, gates, visited } = useProspectus();
  const [form, setForm] = useState({ name: "", org: "", email: "", phone: "" });
  const [state, setState] = useState<"idle" | "sending" | "done" | "error">("idle");
  const valid = form.name.trim() && /\S+@\S+\.\S+/.test(form.email);
  const send = async () => {
    if (!seat || !valid) return;
    setState("sending");
    const notes = [`Seat: ${SEATS[seat].t}`, `Chapters read: ${visited.join(", ") || "none"}`, `Belt decisions: ${Object.values(gates).join("; ") || "none"}`].join("\n");
    const { error } = await supabase.from("pipeline_leads").insert({
      company_name: form.org.trim() || form.name.trim(),
      contact_name: form.name.trim(),
      email: form.email.trim(),
      phone: form.phone.trim() || null,
      notes,
      source_path: "/prospectus",
      pipeline_sources: ["prospectus", `seat:${seat}`],
    });
    setState(error ? "error" : "done");
  };
  return (
    <section className="section-x section-y">
      <div className="mx-auto max-w-7xl">
        <ChapterHead n="18" title="What" gold="Prosperity Makes Possible." lead="Commercial enterprise creates more than profit. It creates opportunity, capability and long-term value." />
        <div className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {OUTCOMES.map((o) => (
            <Link key={o.t} to={`/prospectus/${o.to}`} className="group rounded-2xl border border-border p-5 transition-colors hover:border-primary/60">
              <p className="font-serif text-xl">{o.t}</p>
              <p className="mt-2 text-xs text-primary">See how it is produced →</p>
            </Link>
          ))}
        </div>
        <p className="mx-auto mt-16 max-w-3xl text-center font-serif text-2xl italic text-primary md:text-3xl">Our ambition is simple: to build, operate and grow businesses that create lasting economic value — for our partners, our community and the next generation.</p>

        <div id="register" className="mx-auto mt-20 max-w-3xl">
          <h3 className="font-serif text-4xl">Where would you sit?</h3>
          <div className="mt-6 flex flex-wrap gap-2">
            {(Object.keys(SEATS) as Seat[]).map((s) => <Chip key={s} active={seat === s} onClick={() => setSeat(s)}>{SEATS[s].t}</Chip>)}
          </div>
          <AnimatePresence>
            {seat && state !== "done" && (
              <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
                <Panel className="mt-6">
                  <p className="text-sm text-muted-foreground">What happens next: {SEATS[seat].next}</p>
                  <p className="mt-2 text-xs text-muted-foreground">We will include what you explored: {visited.length} chapters{Object.keys(gates).length ? `, ${Object.keys(gates).length} belt decisions` : ""}.</p>
                  <div className="mt-6 grid gap-3 sm:grid-cols-2">
                    {([["name", "Your name"], ["org", "Company (optional)"], ["email", "Email"], ["phone", "WhatsApp (optional)"]] as const).map(([k, l]) => (
                      <label key={k} className="text-sm">
                        <span className="text-muted-foreground">{l}</span>
                        <input value={form[k]} maxLength={200} onChange={(e) => setForm({ ...form, [k]: e.target.value })} type={k === "email" ? "email" : "text"}
                          className="mt-1 w-full rounded-lg border border-border bg-background px-3 py-2 outline-none focus:border-primary" />
                      </label>
                    ))}
                  </div>
                  <div className="mt-6 flex flex-wrap items-center gap-4">
                    <button type="button" onClick={send} disabled={!valid || state === "sending"} className="btn-primary disabled:opacity-50">{state === "sending" ? "Sending…" : "Register interest"}</button>
                    <a href={`https://wa.me/923091617191?text=${encodeURIComponent(`Dignitas prospectus — ${SEATS[seat].t}`)}`} target="_blank" rel="noreferrer" className="btn-quiet">Or message on WhatsApp</a>
                  </div>
                  {state === "error" && <p className="mt-3 text-sm text-destructive">That didn't send. Please try again, or use WhatsApp.</p>}
                  <p className="mt-4 text-xs text-muted-foreground">This is a registration of interest. It is not an offer of shares or a solicitation of investment.</p>
                </Panel>
              </motion.div>
            )}
            {state === "done" && <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mt-6 flex items-center gap-2 rounded-xl border border-primary p-5"><Check className="h-5 w-5 text-primary" />Received. We will be in touch about the next step for your seat.</motion.p>}
          </AnimatePresence>
        </div>
        <p className="mt-16 text-center text-xs text-muted-foreground">A long-term commercial ambition. Not a guarantee of results. Subject to informed participation and disciplined execution.</p>
      </div>
    </section>
  );
}
