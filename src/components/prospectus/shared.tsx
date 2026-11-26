import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { BELT_GATES, useProspectus } from "@/stores/prospectusStore";

export function Closing({ line, fine }: { line: string; fine: string }) {
  return (
    <div className="mt-16 border-t border-border pt-10 text-center">
      <p className="mx-auto max-w-3xl font-serif text-2xl italic text-primary md:text-3xl">{line}</p>
      <p className="mt-6 text-xs text-muted-foreground">{fine}</p>
    </div>
  );
}

/** Choice chip used across interactive chapters. */
export function Chip({ active, onClick, children }: { active?: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button type="button" onClick={onClick} aria-pressed={active}
      className={`rounded-full border px-4 py-2 text-sm transition-colors ${active ? "border-primary bg-primary text-primary-foreground" : "border-border hover:border-primary/60"}`}>
      {children}
    </button>
  );
}

export function Panel({ className = "", children }: { className?: string; children: React.ReactNode }) {
  return <div className={`rounded-2xl border border-border bg-card p-6 ${className}`}>{children}</div>;
}

/** Progress of the lumbar-belt undertaking through the "How it decides" gates. */
export function BeltTracker() {
  const gates = useProspectus((s) => s.gates);
  return (
    <aside aria-label="Lumbar belt progress" className="rounded-2xl border border-primary/40 bg-card p-5">
      <p className="type-micro text-primary">The undertaking</p>
      <p className="mt-2 font-serif text-xl">Lumbar support belt</p>
      <ol className="mt-4 space-y-3">
        {BELT_GATES.map((g) => {
          const done = gates[g.id];
          return (
            <li key={g.id} className="flex items-start gap-3 text-sm">
              <motion.span animate={{ scale: done ? [1, 1.25, 1] : 1 }}
                className={`mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full border ${done ? "border-primary bg-primary text-primary-foreground" : "border-border"}`}>
                {done && <Check className="h-3 w-3" />}
              </motion.span>
              <span>
                <span className={done ? "text-foreground" : "text-muted-foreground"}>{g.label}</span>
                {done && <span className="block text-xs text-primary">{done}</span>}
              </span>
            </li>
          );
        })}
      </ol>
    </aside>
  );
}
