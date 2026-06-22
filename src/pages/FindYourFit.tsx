import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Check, Compass, RotateCcw, Sparkles } from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { BundleCard } from "@/components/BundleCard";
import {
  QUIZ_NEEDS,
  QUIZ_NEED_GROUPS,
  recommendFromNeeds,
  formatPrice,
  type QuizNeedGroup,
  type Service,
} from "@/data/catalog";
import { useDocumentTitle } from "@/hooks/useDocumentTitle";
import { useAnalytics } from "@/hooks/useAnalytics";

const GROUP_ORDER: QuizNeedGroup[] = ["found", "abroad", "grow"];

// Rough total estimate for an arbitrary service set. perUnit/monthly priced at qty=1/month=1.
function estimateServices(services: Service[]): number {
  return services.reduce((sum, s) => sum + s.price.amount, 0);
}

const FindYourFit = () => {
  useDocumentTitle("Find Your Fit — JITTS");
  const { trackEvent } = useAnalytics("/find-your-fit");

  const [needIds, setNeedIds] = useState<string[]>([]);
  const [submitted, setSubmitted] = useState(false);
  // Set of extra-service slugs the user has UN-checked on the result screen.
  const [excludedExtras, setExcludedExtras] = useState<Set<string>>(new Set());

  const toggleNeed = (id: string) => {
    setNeedIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const recommendation = useMemo(() => recommendFromNeeds(needIds), [needIds]);

  const submit = () => {
    if (needIds.length === 0) return;
    setSubmitted(true);
    setExcludedExtras(new Set());
    trackEvent("quiz_complete", { needs: needIds });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const retake = () => {
    setSubmitted(false);
    setExcludedExtras(new Set());
  };

  const activeExtras = useMemo(
    () => recommendation.extras.filter((s) => !excludedExtras.has(s.slug)),
    [recommendation.extras, excludedExtras]
  );

  const totalEstimate = useMemo(() => {
    const bundleAmt = recommendation.bundle?.investment ?? 0;
    const baseServices = recommendation.bundle ? activeExtras : activeExtras;
    return bundleAmt + estimateServices(baseServices);
  }, [recommendation.bundle, activeExtras]);

  const inquireQuery = useMemo(() => {
    const params = new URLSearchParams();
    if (recommendation.bundle) params.set("bundle", recommendation.bundle.slug);
    if (activeExtras.length) params.set("services", activeExtras.map((s) => s.slug).join(","));
    const q = params.toString();
    return q ? `?${q}` : "";
  }, [recommendation.bundle, activeExtras]);

  return (
    <div className="dark min-h-screen bg-background text-foreground">
      <SiteHeader />
      <main className="pt-24 md:pt-28 pb-20 px-4 md:px-6">
        <div className="mx-auto max-w-5xl">
          <AnimatePresence mode="wait">
            {!submitted ? (
              <motion.div
                key="quiz"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.35 }}
              >
                <div className="mb-10 text-center">
                  <Compass className="h-7 w-7 text-primary mx-auto mb-3" />
                  <p className="mb-2 text-xs uppercase tracking-[0.25em] text-primary">Find your fit</p>
                  <h1 className="font-serif text-3xl md:text-5xl font-bold mb-3">
                    Tick everything you need.
                  </h1>
                  <p className="mx-auto max-w-xl text-sm md:text-base text-muted-foreground">
                    We'll match the services to a bundle (if one fits) and list any extras on top — no forced packages.
                  </p>
                </div>

                <div className="grid gap-8 md:grid-cols-3">
                  {GROUP_ORDER.map((group) => {
                    const meta = QUIZ_NEED_GROUPS[group];
                    const items = QUIZ_NEEDS.filter((n) => n.group === group);
                    return (
                      <section key={group}>
                        <div className="mb-4 border-l-2 border-primary pl-3">
                          <h2 className="font-serif text-lg font-semibold">{meta.label}</h2>
                          <p className="text-xs text-muted-foreground mt-0.5">{meta.blurb}</p>
                        </div>
                        <div className="space-y-2">
                          {items.map((need) => {
                            const active = needIds.includes(need.id);
                            return (
                              <button
                                key={need.id}
                                type="button"
                                onClick={() => toggleNeed(need.id)}
                                className={`group w-full text-left rounded-lg border p-3.5 transition-all ${
                                  active
                                    ? "border-primary bg-primary/10"
                                    : "border-border/50 bg-card/40 hover:border-primary/40 hover:bg-card/60"
                                }`}
                              >
                                <div className="flex items-start gap-3">
                                  <span
                                    className={`mt-0.5 flex h-4 w-4 flex-shrink-0 items-center justify-center rounded border ${
                                      active
                                        ? "border-primary bg-primary text-primary-foreground"
                                        : "border-border/70"
                                    }`}
                                  >
                                    {active && <Check className="h-2.5 w-2.5" />}
                                  </span>
                                  <div className="flex-1 min-w-0">
                                    <p className="text-sm font-medium leading-snug">{need.label}</p>
                                    <p className="text-xs text-muted-foreground mt-0.5 leading-snug">
                                      {need.description}
                                    </p>
                                  </div>
                                </div>
                              </button>
                            );
                          })}
                        </div>
                      </section>
                    );
                  })}
                </div>

                <div className="sticky bottom-4 mt-10">
                  <div className="mx-auto max-w-md rounded-xl border border-border/50 bg-background/95 backdrop-blur-xl p-3 shadow-lg flex items-center gap-3">
                    <p className="text-xs text-muted-foreground flex-1 px-2">
                      {needIds.length === 0
                        ? "Pick at least one need to continue."
                        : `${needIds.length} need${needIds.length === 1 ? "" : "s"} selected.`}
                    </p>
                    <button
                      type="button"
                      onClick={submit}
                      disabled={needIds.length === 0}
                      className="inline-flex items-center gap-2 rounded-md bg-gold-gradient px-5 py-2.5 text-sm font-medium text-primary-foreground hover:opacity-90 disabled:opacity-40 disabled:cursor-not-allowed"
                    >
                      Show my fit <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>

                <p className="mt-8 text-center text-xs text-muted-foreground">
                  Rather just browse?{" "}
                  <Link to="/bundles" className="text-primary hover:underline">
                    See all bundles
                  </Link>{" "}
                  ·{" "}
                  <Link to="/services" className="text-primary hover:underline">
                    See all services
                  </Link>
                </p>
              </motion.div>
            ) : (
              <motion.div
                key="result"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
              >
                <div className="mb-8 text-center">
                  <p className="mb-2 inline-flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-primary">
                    <Sparkles className="h-3.5 w-3.5" /> Your fit
                  </p>
                  <h1 className="font-serif text-3xl md:text-4xl font-bold mb-3">
                    {recommendation.bundle
                      ? `Start with ${recommendation.bundle.name}`
                      : "Build your own scope"}
                  </h1>
                  <p className="mx-auto max-w-xl text-sm md:text-base text-muted-foreground">
                    {recommendation.bundle
                      ? `It covers ${recommendation.bundleHits} of your needs at a bundle discount. Add anything extra below.`
                      : "Your picks don't overlap heavily with any single bundle — here's an à la carte scope you can send us."}
                  </p>
                </div>

                {/* Recommended bundle */}
                {recommendation.bundle && (
                  <div className="grid gap-6 md:grid-cols-[1fr_1fr]">
                    <div>
                      <BundleCard bundle={recommendation.bundle} featured />
                    </div>
                    <div className="rounded-xl border border-border/50 bg-card/40 p-5">
                      <p className="text-xs uppercase tracking-[0.18em] text-primary mb-3">
                        Why this fits
                      </p>
                      <ul className="space-y-2">
                        {recommendation.bundleCoveredServices.map((s) => (
                          <li key={s.slug} className="flex items-start gap-2 text-sm">
                            <Check className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                            <span className="text-foreground/90">{s.title}</span>
                          </li>
                        ))}
                      </ul>
                      <p className="mt-4 text-xs text-muted-foreground">
                        These services come bundled at the flat investment shown — typically a meaningful discount versus à la carte.
                      </p>
                    </div>
                  </div>
                )}

                {/* Extras / pure service list */}
                {(recommendation.extras.length > 0 || !recommendation.bundle) && (
                  <section className="mt-10">
                    <div className="mb-4 flex items-baseline justify-between">
                      <h2 className="font-serif text-xl md:text-2xl font-semibold">
                        {recommendation.bundle ? "Add these to your scope" : "Your scope"}
                      </h2>
                      <p className="text-xs text-muted-foreground">
                        Uncheck anything you don't need.
                      </p>
                    </div>
                    <div className="rounded-xl border border-border/50 divide-y divide-border/30 overflow-hidden">
                      {(recommendation.bundle ? recommendation.extras : recommendation.allSelected).map((s) => {
                        const excluded = excludedExtras.has(s.slug);
                        return (
                          <label
                            key={s.slug}
                            className={`flex items-start gap-3 p-4 cursor-pointer transition-colors ${
                              excluded ? "bg-card/20 opacity-60" : "bg-card/40 hover:bg-card/60"
                            }`}
                          >
                            <input
                              type="checkbox"
                              checked={!excluded}
                              onChange={() => {
                                setExcludedExtras((prev) => {
                                  const next = new Set(prev);
                                  if (excluded) next.delete(s.slug);
                                  else next.add(s.slug);
                                  return next;
                                });
                              }}
                              className="mt-1 h-4 w-4 accent-primary"
                            />
                            <div className="flex-1 min-w-0">
                              <p className="text-sm font-medium">{s.title}</p>
                              <p className="text-xs text-muted-foreground mt-0.5">{s.summary}</p>
                            </div>
                            <span className="text-xs font-semibold text-primary whitespace-nowrap pt-0.5">
                              {formatPrice(s.price)}
                            </span>
                          </label>
                        );
                      })}
                    </div>
                  </section>
                )}

                {/* Totals + CTA */}
                <div className="mt-10 rounded-xl border border-primary/30 bg-primary/5 p-5 md:p-6">
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                    <div>
                      <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground mb-1">
                        Estimated investment
                      </p>
                      <p className="text-3xl font-bold text-primary">
                        ~${totalEstimate.toLocaleString()}
                      </p>
                      <p className="text-xs text-muted-foreground mt-1">
                        {recommendation.bundle
                          ? `Bundle flat fee + ${activeExtras.length} add-on service${activeExtras.length === 1 ? "" : "s"}.`
                          : `${activeExtras.length} service${activeExtras.length === 1 ? "" : "s"} at list price.`}
                        {" "}Per-unit and monthly items priced at one unit / one month.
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

                <p className="mt-8 text-center text-xs text-muted-foreground">
                  <Link to="/bundles" className="text-primary hover:underline">
                    See all bundles
                  </Link>{" "}
                  ·{" "}
                  <Link to="/services" className="text-primary hover:underline">
                    See all services
                  </Link>
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
};

export default FindYourFit;