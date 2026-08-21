import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { ArrowLeft, ArrowRight, Check, Loader2, ShieldCheck } from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { WHATSAPP_HREF } from "@/data/ctas";
import { absoluteUrl } from "@/lib/seo";
import { useIntakeTracking } from "@/hooks/useIntakeTracking";
import {
  ASSETS,
  BUDGET_BANDS,
  CAPACITIES,
  CATEGORIES,
  CRM_STAGES,
  MAKE_GOOD_TERMS,
  MARKETS,
  PIPELINE_SOURCES,
  PRICE_POINTS,
  TIMELINES,
  scoreReadiness,
  type Option,
} from "@/data/leadIntake";

/**
 * Pipeline qualification wizard for the "bring me customers" buyer.
 * Four steps of questions, then contact + submit, then a confirmation screen
 * that prints the same readiness score we route the lead on.
 */

type Answers = {
  category: string;
  pricePoint: string;
  capacity: string;
  markets: string[];
  sources: string[];
  assets: string[];
  budget: string;
  timeline: string;
  companyName: string;
  contactName: string;
  email: string;
  phone: string;
  country: string;
  notes: string;
};

const EMPTY: Answers = {
  category: "",
  pricePoint: "",
  capacity: "",
  markets: [],
  sources: [],
  assets: [],
  budget: "",
  timeline: "",
  companyName: "",
  contactName: "",
  email: "",
  phone: "",
  country: "",
  notes: "",
};

const STEPS = [
  { n: 1, label: "What you make" },
  { n: 2, label: "Where buyers are" },
  { n: 3, label: "What you already have" },
  { n: 4, label: "Budget & timing" },
  { n: 5, label: "Who we reply to" },
];

function Chip({
  option,
  selected,
  onClick,
}: {
  option: Option;
  selected: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={selected}
      className={`rounded-xl border p-4 text-left transition-colors ${
        selected
          ? "border-primary bg-primary/10"
          : "border-border/50 bg-background/40 hover:border-primary/40"
      }`}
    >
      <span className="flex items-start gap-2">
        <span
          className={`mt-0.5 flex h-4 w-4 flex-shrink-0 items-center justify-center rounded-full border ${
            selected ? "border-primary bg-primary text-primary-foreground" : "border-border/70"
          }`}
        >
          {selected && <Check className="h-3 w-3" />}
        </span>
        <span>
          <span className="block text-sm font-medium text-foreground/95">{option.label}</span>
          {option.hint && <span className="mt-0.5 block text-xs text-muted-foreground">{option.hint}</span>}
        </span>
      </span>
    </button>
  );
}

function Field({
  label,
  value,
  onChange,
  placeholder,
  type = "text",
  required,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  type?: string;
  required?: boolean;
}) {
  return (
    <label className="block">
      <span className="text-xs uppercase tracking-[0.16em] text-muted-foreground">
        {label} {required && <span className="text-primary">*</span>}
      </span>
      <input
        type={type}
        value={value}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
        className="mt-2 w-full rounded-lg border border-border/50 bg-background/60 px-4 py-2.5 text-sm outline-none focus:border-primary/60"
      />
    </label>
  );
}

