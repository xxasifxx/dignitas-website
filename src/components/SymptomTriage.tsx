import { useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Check } from "lucide-react";
import { SYMPTOMS, type Symptom } from "@/data/symptoms";
import { getPractice } from "@/data/practices";
import { getDeliverable } from "@/data/deliverables";
import { getBundle } from "@/data/bundles";

/**
 * Guided practice selector. One row of symptom chips in the buyer's own
 * words; picking one reveals the answer inline — which firm handles it,
 * what gets installed, and the two ways forward. No scanning six cards,
 * no multi-step wizard.
 */
export function SymptomTriage({
  onSelect,
}: {
  onSelect?: (symptomId: string) => void;
}) {
  const [activeId, setActiveId] = useState<string | null>(null);
  const active: Symptom | undefined = SYMPTOMS.find((s) => s.id === activeId);
  const practice = active ? getPractice(active.practiceSlug) : undefined;
  const bundle = active?.bundleSlug ? getBundle(active.bundleSlug) : undefined;
  const items = (active?.deliverableSlugs ?? [])
    .map(getDeliverable)
    .filter((d): d is NonNullable<typeof d> => !!d);

  const pick = (id: string) => {
    const next = activeId === id ? null : id;
    setActiveId(next);
    if (next) onSelect?.(next);
  };

  return (
    <section className="px-4 md:px-6 py-14 md:py-20 border-b border-border/30">
      <div className="mx-auto max-w-5xl">
        <p className="text-xs font-medium uppercase tracking-[0.28em] text-primary mb-3">
          Start where it hurts
        </p>
        <h2 className="font-serif text-2xl md:text-4xl font-bold leading-tight">
          Tell us what's broken. We'll name the firm that fixes it.
        </h2>
        <p className="mt-3 text-sm md:text-base text-muted-foreground max-w-2xl">
          Pick the sentence closest to your week. One click — no forms, no quiz.
        </p>

        <div
          role="group"
          aria-label="Choose the problem you're facing"
          className="mt-7 flex flex-wrap gap-2.5"
        >
          {SYMPTOMS.map((s) => {
            const isActive = s.id === activeId;
            return (
              <button
                key={s.id}
                type="button"
                aria-pressed={isActive}
                onClick={() => pick(s.id)}
                className={`rounded-full border px-4 py-2 text-left text-xs md:text-sm transition-colors ${
                  isActive
                    ? "border-primary bg-primary/15 text-foreground"
                    : "border-border/60 bg-card/40 text-foreground/80 hover:border-primary/50 hover:text-foreground"
                }`}
              >
                {s.chip}
              </button>
            );
          })}
        </div>

        <AnimatePresence mode="wait">
          {active && practice && (
            <motion.div
              key={active.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25 }}
              className="mt-7 rounded-2xl border border-primary/30 bg-card/60 p-6 md:p-8"
            >
              <p className="text-[11px] uppercase tracking-[0.24em] text-primary">
                You're hiring {practice.firmArchetype}
              </p>
              <h3 className="mt-2 font-serif text-xl md:text-2xl font-semibold">
                {practice.name}
              </h3>
              <p className="mt-3 text-sm md:text-base text-muted-foreground max-w-2xl">
                {active.answer}
              </p>

              <ul className="mt-5 grid gap-2 sm:grid-cols-2">
                {items.map((d) => (
                  <li key={d.slug} className="flex items-start gap-2.5 text-sm text-foreground/90">
                    <Check className="mt-0.5 h-4 w-4 flex-shrink-0 text-primary" />
                    <span>
                      {d.name}{" "}
                      <span className="text-muted-foreground whitespace-nowrap">
                        — from ${d.startingAt.toLocaleString()}
                      </span>
                    </span>
                  </li>
                ))}
              </ul>

              <div className="mt-7 flex flex-col sm:flex-row gap-3">
                <Link
                  to={active.href ?? `/solutions/${practice.slug}`}
                  className="inline-flex items-center justify-center gap-2 rounded-md bg-gold-gradient px-5 py-2.5 text-sm font-medium text-primary-foreground hover:opacity-90"
                >
                  {active.href ? active.hrefLabel ?? "See the offer" : "Enter the practice"}{" "}
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  to={active.href ? `/solutions/${practice.slug}` : `/scope/${bundle ? bundle.slug : items[0]?.slug ?? ""}`}
                  className="inline-flex items-center justify-center gap-2 rounded-md border border-border/60 px-5 py-2.5 text-sm font-medium hover:border-primary/40"
                >
                  {active.href ? "Or browse the practice" : "Get a price"}
                </Link>
              </div>
              {active.altHref && (
                <p className="mt-4 text-xs text-muted-foreground">
                  <Link
                    to={active.altHref}
                    className="text-primary underline underline-offset-4 hover:opacity-80"
                  >
                    {active.altLabel ?? "See the guaranteed-outcome option"}
                  </Link>
                </p>
              )}
              {bundle && (
                <p className="mt-4 text-xs text-muted-foreground">
                  Usually handled as the{" "}
                  <Link
                    to={`/bundles/${bundle.slug}`}
                    className="text-foreground/90 underline underline-offset-4 hover:text-primary"
                  >
                    {bundle.name}
                  </Link>{" "}
                  engagement.
                </p>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
