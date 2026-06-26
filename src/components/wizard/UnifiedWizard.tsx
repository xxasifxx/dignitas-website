import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  ShieldCheck,
  Sparkles,
  Minus,
  Plus,
  X,
  Loader2,
  MessageCircle,
  Lock,
  RotateCcw,
  ChevronDown,
  HelpCircle,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";
import { useAnalytics } from "@/hooks/useAnalytics";
import { OFFERS } from "@/data/offers";
import {
  buildProposal,
  enforceChoiceGroups,
  formatPrice,
  getService,
  PHASES,
  PLATFORMS,
  SERVICES,
  type Phase,
} from "@/data/catalog";
import { WHATSAPP_HREF } from "@/data/ctas";
import {
  BOTTLENECK_IDS,
  CHANNEL_IDS,
  EMPTY_WIZARD_STATE,
  ORIGIN_IDS,
  STAGE_IDS,
  TIMELINE_IDS,
  WIZARD_STEP_ORDER,
  channelToPlatformId,
  clearWizardState,
  leadSchema,
  loadWizardState,
  saveWizardState,
  type BottleneckId,
  type ChannelId,
  type Lead,
  type OriginId,
  type StageId,
  type TimelineId,
  type WizardState,
  type WizardStep,
} from "@/lib/wizardState";
import { recommendFromAnswers } from "@/lib/wizardRecommender";

/**
 * Maps a homepage rung id (`?situation=`) to a coarse pre-fill of the
 * guided answers. The user lands at Screen 4 (Channels) with everything
 * above filled in but still editable via the Back button.
 */
const SITUATION_PRESEED: Record<
  string,
  { origin: OriginId; stage: StageId; bottleneck: BottleneckId }
> = {
  integrity: { origin: "pk-brand", stage: "dtc-active", bottleneck: "scale-without-bans" },
  credibility: { origin: "pk-factory", stage: "domestic-only", bottleneck: "first-intl-order" },
  expo: { origin: "pk-factory", stage: "b2b-export", bottleneck: "first-intl-order" },
  "eu-customs": { origin: "pk-factory", stage: "b2b-export", bottleneck: "first-intl-order" },
  "us-now": { origin: "pk-factory", stage: "domestic-only", bottleneck: "bypass-payment-blocks" },
  "own-brand": { origin: "pk-brand", stage: "domestic-only", bottleneck: "first-intl-order" },
  "already-selling": { origin: "pk-brand", stage: "dtc-active", bottleneck: "scale-without-bans" },
};

/* ─────────────────────────────────────────────────────────────
 * Static copy — kept in this file because none of it is shared
 * with another surface. Co-location beats indirection here.
 * ──────────────────────────────────────────────────────────── */

type Chip<T extends string> = { id: T; label: string; sub: string };

const ORIGIN_CHIPS: Chip<OriginId>[] = [
  { id: "pk-factory", label: "Pakistan-based factory", sub: "We manufacture here — looking to sell internationally direct, or through B2B." },
  { id: "pk-brand", label: "Established Pakistani brand", sub: "We already sell domestically; we want to launch on global marketplaces and DTC." },
  { id: "foreign-brand", label: "International brand or buyer", sub: "We source from (or want to source from) Pakistan and sell elsewhere." },
  { id: "diaspora", label: "Diaspora — already have US/UK entity", sub: "Non-resident Pakistani with a registered foreign entity; need sourcing and oversight in PK." },
  { id: "other", label: "Specialized / unlisted setup", sub: "Multi-region, joint venture, or something the boxes above don't capture." },
];

const STAGE_CHIPS: Chip<StageId>[] = [
  { id: "domestic-only", label: "Domestic sales only", sub: "No prior international shipments or foreign tax registrations." },
  { id: "b2b-export", label: "Traditional B2B export", sub: "Bulk shipping experience; no real e-commerce channels yet." },
  { id: "dtc-active", label: "Direct-to-consumer active", sub: "Already live on at least one global marketplace or Shopify." },
  { id: "established-global", label: "Established global brand", sub: "Mature international sales presence; need scale, not foundation." },
];

const BOTTLENECK_CHIPS: Chip<BottleneckId>[] = [
  { id: "first-intl-order", label: "Land my first international order", sub: "I need the credibility, catalog, and channels to close the first foreign buyer." },
  { id: "bypass-payment-blocks", label: "Get paid in USD without payment blocks", sub: "Stripe/Mercury keep rejecting me; I need a clean US-routed payment rail." },
  { id: "scale-without-bans", label: "Scale without getting suspended", sub: "Amazon, Walmart, Stripe, or Etsy will torch a PK-IP account — I need the silo." },
  { id: "find-pk-manufacturer", label: "Source reliably from Pakistan", sub: "I'm a foreign brand or diaspora operator who needs vetted PK manufacturing + QC." },
  { id: "other", label: "Something else", sub: "Tell us in your own words on the next screen." },
];

const CHANNEL_CHIPS: { id: ChannelId; label: string; sub: string }[] = [
  { id: "amazon", label: "Amazon Marketplace", sub: "US Seller Central / Brand Registry" },
  { id: "walmart", label: "Walmart Marketplace", sub: "WFS — Dignitas seller-of-record route available" },
  { id: "etsy", label: "Etsy", sub: "Handmade / small-batch categories" },
  { id: "shopify", label: "Shopify (your own DTC)", sub: "Owned storefront + ads + email" },
  { id: "faire", label: "Faire (B2B wholesale)", sub: "700k+ US independent retailers" },
  { id: "tiktok-shop", label: "TikTok Shop US", sub: "Social commerce — requires US LLC + EIN" },
  { id: "consult", label: "Help me pick", sub: "Flag for expert portfolio review." },
];

