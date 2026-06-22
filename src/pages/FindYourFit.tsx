import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, ArrowRight, Check, Compass, RotateCcw, Sparkles, Pencil, Info } from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import {
  SITUATIONS,
  BUDGET_TIERS,
  PLATFORMS,
  BUNDLES,
  buildProposal,
  getBundle,
  getPlatform,
  type ProposalInput,
} from "@/data/catalog";
import { useDocumentTitle } from "@/hooks/useDocumentTitle";
import { useAnalytics } from "@/hooks/useAnalytics";

const TOTAL_STEPS = 5;

type Picks = ProposalInput;

const EMPTY_PICKS: Picks = {
  situationId: undefined,
  budgetId: undefined,
  primaryBundleSlug: undefined,
  addonBundleSlugs: [],
  platformIds: [],
  customPlatform: "",
  recurringSlugs: [],
};

const fmt = (n: number) => `$${Math.round(n).toLocaleString()}`;

const FindYourFit = () => {
  useDocumentTitle("Find Your Fit \u2014 JITTS");
  const { trackEvent } = useAnalytics("/find-your-fit");

  const [step, setStep] = useState(0); // 0..4 = steps, 5 = result
  const [picks, setPicks] = useState<Picks>(EMPTY_PICKS);

  const onResult = step >= TOTAL_STEPS;
  const proposal = useMemo(() => buildProposal(picks), [picks]);

  const availableRetainers = useMemo(() => {
    const seen = new Set<string>();
    const out: { serviceSlug: string; label: string; monthly: number; from: string }[] = [];
    for (const pid of picks.platformIds) {
      const p = getPlatform(pid);
      if (!p?.growthRetainers) continue;
      for (const r of p.growthRetainers) {
        if (seen.has(r.serviceSlug)) continue;
        seen.add(r.serviceSlug);
        out.push({ ...r, from: p.label });
      }
    }
    const bundleSlugs = [
      ...(picks.primaryBundleSlug ? [picks.primaryBundleSlug] : []),
      ...picks.addonBundleSlugs,
    ];
    const bundleRetainerMap: Record<string, { serviceSlug: string; label: string; monthly: number }[]> = {
      "always-on-social-studio": [{ serviceSlug: "social-content-pro", label: "Social Content Pro", monthly: 300 }],
      "paid-ads-ignition": [
        { serviceSlug: "google-ads-management", label: "Google Ads management", monthly: 250 },
        { serviceSlug: "meta-ads-management", label: "Meta (FB+IG) Ads management", monthly: 250 },
      ],
      "amazon-growth-engine": [
        { serviceSlug: "amazon-ppc-management", label: "Amazon PPC management", monthly: 300 },
        { serviceSlug: "marketplace-listing-optimization", label: "Listing optimization", monthly: 200 },
      ],
    };
    for (const slug of bundleSlugs) {
      const list = bundleRetainerMap[slug] ?? [];
      for (const r of list) {
        if (seen.has(r.serviceSlug)) continue;
        seen.add(r.serviceSlug);
        out.push({ ...r, from: getBundle(slug)?.name ?? slug });
      }
    }
    return out;
  }, [picks.platformIds, picks.primaryBundleSlug, picks.addonBundleSlugs]);

  const choosePrimary = (slug: string) => setPicks((p) => ({ ...p, primaryBundleSlug: slug }));
  const toggleAddon = (slug: string) =>
    setPicks((p) => ({
      ...p,
      addonBundleSlugs: p.addonBundleSlugs.includes(slug)
        ? p.addonBundleSlugs.filter((s) => s !== slug)
        : [...p.addonBundleSlugs, slug],
    }));
  const togglePlatform = (id: string) =>
    setPicks((p) => ({
      ...p,
      platformIds: p.platformIds.includes(id)
        ? p.platformIds.filter((x) => x !== id)
        : [...p.platformIds, id],
    }));
  const toggleRecurring = (slug: string) =>
    setPicks((p) => ({
      ...p,
      recurringSlugs: p.recurringSlugs.includes(slug)
        ? p.recurringSlugs.filter((s) => s !== slug)
        : [...p.recurringSlugs, slug],
    }));

  const pickSituation = (id: string) => {
    const s = SITUATIONS.find((x) => x.id === id);
    if (!s) return;
    setPicks((p) => ({
      ...p,
      situationId: id,
      primaryBundleSlug: p.primaryBundleSlug ?? s.primaryBundle,
      platformIds: p.platformIds.length ? p.platformIds : [...s.suggestedPlatforms],
    }));
  };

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
          primary: picks.primaryBundleSlug,
          addons: picks.addonBundleSlugs,
          recurring: picks.recurringSlugs,
        });
      }
    }
  };
  const back = () => {
    if (step > 0) {
      setStep(step - 1);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };
  const retake = () => {
    setPicks(EMPTY_PICKS);
    setStep(0);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const inquireQuery = useMemo(() => {
    const params = new URLSearchParams();
    const bundleSlugs = [
      ...(picks.primaryBundleSlug ? [picks.primaryBundleSlug] : []),
      ...picks.addonBundleSlugs,
    ];
    if (bundleSlugs.length) params.set("bundles", bundleSlugs.join(","));
    if (picks.platformIds.length) params.set("platforms", picks.platformIds.join(","));
    if (picks.customPlatform?.trim()) params.set("customPlatform", picks.customPlatform.trim());
    if (picks.recurringSlugs.length) params.set("recurring", picks.recurringSlugs.join(","));
    if (picks.situationId) params.set("situation", picks.situationId);
    if (picks.budgetId) params.set("budget", picks.budgetId);
    const q = params.toString();
    return q ? `?${q}` : "";
  }, [picks]);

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
    return true;
  })();

  const STEP_TITLES: { title: string; blurb: string }[] = [
    { title: "What's blocking you right now?", blurb: "Pick the one that fits best. We'll tailor the rest of the proposal to it." },
    { title: "What's your comfortable one-time budget?", blurb: "Setup investment only \u2014 ongoing management is opt-in later." },
    { title: "Which platforms do you want to be on?", blurb: "Pick as many as apply. Some include a third-party program fee paid directly to the platform." },
    { title: "Your primary bundle and add-ons", blurb: "We pre-picked one based on your situation. Swap or layer on extras." },
    { title: "Ongoing management (optional)", blurb: "Your launch month is included in setup. Want us to keep running things after that? Toggle on what you need." },
  ];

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
                  onResult || i < step
                    ? "w-8 bg-primary"
                    : i === step
                      ? "w-8 bg-primary/80"
                      : "w-4 bg-border/60"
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
                            <span
                              className={`mt-0.5 flex h-4 w-4 flex-shrink-0 items-center justify-center rounded-full border ${
                                active ? "border-primary bg-primary" : "border-border/70"
                              }`}
                            >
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
                            <span
                              className={`mt-0.5 flex h-4 w-4 flex-shrink-0 items-center justify-center rounded-full border ${
                                active ? "border-primary bg-primary" : "border-border/70"
                              }`}
                            >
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
                      Most clients pick 1\u20133 to start. Skip if your situation doesn't involve selling on a platform.
                    </p>
                    {PLATFORMS.map((p) => {
                      const active = picks.platformIds.includes(p.id);
                      return (
                        <button
                          key={p.id}
                          type="button"
                          onClick={() => togglePlatform(p.id)}
                          className={`w-full text-left rounded-xl border p-4 transition-all ${
                            active ? "border-primary bg-primary/10" : "border-border/50 bg-card/40 hover:border-primary/40"
                          }`}
                        >
                          <div className="flex items-start gap-3">
                            <span
                              className={`mt-0.5 flex h-4 w-4 flex-shrink-0 items-center justify-center rounded border ${
                                active ? "border-primary bg-primary text-primary-foreground" : "border-border/70"
                              }`}
                            >
                              {active && <Check className="h-2.5 w-2.5" />}
                            </span>
                            <div className="flex-1 min-w-0">
                              <div className="flex items-baseline justify-between gap-2 flex-wrap">
                                <p className="text-sm font-medium leading-snug">{p.label}</p>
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
                        placeholder="e.g. Houzz Pro, Zalando, Noon, WeddingPro (services only)"
                        className="w-full rounded-md bg-background/50 border border-border/50 px-3 py-2 text-sm placeholder:text-muted-foreground/60 focus:border-primary/60 outline-none"
                      />
                      <p className="mt-1.5 text-[11px] text-muted-foreground">
                        Typically $200\u2013$600 labor depending on the platform. We've taken clients live on niche vertical platforms before.
                      </p>
                    </div>
                  </div>
                )}

                {/* Step 3: Primary bundle + add-ons */}
                {step === 3 && (
                  <div className="space-y-6">
                    <div>
                      <p className="text-xs uppercase tracking-wider text-muted-foreground mb-3">Primary bundle</p>
                      <div className="space-y-2">
                        {BUNDLES.map((b) => {
                          const active = picks.primaryBundleSlug === b.slug;
                          return (
                            <button
                              key={b.slug}
                              type="button"
                              onClick={() => choosePrimary(b.slug)}
                              className={`w-full text-left rounded-xl border p-3 transition-all ${
                                active ? "border-primary bg-primary/10" : "border-border/50 bg-card/40 hover:border-primary/40"
                              }`}
                            >
                              <div className="flex items-start justify-between gap-3">
                                <div className="flex-1 min-w-0">
                                  <p className="text-sm font-medium">{b.name}</p>
                                  <p className="text-xs text-muted-foreground mt-0.5 truncate">{b.tagline}</p>
                                </div>
                                <p className="text-sm font-semibold text-primary whitespace-nowrap">{fmt(b.investment)}</p>
                              </div>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                    <div>
                      <p className="text-xs uppercase tracking-wider text-muted-foreground mb-3">Add-on bundles (optional)</p>
                      <div className="space-y-2">
                        {BUNDLES.filter((b) => b.slug !== picks.primaryBundleSlug).map((b) => {
                          const active = picks.addonBundleSlugs.includes(b.slug);
                          return (
                            <button
                              key={b.slug}
                              type="button"
                              onClick={() => toggleAddon(b.slug)}
                              className={`w-full text-left rounded-xl border p-3 transition-all ${
                                active ? "border-primary bg-primary/10" : "border-border/50 bg-card/40 hover:border-primary/40"
                              }`}
                            >
                              <div className="flex items-start gap-3">
                                <span
                                  className={`mt-0.5 flex h-4 w-4 flex-shrink-0 items-center justify-center rounded border ${
                                    active ? "border-primary bg-primary text-primary-foreground" : "border-border/70"
                                  }`}
                                >
                                  {active && <Check className="h-2.5 w-2.5" />}
                                </span>
                                <div className="flex-1 min-w-0">
                                  <p className="text-sm font-medium">{b.name}</p>
                                  <p className="text-xs text-muted-foreground mt-0.5">{b.tagline}</p>
                                </div>
                                <p className="text-sm font-semibold text-primary whitespace-nowrap">{fmt(b.investment)}</p>
                              </div>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                )}

                {/* Step 4: Recurring */}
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
                          const active = picks.recurringSlugs.includes(r.serviceSlug);
                          return (
                            <button
                              key={r.serviceSlug}
                              type="button"
                              onClick={() => toggleRecurring(r.serviceSlug)}
                              className={`w-full text-left rounded-xl border p-4 transition-all ${
                                active ? "border-primary bg-primary/10" : "border-border/50 bg-card/40 hover:border-primary/40"
                              }`}
                            >
                              <div className="flex items-start gap-3">
                                <span
                                  className={`mt-0.5 flex h-4 w-4 flex-shrink-0 items-center justify-center rounded border ${
                                    active ? "border-primary bg-primary text-primary-foreground" : "border-border/70"
                                  }`}
                                >
                                  {active && <Check className="h-2.5 w-2.5" />}
                                </span>
                                <div className="flex-1 min-w-0">
                                  <div className="flex items-baseline justify-between gap-2 flex-wrap">
                                    <p className="text-sm font-medium">Continue {r.label}</p>
                                    <p className="text-sm font-semibold text-primary whitespace-nowrap">{fmt(r.monthly)}/mo</p>
                                  </div>
                                  <p className="text-xs text-muted-foreground mt-1">From {r.from}. Starts month 2.</p>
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
                  Rather just browse? <Link to="/bundles" className="text-primary hover:underline">See all bundles</Link>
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
                      ? "Nothing here is final. Send it over and we'll walk through every line on a free 30-min call \u2014 adjust platforms, swap services, change the launch timing. You only see an invoice after we both agree."
                      : "Go back and pick what you need \u2014 we'll assemble the right scope."}
                  </p>
                </div>

                {hasPicks && (
                  <>
                    {/* Labor line items */}
                    <section className="rounded-xl border border-border/50 bg-card/40 overflow-hidden divide-y divide-border/30">
                      {proposal.labor.map((item) => (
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
                    </section>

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
                          <span className="text-sm font-medium">\u2212{fmt(proposal.volumeDiscountAmt)}</span>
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

                      {/* Discount progress */}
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
                        to={`/inquire${inquireQuery}`}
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
                  <Link to="/bundles" className="text-primary hover:underline">See all bundles</Link> {" "}\u00b7 {" "}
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

export default FindYourFit;
