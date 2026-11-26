import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowDown, Loader2, Sparkles } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { CHAPTERS, SECTIONS } from "./registry";
import { Chip } from "./shared";

const ROLES = [
  { id: "capital", label: "Capital partner", hint: "e.g. How do you avoid wasting money on bad ideas?" },
  { id: "manufacturer", label: "Manufacturer", hint: "e.g. How would my factory win work, and who owns the product?" },
  { id: "buyer", label: "Procurement buyer", hint: "e.g. How can I trust quality and delivery from Pakistan?" },
] as const;
type Role = (typeof ROLES)[number]["id"];
type Path = { summary: string; steps: { slug: string; why: string; connects: string }[] };

/** Visitor states their role and question; Lovable AI suggests an ordered chapter path. */
export function PathFinder() {
  const [role, setRole] = useState<Role>();
  const [q, setQ] = useState("");
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState<string>();
  const [path, setPath] = useState<Path>();

  const ask = async () => {
    if (!role || !q.trim() || busy) return;
    setBusy(true); setErr(undefined); setPath(undefined);
    const chapters = CHAPTERS.map((c) => ({ slug: c.slug, title: c.title, summary: c.summary, section: SECTIONS.find((s) => s.id === c.section)!.label }));
    const { data, error } = await supabase.functions.invoke("prospectus-path", { body: { role, question: q.trim(), chapters } });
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
          <button type="button" onClick={ask} disabled={!role || !q.trim() || busy} className="btn-primary mt-4 disabled:opacity-50">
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
                <Link to={`/prospectus/${path.steps[0].slug}`} className="btn-primary">Start with step 1</Link>
              </motion.div>
            ) : (
              <motion.div key="empty" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="grid h-full min-h-[18rem] place-items-center rounded-2xl border border-dashed border-border p-8 text-center text-sm text-muted-foreground">
                {busy ? "Reading the prospectus for you…" : "Your suggested chapters will appear here, with how each one leads to the next."}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
