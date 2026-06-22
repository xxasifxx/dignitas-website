import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, ArrowRight, Check, Compass, RotateCcw, Sparkles, Pencil } from "lucide-react";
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

  // Available retainers come from selected platforms + selected bundles.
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
    // Also expose retainers tied to growth-bundle picks (in case user picked the bundle without the platform)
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

  const next = () => {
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

  // Step gating
  const canAdvance = (() => {
    if (step === 0) return !!picks.situationId;
    if (step === 1) return !!picks.budgetId;
    if (step === 2) return picks.platformIds.length > 0 || !!picks.customPlatform?.trim() || picks.situationId === "credibility" || picks.situationId === "expo" || picks.situationId === "eu-customs";
    return true;
  })();

  const STEP_TITLES = [
    { title: "What's blocking you right now?", blurb: "Pick the one that fits best. We'll tailor the rest of the proposal to it." },
    { title: "What's your comfortable one-time budget?", blurb: "Setup investment only \u2014 ongoing management is opt-in later." },
    { title: "Which platforms do you want to be on?", blurb: "Pick as many as apply. Each one adds a setup line item. Some include a third-party program fee paid directly to the platform." },
    { title: "Your primary bundle and add-ons", blurb: "We pre-picked one based on your situation. Swap or layer on extras." },
    { title: "Ongoing management (optional)", blurb: "Your launch month is included in setup. Want us to keep running things after that? Toggle on what you need." },
  ];

  return (
    <div className="dark min-h-screen bg-background text-foreground">
      <SiteHeader />
      <main className="pt-24 md:pt-28 pb-20 px-4 md:px-6">
        <div className="mx-auto max-w-3xl">
          {/* Progress dots */}
          <div className="mb-8 flex items-center justify-center gap-2">
            {SLOT_ORDER.map((id, i) => (
              <span
                key={id}
                className={`h-1.5 rounded-full transition-all ${
                  onResult || i < step
                    ? "w-8 bg-primary"
                    : i === step
                      ? "w-8 bg-primary/80"
                      : "w-4 bg-border/60"
                }`}
              />
            ))}
            <span
              className={`h-1.5 rounded-full transition-all ${
                onResult ? "w-8 bg-primary" : "w-4 bg-border/60"
              }`}
            />
          </div>

          <AnimatePresence mode="wait">
            {currentSlot && (
              <motion.section
                key={currentSlot.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.3 }}
              >
                <div className="mb-8 text-center">
                  <Compass className="h-6 w-6 text-primary mx-auto mb-3" />
                  <p className="mb-2 text-xs uppercase tracking-[0.25em] text-primary">
                    Step {step + 1} of {SLOT_ORDER.length}
                  </p>
                  <h1 className="font-serif text-3xl md:text-4xl font-bold mb-2">
                    {currentSlot.title}
                  </h1>
                  <p className="mx-auto max-w-xl text-sm text-muted-foreground">
                    {currentSlot.blurb}
                  </p>
                </div>

                <div className="space-y-3">
                  {currentSlot.kind === "radio" && currentSlot.skipLabel && (
                    <button
                      type="button"
                      onClick={setRouteSkip}
                      className={`group w-full text-left rounded-xl border p-4 transition-all ${
                        picks.routeId === ""
                          ? "border-primary bg-primary/10"
                          : "border-border/50 bg-card/40 hover:border-primary/40"
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        <span
                          className={`mt-0.5 flex h-4 w-4 flex-shrink-0 items-center justify-center rounded-full border ${
                            picks.routeId === "" ? "border-primary bg-primary" : "border-border/70"
                          }`}
                        >
                          {picks.routeId === "" && (
                            <span className="h-1.5 w-1.5 rounded-full bg-primary-foreground" />
                          )}
                        </span>
                        <p className="text-sm font-medium leading-snug">{currentSlot.skipLabel}</p>
                      </div>
                    </button>
                  )}

                  {currentSlot.options.map((opt) => {
                    const active = isSelected(currentSlot.id, opt);
                    // Affinity hint: show when option has affinity AND none of the user's other
                    // picks satisfy it.
                    const affinityUnmet =
                      opt.affinity &&
                      opt.affinitySatisfiedBy &&
                      !opt.affinitySatisfiedBy.some((s) => allSelectedBundleSlugs.includes(s));
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => toggleOption(currentSlot.id, opt)}
                        className={`group w-full text-left rounded-xl border p-4 transition-all ${
                          active
                            ? "border-primary bg-primary/10"
                            : "border-border/50 bg-card/40 hover:border-primary/40 hover:bg-card/60"
                        }`}
                      >
                        <div className="flex items-start gap-3">
                          <span
                            className={`mt-0.5 flex h-4 w-4 flex-shrink-0 items-center justify-center ${
                              currentSlot.kind === "radio" ? "rounded-full" : "rounded"
                            } border ${
                              active
                                ? "border-primary bg-primary text-primary-foreground"
                                : "border-border/70"
                            }`}
                          >
                            {active && currentSlot.kind === "radio" && (
                              <span className="h-1.5 w-1.5 rounded-full bg-primary-foreground" />
                            )}
                            {active && currentSlot.kind === "checkbox" && (
                              <Check className="h-2.5 w-2.5" />
                            )}
                          </span>
                          <div className="flex-1 min-w-0">
                            <p className="text-sm font-medium leading-snug">{opt.label}</p>
                            <p className="text-xs text-muted-foreground mt-1 leading-snug">
                              {opt.description}
                            </p>
                            {affinityUnmet && (
                              <p className="mt-2 flex items-start gap-1.5 text-[11px] text-amber-300/80 leading-snug">
                                <Info className="h-3 w-3 flex-shrink-0 mt-0.5" />
                                <span>{opt.affinity}</span>
                              </p>
                            )}
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>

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
                    onClick={next}
                    className="inline-flex items-center gap-2 rounded-md bg-gold-gradient px-5 py-2.5 text-sm font-medium text-primary-foreground hover:opacity-90"
                  >
                    {step === SLOT_ORDER.length - 1 ? "See my fit" : "Next"}{" "}
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>

                <p className="mt-6 text-center text-xs text-muted-foreground">
                  Rather just browse?{" "}
                  <Link to="/bundles" className="text-primary hover:underline">
                    See all bundles
                  </Link>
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
                <div className="mb-8 text-center">
                  <p className="mb-2 inline-flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-primary">
                    <Sparkles className="h-3.5 w-3.5" /> Your fit
                  </p>
                  <h1 className="font-serif text-3xl md:text-4xl font-bold mb-2">
                    {hasPicks ? "Here's your stack" : "Nothing picked yet"}
                  </h1>
                  <p className="mx-auto max-w-xl text-sm text-muted-foreground">
                    {hasPicks
                      ? "Bundles in the order they fit together. Adjust anything by retaking — or send it through as your inquiry scope."
                      : "Go back and pick what you need — we'll assemble the right stack."}
                  </p>
                </div>

                {/* Bundles */}
                {stack.bundles.length > 0 && (
                  <div className="space-y-4">
                    {stack.bundles.map((b) => {
                      const sav = bundleSavings(b.slug);
                      return (
                        <div key={b.slug}>
                          <BundleCard bundle={b} />
                          {sav && sav.savings > 0 && (
                            <p className="mt-2 text-center text-xs text-muted-foreground">
                              Bundle ${b.investment.toLocaleString()} · à la carte $
                              {sav.listPrice.toLocaleString()} · save ~$
                              {sav.savings.toLocaleString()}
                            </p>
                          )}
                        </div>
                      );
                    })}
                  </div>
                )}

                {/* Orphan services */}
                {stack.orphanServices.length > 0 && (
                  <section className="mt-8">
                    <h2 className="font-serif text-lg font-semibold mb-3">À-la-carte add-ons</h2>
                    <div className="rounded-xl border border-border/50 divide-y divide-border/30 overflow-hidden">
                      {stack.orphanServices.map((s) => (
                        <div
                          key={s.slug}
                          className="flex items-start gap-3 p-4 bg-card/40"
                        >
                          <div className="flex-1 min-w-0">
                            <p className="text-sm font-medium">{s.title}</p>
                            <p className="text-xs text-muted-foreground mt-0.5">{s.summary}</p>
                          </div>
                          <span className="text-xs font-semibold text-primary whitespace-nowrap pt-0.5">
                            {formatPrice(s.price)}
                          </span>
                        </div>
                      ))}
                    </div>
                  </section>
                )}

                {/* Totals + CTA */}
                {hasPicks && (
                  <div className="mt-8 rounded-xl border border-primary/30 bg-primary/5 p-5 md:p-6">
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                      <div>
                        <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground mb-1">
                          Estimated investment
                        </p>
                        <p className="text-3xl font-bold text-primary">
                          ~${stack.totalUpfront.toLocaleString()}
                        </p>
                        {stack.monthlyAfter > 0 && (
                          <p className="text-xs text-amber-300/90 mt-1">
                            Then ~${stack.monthlyAfter.toLocaleString()}/mo for recurring services.
                          </p>
                        )}
                        <p className="text-xs text-muted-foreground mt-1">
                          {stack.bundles.length} bundle{stack.bundles.length === 1 ? "" : "s"}
                          {stack.orphanServices.length > 0
                            ? ` + ${stack.orphanServices.length} add-on`
                            : ""}
                          {stack.orphanServices.length > 1 ? "s" : ""}.
                        </p>
                      </div>
                      <div className="flex flex-col sm:flex-row gap-3">
                        <Link
                          to={`/inquire${inquireQuery}`}
                          className="inline-flex items-center justify-center gap-2 rounded-md bg-gold-gradient px-5 py-3 text-sm font-medium text-primary-foreground hover:opacity-90"
                        >
                          Start an inquiry <ArrowRight className="h-4 w-4" />
                        </Link>
                        <button
                          type="button"
                          onClick={retake}
                          className="inline-flex items-center justify-center gap-2 rounded-md border border-border/50 px-4 py-3 text-sm hover:border-primary/40"
                        >
                          <RotateCcw className="h-4 w-4" /> Retake
                        </button>
                      </div>
                    </div>
                  </div>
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
                  <Link to="/bundles" className="text-primary hover:underline">
                    See all bundles
                  </Link>{" "}
                  ·{" "}
                  <Link to="/services" className="text-primary hover:underline">
                    See all services
                  </Link>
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