const TIMELINE_CHIPS: Chip<TimelineId>[] = [
  { id: "30d", label: "Rapid launch", sub: "Within 30 days." },
  { id: "90d", label: "Standard rollout", sub: "Within 90 days." },
  { id: "this-year", label: "Strategic planning", sub: "Later this year." },
  { id: "exploring", label: "No deadline", sub: "Just exploring options." },
];

/* ─────────────────────────────────────────────────────────────
 * Helpers
 * ──────────────────────────────────────────────────────────── */

function nextStep(current: WizardStep, state: WizardState): WizardStep {
  // Branch: bottleneck=other routes through 3b
  if (current === "3a" && state.bottleneck === "other") return "3b";
  const idx = WIZARD_STEP_ORDER.indexOf(current);
  if (idx === -1) return current;
  const next = WIZARD_STEP_ORDER[Math.min(idx + 1, WIZARD_STEP_ORDER.length - 1)];
  return next;
}

function prevStep(current: WizardStep): WizardStep {
  if (current === "3b") return "3a";
  const idx = WIZARD_STEP_ORDER.indexOf(current);
  if (idx <= 0) return current;
  return WIZARD_STEP_ORDER[idx - 1];
}

function stepIndexLabel(step: WizardStep): { current: number; total: number } | null {
  // Show counter only for the guided portion (Screens 1–6).
  const order: WizardStep[] = [1, 2, "3a", 4, 5, 6];
  const idx = order.indexOf(step);
  if (idx === -1) return null;
  return { current: idx + 1, total: order.length };
}

/* ─────────────────────────────────────────────────────────────
 * The component
 * ──────────────────────────────────────────────────────────── */

