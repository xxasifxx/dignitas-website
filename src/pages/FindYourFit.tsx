import { useMemo, useState, useEffect } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, ArrowRight, Check, Compass, RotateCcw, Sparkles, Pencil, Info, ChevronDown, ChevronRight, Sparkle, Plus } from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import {
  SITUATIONS,
  BUDGET_TIERS,
  PLATFORMS,
  PHASES,
  SERVICES,
  buildProposal,
  getService,
  getCoreServiceSlugs,
  getCoreReasons,
  formatPrice,
  enforceChoiceGroups,
  CHOICE_GROUPS,
  type ChoiceGroupId,
  type Phase,
  type ProposalInput,
  type SituationId,
} from "@/data/catalog";
import { useDocumentTitle } from "@/hooks/useDocumentTitle";
import { useAnalytics } from "@/hooks/useAnalytics";

const TOTAL_STEPS = 5;

type Picks = {
  situationId?: SituationId;
  budgetId?: string;
  enabledPhases: Phase[];
  pickedServiceSlugs: string[];      // user-picked atomic services only (core auto-included)
  platformIds: string[];
  customPlatform?: string;
  recurringOptIns: string[];          // additional recurring slugs beyond core/picked
  excludedCoreSlugs: string[];        // core/recommended services the user has opted OUT of
};

const EMPTY_PICKS: Picks = {
  situationId: undefined,
  budgetId: undefined,
  enabledPhases: [],
  pickedServiceSlugs: [],
  platformIds: [],
  customPlatform: "",
  recurringOptIns: [],
  excludedCoreSlugs: [],
};

const fmt = (n: number) => `$${Math.round(n).toLocaleString()}`;

// Senior-operator voice intros between steps
const STEP_INTROS: Record<number, string> = {
  0: "Before I draft anything: tell me what's actually keeping you up at night. I'll size the rest of the consult to that.",
  1: "Budget shapes scope. A factory with $400 and a factory with $4,000 get different stacks — both honest, both useful.",
  2: "Where do you actually want to be sold? Don't pick everything. Pick the channels you'll have inventory and patience for in the next 90 days.",
  3: "Now the real work. I've pre-flagged what your situation usually demands. Open each section and tell me yes/no on the rest.",
  4: "The launch month of any active retainer is in your one-time scope. These are the engines you'd keep running afterward.",
};

const STEP_TITLES: { title: string; blurb: string }[] = [
  { title: "What's blocking you right now?",        blurb: "Pick the one that fits best. We'll tailor everything to it." },
  { title: "What's your comfortable one-time budget?", blurb: "Setup investment only — ongoing management is opt-in at the end." },
  { title: "Which platforms do you want to be on?",    blurb: "Pick as many as apply. Some include a platform fee paid directly to the platform." },
  { title: "Scope the work",                            blurb: "Each section is a yes/no. Open it and trim what you don't need." },
  { title: "Ongoing management (optional)",            blurb: "Launch month is in your one-time. Toggle the ones you'd want to keep running after." },
];

