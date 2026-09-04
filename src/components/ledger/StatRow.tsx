/**
 * Three (or four) short facts on a hairline grid. Replaces the dense
 * "macroeconomic moment" paragraph — a number, a label, one clause.
 */
export type Stat = {
  value: string;
  label: string;
  note?: string;
};

export function StatRow({ stats, className = "" }: { stats: Stat[]; className?: string }) {
  return (
    <div
      className={`hairline-grid grid grid-cols-1 overflow-hidden rounded-2xl border border-border sm:grid-cols-3 ${className}`}
    >
      {stats.map((s) => (
        <div key={s.label} className="hairline-cell p-6 md:p-8">
          <p className="font-serif text-3xl leading-none text-primary md:text-4xl">{s.value}</p>
          <p className="type-micro mt-3">{s.label}</p>
          {s.note && <p className="mt-2 text-sm text-muted-foreground">{s.note}</p>}
        </div>
      ))}
    </div>
  );
}