export const UnifiedWizard = () => {
  const { trackEvent } = useAnalytics("/find-your-fit");
  const [searchParams] = useSearchParams();
  const { toast } = useToast();

  const [state, setState] = useState<WizardState>(EMPTY_WIZARD_STATE);
  const [resumeOffered, setResumeOffered] = useState<WizardState | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [proposalId, setProposalId] = useState<string | null>(null);
  const stepEnteredAt = useRef<number>(Date.now());
  const bootstrapped = useRef(false);

  /* --- Bootstrap: URL params take precedence over saved state. --- */
  useEffect(() => {
    if (bootstrapped.current) return;
    bootstrapped.current = true;

    const offerSlug = searchParams.get("offer") ?? undefined;
    const servicesCsv = searchParams.get("services") ?? "";
    const platformsCsv = searchParams.get("platforms") ?? "";
    const situation = searchParams.get("situation") ?? "";
    const seededServices = servicesCsv.split(",").filter(Boolean);
    const seededPlatforms = platformsCsv.split(",").filter(Boolean);
    const source = searchParams.get("source") ?? "direct";

    trackEvent("wizard_entry", { source, offerSlug, seededServices: seededServices.length });

    // Offer-driven entry: seed services from the offer's includedSlugs and
    // jump straight to the lead gate.
    if (offerSlug) {
      const offer = OFFERS.find((o) => o.slug === offerSlug);
      if (offer) {
        const slugs = enforceChoiceGroups(offer.includedSlugs.map((i) => i.slug));
        const quantities: Record<string, number> = {};
        for (const i of offer.includedSlugs) if (i.qty && i.qty > 1) quantities[i.slug] = i.qty;
        setState((s) => ({
          ...s,
          step: 6,
          serviceSlugs: slugs,
          quantities,
          offerSlug,
          flags: { ...s.flags, ...(offer.guaranteeBadge ? { setupIntegrity: true } : {}) },
        }));
        return;
      }
    }

    // Service-driven entry: skip to the lead gate with a pre-built cart.
    if (seededServices.length > 0 || seededPlatforms.length > 0) {
      setState((s) => ({
        ...s,
        step: 6,
        serviceSlugs: enforceChoiceGroups(seededServices),
      }));
      // Note: we ignore seededPlatforms for now — they're handled in the
      // proposal workspace's platform picker as add-on chips.
      return;
    }

    // Situation-driven entry (homepage rungs): pre-fill the first three
    // guided answers and drop the user at Screen 4 (Channels) to confirm.
    const preseed = SITUATION_PRESEED[situation];
    if (preseed) {
      setState((s) => ({
        ...s,
        step: 4,
        origin: preseed.origin,
        stage: preseed.stage,
        bottleneck: preseed.bottleneck,
      }));
      return;
    }

    // No URL seed — offer to resume any saved progress.
    const saved = loadWizardState();
    if (saved && saved.step !== 1 && saved.step !== 8) {
      setResumeOffered(saved);
      trackEvent("wizard_resume_shown", { savedStep: saved.step });
    }
  }, [searchParams, trackEvent]);

  /* --- Persist + scroll-to-top on step change. --- */
  useEffect(() => {
    saveWizardState(state);
  }, [state]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    stepEnteredAt.current = Date.now();
    trackEvent("wizard_step_view", { step: state.step, origin: state.origin, stage: state.stage });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [state.step]);

  /* --- Advance/back with analytics. --- */
  const advance = useCallback(() => {
    setState((s) => {
      const to = nextStep(s.step, s);
      // On entering Screen 7, materialise the recommendation if the cart is empty.
      if (to === 7 && s.serviceSlugs.length === 0) {
        const rec = recommendFromAnswers(s);
        trackEvent("wizard_step_advance", {
          from: s.step,
          to,
          dwell_ms: Date.now() - stepEnteredAt.current,
        });
        return {
          ...s,
          step: to,
          serviceSlugs: rec.serviceSlugs,
          quantities: { ...rec.quantities, ...s.quantities },
          flags: { ...s.flags, ...rec.flags },
        };
      }
      trackEvent("wizard_step_advance", {
        from: s.step,
        to,
        dwell_ms: Date.now() - stepEnteredAt.current,
      });
      return { ...s, step: to };
    });
  }, [trackEvent]);

  const goBack = useCallback(() => {
    setState((s) => ({ ...s, step: prevStep(s.step) }));
  }, []);

  const resetAll = useCallback(() => {
    clearWizardState();
    setState({ ...EMPTY_WIZARD_STATE });
    setProposalId(null);
  }, []);

  /* --- Resume banner actions. --- */
  const acceptResume = useCallback(() => {
    if (!resumeOffered) return;
    setState(resumeOffered);
    setResumeOffered(null);
    trackEvent("wizard_resume_accepted", { savedStep: resumeOffered.step });
  }, [resumeOffered, trackEvent]);

  const declineResume = useCallback(() => {
    clearWizardState();
    setResumeOffered(null);
  }, []);

  /* --- Derived proposal. --- */
  const proposal = useMemo(() => {
    // Expand per-unit quantities by duplicating slugs (buildProposal
    // treats each slug as one line item with svc.price.amount).
    const expanded: string[] = [];
    for (const slug of state.serviceSlugs) {
      const svc = getService(slug);
      if (!svc) continue;
      const qty = svc.price.type === "perUnit" ? Math.max(1, state.quantities[slug] ?? 1) : 1;
      for (let i = 0; i < qty; i++) expanded.push(slug);
    }
    return buildProposal({
      serviceSlugs: expanded,
      platformIds: [],
      recurringSlugs: [],
    });
  }, [state.serviceSlugs, state.quantities]);

  /* --- Submit. --- */
  const submitProposal = useCallback(
    async (lead: Lead) => {
      setSubmitting(true);
      try {
        const payload = {
          kind: "wizard_proposal_v1",
          origin: state.origin,
          stage: state.stage,
          bottleneck: state.bottleneck,
          otherScenario: state.otherScenario,
          channels: state.channels,
          timeline: state.timeline,
          offerSlug: state.offerSlug,
          pricingMode: state.pricingMode,
          flags: state.flags,
          serviceSlugs: state.serviceSlugs,
          quantities: state.quantities,
          totals: {
            laborSubtotal: proposal.laborSubtotal,
            volumeDiscountPct: proposal.combinedDiscountPct,
            oneTimeTotal: proposal.oneTimeTotal,
            monthlyTotal: proposal.monthlyTotal,
            yearOneTotal: proposal.yearOneTotal,
          },
        };
        const message = JSON.stringify(payload, null, 2);
        const { data, error } = await supabase
          .from("manufacturer_leads")
          .insert({
            name: lead.name,
            company: lead.company,
            email: lead.email,
            phone: lead.whatsapp || null,
            category: state.offerSlug ?? state.origin ?? "wizard",
            message,
          })
          .select("id")
          .single();
        if (error) throw error;
        setProposalId(data?.id ?? null);
        setState((s) => ({ ...s, lead, step: 8 }));
        trackEvent("wizard_submit", {
          total: proposal.oneTimeTotal,
          monthly: proposal.monthlyTotal,
          item_count: state.serviceSlugs.length,
          offer_slug: state.offerSlug,
          flags: state.flags,
        });
        clearWizardState();
      } catch (e) {
        console.error("Proposal submit failed:", e);
        toast({
          title: "Couldn't send proposal",
          description: "Network hiccup. Please try again or message us on WhatsApp.",
          variant: "destructive",
        });
      } finally {
        setSubmitting(false);
      }
    },
    [state, proposal, trackEvent, toast]
  );

  /* ─────────────────────────────────────────────────────────── */

  const counter = stepIndexLabel(state.step);

  return (
    <div className="mx-auto w-full max-w-3xl px-4 md:px-6">
      {/* Resume banner */}
      <AnimatePresence>
        {resumeOffered && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="mb-6 flex flex-col gap-3 rounded-lg border border-primary/40 bg-primary/10 p-4 sm:flex-row sm:items-center sm:justify-between"
          >
            <p className="text-sm">
              <span className="font-medium">Pick up where you left off?</span>{" "}
              <span className="text-muted-foreground">
                You had a proposal in progress in this browser.
              </span>
            </p>
            <div className="flex gap-2">
              <Button size="sm" onClick={acceptResume}>
                Resume
              </Button>
              <Button size="sm" variant="ghost" onClick={declineResume}>
                Start over
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Progress counter */}
      {counter && (
        <div className="mb-6 flex items-center justify-between text-xs uppercase tracking-[0.25em] text-muted-foreground">
          <span>
            Step {counter.current} of {counter.total}
          </span>
          <button
            type="button"
            onClick={resetAll}
            className="inline-flex items-center gap-1 text-muted-foreground/80 hover:text-foreground"
          >
            <RotateCcw className="h-3 w-3" /> Restart
          </button>
        </div>
      )}

      <AnimatePresence mode="wait">
        <motion.div
          key={`step-${state.step}`}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.25 }}
        >
          {state.step === 1 && (
            <ScreenOrigin
              value={state.origin}
              onPick={(id) => setState((s) => ({ ...s, origin: id }))}
            />
          )}
          {state.step === 2 && (
            <ScreenStage
              value={state.stage}
              onPick={(id) => setState((s) => ({ ...s, stage: id }))}
            />
          )}
          {state.step === "3a" && (
            <ScreenBottleneck
              value={state.bottleneck}
              onPick={(id) => setState((s) => ({ ...s, bottleneck: id }))}
            />
          )}
          {state.step === "3b" && (
            <ScreenOtherScenario
              value={state.otherScenario ?? ""}
              onChange={(v) => setState((s) => ({ ...s, otherScenario: v }))}
            />
          )}
          {state.step === 4 && (
            <ScreenChannels
              value={state.channels}
              onToggle={(id) =>
                setState((s) => ({
                  ...s,
                  channels: s.channels.includes(id)
                    ? s.channels.filter((c) => c !== id)
                    : [...s.channels, id],
                }))
              }
            />
          )}
          {state.step === 5 && (
            <ScreenTimeline
              value={state.timeline}
              onPick={(id) => setState((s) => ({ ...s, timeline: id }))}
            />
          )}
          {state.step === 6 && (
            <ScreenLeadGate
              initial={state.lead}
              onSubmit={(lead) => {
                setState((s) => ({ ...s, lead, step: 7 }));
                trackEvent("wizard_lead_gate_submit", {
                  has_whatsapp: !!lead.whatsapp,
                  channels_count: state.channels.length,
                });
              }}
            />
          )}
          {state.step === 7 && (
            <ScreenProposal
              state={state}
              setState={setState}
              proposal={proposal}
              submitting={submitting}
              onSubmit={() => state.lead && submitProposal(state.lead)}
              onEditTracked={(slug, action, before, after) =>
                trackEvent("wizard_proposal_edit", { slug, action, total_before: before, total_after: after })
              }
            />
          )}
          {state.step === 8 && (
            <ScreenConfirmation
              proposalId={proposalId}
              lead={state.lead}
              onRestart={resetAll}
              onWhatsApp={() => trackEvent("wizard_whatsapp_open", { proposal_id: proposalId })}
            />
          )}
        </motion.div>
      </AnimatePresence>

      {/* Sticky nav for guided steps */}
      {(state.step === 1 ||
        state.step === 2 ||
        state.step === "3a" ||
        state.step === "3b" ||
        state.step === 4 ||
        state.step === 5) && (
        <GuidedNav
          step={state.step}
          canAdvance={isStepValid(state)}
          onBack={goBack}
          onNext={advance}
          showBack={state.step !== 1}
        />
      )}
    </div>
  );
};