const AdvancedEditor = () => {
  useDocumentTitle("Find Your Fit — JITTS");
  const { trackEvent } = useAnalytics("/find-your-fit");
  const [searchParams] = useSearchParams();

  const [step, setStep] = useState(0);
  const [picks, setPicks] = useState<Picks>(EMPTY_PICKS);
  const [openPhases, setOpenPhases] = useState<Record<Phase, boolean>>({
    foundation: true, storefront: false, "market-access": false, growth: false,
  });

  // ---- URL seeding: a bundle landing page can drop the user here with a
  // pre-selected situation and a comma-separated list of service slugs.
  // We pre-fill the picks, enable every phase those services live in, and
  // jump straight to the proposal step.
  useEffect(() => {
    const situation = searchParams.get("situation") as SituationId | null;
    const source = searchParams.get("source");
    trackEvent("wizard_entry", { situation: situation || null, source: source || "direct" });
    const servicesCsv = searchParams.get("services") || "";
    const platformsCsv = searchParams.get("platforms") || "";
    const seededServices = servicesCsv.split(",").filter(Boolean);
    const seededPlatforms = platformsCsv.split(",").filter(Boolean);
    if (!situation && seededServices.length === 0 && seededPlatforms.length === 0) return;

    const phases = new Set<Phase>();
    for (const slug of seededServices) {
      const svc = getService(slug);
      if (svc) phases.add(svc.phase);
    }

    setPicks((prev) => ({
      ...prev,
      situationId: (situation ?? prev.situationId) as SituationId | undefined,
      enabledPhases: Array.from(new Set([...prev.enabledPhases, ...phases])),
      pickedServiceSlugs: Array.from(new Set([...prev.pickedServiceSlugs, ...seededServices])),
      platformIds: Array.from(new Set([...prev.platformIds, ...seededPlatforms])),
    }));
    if (phases.size > 0) {
      setOpenPhases((prev) => ({
        ...prev,
        foundation: prev.foundation || phases.has("foundation"),
        storefront: prev.storefront || phases.has("storefront"),
        "market-access": prev["market-access"] || phases.has("market-access"),
        growth: prev.growth || phases.has("growth"),
      }));
    }
    // Stay on step 0 so the user can review/edit each decision with their
    // bundle prefilled — don't jump straight to the proposal.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const onResult = step >= TOTAL_STEPS;

  // ----- Derived: core (auto-included) services from steps 1–3 -----
  const coreSlugs = useMemo(
    () => getCoreServiceSlugs({ situationId: picks.situationId, platformIds: picks.platformIds }),
    [picks.situationId, picks.platformIds]
  );

  const coreReasonsBySlug = useMemo(() => {
    const map: Record<string, string[]> = {};
    for (const r of getCoreReasons({ situationId: picks.situationId, platformIds: picks.platformIds })) {
      map[r.slug] = r.reasons;
    }
    return map;
  }, [picks.situationId, picks.platformIds]);

  // Cores the user has explicitly opted out of (still allowed; reduces scope/price)
  const effectiveCoreSlugs = useMemo(
    () => coreSlugs.filter((s) => !picks.excludedCoreSlugs.includes(s)),
    [coreSlugs, picks.excludedCoreSlugs]
  );
  const excludedActiveCores = useMemo(
    () => coreSlugs.filter((s) => picks.excludedCoreSlugs.includes(s)),
    [coreSlugs, picks.excludedCoreSlugs]
  );

  // Platforms suggested by the chosen situation (Step 2 visual hint only — NOT auto-checked)
  const recommendedPlatformIds = useMemo(() => {
    const s = SITUATIONS.find((x) => x.id === picks.situationId);
    return s?.suggestedPlatforms ?? [];
  }, [picks.situationId]);

  // Final service slug set = core ∪ user-picked, dedup, but ONLY from phases the user enabled
  // (core items always carry regardless of phase gate).
  const finalServiceSlugs = useMemo(() => {
    const out = new Set<string>(effectiveCoreSlugs);
    for (const slug of picks.pickedServiceSlugs) {
      const svc = getService(slug);
      if (!svc) continue;
      if (picks.enabledPhases.includes(svc.phase)) out.add(slug);
    }
    return Array.from(out);
  }, [effectiveCoreSlugs, picks.pickedServiceSlugs, picks.enabledPhases]);

  // Recurring slugs available to opt into = any recurring service in the final set
  // (we surface them as toggles on step 5 so the user can decide to continue past launch month)
  const availableRetainers = useMemo(() => {
    const out: { slug: string; label: string; monthly: number; phase: Phase }[] = [];
    for (const slug of finalServiceSlugs) {
      const svc = getService(slug);
      if (!svc || svc.delivery !== "recurring") continue;
      out.push({ slug: svc.slug, label: svc.title, monthly: svc.price.amount, phase: svc.phase });
    }
    // Also any platform-attached growth retainer worth surfacing
    for (const pid of picks.platformIds) {
      const p = PLATFORMS.find((x) => x.id === pid);
      if (!p?.growthRetainers) continue;
      for (const r of p.growthRetainers) {
        if (out.some((o) => o.slug === r.serviceSlug)) continue;
        const svc = getService(r.serviceSlug);
        if (!svc) continue;
        out.push({ slug: r.serviceSlug, label: r.label, monthly: r.monthly, phase: svc.phase });
      }
    }
    return out;
  }, [finalServiceSlugs, picks.platformIds]);

  const proposalInput: ProposalInput = useMemo(() => ({
    situationId: picks.situationId,
    budgetId: picks.budgetId,
    serviceSlugs: finalServiceSlugs,
    platformIds: picks.platformIds,
    customPlatform: picks.customPlatform,
    recurringSlugs: picks.recurringOptIns,
  }), [picks, finalServiceSlugs]);

  const proposal = useMemo(() => buildProposal(proposalInput), [proposalInput]);

  // ----- Actions -----
  const pickSituation = (id: SituationId) => {
    const s = SITUATIONS.find((x) => x.id === id);
    if (!s) return;
    setPicks((p) => ({
      ...p,
      situationId: id,
    }));
  };

  const togglePlatform = (id: string) =>
    setPicks((p) => ({
      ...p,
      platformIds: p.platformIds.includes(id) ? p.platformIds.filter((x) => x !== id) : [...p.platformIds, id],
    }));

  const togglePhaseGate = (phase: Phase) => {
    setPicks((p) => {
      const enabled = p.enabledPhases.includes(phase);
      return enabled
        ? { ...p, enabledPhases: p.enabledPhases.filter((x) => x !== phase) }
        : { ...p, enabledPhases: [...p.enabledPhases, phase] };
    });
    setOpenPhases((o) => ({ ...o, [phase]: true }));
  };

  const toggleService = (slug: string) =>
    setPicks((p) => ({
      ...p,
      pickedServiceSlugs: (() => {
        const next = p.pickedServiceSlugs.includes(slug)
          ? p.pickedServiceSlugs.filter((s) => s !== slug)
          : [...p.pickedServiceSlugs, slug];
        // Drop competing members of any one-of group, and any orphaned
        // upgrade whose base just got removed.
        return enforceChoiceGroups(next);
      })(),
    }));

  // Set the active member of a one-of group (or clear it with null).
  // Auto-removes any other member of the same group from picks/cores.
  const setOneOf = (groupId: ChoiceGroupId, slug: string | null) =>
    setPicks((p) => {
      const groupMembers = SERVICES.filter((s) => s.choiceGroup === groupId).map((s) => s.slug);
      const picked = p.pickedServiceSlugs.filter((s) => !groupMembers.includes(s));
      const excluded = p.excludedCoreSlugs.filter((s) => !groupMembers.includes(s));
      // If user cleared the group entirely, opt-out any core members of it
      const nextExcluded = slug === null
        ? [...excluded, ...groupMembers.filter((m) => coreSlugs.includes(m))]
        : excluded;
      return {
        ...p,
        pickedServiceSlugs: slug ? [...picked, slug] : picked,
        excludedCoreSlugs: nextExcluded,
      };
    });

  const toggleRecurring = (slug: string) =>
    setPicks((p) => ({
      ...p,
      recurringOptIns: p.recurringOptIns.includes(slug)
        ? p.recurringOptIns.filter((s) => s !== slug)
        : [...p.recurringOptIns, slug],
    }));

  // Opt a recommended/core service in or out of the proposal
  const toggleCore = (slug: string) =>
    setPicks((p) => ({
      ...p,
      excludedCoreSlugs: p.excludedCoreSlugs.includes(slug)
        ? p.excludedCoreSlugs.filter((s) => s !== slug)
        : [...p.excludedCoreSlugs, slug],
    }));
  const reAddCore = (slug: string) =>
    setPicks((p) => ({
      ...p,
      excludedCoreSlugs: p.excludedCoreSlugs.filter((s) => s !== slug),
    }));

  // Auto-enable phases that contain any core/included service
  useEffect(() => {
    if (effectiveCoreSlugs.length === 0) return;
    const phasesToEnable = new Set<Phase>(picks.enabledPhases);
    for (const slug of effectiveCoreSlugs) {
      const svc = getService(slug);
      if (svc) phasesToEnable.add(svc.phase);
    }
    if (phasesToEnable.size !== picks.enabledPhases.length) {
      setPicks((p) => ({ ...p, enabledPhases: Array.from(phasesToEnable) }));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [effectiveCoreSlugs]);

  const advance = () => {
    if (step < TOTAL_STEPS) {
      const nextStep = step + 1;
      setStep(nextStep);
      window.scrollTo({ top: 0, behavior: "smooth" });
      if (nextStep === TOTAL_STEPS) {
        trackEvent("proposal_complete", {
          situation: picks.situationId,
          budget: picks.budgetId,
          platforms: picks.platformIds,
          services: finalServiceSlugs,
          recurring: picks.recurringOptIns,
          excludedCore: picks.excludedCoreSlugs,
        });
      }
    }
  };
  const back = () => { if (step > 0) { setStep(step - 1); window.scrollTo({ top: 0, behavior: "smooth" }); } };
  const retake = () => { setPicks(EMPTY_PICKS); setStep(0); window.scrollTo({ top: 0, behavior: "smooth" }); };

  const inquireQuery = useMemo(() => {
    const params = new URLSearchParams();
    if (finalServiceSlugs.length) params.set("services", finalServiceSlugs.join(","));
    if (picks.platformIds.length) params.set("platforms", picks.platformIds.join(","));
    if (picks.customPlatform?.trim()) params.set("customPlatform", picks.customPlatform.trim());
    if (picks.recurringOptIns.length) params.set("recurring", picks.recurringOptIns.join(","));
    if (picks.situationId) params.set("situation", picks.situationId);
    if (picks.budgetId) params.set("budget", picks.budgetId);
    const q = params.toString();
    return q ? `?${q}` : "";
  }, [finalServiceSlugs, picks]);

  const hasPicks = proposal.labor.length > 0 || proposal.recurring.length > 0;

  const canAdvance = (() => {
    if (step === 0) return !!picks.situationId;
    if (step === 1) return !!picks.budgetId;
    if (step === 2)
      return (
        picks.platformIds.length > 0 ||
        !!picks.customPlatform?.trim() ||
        picks.situationId === "credibility" ||
        picks.situationId === "expo" ||
        picks.situationId === "eu-customs"
      );
    if (step === 3) return finalServiceSlugs.length > 0;
    return true;
  })();

  const currentStepMeta = step < TOTAL_STEPS ? STEP_TITLES[step] : null;

  return (
    <div className="dark min-h-screen bg-background text-foreground">
      <SiteHeader />
      <main className="pt-24 md:pt-28 pb-20 px-4 md:px-6">
        <div className="mx-auto max-w-3xl">
          {/* Progress dots */}
          <div className="mb-8 flex items-center justify-center gap-2">
            {Array.from({ length: TOTAL_STEPS }, (_, i) => (
              <span
                key={i}
                className={`h-1.5 rounded-full transition-all ${
                  onResult || i < step ? "w-8 bg-primary" : i === step ? "w-8 bg-primary/80" : "w-4 bg-border/60"
                }`}
              />
            ))}
            <span className={`h-1.5 rounded-full transition-all ${onResult ? "w-8 bg-primary" : "w-4 bg-border/60"}`} />
          </div>

          <AnimatePresence mode="wait">
            {currentStepMeta && (
              <motion.section
                key={`step-${step}`}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.3 }}
              >
                <div className="mb-8 text-center">
                  <Compass className="h-6 w-6 text-primary mx-auto mb-3" />
                  <p className="mb-2 text-xs uppercase tracking-[0.25em] text-primary">
                    Step {step + 1} of {TOTAL_STEPS}
                  </p>
                  <h1 className="font-serif text-3xl md:text-4xl font-bold mb-2">{currentStepMeta.title}</h1>
                  <p className="mx-auto max-w-xl text-sm text-muted-foreground">{currentStepMeta.blurb}</p>
                </div>

                {/* Operator voice intro */}
                <div className="mb-6 rounded-lg border-l-2 border-primary/60 bg-primary/5 px-4 py-3">
                  <p className="text-sm text-foreground/85 italic leading-relaxed">{STEP_INTROS[step]}</p>
                </div>

                {/* Step 0: Situation */}
                {step === 0 && (
                  <div className="space-y-3">
                    {SITUATIONS.map((s) => {
                      const active = picks.situationId === s.id;
                      return (
                        <button
                          key={s.id}
                          type="button"
                          onClick={() => pickSituation(s.id)}
                          className={`w-full text-left rounded-xl border p-4 transition-all ${
                            active ? "border-primary bg-primary/10" : "border-border/50 bg-card/40 hover:border-primary/40"
                          }`}
                        >
                          <div className="flex items-start gap-3">
                            <span className={`mt-0.5 flex h-4 w-4 flex-shrink-0 items-center justify-center rounded-full border ${active ? "border-primary bg-primary" : "border-border/70"}`}>
                              {active && <span className="h-1.5 w-1.5 rounded-full bg-primary-foreground" />}
                            </span>
                            <div className="flex-1 min-w-0">
                              <p className="text-sm font-medium leading-snug">{s.label}</p>
                              <p className="text-xs text-muted-foreground mt-1 leading-snug">{s.description}</p>
                            </div>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                )}

                {/* Step 1: Budget */}
                {step === 1 && (
                  <div className="space-y-3">
                    {BUDGET_TIERS.map((b) => {
                      const active = picks.budgetId === b.id;
                      return (
                        <button
                          key={b.id}
                          type="button"
                          onClick={() => setPicks((p) => ({ ...p, budgetId: b.id }))}
                          className={`w-full text-left rounded-xl border p-4 transition-all ${
                            active ? "border-primary bg-primary/10" : "border-border/50 bg-card/40 hover:border-primary/40"
                          }`}
                        >
                          <div className="flex items-start gap-3">
                            <span className={`mt-0.5 flex h-4 w-4 flex-shrink-0 items-center justify-center rounded-full border ${active ? "border-primary bg-primary" : "border-border/70"}`}>
                              {active && <span className="h-1.5 w-1.5 rounded-full bg-primary-foreground" />}
                            </span>
                            <div className="flex-1 min-w-0">
                              <p className="text-sm font-medium leading-snug">{b.label}</p>
                              <p className="text-xs text-muted-foreground mt-1 leading-snug">{b.blurb}</p>
                            </div>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                )}

                {/* Step 2: Platforms */}
                {step === 2 && (
                  <div className="space-y-3">
                    <p className="text-xs text-muted-foreground text-center mb-2">
                      Most clients pick 1–3 to start. Skip if your situation doesn't involve selling on a platform.
                    </p>
                    {recommendedPlatformIds.length > 0 && (
                      <div className="rounded-lg border border-amber-500/30 bg-amber-500/5 px-3 py-2 text-[11px] text-amber-100/90 leading-snug">
                        Based on Step 1, I'd suggest{" "}
                        <span className="font-medium">
                          {recommendedPlatformIds
                            .map((id) => PLATFORMS.find((x) => x.id === id)?.label)
                            .filter(Boolean)
                            .join(", ")}
                        </span>
                        . Pick if it fits — nothing's auto-checked.
                      </div>
                    )}
                    {[...PLATFORMS]
                      .sort((a, b) => {
                        const ar = recommendedPlatformIds.includes(a.id) ? 0 : 1;
                        const br = recommendedPlatformIds.includes(b.id) ? 0 : 1;
                        return ar - br;
                      })
                      .map((p) => {
                      const active = picks.platformIds.includes(p.id);
                      const recommended = recommendedPlatformIds.includes(p.id);
                      return (
                        <button
                          key={p.id}
                          type="button"
                          onClick={() => togglePlatform(p.id)}
                          className={`w-full text-left rounded-xl border p-4 transition-all ${
                            active
                              ? "border-primary bg-primary/10"
                              : recommended
                              ? "border-amber-500/40 bg-amber-500/[0.03] hover:border-primary/40"
                              : "border-border/50 bg-card/40 hover:border-primary/40"
                          }`}
                        >
                          <div className="flex items-start gap-3">
                            <span className={`mt-0.5 flex h-4 w-4 flex-shrink-0 items-center justify-center rounded border ${active ? "border-primary bg-primary text-primary-foreground" : "border-border/70"}`}>
                              {active && <Check className="h-2.5 w-2.5" />}
                            </span>
                            <div className="flex-1 min-w-0">
                              <div className="flex items-baseline justify-between gap-2 flex-wrap">
                                <p className="text-sm font-medium leading-snug">
                                  {p.label}
                                  {recommended && !active && (
                                    <span className="inline-flex items-center gap-1 ml-1.5 rounded border border-amber-500/30 bg-amber-500/10 px-1.5 py-0.5 text-[9px] uppercase tracking-wider text-amber-300/90 align-middle">
                                      Recommended
                                    </span>
                                  )}
                                </p>
                                <p className="text-xs font-semibold text-primary whitespace-nowrap">
                                  {fmt(p.laborFee)} labor
                                  {p.passThroughFee > 0 && (
                                    <span className="text-amber-300/90"> + {fmt(p.passThroughFee)} {p.passThroughLabel.includes("year") ? "/yr" : ""}</span>
                                  )}
                                </p>
                              </div>
                              <p className="text-xs text-muted-foreground mt-1 leading-snug">{p.blurb}</p>
                              {p.passThroughFee > 0 && (
                                <p className="mt-1.5 flex items-start gap-1.5 text-[11px] text-amber-300/80 leading-snug">
                                  <Info className="h-3 w-3 flex-shrink-0 mt-0.5" />
                                  <span>{p.passThroughNote}</span>
                                </p>
                              )}
                            </div>
                          </div>
                        </button>
                      );
                    })}
                    <div className="mt-4 rounded-xl border border-dashed border-border/50 p-4 bg-card/20">
                      <label className="block text-xs uppercase tracking-wider text-muted-foreground mb-2">
                        Other platform (we'll price on the call)
                      </label>
                      <input
                        type="text"
                        value={picks.customPlatform ?? ""}
                        onChange={(e) => setPicks((prev) => ({ ...prev, customPlatform: e.target.value }))}
                        placeholder="e.g. Houzz Pro, Zalando, Noon, WeddingPro"
                        className="w-full rounded-md bg-background/50 border border-border/50 px-3 py-2 text-sm placeholder:text-muted-foreground/60 focus:border-primary/60 outline-none"
                      />
                      <p className="mt-1.5 text-[11px] text-muted-foreground">
                        Typically $200–$600 labor depending on the platform.
                      </p>
                    </div>
                  </div>
                )}

                {/* Step 3: Scope the work — phase gates with nested atomic checkboxes */}
                {step === 3 && (
                  <div className="space-y-6">
                    {/* Auto-included summary */}
                    {coreSlugs.length > 0 && (
                      <div className="rounded-xl border border-amber-500/30 bg-amber-500/5 p-4">
                        <div className="flex items-center gap-2 mb-3">
                          <Sparkle className="h-3.5 w-3.5 text-amber-300/90" />
                          <p className="text-xs uppercase tracking-wider font-medium text-amber-300/90">
                            Recommended for your situation
                          </p>
                        </div>
                        <div className="flex flex-wrap gap-1.5">
                          {effectiveCoreSlugs.map((slug) => {
                            const svc = getService(slug);
                            if (!svc) return null;
                            return (
                              <span key={slug} className="inline-flex items-center gap-1.5 rounded-md border border-amber-500/30 bg-amber-500/10 px-2 py-1 text-[11px] text-amber-100/90">
                                {svc.title}
                              </span>
                            );
                          })}
                          {effectiveCoreSlugs.length === 0 && (
                            <span className="text-[11px] text-muted-foreground italic">
                              All recommended items opted out — you're handling the foundation yourself.
                            </span>
                          )}
                        </div>
                        {excludedActiveCores.length > 0 && (
                          <div className="mt-3 pt-3 border-t border-amber-500/15">
                            <p className="text-[11px] uppercase tracking-wider font-medium text-muted-foreground mb-2">
                              You're handling yourself
                            </p>
                            <div className="flex flex-wrap gap-1.5">
                              {excludedActiveCores.map((slug) => {
                                const svc = getService(slug);
                                if (!svc) return null;
                                return (
                                  <button
                                    key={slug}
                                    type="button"
                                    onClick={() => reAddCore(slug)}
                                    className="inline-flex items-center gap-1 rounded-md border border-border/50 bg-background/40 px-2 py-1 text-[11px] text-muted-foreground hover:text-foreground hover:border-primary/40 transition-colors"
                                  >
                                    <Plus className="h-2.5 w-2.5" />
                                    {svc.title}
                                  </button>
                                );
                              })}
                            </div>
                          </div>
                        )}
                        <p className="mt-3 text-[11px] text-muted-foreground">
                          Pre-selected based on your situation. Uncheck anything you'll handle yourself — it drops out of the proposal and the price.
                        </p>
                      </div>
                    )}

                    {/* Phase gates */}
                    {PHASES.map((phase) => {
                      const enabled = picks.enabledPhases.includes(phase.id);
                      const open = openPhases[phase.id];
                      // total atomic services in this phase
                      const phaseServices = SERVICES.filter((s) => s.phase === phase.id);
                      // how many already picked / core
                      const inFinal = phaseServices.filter((s) => finalServiceSlugs.includes(s.slug)).length;
                      return (
                        <div
                          key={phase.id}
                          className={`rounded-xl border overflow-hidden transition-all ${
                            enabled ? "border-primary/50 bg-card/50" : "border-border/40 bg-card/20"
                          }`}
                        >
                          <div className="flex items-center gap-3 p-4">
                            <button
                              type="button"
                              onClick={() => togglePhaseGate(phase.id)}
                              className={`flex h-5 w-9 flex-shrink-0 items-center rounded-full transition-colors ${
                                enabled ? "bg-primary" : "bg-border/60"
                              }`}
                            >
                              <span
                                className={`inline-block h-4 w-4 rounded-full bg-background transition-transform ${
                                  enabled ? "translate-x-4" : "translate-x-0.5"
                                }`}
                              />
                            </button>
                            <button
                              type="button"
                              onClick={() => setOpenPhases((o) => ({ ...o, [phase.id]: !o[phase.id] }))}
                              className="flex-1 min-w-0 text-left"
                            >
                              <div className="flex items-baseline justify-between gap-2 flex-wrap">
                                <p className="text-sm font-semibold">{phase.label}</p>
                                <p className="text-[11px] text-muted-foreground">
                                  {inFinal} of {phaseServices.length} included
                                </p>
                              </div>
                              <p className="text-xs text-muted-foreground mt-0.5">{phase.oneLiner}</p>
                            </button>
                            <button
                              type="button"
                              onClick={() => setOpenPhases((o) => ({ ...o, [phase.id]: !o[phase.id] }))}
                              className="text-muted-foreground"
                            >
                              {open ? <ChevronDown className="h-4 w-4" /> : <ChevronRight className="h-4 w-4" />}
                            </button>
                          </div>

                          {open && enabled && (
                            <div className="border-t border-border/30 px-4 py-4 space-y-5">
                              {phase.subgroups.map((sg) => {
                                const subServices = phaseServices.filter((s) => s.subgroup === sg.id);
                                if (subServices.length === 0) return null;
                                // Partition subgroup services by choiceGroup.
                                // Standalone (no group) render as before; grouped services
                                // collapse into a single picker block per group.
                                const groupedIds = Array.from(
                                  new Set(
                                    subServices
                                      .map((s) => s.choiceGroup)
                                      .filter((g): g is ChoiceGroupId => !!g)
                                  )
                                );
                                const standalone = subServices.filter((s) => !s.choiceGroup);
                                return (
                                  <div key={sg.id}>
                                    <p className="text-[11px] uppercase tracking-wider font-semibold text-primary/80 mb-1">{sg.label}</p>
                                    <p className="text-[11px] text-muted-foreground mb-2 leading-snug">{sg.blurb}</p>
                                    {/* Choice-group pickers first */}
                                    {groupedIds.map((gid) => {
                                      const def = CHOICE_GROUPS[gid];
                                      const members = subServices
                                        .filter((s) => s.choiceGroup === gid)
                                        .slice()
                                        .sort((a, b) => (a.choiceTier ?? 0) - (b.choiceTier ?? 0));
                                      const activeMember = members.find((m) =>
                                        finalServiceSlugs.includes(m.slug)
                                      );
                                      const recommendedMember = members.find((m) =>
                                        coreSlugs.includes(m.slug)
                                      );
                                      return (
                                        <div
                                          key={gid}
                                          className="mb-3 rounded-md border border-border/40 bg-background/30 p-3"
                                        >
                                          <div className="flex items-baseline justify-between gap-2 mb-1">
                                            <p className="text-xs font-semibold text-foreground">
                                              {def.label}
                                            </p>
                                            <span className="text-[10px] uppercase tracking-wider text-muted-foreground">
                                              {def.kind === "one-of" ? "pick one" : def.kind === "upgrade" ? "optional deepen" : "set quantity"}
                                            </span>
                                          </div>
                                          <p className="text-[11px] text-muted-foreground mb-2 leading-snug">{def.blurb}</p>

                                          {def.kind === "one-of" && (
                                            <div className="space-y-1.5">
                                              <button
                                                type="button"
                                                onClick={() => setOneOf(gid, null)}
                                                className={`w-full text-left rounded-md border px-2.5 py-2 text-xs transition-colors ${
                                                  !activeMember
                                                    ? "border-primary/50 bg-primary/5 text-foreground"
                                                    : "border-border/40 bg-background/30 text-muted-foreground hover:border-primary/30"
                                                }`}
                                              >
                                                <span className="font-medium">None — I'll handle this myself</span>
                                              </button>
                                              {members.map((m) => {
                                                const isActive = activeMember?.slug === m.slug;
                                                const isRecommended = recommendedMember?.slug === m.slug;
                                                return (
                                                  <button
                                                    key={m.slug}
                                                    type="button"
                                                    onClick={() => setOneOf(gid, m.slug)}
                                                    className={`w-full text-left rounded-md border px-2.5 py-2 transition-colors ${
                                                      isActive
                                                        ? "border-primary bg-primary/10"
                                                        : "border-border/40 hover:border-primary/30"
                                                    }`}
                                                  >
                                                    <div className="flex items-baseline justify-between gap-2 flex-wrap">
                                                      <p className="text-xs font-medium leading-snug">
                                                        {m.title}
                                                        {isRecommended && !isActive && (
                                                          <span className="inline-flex items-center ml-1.5 rounded border border-amber-500/30 bg-amber-500/10 px-1.5 py-0.5 text-[9px] uppercase tracking-wider text-amber-300/90 align-middle">
                                                            Recommended
                                                          </span>
                                                        )}
                                                      </p>
                                                      <p className="text-[11px] font-semibold text-primary whitespace-nowrap">
                                                        {formatPrice(m.price)}
                                                      </p>
                                                    </div>
                                                    <p className="text-[11px] text-muted-foreground mt-0.5 leading-snug">{m.summary}</p>
                                                  </button>
                                                );
                                              })}
                                            </div>
                                          )}

                                          {def.kind === "upgrade" && (
                                            <div className="space-y-1.5">
                                              {members.map((m) => {
                                                const isBase = def.requires === m.slug;
                                                const isCore = coreSlugs.includes(m.slug);
                                                const isIn = finalServiceSlugs.includes(m.slug);
                                                const baseIn = def.requires
                                                  ? finalServiceSlugs.includes(def.requires)
                                                  : true;
                                                const disabled = !isBase && !baseIn;
                                                return (
                                                  <label
                                                    key={m.slug}
                                                    className={`flex items-start gap-2 rounded-md border px-2.5 py-2 transition-colors ${
                                                      isIn
                                                        ? "border-primary/40 bg-primary/5"
                                                        : "border-border/40 hover:border-primary/30"
                                                    } ${disabled ? "opacity-50 cursor-not-allowed" : "cursor-pointer"} ${
                                                      !isBase ? "ml-4" : ""
                                                    }`}
                                                  >
                                                    <input
                                                      type="checkbox"
                                                      disabled={disabled}
                                                      checked={isIn}
                                                      onChange={() => (isCore ? toggleCore(m.slug) : toggleService(m.slug))}
                                                      className="mt-1 h-3.5 w-3.5 rounded border-border/70 accent-primary"
                                                    />
                                                    <div className="flex-1 min-w-0">
                                                      <div className="flex items-baseline justify-between gap-2 flex-wrap">
                                                        <p className="text-xs font-medium leading-snug">
                                                          {m.title}
                                                          {!isBase && (
                                                            <span className="ml-1.5 text-[10px] text-muted-foreground">— add-on</span>
                                                          )}
                                                        </p>
                                                        <p className="text-[11px] font-semibold text-primary whitespace-nowrap">
                                                          {formatPrice(m.price)}
                                                        </p>
                                                      </div>
                                                      <p className="text-[11px] text-muted-foreground mt-0.5 leading-snug">{m.summary}</p>
                                                      {disabled && (
                                                        <p className="text-[10px] text-muted-foreground/70 mt-0.5 italic">
                                                          Needs the base option above.
                                                        </p>
                                                      )}
                                                    </div>
                                                  </label>
                                                );
                                              })}
                                            </div>
                                          )}

                                          {def.kind === "quantity" && (
                                            <div className="space-y-1.5">
                                              {members.map((m) => {
                                                const isCore = coreSlugs.includes(m.slug);
                                                const isIn = finalServiceSlugs.includes(m.slug);
                                                return (
                                                  <label
                                                    key={m.slug}
                                                    className={`flex items-start gap-2 rounded-md border px-2.5 py-2 cursor-pointer transition-colors ${
                                                      isIn ? "border-primary/40 bg-primary/5" : "border-border/40 hover:border-primary/30"
                                                    }`}
                                                  >
                                                    <input
                                                      type="checkbox"
                                                      checked={isIn}
                                                      onChange={() => (isCore ? toggleCore(m.slug) : toggleService(m.slug))}
                                                      className="mt-1 h-3.5 w-3.5 rounded border-border/70 accent-primary"
                                                    />
                                                    <div className="flex-1 min-w-0">
                                                      <div className="flex items-baseline justify-between gap-2 flex-wrap">
                                                        <p className="text-xs font-medium leading-snug">{m.title}</p>
                                                        <p className="text-[11px] font-semibold text-primary whitespace-nowrap">{formatPrice(m.price)}</p>
                                                      </div>
                                                      <p className="text-[11px] text-muted-foreground mt-0.5 leading-snug">{m.summary}</p>
                                                    </div>
                                                  </label>
                                                );
                                              })}
                                            </div>
                                          )}
                                        </div>
                                      );
                                    })}

                                    <div className="space-y-1.5">
                                      {standalone.map((svc) => {
                                        const isCore = coreSlugs.includes(svc.slug);
                                        const isPicked = picks.pickedServiceSlugs.includes(svc.slug);
                                        const isIn = finalServiceSlugs.includes(svc.slug);
                                        return (
                                          <label
                                            key={svc.slug}
                                            className={`flex items-start gap-3 rounded-md border p-2.5 cursor-pointer transition-colors ${
                                              isIn ? "border-primary/40 bg-primary/5" : "border-border/40 hover:border-primary/30"
                                            }`}
                                          >
                                            <input
                                              type="checkbox"
                                              checked={isIn}
                                              onChange={() => (isCore ? toggleCore(svc.slug) : toggleService(svc.slug))}
                                              className="mt-1 h-3.5 w-3.5 rounded border-border/70 accent-primary"
                                            />
                                            <div className="flex-1 min-w-0">
                                              <div className="flex items-baseline justify-between gap-2 flex-wrap">
                                                <p className="text-sm font-medium leading-snug">
                                                  {svc.title}
                                                  {isCore && (
                                                    <span className="inline-flex items-center gap-1 ml-1.5 rounded border border-amber-500/30 bg-amber-500/10 px-1.5 py-0.5 text-[9px] uppercase tracking-wider text-amber-300/90 align-middle">
                                                      Recommended
                                                    </span>
                                                  )}
                                                </p>
                                                <p className="text-xs font-semibold text-primary whitespace-nowrap">{formatPrice(svc.price)}</p>
                                              </div>
                                              <p className="text-[11px] text-muted-foreground mt-0.5 leading-snug">{svc.summary}</p>
                                              {isCore && coreReasonsBySlug[svc.slug]?.length > 0 && (
                                                <p className="text-[10px] text-amber-300/70 mt-1 leading-snug">
                                                  {coreReasonsBySlug[svc.slug][0]}
                                                </p>
                                              )}
                                            </div>
                                          </label>
                                        );
                                      })}
                                    </div>
                                  </div>
                                );
                              })}
                            </div>
                          )}
                          {!enabled && (
                            <div className="border-t border-border/30 px-4 py-3 bg-background/30">
                              <p className="text-[11px] text-muted-foreground italic">
                                Toggle on to scope this phase. Leaving it off means nothing from {phase.label.toLowerCase()} goes into the proposal.
                              </p>
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                )}

                {/* Step 4: Ongoing management */}
                {step === 4 && (
                  <div className="space-y-3">
                    {availableRetainers.length === 0 ? (
                      <div className="rounded-xl border border-border/50 bg-card/40 p-6 text-center">
                        <p className="text-sm text-muted-foreground">
                          No ongoing retainers apply to your current selection. You can always add one later on the consultation call.
                        </p>
                      </div>
                    ) : (
                      <>
                        <p className="text-xs text-muted-foreground text-center mb-2">
                          Each toggle below kicks in <em>after</em> your launch month. Cancel anytime.
                        </p>
                        {availableRetainers.map((r) => {
                          const active = picks.recurringOptIns.includes(r.slug);
                          return (
                            <button
                              key={r.slug}
                              type="button"
                              onClick={() => toggleRecurring(r.slug)}
                              className={`w-full text-left rounded-xl border p-4 transition-all ${
                                active ? "border-primary bg-primary/10" : "border-border/50 bg-card/40 hover:border-primary/40"
                              }`}
                            >
                              <div className="flex items-start gap-3">
                                <span className={`mt-0.5 flex h-4 w-4 flex-shrink-0 items-center justify-center rounded border ${active ? "border-primary bg-primary text-primary-foreground" : "border-border/70"}`}>
                                  {active && <Check className="h-2.5 w-2.5" />}
                                </span>
                                <div className="flex-1 min-w-0">
                                  <div className="flex items-baseline justify-between gap-2 flex-wrap">
                                    <p className="text-sm font-medium">Continue {r.label}</p>
                                    <p className="text-sm font-semibold text-primary whitespace-nowrap">{fmt(r.monthly)}/mo</p>
                                  </div>
                                  <p className="text-xs text-muted-foreground mt-1">Starts month 2.</p>
                                </div>
                              </div>
                            </button>
                          );
                        })}
                      </>
                    )}
                  </div>
                )}

                {/* Nav */}
                <div className="mt-8 flex items-center justify-between gap-3">
                  {step > 0 ? (
                    <button
                      type="button"
                      onClick={back}
                      className="inline-flex items-center gap-2 rounded-md border border-border/50 px-4 py-2.5 text-sm hover:border-primary/40"
                    >
                      <ArrowLeft className="h-4 w-4" /> Back
                    </button>
                  ) : (
                    <span />
                  )}
                  <button
                    type="button"
                    onClick={advance}
                    disabled={!canAdvance}
                    className="inline-flex items-center gap-2 rounded-md bg-gold-gradient px-5 py-2.5 text-sm font-medium text-primary-foreground hover:opacity-90 disabled:opacity-40 disabled:cursor-not-allowed"
                  >
                    {step === TOTAL_STEPS - 1 ? "See my proposal" : "Next"} <ArrowRight className="h-4 w-4" />
                  </button>
                </div>

                <p className="mt-6 text-center text-xs text-muted-foreground">
                  Rather just browse? <Link to="/services" className="text-primary hover:underline">See the full services catalog</Link>
                </p>
              </motion.section>
            )}

            {onResult && (
              <motion.section
                key="result"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
              >
                <div className="mb-6 text-center">
                  <p className="mb-2 inline-flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-primary">
                    <Sparkles className="h-3.5 w-3.5" /> Your draft proposal
                  </p>
                  <h1 className="font-serif text-3xl md:text-4xl font-bold mb-2">
                    {hasPicks ? "Here's what we'd recommend" : "Nothing picked yet"}
                  </h1>
                  <p className="mx-auto max-w-xl text-sm text-muted-foreground">
                    {hasPicks
                      ? "Nothing here is final. Send it over and we'll walk through every line on a free 30-min call — adjust, swap, or trim. You only see an invoice after we both agree."
                      : "Go back and pick what you need — we'll assemble the right scope."}
                  </p>
                </div>

                {hasPicks && (
                  <>
                    {/* Labor line items, grouped by phase */}
                    {PHASES.map((phase) => {
                      const items = proposal.labor.filter((it) => it.phase === phase.id);
                      if (items.length === 0) return null;
                      return (
                        <section key={phase.id} className="mb-5">
                          <h2 className="font-serif text-base font-semibold mb-2 text-primary/90">{phase.label}</h2>
                          <div className="rounded-xl border border-border/50 bg-card/40 overflow-hidden divide-y divide-border/30">
                            {items.map((item) => (
                              <div key={`${item.kind}-${item.slug}`} className="flex items-start gap-3 p-4">
                                <Pencil className="h-3.5 w-3.5 text-muted-foreground/50 mt-1 flex-shrink-0" aria-hidden />
                                <div className="flex-1 min-w-0">
                                  <p className="text-sm font-medium">{item.label}</p>
                                  {item.sublabel && (
                                    <p className="text-xs text-muted-foreground mt-0.5">{item.sublabel}</p>
                                  )}
                                  <p className="text-[11px] text-muted-foreground/60 mt-1 italic">Editable on the call</p>
                                </div>
                                <p className="text-sm font-semibold text-primary whitespace-nowrap">
                                  {item.amount > 0 ? fmt(item.amount) : "TBD"}
                                </p>
                              </div>
                            ))}
                          </div>
                        </section>
                      );
                    })}

                    {/* Platform line items not tied to phases */}
                    {proposal.labor.some((it) => !it.phase) && (
                      <section className="mb-5">
                        <h2 className="font-serif text-base font-semibold mb-2 text-primary/90">Platform setup</h2>
                        <div className="rounded-xl border border-border/50 bg-card/40 overflow-hidden divide-y divide-border/30">
                          {proposal.labor.filter((it) => !it.phase).map((item) => (
                            <div key={`${item.kind}-${item.slug}`} className="flex items-start gap-3 p-4">
                              <Pencil className="h-3.5 w-3.5 text-muted-foreground/50 mt-1 flex-shrink-0" aria-hidden />
                              <div className="flex-1 min-w-0">
                                <p className="text-sm font-medium">{item.label}</p>
                                {item.sublabel && <p className="text-xs text-muted-foreground mt-0.5">{item.sublabel}</p>}
                              </div>
                              <p className="text-sm font-semibold text-primary whitespace-nowrap">
                                {item.amount > 0 ? fmt(item.amount) : "TBD"}
                              </p>
                            </div>
                          ))}
                        </div>
                      </section>
                    )}

                    {/* Pass-throughs */}
                    {proposal.passThrough.length > 0 && (
                      <section className="mt-6">
                        <h2 className="font-serif text-base font-semibold mb-2 text-amber-300/90">
                          Platform & program fees (paid directly to the platform)
                        </h2>
                        <div className="rounded-xl border border-amber-500/20 bg-amber-500/5 overflow-hidden divide-y divide-amber-500/10">
                          {proposal.passThrough.map((item) => (
                            <div key={item.slug} className="flex items-start gap-3 p-4">
                              <div className="flex-1 min-w-0">
                                <p className="text-sm font-medium">{item.label}</p>
                                {item.sublabel && (
                                  <p className="text-xs text-muted-foreground mt-0.5">{item.sublabel}</p>
                                )}
                              </div>
                              <p className="text-sm font-semibold text-amber-300 whitespace-nowrap">{fmt(item.amount)}</p>
                            </div>
                          ))}
                        </div>
                      </section>
                    )}

                    {/* Recurring */}
                    {proposal.recurring.length > 0 && (
                      <section className="mt-6">
                        <h2 className="font-serif text-base font-semibold mb-2">
                          Ongoing management (starts month 2)
                        </h2>
                        <div className="rounded-xl border border-border/50 bg-card/40 overflow-hidden divide-y divide-border/30">
                          {proposal.recurring.map((item) => (
                            <div key={item.slug} className="flex items-start gap-3 p-4">
                              <div className="flex-1 min-w-0">
                                <p className="text-sm font-medium">{item.label}</p>
                                <p className="text-xs text-muted-foreground mt-0.5">{item.sublabel}</p>
                              </div>
                              <p className="text-sm font-semibold text-primary whitespace-nowrap">
                                {fmt(item.monthly ?? 0)}/mo
                              </p>
                            </div>
                          ))}
                        </div>
                      </section>
                    )}

                    {/* Totals */}
                    <div className="mt-6 rounded-xl border border-primary/30 bg-primary/5 p-5 md:p-6 space-y-3">
                      <div className="flex items-baseline justify-between">
                        <span className="text-xs uppercase tracking-wider text-muted-foreground">Labor subtotal</span>
                        <span className="text-sm font-medium">{fmt(proposal.laborSubtotal)}</span>
                      </div>
                      {proposal.volumeDiscountPct > 0 && (
                        <div className="flex items-baseline justify-between text-emerald-300">
                          <span className="text-xs uppercase tracking-wider">Volume discount ({proposal.volumeDiscountPct}%)</span>
                          <span className="text-sm font-medium">−{fmt(proposal.volumeDiscountAmt)}</span>
                        </div>
                      )}
                      {proposal.passThroughSubtotal > 0 && (
                        <div className="flex items-baseline justify-between text-amber-300/90">
                          <span className="text-xs uppercase tracking-wider">Platform & program fees</span>
                          <span className="text-sm font-medium">{fmt(proposal.passThroughSubtotal)}</span>
                        </div>
                      )}
                      <div className="border-t border-border/40 pt-3 flex items-baseline justify-between">
                        <span className="text-xs uppercase tracking-wider text-muted-foreground">Estimated one-time investment</span>
                        <span className="text-2xl font-bold text-primary">{fmt(proposal.oneTimeTotal)}</span>
                      </div>
                      {proposal.monthlyTotal > 0 && (
                        <>
                          <div className="flex items-baseline justify-between">
                            <span className="text-xs uppercase tracking-wider text-muted-foreground">Estimated monthly (post-launch, optional)</span>
                            <span className="text-base font-semibold text-amber-300">{fmt(proposal.monthlyTotal)}/mo</span>
                          </div>
                          <div className="flex items-baseline justify-between">
                            <span className="text-xs uppercase tracking-wider text-muted-foreground">Estimated year-one investment</span>
                            <span className="text-base font-semibold">{fmt(proposal.yearOneTotal)}</span>
                          </div>
                        </>
                      )}

                      {proposal.nextTier && proposal.amountToNextTier !== undefined && proposal.amountToNextTier > 0 && (
                        <div className="border-t border-border/40 pt-3">
                          <p className="text-xs text-emerald-300/90">
                            {fmt(proposal.amountToNextTier)} more in labor to unlock <strong>{proposal.nextTier.pct}% off</strong>.
                          </p>
                          <div className="mt-2 h-1.5 rounded-full bg-border/40 overflow-hidden">
                            <div
                              className="h-full bg-emerald-400/70 transition-all"
                              style={{
                                width: `${Math.min(100, Math.round((proposal.laborSubtotal / proposal.nextTier.min) * 100))}%`,
                              }}
                            />
                          </div>
                        </div>
                      )}
                    </div>

                    <div className="mt-6 flex flex-col sm:flex-row gap-3">
                      <Link
                        to={`/contact${inquireQuery}`}
                        className="inline-flex flex-1 items-center justify-center gap-2 rounded-md bg-gold-gradient px-5 py-3 text-sm font-medium text-primary-foreground hover:opacity-90"
                      >
                        Send proposal & book consultation <ArrowRight className="h-4 w-4" />
                      </Link>
                      <button
                        type="button"
                        onClick={retake}
                        className="inline-flex items-center justify-center gap-2 rounded-md border border-border/50 px-4 py-3 text-sm hover:border-primary/40"
                      >
                        <RotateCcw className="h-4 w-4" /> Retake
                      </button>
                    </div>
                    <p className="mt-3 text-center text-[11px] text-muted-foreground">
                      Free 30-min walkthrough. No invoice until we both agree.
                    </p>
                  </>
                )}

                {!hasPicks && (
                  <div className="flex justify-center mt-6">
                    <button
                      type="button"
                      onClick={retake}
                      className="inline-flex items-center gap-2 rounded-md border border-border/50 px-4 py-2.5 text-sm hover:border-primary/40"
                    >
                      <RotateCcw className="h-4 w-4" /> Start over
                    </button>
                  </div>
                )}

                <p className="mt-8 text-center text-xs text-muted-foreground">
                  <Link to="/services" className="text-primary hover:underline">See all services</Link>
                </p>
              </motion.section>
            )}
          </AnimatePresence>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
};

import Conversational from "@/components/Conversational";

/**
 * /find-your-fit
 *  - default: one-screen conversational wizard (Conversational)
 *  - ?advanced=1: full step-by-step editor (AdvancedEditor, the legacy wizard)
 *
 * Bundle landings pre-fill via `?situation=...&services=...&platforms=...`,
 * which both modes honor.
 */
const FindYourFit = () => {
  const [params] = useSearchParams();
  if (params.get("advanced") === "1") return <AdvancedEditor />;
  return <Conversational />;
};

export default FindYourFit;
