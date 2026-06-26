import { useMemo, useState, useEffect, useRef } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Check, RotateCcw, Pencil, Sparkle, Settings2, Receipt, ChevronUp } from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import {
  buildProposal,
  getService,
  SITUATIONS,
  MAX_COMBINED_LABOR_DISCOUNT_PCT,
  type ProposalInput,
  type SituationId,
} from "@/data/catalog";
import {
  nextQuestion,
  picksFromLog,
  truncateLogTo,
  getQuestion,
  type LogEntry,
  type Question,
} from "@/data/conversation-scripts";
import { useDocumentTitle } from "@/hooks/useDocumentTitle";

const fmt = (n: number) => `$${Math.round(n).toLocaleString()}`;

/** Short chip label for an answered question */
function chipLabelFor(entry: LogEntry): string {
  const q = getQuestion(entry.questionId);
  if (!q) return entry.questionId;
  if (q.kind === "yesno") {
    if (entry.choiceIds[0] === "yes") return `${q.id}: yes`;
    if (entry.choiceIds[0] === "no") return `${q.id}: no`;
  }
  const labels = entry.choiceIds
    .map((cid) => q.options?.find((o) => o.id === cid)?.label ?? cid)
    .filter(Boolean);
  return labels.join(" + ");
}

/** Resolve a friendlier prompt fragment for the chip ("Where now? Shopify only") */
function chipPrefixFor(qid: string): string {
  switch (qid) {
    case "situation": return "Situation";
    case "budget": return "Budget";
    case "int-past": return "Past pain";
    case "int-address": return "US address";
    case "int-volume": return "Volume";
    case "int-recommendation": return "Preferred structure";
    case "ob-origin": return "Origin";
    case "ob-foreign-bridge": return "Dignitas bridge";
    case "ob-mfg-locked": return "Manufacturing";
    case "ob-marketplaces": return "Marketplaces";
    case "ob-photography": return "Photography";
    case "ob-retainers": return "Retainers";
    case "as-now": return "Selling now";
    case "as-next": return "Next channel";
    case "as-photography": return "Photography";
    case "as-retainers": return "Retainers";
    case "cred-stack": return "Stack";
    case "expo-rush": return "Timing";
    case "expo-audience": return "Audience";
    case "expo-kit": return "Kit";
    case "expo-followup": return "Follow-up";
    case "eu-rush": return "Timing";
    case "eu-stack": return "Stack";
    case "eu-maintenance": return "Maintenance";
    case "us-intent": return "Intent";
    case "us-brand": return "Brand";
    case "us-marketplaces": return "Marketplaces";
    case "us-ops": return "Ops";
    default: return qid;
  }
}

