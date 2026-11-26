import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowDown, ArrowLeft, ArrowRight, Loader2, Sparkles, X } from "lucide-react";
import { useEffect, useRef } from "react";
import { supabase } from "@/integrations/supabase/client";
import { CHAPTERS, SECTIONS } from "./registry";
import { Chip } from "./shared";
import { LiveRails } from "./LiveRails";
import { ChapterPage } from "./ChapterPage";
import { ChapterAnswer } from "./ChapterAnswer";

const ROLES = [
  { id: "capital", label: "Capital partner", hint: "e.g. How do you avoid wasting money on bad ideas?" },
  { id: "manufacturer", label: "Manufacturer", hint: "e.g. How would my factory win work, and who owns the product?" },
  { id: "buyer", label: "Procurement buyer", hint: "e.g. How can I trust quality and delivery from Pakistan?" },
] as const;
type Role = (typeof ROLES)[number]["id"];
type Path = { summary: string; steps: { slug: string; why: string; connects: string }[] };

/** Visitor states their role and question; Lovable AI suggests an ordered chapter path. */
export function PathFinder() {
  const [role, setRole] = useState<Role | undefined>(() => (sessionStorage.getItem("dignitas-role") as Role) || undefined);
  useEffect(() => { if (role) sessionStorage.setItem("dignitas-role", role); }, [role]);
  const [q, setQ] = useState("");
  const [email, setEmail] = useState(() => sessionStorage.getItem("dignitas-email") ?? "");
  const [name, setName] = useState("");
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState<string>();
  const [path, setPath] = useState<Path>(() => { try { return JSON.parse(sessionStorage.getItem("dignitas-path") || "null") ?? undefined; } catch { return undefined; } });
  const [step, setStep] = useState<number | null>(null);
  useEffect(() => { if (path) sessionStorage.setItem("dignitas-path", JSON.stringify(path)); }, [path]);

  const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
  const ask = async () => {
    if (!role || !q.trim() || !emailOk || busy) return;
    sessionStorage.setItem("dignitas-email", email.trim());
    setBusy(true); setErr(undefined); setPath(undefined); setStep(null);
    const chapters = CHAPTERS.map((c) => ({ slug: c.slug, title: c.title, summary: c.summary, section: SECTIONS.find((s) => s.id === c.section)!.label }));
    const { data, error } = await supabase.functions.invoke("prospectus-path", { body: { role, question: q.trim(), chapters, email: email.trim(), name: name.trim() } });
    setBusy(false);
    if (error) {
      let msg = "The suggestion failed. Please try again.";
      try { const b = await (error as { context?: Response }).context?.json(); if (b?.error) msg = b.error; } catch { /* keep default */ }
      setErr(msg); return;
    }
    setPath(data as Path);
  };

  const hint = ROLES.find((r) => r.id === role)?.hint ?? "What do you want to understand?";

  return (
    <section className="section-x section-y border-t border-border">
      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[1fr_1.1fr]">
        <div>
          <p className="type-micro flex items-center gap-2"><Sparkles className="h-3.5 w-3.5 text-primary" />A reading path for you</p>
          <h2 className="type-display mt-4 max-w-xl">Tell us who you are. <span className="text-gold-gradient">We'll suggest where to start.</span></h2>
          <p className="type-micro mt-10">I am a</p>
          <div className="mt-3 flex flex-wrap gap-2">{ROLES.map((r) => <Chip key={r.id} active={role === r.id} onClick={() => setRole(r.id)}>{r.label}</Chip>)}</div>
          <label className="mt-8 block">
            <span className="type-micro">I want to understand</span>
            <textarea value={q} onChange={(e) => setQ(e.target.value)} maxLength={600} rows={3} placeholder={hint}
              className="mt-3 w-full rounded-xl border border-border bg-background p-4 text-sm outline-none focus:border-primary" />
          </label>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} maxLength={255} placeholder="Email (required)" aria-label="Email"
              className="rounded-xl border border-border bg-background p-3 text-sm outline-none focus:border-primary" />
            <input value={name} onChange={(e) => setName(e.target.value)} maxLength={120} placeholder="Name (optional)" aria-label="Name"
              className="rounded-xl border border-border bg-background p-3 text-sm outline-none focus:border-primary" />
          </div>
          <p className="mt-2 text-xs text-muted-foreground">We keep your email with your path so Dignitas can follow up. No mailing list.</p>
          <button type="button" onClick={ask} disabled={!role || !q.trim() || !emailOk || busy} className="btn-primary mt-4 disabled:opacity-50">
            {busy ? <><Loader2 className="h-4 w-4 animate-spin" /> Working out your path…</> : "Suggest my path"}
          </button>
          {err && <p className="mt-4 text-sm text-destructive">{err}</p>}
          <p className="mt-4 text-xs text-muted-foreground">AI-powered suggestion. It points you to chapters; it does not add claims to them.</p>
        </div>

        <div aria-live="polite">
          <AnimatePresence mode="wait">
            {path ? (
              <motion.div key="path" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}>
                <p className="font-serif text-xl italic text-foreground/85">{path.summary}</p>
                <ol className="mt-6">
                  {path.steps.map((s, i) => {
                    const c = CHAPTERS.find((x) => x.slug === s.slug)!;
                    return (
                      <motion.li key={s.slug} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.15 }}>
                        <Link to={`/prospectus/${c.slug}`} className="group flex gap-4 rounded-2xl border border-border p-4 transition-colors hover:border-primary/60">
                          <img src={c.img} alt="" className="h-16 w-16 shrink-0 rounded-lg object-cover" />
                          <span>
                            <span className="type-micro text-primary">Step {i + 1} · {SECTIONS.find((x) => x.id === c.section)?.label}</span>
                            <span className="mt-1 block font-serif text-lg">{c.title}</span>
                            <span className="mt-1 block text-sm text-muted-foreground">{s.why}</span>
                          </span>
                        </Link>
                        <p className="flex items-start gap-2 py-3 pl-8 text-xs text-muted-foreground">
                          {i < path.steps.length - 1 && <ArrowDown className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary" />}{s.connects}
                        </p>
                      </motion.li>
                    );
                  })}
                </ol>
                <button type="button" onClick={() => setStep(0)} className="btn-primary">Follow this path here</button>
              </motion.div>
            ) : (
              <motion.div key="empty" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="grid h-full min-h-[18rem] place-items-center rounded-2xl border border-dashed border-border p-8 text-center text-sm text-muted-foreground">
                {busy ? "Reading the prospectus for you…" : "Your suggested chapters will appear here, with how each one leads to the next."}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
      {path && step !== null && <GuidedPath path={path} step={step} setStep={setStep} role={role ?? "buyer"} />}
    </section>
  );
}

