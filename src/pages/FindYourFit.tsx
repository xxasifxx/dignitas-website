import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, ArrowRight, RotateCcw, Sparkles } from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { BundleCard } from "@/components/BundleCard";
import { QuizStep } from "@/components/QuizStep";
import {
  QUIZ_STAGES,
  QUIZ_ADDONS,
  recommendFromQuiz,
  type QuizStageId,
} from "@/data/catalog";
import { useDocumentTitle } from "@/hooks/useDocumentTitle";
import { useAnalytics } from "@/hooks/useAnalytics";

const TOTAL_STEPS = 3;

const FindYourFit = () => {
  useDocumentTitle("Find Your Fit — JITTS");
  const { trackEvent } = useAnalytics("/find-your-fit");

  const [step, setStep] = useState(1);
  const [stage, setStage] = useState<QuizStageId | undefined>();
  const [goalId, setGoalId] = useState<string | undefined>();
  const [addonId, setAddonId] = useState<string | undefined>();

  const stageDef = useMemo(() => QUIZ_STAGES.find((s) => s.id === stage), [stage]);

  // Filter add-ons so we don't recommend the same bundle as the primary.
  const filteredAddons = useMemo(() => {
    const goal = stageDef?.goals.find((g) => g.id === goalId);
    if (!goal) return QUIZ_ADDONS;
    return QUIZ_ADDONS.filter((a) => a.bundleSlug !== goal.bundleSlug);
  }, [stageDef, goalId]);

  const recommendation = useMemo(
    () => recommendFromQuiz({ stage, goalId, addonId }),
    [stage, goalId, addonId]
  );

  const reset = () => {
    setStep(1);
    setStage(undefined);
    setGoalId(undefined);
    setAddonId(undefined);
  };

  const onPickStage = (id: string) => {
    setStage(id as QuizStageId);
    setGoalId(undefined);
  };

  const onPickGoal = (id: string) => setGoalId(id);

  const onPickAddon = (id: string) => {
    setAddonId(id);
    // Auto-advance to result after addon pick.
    setTimeout(() => {
      setStep(4);
      trackEvent("quiz_complete", { stage, goalId, addonId: id });
    }, 250);
  };

  const canNext =
    (step === 1 && !!stage) ||
    (step === 2 && !!goalId) ||
    (step === 3 && !!addonId);

  const inquireQuery = useMemo(() => {
    if (!recommendation) return "";
    const params = new URLSearchParams();
    params.set("bundle", recommendation.primary.slug);
    if (recommendation.addon) params.set("addon", recommendation.addon.slug);
    return `?${params.toString()}`;
  }, [recommendation]);

  return (
    <div className="dark min-h-screen bg-background text-foreground">
      <SiteHeader />
      <main className="pt-24 md:pt-28 pb-20 px-4 md:px-6">
        <div className="mx-auto max-w-2xl">
          {step <= TOTAL_STEPS && (
            <>
              {/* Progress dots */}
              <div className="mb-8 flex items-center gap-2">
                {[1, 2, 3].map((i) => (
                  <div
                    key={i}
                    className={`h-1 flex-1 rounded-full transition-colors ${
                      i <= step ? "bg-primary" : "bg-border/40"
                    }`}
                  />
                ))}
              </div>

              <AnimatePresence mode="wait">
                {step === 1 && (
                  <QuizStep
                    key="step-1"
                    stepNumber={1}
                    totalSteps={TOTAL_STEPS}
                    eyebrow="Where you are today"
                    question="What best describes your stage?"
                    options={QUIZ_STAGES.map((s) => ({
                      id: s.id,
                      label: s.label,
                      description: s.description,
                    }))}
                    selected={stage}
                    onSelect={onPickStage}
                  />
                )}

                {step === 2 && stageDef && (
                  <QuizStep
                    key="step-2"
                    stepNumber={2}
                    totalSteps={TOTAL_STEPS}
                    eyebrow="What success looks like next"
                    question="What's your immediate goal?"
                    options={stageDef.goals.map((g) => ({
                      id: g.id,
                      label: g.label,
                      description: g.description,
                    }))}
                    selected={goalId}
                    onSelect={onPickGoal}
                  />
                )}

                {step === 3 && (
                  <QuizStep
                    key="step-3"
                    stepNumber={3}
                    totalSteps={TOTAL_STEPS}
                    eyebrow="Optional booster"
                    question="Anything to add on?"
                    options={filteredAddons.map((a) => ({
                      id: a.id,
                      label: a.label,
                      description: a.description,
                    }))}
                    selected={addonId}
                    onSelect={onPickAddon}
                  />
                )}
              </AnimatePresence>

              {/* Nav buttons */}
              <div className="mt-10 flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => (step > 1 ? setStep(step - 1) : null)}
                  disabled={step === 1}
                  className="inline-flex items-center gap-2 rounded-md border border-border/50 px-4 py-2 text-sm text-muted-foreground hover:border-primary/40 hover:text-foreground disabled:opacity-30 disabled:cursor-not-allowed"
                >
                  <ArrowLeft className="h-4 w-4" /> Back
                </button>
                {step < TOTAL_STEPS && (
                  <button
                    type="button"
                    onClick={() => canNext && setStep(step + 1)}
                    disabled={!canNext}
                    className="inline-flex items-center gap-2 rounded-md bg-gold-gradient px-5 py-2 text-sm font-medium text-primary-foreground hover:opacity-90 disabled:opacity-40 disabled:cursor-not-allowed"
                  >
                    Next <ArrowRight className="h-4 w-4" />
                  </button>
                )}
              </div>

              <p className="mt-10 text-center text-xs text-muted-foreground">
                Rather browse?{" "}
                <Link to="/bundles" className="text-primary hover:underline">
                  See all 10 bundles
                </Link>
              </p>
            </>
          )}

          {step > TOTAL_STEPS && recommendation && (
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
            >
              <div className="mb-8 text-center">
                <p className="mb-3 inline-flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-primary">
                  <Sparkles className="h-3.5 w-3.5" /> Your fit
                </p>
                <h1 className="font-serif text-3xl md:text-4xl font-bold mb-3">
                  {recommendation.primary.name}
                </h1>
                <p className="text-sm md:text-base text-muted-foreground max-w-lg mx-auto">
                  {recommendation.primary.headline ?? recommendation.primary.tagline}
                </p>
              </div>

              <BundleCard bundle={recommendation.primary} featured />

              {recommendation.addon && (
                <div className="mt-8">
                  <p className="mb-3 text-xs uppercase tracking-[0.2em] text-muted-foreground">
                    Recommended add-on
                  </p>
                  <BundleCard bundle={recommendation.addon} />
                </div>
              )}

              <div className="mt-10 flex flex-col sm:flex-row gap-3 justify-center">
                <Link
                  to={`/inquire${inquireQuery}`}
                  className="inline-flex items-center justify-center gap-2 rounded-md bg-gold-gradient px-6 py-3 text-sm font-medium text-primary-foreground hover:opacity-90"
                >
                  Start an inquiry <ArrowRight className="h-4 w-4" />
                </Link>
                <button
                  type="button"
                  onClick={reset}
                  className="inline-flex items-center justify-center gap-2 rounded-md border border-border/50 px-5 py-3 text-sm hover:border-primary/40"
                >
                  <RotateCcw className="h-4 w-4" /> Retake quiz
                </button>
                <Link
                  to="/bundles"
                  className="inline-flex items-center justify-center gap-2 rounded-md border border-border/50 px-5 py-3 text-sm hover:border-primary/40"
                >
                  Show all bundles
                </Link>
              </div>
            </motion.div>
          )}
        </div>
      </main>
      <SiteFooter />
    </div>
  );
};

export default FindYourFit;