export const Conversational = () => {
  useDocumentTitle("Find Your Fit — JITTS");
  const [searchParams] = useSearchParams();

  const [log, setLog] = useState<LogEntry[]>([]);
  // Working set of choice ids for multi-select questions (committed on "Continue")
  const [draftMulti, setDraftMulti] = useState<string[]>([]);

  // Ref to the left-column conversation section so we can scroll the active
  // question into view after each answer / chip edit / restart. Without this
  // the user is left staring at the sidebar or footer because the doc
  // doesn't reset on a state change.
  const conversationRef = useRef<HTMLElement | null>(null);
  const proposalRef = useRef<HTMLElement | null>(null);

  // Mobile sticky pill — clicking scrolls the proposal aside into view
  // so users on small screens can actually see the live pricing form
  // before they reach the end of the wizard.
  const scrollToProposal = () => {
    const el = proposalRef.current;
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY - 80;
    window.scrollTo({ top: Math.max(0, top), behavior: "smooth" });
  };

  // ---- URL seeding: rungs / external links can drop the user here with the
  // situation pre-selected. The legacy `services=` param (used by the now-
  // retired `/bundles/*` pages) is intentionally ignored — the wizard now
  // owns its own service-picking flow.
  useEffect(() => {
    const situation = searchParams.get("situation") as SituationId | null;
    if (!situation) return;
    const sitQ = getQuestion("situation");
    if (!sitQ?.options?.find((o) => o.id === situation)) return;
    setLog([{ questionId: "situation", choiceIds: [situation] }]);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const picks = useMemo(() => picksFromLog(log), [log]);
  const current: Question | null = useMemo(() => nextQuestion(log), [log]);

  // When the current question changes, reset the multi-select draft.
  useEffect(() => {
    setDraftMulti([]);
  }, [current?.id]);

  // Scroll the active question (or the "done" card) into view whenever the
  // log changes — answering, editing a chip, or restarting.
  useEffect(() => {
    const el = conversationRef.current;
    if (!el) return;
    // Account for the fixed SiteHeader (~96px on mobile, ~112px desktop).
    const headerOffset = window.innerWidth >= 768 ? 112 : 96;
    const top = el.getBoundingClientRect().top + window.scrollY - headerOffset;
    window.scrollTo({ top: Math.max(0, top), behavior: "smooth" });
  }, [current?.id, log.length]);

  const proposalInput: ProposalInput = useMemo(() => ({
    situationId: picks.situationId,
    budgetId: picks.budgetId,
    serviceSlugs: picks.serviceSlugs.filter((s) => !!getService(s)),
    platformIds: picks.platformIds,
    customPlatform: picks.customPlatform,
    recurringSlugs: picks.recurringSlugs,
  }), [picks]);

  const proposal = useMemo(() => buildProposal(proposalInput), [proposalInput]);
  const isDone = current === null && log.length > 0;

  const answerSingle = (choiceId: string) => {
    if (!current) return;
    setLog((l) => [...l, { questionId: current.id, choiceIds: [choiceId] }]);
  };
  const answerYesNo = (v: "yes" | "no") => {
    if (!current) return;
    setLog((l) => [...l, { questionId: current.id, choiceIds: [v] }]);
  };
  const toggleMulti = (choiceId: string) => {
    setDraftMulti((d) => (d.includes(choiceId) ? d.filter((x) => x !== choiceId) : [...d, choiceId]));
  };
  const commitMulti = () => {
    if (!current) return;
    setLog((l) => [...l, { questionId: current.id, choiceIds: draftMulti }]);
    setDraftMulti([]);
  };

  const editChip = (qid: string) => {
    setLog((l) => truncateLogTo(l, qid));
    setDraftMulti([]);
  };

  const restart = () => { setLog([]); setDraftMulti([]); };

  const inquireQuery = useMemo(() => {
    const params = new URLSearchParams();
    if (picks.serviceSlugs.length) params.set("services", picks.serviceSlugs.join(","));
    if (picks.platformIds.length) params.set("platforms", picks.platformIds.join(","));
    if (picks.recurringSlugs.length) params.set("recurring", picks.recurringSlugs.join(","));
    if (picks.situationId) params.set("situation", picks.situationId);
    if (picks.budgetId) params.set("budget", picks.budgetId);
    const q = params.toString();
    return q ? `?${q}` : "";
  }, [picks]);

  return (
    <div className="dark min-h-screen bg-background text-foreground">
      <SiteHeader />
      <main className="pt-24 md:pt-28 pb-20 px-4 md:px-6">
        <div className="mx-auto max-w-6xl">
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_22rem] gap-8">
            {/* LEFT: conversation */}
            <section ref={conversationRef}>
              {/* Answer chips (transcript) */}
              {log.length > 0 && (
                <div className="mb-6 flex flex-wrap gap-1.5">
                  {log.map((entry) => (
                    <button
                      key={entry.questionId}
                      type="button"
                      onClick={() => editChip(entry.questionId)}
                      className="group inline-flex items-center gap-1.5 rounded-full border border-border/50 bg-card/40 px-2.5 py-1 text-[11px] text-foreground/80 hover:border-primary/50 hover:text-foreground transition-colors"
                      title="Edit this answer (clears everything after it)"
                    >
                      <span className="text-muted-foreground">{chipPrefixFor(entry.questionId)}:</span>
                      <span className="font-medium truncate max-w-[16rem]">{chipLabelFor(entry)}</span>
                      <Pencil className="h-2.5 w-2.5 opacity-50 group-hover:opacity-100" />
                    </button>
                  ))}
                  <button
                    type="button"
                    onClick={restart}
                    className="inline-flex items-center gap-1 rounded-full border border-border/40 bg-transparent px-2.5 py-1 text-[11px] text-muted-foreground hover:text-foreground"
                    title="Start over"
                  >
                    <RotateCcw className="h-2.5 w-2.5" /> Start over
                  </button>
                </div>
              )}

              <AnimatePresence mode="wait">
                {current && (
                  <motion.div
                    key={current.id}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.2 }}
                  >
                    <div className="mb-6">
                      <h1 className="font-serif text-2xl md:text-3xl font-bold leading-tight">{current.prompt}</h1>
                      {current.helper && (
                        <p className="mt-2 text-sm text-muted-foreground">{current.helper}</p>
                      )}
                    </div>

                    {/* Render input by kind */}
                    {current.kind === "single" && current.options && (
                      <div className="space-y-2">
                        {current.options.map((opt) => (
                          <button
                            key={opt.id}
                            type="button"
                            onClick={() => answerSingle(opt.id)}
                            className="w-full text-left rounded-xl border border-border/50 bg-card/40 hover:border-primary/60 hover:bg-primary/5 transition-all p-4"
                          >
                            <p className="text-sm font-medium leading-snug">{opt.label}</p>
                            {opt.hint && (
                              <p className="text-xs text-muted-foreground mt-1 leading-snug">{opt.hint}</p>
                            )}
                          </button>
                        ))}
                      </div>
                    )}

                    {current.kind === "yesno" && (
                      <div className="flex flex-col sm:flex-row gap-2">
                        <button
                          type="button"
                          onClick={() => answerYesNo("yes")}
                          className="flex-1 rounded-xl border border-primary/40 bg-primary/10 hover:bg-primary/20 transition-colors p-4 text-sm font-medium"
                        >
                          {current.yes?.label ?? "Yes"}
                        </button>
                        <button
                          type="button"
                          onClick={() => answerYesNo("no")}
                          className="flex-1 rounded-xl border border-border/50 bg-card/40 hover:border-primary/40 transition-colors p-4 text-sm font-medium"
                        >
                          {current.no?.label ?? "No"}
                        </button>
                      </div>
                    )}

                    {current.kind === "multi" && current.options && (
                      <>
                        <div className="space-y-2">
                          {current.options.map((opt) => {
                            const active = draftMulti.includes(opt.id);
                            return (
                              <button
                                key={opt.id}
                                type="button"
                                onClick={() => toggleMulti(opt.id)}
                                className={`w-full text-left rounded-xl border p-4 transition-all ${
                                  active
                                    ? "border-primary bg-primary/10"
                                    : "border-border/50 bg-card/40 hover:border-primary/40"
                                }`}
                              >
                                <div className="flex items-start gap-3">
                                  <span className={`mt-0.5 flex h-4 w-4 flex-shrink-0 items-center justify-center rounded border ${active ? "border-primary bg-primary text-primary-foreground" : "border-border/70"}`}>
                                    {active && <Check className="h-2.5 w-2.5" />}
                                  </span>
                                  <div className="flex-1 min-w-0">
                                    <p className="text-sm font-medium leading-snug">{opt.label}</p>
                                    {opt.hint && (
                                      <p className="text-xs text-muted-foreground mt-1 leading-snug">{opt.hint}</p>
                                    )}
                                  </div>
                                </div>
                              </button>
                            );
                          })}
                        </div>
                        <div className="mt-4 flex items-center justify-between">
                          <p className="text-xs text-muted-foreground">
                            {draftMulti.length === 0 ? "Pick any that apply — or skip." : `${draftMulti.length} selected`}
                          </p>
                          <button
                            type="button"
                            onClick={commitMulti}
                            className="inline-flex items-center gap-1.5 rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90"
                          >
                            {draftMulti.length === 0 ? "Skip" : "Continue"}
                            <ArrowRight className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </>
                    )}
                  </motion.div>
                )}

                {isDone && (
                  <motion.div
                    key="done"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    {picks.flags["int-rec"] === "anchor" && (
                      <div className="mb-4 rounded-xl border border-amber-500/40 bg-amber-500/5 p-5">
                        <p className="text-[11px] uppercase tracking-[0.2em] text-amber-400/90 font-semibold mb-2">
                          Based on your answers
                        </p>
                        <h3 className="font-serif text-lg font-bold mb-1">
                          The US Compliant Identity Anchor is the cleanest fit.
                        </h3>
                        <p className="text-sm text-muted-foreground mb-3">
                          Flat $2,499 — entity, EIN, USPTO filing, US bank, Shopify Payments, and the
                          Setup Integrity Promise written into the contract. Every login is in your name on day one.
                        </p>
                        <Link
                          to="/offers/clean-hands-us-anchor"
                          className="inline-flex items-center gap-1.5 rounded-md bg-amber-500/90 px-4 py-2 text-sm font-medium text-background hover:bg-amber-400"
                        >
                          Open the offer
                          <ArrowRight className="h-3.5 w-3.5" />
                        </Link>
                      </div>
                    )}
                    {picks.flags["int-rec"] === "ventures" && (
                      <div className="mb-4 rounded-xl border border-primary/40 bg-primary/5 p-5">
                        <p className="text-[11px] uppercase tracking-[0.2em] text-primary font-semibold mb-2">
                          Based on your answers
                        </p>
                        <h3 className="font-serif text-lg font-bold mb-1">
                          Apply to build this under a venture agreement.
                        </h3>
                        <p className="text-sm text-muted-foreground mb-3">
                          We take on the setup risk and a minority equity stake instead of an upfront fee.
                          We only run a handful of these per year — there's a short qualification intake.
                        </p>
                        <Link
                          to="/ventures#apply"
                          className="inline-flex items-center gap-1.5 rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90"
                        >
                          Start the application
                          <ArrowRight className="h-3.5 w-3.5" />
                        </Link>
                      </div>
                    )}
                    <div className="rounded-xl border border-primary/40 bg-primary/5 p-6">
                      <div className="flex items-start gap-3 mb-3">
                        <Sparkle className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                        <div>
                          <h2 className="font-serif text-xl font-bold">That's everything I needed.</h2>
                          <p className="text-sm text-muted-foreground mt-1">
                            Your draft proposal is on the right. Edit any answer above to refine it, or send it through.
                          </p>
                        </div>
                      </div>
                      <div className="flex flex-col sm:flex-row gap-2 mt-4">
                        <Link
                          to={`/contact${inquireQuery}`}
                          className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-md bg-primary px-4 py-2.5 text-sm font-medium text-primary-foreground hover:bg-primary/90"
                        >
                          Send proposal & book consultation
                          <ArrowRight className="h-3.5 w-3.5" />
                        </Link>
                        <Link
                          to={`/find-your-fit?advanced=1${inquireQuery ? "&" + inquireQuery.slice(1) : ""}`}
                          className="inline-flex items-center justify-center gap-1.5 rounded-md border border-border/50 px-4 py-2.5 text-sm font-medium text-foreground hover:border-primary/40"
                          title="Open the full editor to tweak individual services and pricing"
                        >
                          <Settings2 className="h-3.5 w-3.5" /> Tweak in advanced editor
                        </Link>
                      </div>
                    </div>
                  </motion.div>
                )}

                {/* Pre-first-question helper */}
                {!current && log.length === 0 && (
                  <motion.div key="intro" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                    <p className="text-sm text-muted-foreground">Loading…</p>
                  </motion.div>
                )}
              </AnimatePresence>

              <div className="mt-10 pt-6 border-t border-border/30">
                <Link
                  to="/find-your-fit?advanced=1"
                  className="inline-flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground"
                >
                  <Settings2 className="h-3 w-3" />
                  Prefer the full step-by-step editor? Open advanced mode.
                </Link>
              </div>
            </section>

            {/* RIGHT: live proposal */}
            <aside ref={proposalRef} className="lg:sticky lg:top-28 lg:self-start">
              <div className="rounded-xl border border-border/50 bg-card/50 p-5">
                <div className="flex items-baseline justify-between mb-3">
                  <p className="text-[11px] uppercase tracking-wider text-muted-foreground font-semibold">Draft proposal</p>
                  {picks.situationId && (
                    <p className="text-[10px] text-primary/80">
                      {SITUATIONS.find((s) => s.id === picks.situationId)?.label?.slice(0, 28)}
                      {(SITUATIONS.find((s) => s.id === picks.situationId)?.label?.length ?? 0) > 28 ? "…" : ""}
                    </p>
                  )}
                </div>

                {proposal.labor.length === 0 && proposal.recurring.length === 0 ? (
                  <p className="text-xs text-muted-foreground italic">
                    As you answer, this fills in — service by service, with a running total.
                  </p>
                ) : (
                  <>
                    <ul className="space-y-1.5 text-xs">
                      {proposal.labor.map((l) => (
                        <li key={l.slug} className="flex items-baseline justify-between gap-2">
                          <span className="text-foreground/85 leading-snug truncate">{l.label}</span>
                          <span className="text-primary font-medium whitespace-nowrap">{fmt(l.amount)}</span>
                        </li>
                      ))}
                    </ul>

                    {proposal.recurring.length > 0 && (
                      <>
                        <p className="mt-3 pt-3 border-t border-border/30 text-[10px] uppercase tracking-wider text-muted-foreground font-semibold mb-1.5">Monthly</p>
                        <ul className="space-y-1.5 text-xs">
                          {proposal.recurring.map((r) => (
                            <li key={r.slug} className="flex items-baseline justify-between gap-2">
                              <span className="text-foreground/85 leading-snug truncate">{r.label}</span>
                              <span className="text-primary font-medium whitespace-nowrap">{fmt(r.monthly ?? 0)}/mo</span>
                            </li>
                          ))}
                        </ul>
                      </>
                    )}

                    <div className="mt-4 pt-4 border-t border-border/30 space-y-1">
                      {proposal.combinedDiscountAmt > 0 && (
                        <div className="flex items-baseline justify-between text-[11px]">
                          <span className="text-muted-foreground">À la carte</span>
                          <span className="text-muted-foreground line-through">{fmt(proposal.laborSubtotal)}</span>
                        </div>
                      )}
                      {proposal.volumeDiscountPct > 0 && (
                        <div className="flex items-baseline justify-between text-[11px]">
                          <span className="text-muted-foreground">Volume discount</span>
                          <span className="text-amber-300/90">–{fmt(proposal.volumeDiscountAmt)} ({proposal.volumeDiscountPct}%)</span>
                        </div>
                      )}
                      {proposal.nextTier && proposal.amountToNextTier !== undefined && proposal.amountToNextTier > 0 && proposal.laborSubtotal > 0 && (
                        <p className="text-[10px] text-primary/80 italic">
                          Add {fmt(proposal.amountToNextTier)} more → jump to {proposal.nextTier.pct}% volume off.
                        </p>
                      )}
                      {proposal.passThroughSubtotal > 0 && (
                        <div className="flex items-baseline justify-between text-[11px]">
                          <span className="text-muted-foreground">Pass-through fees</span>
                          <span className="text-amber-300/90">{fmt(proposal.passThroughSubtotal)}</span>
                        </div>
                      )}
                      <div className="flex items-baseline justify-between pt-1">
                        <span className="text-xs font-semibold">One-time</span>
                        <span className="text-sm font-bold text-primary">{fmt(proposal.oneTimeTotal)}</span>
                      </div>
                      {proposal.combinedDiscountAmt > 0 && (
                        <div className="flex items-baseline justify-between pt-0.5">
                          <span className="text-[11px] font-semibold text-primary">You save</span>
                          <span className="text-[11px] font-bold text-primary">{fmt(proposal.combinedDiscountAmt)} ({proposal.combinedDiscountPct}% off)</span>
                        </div>
                      )}
                      {proposal.monthlyTotal > 0 && (
                        <div className="flex items-baseline justify-between">
                          <span className="text-xs font-semibold">From month 2</span>
                          <span className="text-sm font-bold text-primary">{fmt(proposal.monthlyTotal)}/mo</span>
                        </div>
                      )}
                    </div>
                  </>
                )}
              </div>

              {picks.notes.length > 0 && (
                <div className="mt-4 rounded-xl border border-border/30 bg-card/30 p-4">
                  <p className="text-[10px] uppercase tracking-wider text-muted-foreground font-semibold mb-2">Because you said…</p>
                  <ul className="space-y-1.5">
                    {picks.notes.map((n, i) => (
                      <li key={i} className="text-[11px] text-foreground/70 leading-snug">• {n}</li>
                    ))}
                  </ul>
                </div>
              )}
            </aside>
          </div>
        </div>
      </main>

      {/* Mobile-only sticky proposal pill. Hidden until at least one
          service has been added, hidden on lg+ where the aside is
          already sticky in-view. */}
      {(proposal.labor.length > 0 || proposal.recurring.length > 0) && (
        <button
          type="button"
          onClick={scrollToProposal}
          className="lg:hidden fixed bottom-4 right-4 z-40 inline-flex items-center gap-2 rounded-full bg-gold-gradient text-primary-foreground px-4 py-2.5 shadow-[0_8px_24px_-8px_rgba(0,0,0,0.6)] active:scale-[0.98] transition"
          aria-label="View live proposal"
        >
          <Receipt className="h-4 w-4" />
          <span className="text-xs font-semibold">
            {fmt(proposal.oneTimeTotal)}
            <span className="font-normal opacity-80"> · {proposal.labor.length + proposal.recurring.length} item{proposal.labor.length + proposal.recurring.length === 1 ? "" : "s"}</span>
          </span>
          <ChevronUp className="h-3.5 w-3.5" />
        </button>
      )}

      <SiteFooter />
    </div>
  );
};

export default Conversational;