/** Renders the recommended chapters inline, one at a time, with the reason and the link to the next. */
function GuidedPath({ path, step, setStep, role }: { role: Role; path: Path; step: number; setStep: (n: number | null) => void }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => { ref.current?.scrollIntoView({ behavior: "smooth", block: "start" }); }, [step]);
  const s = path.steps[step];
  const c = CHAPTERS.find((x) => x.slug === s.slug)!;
  const last = step === path.steps.length - 1;
  return (
    <div ref={ref} className="mx-auto mt-16 max-w-7xl scroll-mt-24 overflow-hidden rounded-3xl border border-primary/40">
      <div className="sticky top-16 z-20 flex flex-wrap items-center gap-2 border-b border-border bg-background/95 p-3 backdrop-blur md:top-20">
        <span className="type-micro mr-2 text-primary">Your path</span>
        {path.steps.map((p, i) => {
          const ch = CHAPTERS.find((x) => x.slug === p.slug)!;
          return (
            <button key={p.slug} type="button" onClick={() => setStep(i)} aria-current={i === step ? "step" : undefined}
              className={`rounded-full border px-3 py-1.5 text-xs transition-colors ${i === step ? "border-primary bg-primary text-primary-foreground" : i < step ? "border-primary/50 text-primary" : "border-border text-muted-foreground"}`}>
              {i + 1}. <span className="hidden sm:inline">{ch.title}</span>
            </button>
          );
        })}
        <button type="button" onClick={() => setStep(null)} className="ml-auto rounded-full p-2 hover:bg-muted" aria-label="Close path"><X className="h-4 w-4" /></button>
      </div>
      <div className="section-x bg-card/50 py-6">
        <p className="type-micro text-primary">Step {step + 1} of {path.steps.length} · why this chapter</p>
        <p className="mt-2 max-w-3xl font-serif text-xl italic">{s.why}</p>
      </div>
      <AnimatePresence mode="wait">
        <motion.div key={s.slug} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.4 }}>
          <ChapterAnswer slug={c.slug} role={role} stillProposed={c.notClaimed} />
          <c.Component />
          <ChapterPage slug={c.slug} />
          {c.live && <LiveRails rails={c.live} />}
          
        </motion.div>
      </AnimatePresence>
      <div className="section-x flex flex-wrap items-center gap-4 border-t border-border bg-card/50 py-6">
        <p className="flex-1 text-sm text-muted-foreground"><ArrowDown className="mr-2 inline h-4 w-4 text-primary" />{s.connects}</p>
        {step > 0 && <button type="button" onClick={() => setStep(step - 1)} className="btn-quiet"><ArrowLeft className="h-4 w-4" /> Previous</button>}
        {last
          ? <Link to="/prospectus/prosperity#register" className="btn-primary">Where would you sit? <ArrowRight className="h-4 w-4" /></Link>
          : <button type="button" onClick={() => setStep(step + 1)} className="btn-primary">Next: {CHAPTERS.find((x) => x.slug === path.steps[step + 1].slug)!.title} <ArrowRight className="h-4 w-4" /></button>}
      </div>
    </div>
  );
}