export default UnifiedWizard;

/* ─────────────────────────────────────────────────────────────
 * Validation
 * ──────────────────────────────────────────────────────────── */

function isStepValid(s: WizardState): boolean {
  switch (s.step) {
    case 1:
      return !!s.origin;
    case 2:
      return !!s.stage;
    case "3a":
      return !!s.bottleneck;
    case "3b":
      return !!s.otherScenario && s.otherScenario.trim().length >= 20;
    case 4:
      return s.channels.length > 0;
    case 5:
      return !!s.timeline;
    default:
      return true;
  }
}

/* ─────────────────────────────────────────────────────────────
 * Re-usable subcomponents
 * ──────────────────────────────────────────────────────────── */

function ScreenHeader({ eyebrow, title, blurb }: { eyebrow?: string; title: string; blurb?: string }) {
  return (
    <header className="mb-6">
      {eyebrow && (
        <p className="mb-2 text-xs uppercase tracking-[0.2em] text-primary">{eyebrow}</p>
      )}
      <h1 className="font-serif text-2xl font-bold leading-tight md:text-3xl">{title}</h1>
      {blurb && <p className="mt-2 text-sm text-muted-foreground md:text-base">{blurb}</p>}
    </header>
  );
}

function CardChip<T extends string>({
  chip,
  active,
  multi,
  onClick,
}: {
  chip: Chip<T>;
  active: boolean;
  multi?: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={`w-full rounded-xl border p-4 text-left transition-all ${
        active
          ? "border-primary bg-primary/10 ring-1 ring-primary/40"
          : "border-border/50 bg-card/40 hover:border-primary/40"
      }`}
    >
      <div className="flex items-start gap-3">
        <span
          className={`mt-0.5 flex h-5 w-5 flex-shrink-0 items-center justify-center ${
            multi ? "rounded" : "rounded-full"
          } border ${active ? "border-primary bg-primary" : "border-border/70"}`}
        >
          {active && <Check className="h-3 w-3 text-primary-foreground" />}
        </span>
        <div className="min-w-0 flex-1">
          <p className="text-sm font-medium leading-snug md:text-base">{chip.label}</p>
          <p className="mt-1 text-xs leading-snug text-muted-foreground md:text-sm">{chip.sub}</p>
        </div>
      </div>
    </button>
  );
}

function TrustBadge({ icon: Icon = ShieldCheck, children }: { icon?: React.ElementType; children: React.ReactNode }) {
  return (
    <div className="mt-4 flex items-start gap-2 rounded-lg border border-primary/30 bg-primary/5 px-3 py-2 text-xs text-foreground/80">
      <Icon className="mt-0.5 h-3.5 w-3.5 flex-shrink-0 text-primary" />
      <span className="leading-snug">{children}</span>
    </div>
  );
}

