import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Plus, Minus } from "lucide-react";

export type LedgerRow = {
  /** Stable key + link target. */
  href: string;
  /** Small-caps line above the name — e.g. the firm archetype. */
  kicker?: string;
  name: string;
  /** One sentence. Never a paragraph. */
  summary: string;
  /** Up to three short items shown inline; the rest hides behind the toggle. */
  items?: string[];
  /** Everything included — revealed on demand. */
  allItems?: string[];
  meta?: string;
};

/**
 * The numbered ledger: hairline rows, a large ghosted index number, one
 * heading, one sentence, at most three small-caps items. Long lists live
 * behind "See everything included" so the page can be scanned, not read.
 */
export function PracticeLedger({ rows, startAt = 1 }: { rows: LedgerRow[]; startAt?: number }) {
  const [open, setOpen] = useState<string | null>(null);

  return (
    <div className="hairline-grid grid grid-cols-1 overflow-hidden rounded-2xl border border-border">
      {rows.map((row, i) => {
        const num = String(i + startAt).padStart(2, "0");
        const isOpen = open === row.href;
        const extras = row.allItems?.length ? row.allItems : null;
        return (
          <div key={row.href} className="hairline-cell group">
            <div className="flex flex-col gap-5 p-6 md:flex-row md:items-start md:gap-8 md:p-8">
              <span className="ledger-number group-hover:text-primary/60 md:w-24 md:flex-shrink-0" aria-hidden>
                {num}
              </span>

              <div className="min-w-0 flex-1">
                {row.kicker && <p className="eyebrow">{row.kicker}</p>}
                <h3 className="type-h3 mt-2">
                  <Link to={row.href} className="hover:text-primary">
                    {row.name}
                  </Link>
                </h3>
                <p className="mt-3 max-w-xl text-[0.95rem] text-muted-foreground">{row.summary}</p>

                {row.items && row.items.length > 0 && (
                  <ul className="mt-5 flex flex-wrap gap-x-5 gap-y-2">
                    {row.items.slice(0, 3).map((it) => (
                      <li key={it} className="type-micro text-foreground/70">
                        {it}
                      </li>
                    ))}
                  </ul>
                )}

                {extras && (
                  <>
                    <button
                      type="button"
                      onClick={() => setOpen(isOpen ? null : row.href)}
                      aria-expanded={isOpen}
                      className="mt-5 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground hover:text-primary"
                    >
                      {isOpen ? <Minus className="h-3.5 w-3.5" /> : <Plus className="h-3.5 w-3.5" />}
                      {isOpen ? "Hide the full list" : "See everything included"}
                    </button>
                    {isOpen && (
                      <ul className="mt-4 grid gap-2 border-t border-border pt-4 sm:grid-cols-2">
                        {extras.map((it) => (
                          <li key={it} className="flex gap-2 text-sm text-muted-foreground">
                            <span className="mt-2 h-1 w-1 flex-shrink-0 rounded-full bg-primary/70" />
                            <span>{it}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </>
                )}
              </div>

              <div className="md:w-40 md:flex-shrink-0 md:text-right">
                {row.meta && <p className="type-micro mb-3">{row.meta}</p>}
                <Link to={row.href} className="link-quiet">
                  Open <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