export default function PipelineApply() {
  const [step, setStep] = useState(1);
  const [a, setA] = useState<Answers>(EMPTY);
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);
  const [whatsappLink, setWhatsappLink] = useState<string>(WHATSAPP_HREF);
  const [emailSent, setEmailSent] = useState<boolean | null>(null);

  const { track } = useIntakeTracking("pipeline-apply");

  // One step_view per step, per session — back-navigation doesn't inflate it.
  useEffect(() => {
    if (done) return;
    track("step_view", step, STEPS[step - 1]?.label);
  }, [step, done, track]);


  const set = <K extends keyof Answers>(k: K, v: Answers[K]) => setA((p) => ({ ...p, [k]: v }));
  const toggle = (k: "markets" | "sources" | "assets", id: string) =>
    setA((p) => ({
      ...p,
      [k]: p[k].includes(id) ? p[k].filter((x) => x !== id) : [...p[k], id],
    }));

  const readiness = useMemo(
    () =>
      scoreReadiness({
        assets: a.assets,
        capacity: a.capacity,
        budget: a.budget,
        timeline: a.timeline,
        markets: a.markets,
      }),
    [a.assets, a.capacity, a.budget, a.timeline, a.markets],
  );

  const canAdvance = () => {
    if (step === 1) return !!a.category && !!a.pricePoint && !!a.capacity;
    if (step === 2) return a.markets.length > 0;
    if (step === 3) return a.sources.length > 0;
    if (step === 4) return !!a.budget && !!a.timeline;
    return !!a.companyName.trim() && !!a.contactName.trim() && /\S+@\S+\.\S+/.test(a.email);
  };

  const submit = async () => {
    if (!canAdvance()) return;
    setSubmitting(true);
    const { error } = await supabase.from("pipeline_leads").insert({
      company_name: a.companyName.trim(),
      contact_name: a.contactName.trim(),
      email: a.email.trim(),
      phone: a.phone.trim() || null,
      country: a.country.trim() || null,
      product_category: a.category,
      price_point: a.pricePoint,
      monthly_capacity: a.capacity,
      target_markets: a.markets,
      pipeline_sources: a.sources,
      assets: a.assets,
      budget_band: a.budget,
      timeline: a.timeline,
      notes: a.notes.trim() || null,
      readiness_score: readiness.score,
      readiness_tier: readiness.tier,
      stage: readiness.stage,
      source_path: "/get-customers/apply",
    });
    setSubmitting(false);
    if (error) {
      toast.error("Could not submit — please message us on WhatsApp instead.");
      track("abandon", step, STEPS[step - 1]?.label, { reason: "insert_failed" });
      return;
    }

    track("submit", STEPS.length, "Submitted", {
      score: readiness.score,
      tier: readiness.tier,
      category: a.category,
      markets: a.markets,
    });

    // Confirmation: email via the backend (best-effort) plus a WhatsApp thread
    // prefilled with the same score, gaps and make-good terms.
    void supabase.functions
      .invoke("pipeline-lead-confirm", {
        body: {
          email: a.email.trim(),
          companyName: a.companyName.trim(),
          contactName: a.contactName.trim(),
          phone: a.phone.trim(),
          stepLabel: "Pipeline application received",
          score: readiness.score,
          tier: readiness.tier,
          verdict: readiness.verdict,
          gaps: readiness.gaps,
          markets: a.markets,
          category: a.category,
        },
      })
      .then(({ data }) => {
        const res = data as { emailSent?: boolean; whatsappLink?: string } | null;
        if (res?.whatsappLink) setWhatsappLink(res.whatsappLink);
        setEmailSent(!!res?.emailSent);
      });

    setDone(true);
    window.scrollTo({ top: 0, behavior: "smooth" });

  };

  const canonical = absoluteUrl("/get-customers/apply");

  return (
    <div className="dark min-h-screen bg-background text-foreground">
      <Helmet>
        <title>Pipeline check — qualify for a buyer-conversation guarantee | Dignitas</title>
        <meta
          name="description"
          content="Nine questions on your product, target markets and existing assets. Get a readiness score and the missing-asset list on screen before any call."
        />
        <link rel="canonical" href={canonical} />
        <meta name="robots" content="noindex" />
        <meta property="og:title" content="Pipeline check | Dignitas" />
        <meta property="og:url" content={canonical} />
        <meta property="og:type" content="website" />
      </Helmet>
      <SiteHeader />

      <main className="pt-24 md:pt-28 pb-20">
        <div className="mx-auto max-w-3xl px-4 md:px-6">
          {done ? (
            <div>
              <div className="rounded-2xl border border-primary/30 bg-card/40 p-6 md:p-8">
                <div className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-primary">
                  <ShieldCheck className="h-4 w-4" /> Received
                </div>
                <h1 className="mt-3 font-serif text-3xl md:text-4xl font-bold">
                  Your pipeline readiness: {readiness.score}/100
                </h1>
                <p className="mt-3 text-sm md:text-base text-muted-foreground">{readiness.verdict}</p>
                <p className="mt-4 text-xs text-muted-foreground">
                  This is the same score we route on internally — nothing hidden. We reply from hello@dignitas.pk within one
                  business day.
                  {emailSent === true && " A copy, with the make-good terms, is on its way to your inbox."}
                  {emailSent === false && " Email confirmations aren't switched on yet — use WhatsApp below for a written copy."}
                </p>
              </div>

              {readiness.gaps.length > 0 && (
                <div className="mt-6 rounded-2xl border border-border/50 bg-background/40 p-6 md:p-8">
                  <p className="text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
                    What we install before the first send
                  </p>
                  <ul className="mt-4 space-y-2.5 text-sm text-foreground/90">
                    {readiness.gaps.map((g) => (
                      <li key={g} className="flex gap-3">
                        <ArrowRight className="mt-0.5 h-4 w-4 flex-shrink-0 text-primary" /> <span>{g}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="mt-6 rounded-2xl border border-border/50 bg-card/30 p-6 md:p-8">
                <p className="text-[11px] uppercase tracking-[0.2em] text-muted-foreground">What happens next</p>
                <ol className="mt-5 space-y-4">
                  {CRM_STAGES.map((s, i) => {
                    const reached = i <= 1;
                    return (
                      <li key={s.id} className="flex gap-4">
                        <span
                          className={`mt-0.5 flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full border text-[11px] ${
                            reached ? "border-primary bg-primary/15 text-primary" : "border-border/60 text-muted-foreground"
                          }`}
                        >
                          {reached ? <Check className="h-3 w-3" /> : i + 1}
                        </span>
                        <span>
                          <span className="block text-sm font-medium text-foreground/95">{s.label}</span>
                          <span className="mt-0.5 block text-xs text-muted-foreground">{s.blurb}</span>
                        </span>
                      </li>
                    );
                  })}
                </ol>
              </div>

              <div className="mt-6 rounded-2xl border border-border/50 bg-background/40 p-6 md:p-8">
                <p className="text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
                  The make-good terms, unchanged
                </p>
                <ul className="mt-4 space-y-2.5 text-sm text-foreground/90">
                  {MAKE_GOOD_TERMS.map((t) => (
                    <li key={t} className="flex gap-3">
                      <Check className="mt-0.5 h-4 w-4 flex-shrink-0 text-primary" /> <span>{t}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 flex flex-col sm:flex-row gap-3">
                <a
                  href={whatsappLink}
                  target="_blank"
                  rel="noreferrer"
                  onClick={() => track("step_complete", STEPS.length, "WhatsApp handoff")}
                  className="inline-flex items-center justify-center gap-2 rounded-md bg-gold-gradient px-6 py-3 text-sm font-medium text-primary-foreground hover:opacity-90"
                >
                  Continue on WhatsApp — score and gaps prefilled
                </a>
                <Link
                  to="/get-customers"
                  className="inline-flex items-center justify-center gap-2 rounded-md border border-border/50 px-6 py-3 text-sm font-medium hover:border-primary/40"
                >
                  Re-read the guarantee terms
                </Link>
              </div>
            </div>
          ) : (
            <>
              {/* Progress */}
              <div className="mb-8">
                <Link
                  to="/get-customers"
                  className="inline-flex items-center gap-1.5 text-xs text-muted-foreground hover:text-primary"
                >
                  <ArrowLeft className="h-3.5 w-3.5" /> Back to the guarantee
                </Link>
                <div className="mt-5 flex items-center gap-2">
                  {STEPS.map((s) => (
                    <div key={s.n} className="flex-1">
                      <div
                        className={`h-1 rounded-full ${s.n <= step ? "bg-gold-gradient" : "bg-border/50"}`}
                      />
                      <p
                        className={`mt-2 hidden sm:block text-[10px] uppercase tracking-[0.14em] ${
                          s.n === step ? "text-primary" : "text-muted-foreground"
                        }`}
                      >
                        {s.label}
                      </p>
                    </div>
                  ))}
                </div>
                <p className="mt-3 text-xs text-muted-foreground sm:hidden">
                  Step {step} of {STEPS.length} — {STEPS[step - 1].label}
                </p>
              </div>

              {step === 1 && (
                <section>
                  <h1 className="font-serif text-3xl md:text-4xl font-bold">What do you make?</h1>
                  <p className="mt-3 text-sm text-muted-foreground">
                    Category and price point decide which buyer titles we target — and whether a guarantee is honest to
                    write at all.
                  </p>
                  <p className="mt-8 text-xs uppercase tracking-[0.16em] text-muted-foreground">Product category</p>
                  <div className="mt-3 grid gap-3 sm:grid-cols-2">
                    {CATEGORIES.map((o) => (
                      <Chip key={o.id} option={o} selected={a.category === o.id} onClick={() => set("category", o.id)} />
                    ))}
                  </div>
                  <p className="mt-8 text-xs uppercase tracking-[0.16em] text-muted-foreground">Wholesale price point</p>
                  <div className="mt-3 grid gap-3 sm:grid-cols-2">
                    {PRICE_POINTS.map((o) => (
                      <Chip key={o.id} option={o} selected={a.pricePoint === o.id} onClick={() => set("pricePoint", o.id)} />
                    ))}
                  </div>
                  <p className="mt-8 text-xs uppercase tracking-[0.16em] text-muted-foreground">Capacity you can fill</p>
                  <div className="mt-3 grid gap-3 sm:grid-cols-2">
                    {CAPACITIES.map((o) => (
                      <Chip key={o.id} option={o} selected={a.capacity === o.id} onClick={() => set("capacity", o.id)} />
                    ))}
                  </div>
                </section>
              )}

              {step === 2 && (
                <section>
                  <h1 className="font-serif text-3xl md:text-4xl font-bold">Where should the buyers be?</h1>
                  <p className="mt-3 text-sm text-muted-foreground">
                    Pick every market you'd accept an order from. Choose more than one and we'll tell you which one we'd
                    start with.
                  </p>
                  <div className="mt-7 grid gap-3 sm:grid-cols-2">
                    {MARKETS.map((o) => (
                      <Chip key={o.id} option={o} selected={a.markets.includes(o.id)} onClick={() => toggle("markets", o.id)} />
                    ))}
                  </div>
                </section>
              )}

              {step === 3 && (
                <section>
                  <h1 className="font-serif text-3xl md:text-4xl font-bold">What do you already have?</h1>
                  <p className="mt-3 text-sm text-muted-foreground">
                    Be blunt here. Missing assets aren't a rejection — they're the flat-fee work we do before the guarantee
                    starts counting.
                  </p>
                  <p className="mt-8 text-xs uppercase tracking-[0.16em] text-muted-foreground">
                    Where does demand come from today?
                  </p>
                  <div className="mt-3 grid gap-3 sm:grid-cols-2">
                    {PIPELINE_SOURCES.map((o) => (
                      <Chip key={o.id} option={o} selected={a.sources.includes(o.id)} onClick={() => toggle("sources", o.id)} />
                    ))}
                  </div>
                  <p className="mt-8 text-xs uppercase tracking-[0.16em] text-muted-foreground">
                    Assets in place (select all that exist)
                  </p>
                  <div className="mt-3 grid gap-3 sm:grid-cols-2">
                    {ASSETS.map((o) => (
                      <Chip key={o.id} option={o} selected={a.assets.includes(o.id)} onClick={() => toggle("assets", o.id)} />
                    ))}
                  </div>
                </section>
              )}

              {step === 4 && (
                <section>
                  <h1 className="font-serif text-3xl md:text-4xl font-bold">Budget and timing</h1>
                  <p className="mt-3 text-sm text-muted-foreground">
                    Outbound at a guaranteed minimum has a floor cost — sending infrastructure, data, and a human writing
                    replies. This tells us whether the maths works.
                  </p>
                  <p className="mt-8 text-xs uppercase tracking-[0.16em] text-muted-foreground">Monthly budget band</p>
                  <div className="mt-3 grid gap-3 sm:grid-cols-2">
                    {BUDGET_BANDS.map((o) => (
                      <Chip key={o.id} option={o} selected={a.budget === o.id} onClick={() => set("budget", o.id)} />
                    ))}
                  </div>
                  <p className="mt-8 text-xs uppercase tracking-[0.16em] text-muted-foreground">When would you start?</p>
                  <div className="mt-3 grid gap-3 sm:grid-cols-2">
                    {TIMELINES.map((o) => (
                      <Chip key={o.id} option={o} selected={a.timeline === o.id} onClick={() => set("timeline", o.id)} />
                    ))}
                  </div>
                </section>
              )}

              {step === 5 && (
                <section>
                  <h1 className="font-serif text-3xl md:text-4xl font-bold">Who do we reply to?</h1>
                  <p className="mt-3 text-sm text-muted-foreground">
                    Your readiness score is already calculated — you'll see it the moment you submit.
                  </p>
                  <div className="mt-7 grid gap-5 sm:grid-cols-2">
                    <Field label="Company" value={a.companyName} onChange={(v) => set("companyName", v)} required placeholder="Sialkot Leather Works" />
                    <Field label="Your name" value={a.contactName} onChange={(v) => set("contactName", v)} required placeholder="Full name" />
                    <Field label="Email" type="email" value={a.email} onChange={(v) => set("email", v)} required placeholder="you@company.com" />
                    <Field label="WhatsApp / phone" value={a.phone} onChange={(v) => set("phone", v)} placeholder="+92 …" />
                    <Field label="Country" value={a.country} onChange={(v) => set("country", v)} placeholder="Pakistan" />
                  </div>
                  <label className="mt-5 block">
                    <span className="text-xs uppercase tracking-[0.16em] text-muted-foreground">
                      Anything we should know
                    </span>
                    <textarea
                      value={a.notes}
                      onChange={(e) => set("notes", e.target.value)}
                      rows={4}
                      placeholder="Buyers you've worked with, certifications, a link to samples…"
                      className="mt-2 w-full rounded-lg border border-border/50 bg-background/60 px-4 py-3 text-sm outline-none focus:border-primary/60"
                    />
                  </label>
                  <div className="mt-8 rounded-xl border border-border/50 bg-background/40 p-5">
                    <p className="text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
                      What you're agreeing to read, before you submit
                    </p>
                    <ul className="mt-4 space-y-2 text-xs text-foreground/85">
                      {MAKE_GOOD_TERMS.map((t) => (
                        <li key={t} className="flex gap-2.5">
                          <Check className="mt-0.5 h-3.5 w-3.5 flex-shrink-0 text-primary" /> <span>{t}</span>
                        </li>
                      ))}
                    </ul>
                    <p className="mt-4 text-xs text-muted-foreground">
                      These same terms arrive in your confirmation email and WhatsApp thread — word for word.
                    </p>
                  </div>
                  <p className="mt-4 text-xs text-muted-foreground">
                    We use this only to scope your engagement. No lists, no resale, no third-party marketing.
                  </p>
                </section>
              )}

              {/* Nav */}
              <div className="mt-10 flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => setStep((s) => Math.max(1, s - 1))}
                  disabled={step === 1}
                  className="inline-flex items-center gap-2 rounded-md border border-border/50 px-5 py-2.5 text-sm disabled:opacity-40"
                >
                  <ArrowLeft className="h-4 w-4" /> Back
                </button>
                {step < STEPS.length ? (
                  <button
                    type="button"
                    onClick={() => {
                      if (!canAdvance()) return;
                      track("step_complete", step, STEPS[step - 1]?.label);
                      setStep((s) => s + 1);
                    }}
                    disabled={!canAdvance()}
                    className="inline-flex items-center gap-2 rounded-md bg-gold-gradient px-6 py-2.5 text-sm font-medium text-primary-foreground disabled:opacity-40"
                  >
                    Continue <ArrowRight className="h-4 w-4" />
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={submit}
                    disabled={!canAdvance() || submitting}
                    className="inline-flex items-center gap-2 rounded-md bg-gold-gradient px-6 py-2.5 text-sm font-medium text-primary-foreground disabled:opacity-40"
                  >
                    {submitting ? <Loader2 className="h-4 w-4 animate-spin" /> : <Check className="h-4 w-4" />}
                    See my readiness score
                  </button>
                )}
              </div>
            </>
          )}
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