function GuidedNav({
  step,
  canAdvance,
  showBack,
  onBack,
  onNext,
}: {
  step: WizardStep;
  canAdvance: boolean;
  showBack: boolean;
  onBack: () => void;
  onNext: () => void;
}) {
  return (
    <div className="sticky bottom-0 left-0 right-0 mt-8 -mx-4 md:-mx-6 border-t border-border/40 bg-background/95 px-4 py-3 backdrop-blur md:px-6">
      <div className="mx-auto flex max-w-3xl items-center justify-between gap-3">
        {showBack ? (
          <Button variant="ghost" size="sm" onClick={onBack}>
            <ArrowLeft className="h-4 w-4" /> Back
          </Button>
        ) : (
          <span />
        )}
        <Button size="lg" onClick={onNext} disabled={!canAdvance}>
          {step === 5 ? "Continue to contact" : "Continue"} <ArrowRight className="h-4 w-4" />
        </Button>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────
 * Screen 1 — Origin
 * ──────────────────────────────────────────────────────────── */

function ScreenOrigin({ value, onPick }: { value?: OriginId; onPick: (id: OriginId) => void }) {
  return (
    <section>
      <ScreenHeader
        eyebrow="Tell us about your business"
        title="Where does your business operate from today?"
        blurb="One tap — we tailor every following question to this answer."
      />
      <div className="space-y-3">
        {ORIGIN_CHIPS.map((c) => (
          <CardChip key={c.id} chip={c} active={value === c.id} onClick={() => onPick(c.id)} />
        ))}
      </div>
      <TrustBadge>
        We've scoped projects from Sialkot factories, Karachi brands, and US/EU sellers
        sourcing from Pakistan. Your context drives the recommendation — not a one-size template.
      </TrustBadge>
    </section>
  );
}

/* ─────────────────────────────────────────────────────────────
 * Screen 2 — Stage
 * ──────────────────────────────────────────────────────────── */

function ScreenStage({ value, onPick }: { value?: StageId; onPick: (id: StageId) => void }) {
  return (
    <section>
      <ScreenHeader
        eyebrow="Your export maturity"
        title="How far along are you with international sales?"
        blurb="This tells us whether you need foundation (LLC, trademark) or optimization (ads, listings)."
      />
      <div className="space-y-3">
        {STAGE_CHIPS.map((c) => (
          <CardChip key={c.id} chip={c} active={value === c.id} onClick={() => onPick(c.id)} />
        ))}
      </div>
    </section>
  );
}

/* ─────────────────────────────────────────────────────────────
 * Screen 3a — Bottleneck
 * ──────────────────────────────────────────────────────────── */

function ScreenBottleneck({ value, onPick }: { value?: BottleneckId; onPick: (id: BottleneckId) => void }) {
  return (
    <section>
      <ScreenHeader
        eyebrow="The single biggest blocker"
        title="What's the one thing slowing you down most?"
        blurb="Pick the most painful one — we'll surface the rest in your proposal."
      />
      <div className="space-y-3">
        {BOTTLENECK_CHIPS.map((c) => (
          <CardChip key={c.id} chip={c} active={value === c.id} onClick={() => onPick(c.id)} />
        ))}
      </div>
      {value === "scale-without-bans" && (
        <TrustBadge>
          <strong className="font-medium text-foreground">Setup Integrity track activated.</strong>{" "}
          Every account we touch — Amazon, Walmart, Stripe, Mercury — is built with isolated IP,
          telecom, banking, and antidetect browser silos. Suspension guarantee written into the
          contract.
        </TrustBadge>
      )}
    </section>
  );
}

/* ─────────────────────────────────────────────────────────────
 * Screen 3b — Other scenario (free text)
 * ──────────────────────────────────────────────────────────── */

function ScreenOtherScenario({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  const count = value.length;
  const ok = count >= 20 && count <= 500;
  return (
    <section>
      <ScreenHeader
        eyebrow="Custom scenario"
        title="Tell us what you're working on, in your own words."
        blurb="This bypasses our standard branching and goes straight to a human for scoping."
      />
      <Textarea
        value={value}
        onChange={(e) => onChange(e.target.value.slice(0, 500))}
        rows={6}
        placeholder="Example: We are an e-commerce brand based in Germany. We want to source organic cotton from Multan, establish custom white-label packaging, and ship directly to our US warehouses."
        className="resize-none"
      />
      <div className="mt-2 flex items-center justify-between text-xs">
        <span className={ok ? "text-muted-foreground" : "text-destructive"}>
          {count < 20 ? `${20 - count} more characters` : "Looks good"}
        </span>
        <span className="text-muted-foreground">{count}/500</span>
      </div>
      <TrustBadge icon={Lock}>
        Your scenario stays private. We treat every inbound inquiry under mutual NDA terms.
      </TrustBadge>
    </section>
  );
}

/* ─────────────────────────────────────────────────────────────
 * Screen 4 — Channels (multi-select)
 * ──────────────────────────────────────────────────────────── */

function ScreenChannels({ value, onToggle }: { value: ChannelId[]; onToggle: (id: ChannelId) => void }) {
  return (
    <section>
      <ScreenHeader
        eyebrow="Where you want to sell"
        title="Which channels are you targeting in the next 90 days?"
        blurb="Pick all that apply. Don't pick everything — pick the ones you'll have inventory and patience for."
      />
      <div className="space-y-3">
        {CHANNEL_CHIPS.map((c) => (
          <CardChip
            key={c.id}
            chip={c}
            active={value.includes(c.id)}
            multi
            onClick={() => onToggle(c.id)}
          />
        ))}
      </div>
    </section>
  );
}

/* ─────────────────────────────────────────────────────────────
 * Screen 5 — Timeline
 * ──────────────────────────────────────────────────────────── */

function ScreenTimeline({ value, onPick }: { value?: TimelineId; onPick: (id: TimelineId) => void }) {
  return (
    <section>
      <ScreenHeader
        eyebrow="Pacing"
        title="When do you need to be live?"
        blurb="Drives split-payment milestones and delivery cadence."
      />
      <div className="space-y-3">
        {TIMELINE_CHIPS.map((c) => (
          <CardChip key={c.id} chip={c} active={value === c.id} onClick={() => onPick(c.id)} />
        ))}
      </div>
    </section>
  );
}

/* ─────────────────────────────────────────────────────────────
 * Screen 6 — Lead gate
 * ──────────────────────────────────────────────────────────── */

function ScreenLeadGate({ initial, onSubmit }: { initial?: Lead; onSubmit: (l: Lead) => void }) {
  const [form, setForm] = useState<Lead>(initial ?? { company: "", name: "", email: "", whatsapp: "" });
  const [errors, setErrors] = useState<Partial<Record<keyof Lead, string>>>({});

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const result = leadSchema.safeParse(form);
    if (!result.success) {
      const errs: Partial<Record<keyof Lead, string>> = {};
      for (const issue of result.error.issues) {
        const key = issue.path[0] as keyof Lead;
        errs[key] = issue.message;
      }
      setErrors(errs);
      return;
    }
    setErrors({});
    onSubmit(result.data);
  };

  return (
    <section>
      <ScreenHeader
        eyebrow="Almost there"
        title="Where should we send your custom proposal?"
        blurb="On the next screen you'll see an itemized, editable plan with transparent pricing. We need a way to reach you to discuss it."
      />
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <Label htmlFor="lead-company">Company name</Label>
          <Input
            id="lead-company"
            value={form.company}
            onChange={(e) => setForm((f) => ({ ...f, company: e.target.value }))}
            placeholder="e.g. Crescent Leatherworks (Pvt) Ltd"
            maxLength={120}
            autoComplete="organization"
            aria-invalid={!!errors.company}
          />
          {errors.company && <p className="mt-1 text-xs text-destructive">{errors.company}</p>}
        </div>
        <div>
          <Label htmlFor="lead-name">Your name</Label>
          <Input
            id="lead-name"
            value={form.name}
            onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
            placeholder="Decision-maker name"
            maxLength={80}
            autoComplete="name"
            aria-invalid={!!errors.name}
          />
          {errors.name && <p className="mt-1 text-xs text-destructive">{errors.name}</p>}
        </div>
        <div>
          <Label htmlFor="lead-email">Business email</Label>
          <Input
            id="lead-email"
            type="email"
            value={form.email}
            onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
            placeholder="you@yourcompany.com"
            maxLength={200}
            autoComplete="email"
            aria-invalid={!!errors.email}
          />
          {errors.email && <p className="mt-1 text-xs text-destructive">{errors.email}</p>}
        </div>
        <div>
          <Label htmlFor="lead-whatsapp">
            WhatsApp <span className="text-muted-foreground">(optional — faster response)</span>
          </Label>
          <Input
            id="lead-whatsapp"
            type="tel"
            value={form.whatsapp ?? ""}
            onChange={(e) => setForm((f) => ({ ...f, whatsapp: e.target.value }))}
            placeholder="+92 309 1234567"
            maxLength={40}
            autoComplete="tel"
          />
        </div>
        <TrustBadge icon={Lock}>
          Your details stay private. Used only to send your proposal and follow up. No mailing
          list, no resale.
        </TrustBadge>
        <Button type="submit" size="lg" className="w-full">
          See my custom proposal <ArrowRight className="h-4 w-4" />
        </Button>
      </form>
    </section>
  );
}

/* ─────────────────────────────────────────────────────────────
 * Screen 7 — Proposal workspace
 * ──────────────────────────────────────────────────────────── */

function ScreenProposal({
  state,
  setState,
  proposal,
  submitting,
  onSubmit,
  onEditTracked,
}: {
  state: WizardState;
  setState: React.Dispatch<React.SetStateAction<WizardState>>;
  proposal: ReturnType<typeof buildProposal>;
  submitting: boolean;
  onSubmit: () => void;
  onEditTracked: (slug: string, action: string, before: number, after: number) => void;
}) {
  const [showAddMore, setShowAddMore] = useState(false);

  const totalBefore = proposal.oneTimeTotal;

  const removeSlug = (slug: string) => {
    if (rec.forcedSlugs.includes(slug)) return;
    setState((s) => ({
      ...s,
      serviceSlugs: s.serviceSlugs.filter((x) => x !== slug),
    }));
    onEditTracked(slug, "remove", totalBefore, totalBefore);
  };

  const addSlug = (slug: string) => {
    setState((s) => ({
      ...s,
      serviceSlugs: enforceChoiceGroups([...s.serviceSlugs, slug]),
    }));
    onEditTracked(slug, "add", totalBefore, totalBefore);
  };

  const setQty = (slug: string, qty: number) => {
    const safe = Math.max(1, Math.min(99, qty));
    setState((s) => ({ ...s, quantities: { ...s.quantities, [slug]: safe } }));
    onEditTracked(slug, "qty", totalBefore, totalBefore);
  };

  const rec = recommendFromAnswers(state);

  // Group cart by phase for readability
  const grouped = useMemo(() => {
    const map: Record<Phase, typeof proposal.labor> = {
      foundation: [],
      storefront: [],
      "market-access": [],
      growth: [],
    };
    for (const item of proposal.labor) {
      if (item.kind !== "service") continue;
      const svc = getService(item.slug);
      if (!svc) continue;
      map[svc.phase].push(item);
    }
    return map;
  }, [proposal]);

  return (
    <section className="space-y-6">
      <ScreenHeader
        eyebrow="Your custom proposal"
        title="Here's the plan — edit anything before you submit."
        blurb={rec.rationale}
      />

      {/* Scoping fallback callout — only when we couldn't infer enough */}
      {rec.scopingFallback && (
        <div className="rounded-lg border border-primary/40 bg-primary/5 p-4">
          <div className="flex items-start gap-3">
            <HelpCircle className="mt-0.5 h-5 w-5 flex-shrink-0 text-primary" />
            <div>
              <p className="text-sm font-medium">Let's scope this in a call</p>
              <p className="mt-1 text-xs text-muted-foreground">
                Your answers don't map cleanly to a standard track — that's fine, it usually means
                the engagement is more interesting than the average. We've seeded a paid 90-minute
                scoping consultation. The full $199 is credited toward any engagement you book
                within 30 days.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Setup Integrity callout */}
      {state.flags.setupIntegrity && (
        <div className="rounded-lg border border-primary/40 bg-primary/5 p-4">
          <div className="flex items-start gap-3">
            <ShieldCheck className="mt-0.5 h-5 w-5 flex-shrink-0 text-primary" />
            <div>
              <p className="text-sm font-medium">Setup Integrity Guarantee included</p>
              <p className="mt-1 text-xs text-muted-foreground">
                Every account we touch is isolated by IP, telecom, banking, and browser fingerprint.
                If a platform suspends an account in the first 90 days for a reason traceable to our
                setup, we restore it free or refund the setup fee.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Cart */}
      <div className="rounded-xl border border-border/60 bg-card/30">
        {state.serviceSlugs.length === 0 ? (
          <div className="p-6 text-center text-sm text-muted-foreground">
            Your proposal is empty. Use the "Add services" button below.
          </div>
        ) : (
          PHASES.map((phase) => {
            const items = grouped[phase.id];
            if (items.length === 0) return null;
            return (
              <div key={phase.id} className="border-b border-border/40 last:border-b-0">
                <p className="px-4 pt-4 text-xs uppercase tracking-[0.18em] text-muted-foreground">
                  {phase.label}
                </p>
                <ul className="divide-y divide-border/40">
                  {items.map((item) => {
                    const svc = getService(item.slug);
                    if (!svc) return null;
                    const isPerUnit = svc.price.type === "perUnit";
                    const qty = isPerUnit ? state.quantities[item.slug] ?? 1 : 1;
                    const lineTotal = svc.price.amount * qty;
                    const locked = rec.forcedSlugs.includes(item.slug);
                    return (
                      <li key={item.slug} className="flex items-start gap-3 p-4">
                        <div className="min-w-0 flex-1">
                          <p className="text-sm font-medium">
                            {svc.title}
                            {locked && (
                              <span className="ml-2 inline-flex items-center gap-1 rounded-full border border-primary/40 bg-primary/5 px-2 py-0.5 text-[10px] uppercase tracking-wider text-primary">
                                <Lock className="h-2.5 w-2.5" /> Required
                              </span>
                            )}
                          </p>
                          <p className="mt-0.5 text-xs text-muted-foreground">{svc.summary}</p>
                          {isPerUnit && (
                            <div className="mt-2 inline-flex items-center gap-2 rounded-md border border-border/60 bg-background px-1">
                              <button
                                type="button"
                                className="p-1 text-muted-foreground hover:text-foreground"
                                onClick={() => setQty(item.slug, qty - 1)}
                                aria-label="Decrease quantity"
                              >
                                <Minus className="h-3 w-3" />
                              </button>
                              <span className="min-w-6 text-center text-xs tabular-nums">{qty}</span>
                              <button
                                type="button"
                                className="p-1 text-muted-foreground hover:text-foreground"
                                onClick={() => setQty(item.slug, qty + 1)}
                                aria-label="Increase quantity"
                              >
                                <Plus className="h-3 w-3" />
                              </button>
                              <span className="px-1 text-[10px] text-muted-foreground">
                                × {formatPrice(svc.price)}
                              </span>
                            </div>
                          )}
                        </div>
                        <div className="flex flex-col items-end gap-1">
                          <span className="text-sm font-semibold tabular-nums">
                            ${lineTotal.toLocaleString()}
                          </span>
                          {!locked && (
                            <button
                              type="button"
                              onClick={() => removeSlug(item.slug)}
                              className="text-xs text-muted-foreground hover:text-destructive"
                              aria-label={`Remove ${svc.title}`}
                            >
                              <X className="h-3 w-3" />
                            </button>
                          )}
                        </div>
                      </li>
                    );
                  })}
                </ul>
              </div>
            );
          })
        )}
      </div>

      {/* Add more */}
      <div className="rounded-xl border border-dashed border-border/60">
        <button
          type="button"
          onClick={() => setShowAddMore((v) => !v)}
          className="flex w-full items-center justify-between p-4 text-sm"
        >
          <span className="font-medium">Add more services</span>
          <ChevronDown
            className={`h-4 w-4 transition-transform ${showAddMore ? "rotate-180" : ""}`}
          />
        </button>
        {showAddMore && (
          <div className="space-y-4 px-4 pb-4">
            {PHASES.map((phase) => {
              const available = SERVICES.filter(
                (s) => s.phase === phase.id && !state.serviceSlugs.includes(s.slug) && s.delivery !== "recurring"
              );
              if (available.length === 0) return null;
              return (
                <div key={phase.id}>
                  <p className="mb-2 text-xs uppercase tracking-[0.18em] text-muted-foreground">
                    {phase.label}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {available.slice(0, 12).map((s) => (
                      <button
                        key={s.slug}
                        type="button"
                        onClick={() => addSlug(s.slug)}
                        className="inline-flex items-center gap-1 rounded-full border border-border/60 bg-background px-3 py-1 text-xs hover:border-primary hover:text-primary"
                      >
                        <Plus className="h-3 w-3" /> {s.title}{" "}
                        <span className="text-muted-foreground">
                          {s.price.type === "monthly" ? `${formatPrice(s.price)}` : `${formatPrice(s.price)}`}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Totals */}
      <div className="rounded-xl border border-border/60 bg-card/40 p-4">
        <div className="space-y-2 text-sm">
          <div className="flex justify-between">
            <span className="text-muted-foreground">Subtotal</span>
            <span className="tabular-nums">${proposal.laborSubtotal.toLocaleString()}</span>
          </div>
          {proposal.combinedDiscountAmt > 0 && (
            <div className="flex justify-between text-primary">
              <span>Volume discount ({proposal.combinedDiscountPct}%)</span>
              <span className="tabular-nums">−${proposal.combinedDiscountAmt.toLocaleString()}</span>
            </div>
          )}
          {proposal.passThroughSubtotal > 0 && (
            <div className="flex justify-between text-muted-foreground">
              <span>Pass-through fees</span>
              <span className="tabular-nums">${proposal.passThroughSubtotal.toLocaleString()}</span>
            </div>
          )}
          <div className="flex justify-between border-t border-border/60 pt-2 text-base font-semibold">
            <span>One-time total</span>
            <span className="tabular-nums">${proposal.oneTimeTotal.toLocaleString()}</span>
          </div>
          {proposal.monthlyTotal > 0 && (
            <div className="flex justify-between text-sm text-muted-foreground">
              <span>Ongoing (optional)</span>
              <span className="tabular-nums">${proposal.monthlyTotal.toLocaleString()}/mo</span>
            </div>
          )}
        </div>
        {proposal.nextTier && proposal.amountToNextTier && proposal.amountToNextTier > 0 && (
          <p className="mt-3 rounded-md border border-primary/30 bg-primary/5 px-3 py-2 text-xs text-foreground/80">
            <Sparkles className="mr-1 inline h-3 w-3 text-primary" />
            Add ${proposal.amountToNextTier.toLocaleString()} more to unlock {proposal.nextTier.pct}% off.
          </p>
        )}
        <p className="mt-3 text-xs text-muted-foreground">
          Small team. Fixed fee. Milestone refunds. Typical split: 50% to start, 50% on milestone
          approval.
        </p>
      </div>

      <Button
        size="lg"
        className="w-full"
        onClick={onSubmit}
        disabled={submitting || state.serviceSlugs.length === 0}
      >
        {submitting ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" /> Sending…
          </>
        ) : (
          <>
            Submit my proposal <ArrowRight className="h-4 w-4" />
          </>
        )}
      </Button>
    </section>
  );
}

/* ─────────────────────────────────────────────────────────────
 * Screen 8 — Confirmation
 * ──────────────────────────────────────────────────────────── */

function ScreenConfirmation({
  proposalId,
  lead,
  onRestart,
  onWhatsApp,
}: {
  proposalId: string | null;
  lead?: Lead;
  onRestart: () => void;
  onWhatsApp: () => void;
}) {
  const waText = `Hi — I just submitted a proposal on the Dignitas site${
    proposalId ? ` (ref ${proposalId.slice(0, 8)})` : ""
  }. Ready to discuss next steps.`;
  const waHref = `${WHATSAPP_HREF}?text=${encodeURIComponent(waText)}`;

  return (
    <section className="py-6 text-center">
      <div className="mx-auto mb-6 flex h-14 w-14 items-center justify-center rounded-full border border-primary/40 bg-primary/10">
        <Check className="h-7 w-7 text-primary" />
      </div>
      <h1 className="font-serif text-2xl font-bold md:text-3xl">Proposal sent.</h1>
      <p className="mx-auto mt-3 max-w-md text-sm text-muted-foreground">
        {lead?.name ? `Thanks, ${lead.name}. ` : "Thanks. "}
        We'll review and reply within one business day at{" "}
        <span className="text-foreground">{lead?.email}</span>. For anything urgent, hit WhatsApp
        below — it's the fastest way to reach us.
      </p>
      <div className="mx-auto mt-6 flex max-w-md flex-col gap-3">
        <Button asChild size="lg" onClick={onWhatsApp}>
          <a href={waHref} target="_blank" rel="noreferrer">
            <MessageCircle className="h-4 w-4" /> Continue on WhatsApp
          </a>
        </Button>
        <Button variant="ghost" size="sm" onClick={onRestart}>
          <RotateCcw className="h-3 w-3" /> Start a new proposal
        </Button>
      </div>
      <div className="mt-8 flex items-center justify-center gap-2 text-xs text-muted-foreground">
        <HelpCircle className="h-3 w-3" />
        Reference {proposalId ? proposalId.slice(0, 8) : "—"}
      </div>
    </section>
  );
}
