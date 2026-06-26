import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Handshake,
  ShieldCheck,
  Check,
  Scale,
  AlertTriangle,
} from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { OPERATIONAL_FLOOR, GBP_GUARANTEE, UMBRELLA_PROMISE } from "@/data/guarantees";
import { useAnalytics } from "@/hooks/useAnalytics";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "@/hooks/use-toast";

/**
 * /ventures — the equity-aligned alternative to the flat-rate offers.
 *
 * We surface this because the average Pakistani exporter cannot
 * comfortably underwrite a $2,499 upfront fee on a setup they perceive
 * as gambling. A percentage of revenue is psychologically tolerable in
 * a way that a single large invoice is not. The page is structured to
 * pre-disqualify tire-kickers (low-volume / no-production-capacity
 * applicants get routed back to the flat-rate offers) so the inbox is
 * survivable.
 */

const PLAYBOOK: { week: string; title: string; detail: string }[] = [
  {
    week: "Weeks 1–2",
    title: "Underwriting & operational fit",
    detail:
      "We audit your production capacity, current export channels, and IP claims. If we can't see a clean path to a 12-month ROI on the equity stake, we say no in writing — and waive any further fee.",
  },
  {
    week: "Weeks 3–4",
    title: "Entity, banking, and identity silo",
    detail:
      "US LLC and EIN filed character-by-character against your bank application. Dedicated premium US address. Single-tenant antidetect browser silo, dedicated US phone number, isolated email rail.",
  },
  {
    week: "Weeks 5–6",
    title: "Storefront, payments, and listings",
    detail:
      "Shopify or marketplace seller account stood up on the silo. Stripe / Shopify Payments verified against the dedicated address. First listings live with original Sialkot-shot media — never stock.",
  },
  {
    week: "Weeks 7–8",
    title: "Brand Registry, USPTO, deliverability",
    detail:
      "USPTO trademark intent-to-use filed under your name. Brand Registry enrolment queued. DNS, SPF, DKIM, and DMARC aligned so day-one outbound lands in the inbox.",
  },
  {
    week: "Weeks 9–10",
    title: "Paid traffic ignition",
    detail:
      "Meta Business Manager and Google Ads accounts stood up under our agency dashboard. First creative cohort live. Pixel + CAPI + offline-conversion tracking wired to your CRM.",
  },
  {
    week: "Weeks 11–12",
    title: "Handoff or recurring retainer",
    detail:
      "Every login transfers to your name. You can self-operate, hand back to us under a recurring retainer, or stay on the venture agreement — your call, in writing.",
  },
];

const KILL_SWITCHES = [
  "Either party can dissolve the agreement in the first 90 days for any reason; equity unwinds in full.",
  "If we miss a published playbook milestone by more than 21 days without your written sign-off, our equity vests at 0% and you keep every login built so far.",
  "If the venture is dissolved after month 12, your equity buyout price is fixed in the original agreement — no later renegotiation.",
];

const Ventures = () => {
  useAnalytics("/ventures");
  const [form, setForm] = useState({
    name: "",
    email: "",
    company: "",
    monthlyCapacityUsd: "",
    productCategory: "",
    currentExportChannels: "",
    why: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (window.location.hash === "#apply") {
      document.getElementById("apply")?.scrollIntoView({ behavior: "smooth" });
    }
  }, []);

  const onChange = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm((s) => ({ ...s, [k]: e.target.value }));

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      // Table is provisioned via migration; cast keeps the strict
      // generated-types client happy until the regenerated types ship.
      const { error } = await (supabase as unknown as {
        from: (t: string) => {
          insert: (r: Record<string, unknown>) => Promise<{ error: unknown }>;
        };
      })
        .from("venture_applications")
        .insert({
          name: form.name,
          email: form.email,
          company: form.company,
          monthly_capacity_usd: Number(form.monthlyCapacityUsd) || null,
          product_category: form.productCategory,
          current_export_channels: form.currentExportChannels,
          why: form.why,
        });
      if (error) throw error;
      setSubmitted(true);
      toast({ title: "Application received.", description: "We'll reply within 5 business days, success or rejection." });
    } catch (err) {
      // Swallow and show a generic — the table may not be live yet during
      // initial rollout. Fall back to a contact-page hand-off.
      console.error(err);
      toast({
        title: "We couldn't save your application.",
        description: "Please send the same answers to hello@dignitas.pk and we'll respond within 5 business days.",
        variant: "destructive",
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="dark min-h-screen bg-background text-foreground">
      <Helmet>
        <title>Ventures — equity-aligned brand builds | JITTS</title>
        <meta
          name="description"
          content="An equity-aligned alternative to our flat-rate offers. We take on the setup risk and a minority stake instead of a large upfront fee. Limited intake."
        />
        <link rel="canonical" href="https://dignitas.pk/ventures" />
      </Helmet>
      <SiteHeader />
      <main className="pt-24 md:pt-28 pb-20">
        {/* HERO */}
        <section className="mx-auto max-w-3xl px-4 md:px-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-primary/40 bg-primary/10 px-3 py-1 text-[10px] uppercase tracking-[0.2em] text-primary mb-4">
            <Handshake className="h-3 w-3" /> Ventures · limited intake
          </div>
          <motion.h1
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-serif text-4xl md:text-5xl font-bold leading-[1.05] mb-4"
          >
            Build the brand together. Pay us in equity, not invoices.
          </motion.h1>
          <p className="text-base md:text-lg text-muted-foreground">
            For Pakistani exporters with real production capacity who want a US brand stood up without the
            $2,499–$10,000 upfront cheque. We absorb the setup risk and take a minority equity stake —
            a structure most local agencies cannot offer because they cannot underwrite the suspensions
            that follow shared-IP, shared-address setups.
          </p>
          <p className="mt-3 text-sm text-muted-foreground italic">
            We accept a handful of ventures per year. Most applicants are routed to our flat-rate offers instead.
          </p>
        </section>

        {/* PROMISE BAND */}
        <section className="mx-auto max-w-3xl px-4 md:px-6 mt-10">
          <div className="rounded-xl border border-primary/30 bg-card/50 p-6">
            <div className="flex items-start gap-3 mb-3">
              <ShieldCheck className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
              <p className="font-serif text-lg font-semibold">Setup Integrity Promise — written into the venture agreement.</p>
            </div>
            <p className="text-sm text-muted-foreground">{UMBRELLA_PROMISE}</p>
            <p className="mt-3 text-sm text-muted-foreground"><span className="text-foreground font-medium">GBP rider. </span>{GBP_GUARANTEE}</p>
          </div>
        </section>

        {/* WHO QUALIFIES */}
        <section className="mx-auto max-w-3xl px-4 md:px-6 mt-14">
          <h2 className="font-serif text-2xl md:text-3xl font-bold mb-4">Who we underwrite</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-xl border border-primary/30 bg-primary/5 p-5">
              <p className="text-xs uppercase tracking-wider text-primary mb-2">Good fit</p>
              <ul className="space-y-2 text-sm">
                {[
                  "Working factory or established PK brand with verifiable production capacity.",
                  "Clean IP — you own the product designs you intend to market.",
                  "Comfortable on a 12-month equity timeline, not a 90-day flip.",
                  "Willing to underwrite ad spend separately (we don't take equity on media budget).",
                ].map((b) => (
                  <li key={b} className="flex items-start gap-2"><Check className="h-4 w-4 text-primary flex-shrink-0 mt-0.5" /><span>{b}</span></li>
                ))}
              </ul>
            </div>
            <div className="rounded-xl border border-border/50 bg-card/40 p-5">
              <p className="text-xs uppercase tracking-wider text-muted-foreground mb-2">We'll route you elsewhere</p>
              <ul className="space-y-2 text-sm text-muted-foreground">
                {[
                  "Sub-$5k/month projected first-year revenue — start on a flat-rate offer instead.",
                  "Resellers of third-party brands without distribution rights in writing.",
                  "Categories with category-wide platform bans (vape, weapons, supplements without GMP).",
                  "Anyone unwilling to sign a non-circumvention clause on the US-side LLC.",
                ].map((b) => (
                  <li key={b} className="flex items-start gap-2"><AlertTriangle className="h-4 w-4 flex-shrink-0 mt-0.5" /><span>{b}</span></li>
                ))}
              </ul>
              <Link to="/offers" className="mt-4 inline-flex items-center gap-1.5 text-xs font-medium text-primary hover:underline">
                See flat-rate offers <ArrowRight className="h-3 w-3" />
              </Link>
            </div>
          </div>
        </section>

        {/* 90-DAY PLAYBOOK */}
        <section className="mx-auto max-w-3xl px-4 md:px-6 mt-14">
          <h2 className="font-serif text-2xl md:text-3xl font-bold mb-1">The 90-day playbook</h2>
          <p className="text-sm text-muted-foreground mb-5">
            Same milestones we'd run on a $2,499 anchor — re-priced as equity instead of cash.
          </p>
          <ol className="space-y-3">
            {PLAYBOOK.map((p, i) => (
              <li key={p.week} className="rounded-xl border border-border/50 bg-card/40 p-5">
                <div className="flex items-baseline gap-3 mb-1">
                  <span className="text-xs uppercase tracking-[0.18em] text-primary">{p.week}</span>
                  <span className="text-[10px] text-muted-foreground">Step {i + 1}/{PLAYBOOK.length}</span>
                </div>
                <p className="font-semibold">{p.title}</p>
                <p className="text-sm text-muted-foreground mt-1">{p.detail}</p>
              </li>
            ))}
          </ol>
        </section>

        {/* KILL SWITCHES */}
        <section className="mx-auto max-w-3xl px-4 md:px-6 mt-14">
          <div className="flex items-start gap-3 mb-3">
            <Scale className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
            <h2 className="font-serif text-2xl md:text-3xl font-bold">Kill-switches</h2>
          </div>
          <p className="text-sm text-muted-foreground mb-4">
            The clauses that protect you from us. We surface these here, not on a back-pocket NDA, on purpose.
          </p>
          <ul className="space-y-3">
            {KILL_SWITCHES.map((k) => (
              <li key={k} className="rounded-lg border border-border/50 bg-card/40 p-4 text-sm">
                {k}
              </li>
            ))}
          </ul>
        </section>

        {/* OPERATIONAL FLOOR — recap */}
        <section className="mx-auto max-w-3xl px-4 md:px-6 mt-14">
          <h2 className="font-serif text-2xl md:text-3xl font-bold mb-1">What we always do — venture or flat-fee</h2>
          <p className="text-sm text-muted-foreground mb-5">
            The operational floor underneath every Dignitas™ build. Local shops skip these; that's where the suspensions come from.
          </p>
          <div className="grid gap-3 sm:grid-cols-2">
            {OPERATIONAL_FLOOR.map((o) => (
              <div key={o.title} className="rounded-lg border border-border/50 bg-card/40 p-4">
                <p className="text-sm font-semibold mb-1">{o.title}</p>
                <p className="text-xs text-muted-foreground">{o.detail}</p>
              </div>
            ))}
          </div>
        </section>

        {/* APPLY */}
        <section id="apply" className="mx-auto max-w-3xl px-4 md:px-6 mt-14 scroll-mt-28">
          <div className="rounded-xl border border-primary/40 bg-primary/5 p-6">
            <h2 className="font-serif text-2xl md:text-3xl font-bold mb-1">Apply to be considered</h2>
            <p className="text-sm text-muted-foreground mb-5">
              Five honest answers. We reply within five business days — success or rejection. No "we'll circle back" silence.
            </p>
            {submitted ? (
              <div className="rounded-lg border border-primary/40 bg-background/40 p-6 text-center">
                <p className="font-serif text-lg font-semibold mb-1">Application received.</p>
                <p className="text-sm text-muted-foreground">
                  Watch <span className="text-foreground">{form.email}</span> over the next five business days. If we're not a fit, we'll say so in writing and point you at the closest flat-rate offer.
                </p>
              </div>
            ) : (
              <form onSubmit={submit} className="space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="block text-xs uppercase tracking-wider text-muted-foreground mb-1">Name</label>
                    <input required value={form.name} onChange={onChange("name")} className="w-full rounded-md border border-border/50 bg-background/40 px-3 py-2 text-sm" />
                  </div>
                  <div>
                    <label className="block text-xs uppercase tracking-wider text-muted-foreground mb-1">Email</label>
                    <input required type="email" value={form.email} onChange={onChange("email")} className="w-full rounded-md border border-border/50 bg-background/40 px-3 py-2 text-sm" />
                  </div>
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="block text-xs uppercase tracking-wider text-muted-foreground mb-1">Company / brand</label>
                    <input required value={form.company} onChange={onChange("company")} className="w-full rounded-md border border-border/50 bg-background/40 px-3 py-2 text-sm" />
                  </div>
                  <div>
                    <label className="block text-xs uppercase tracking-wider text-muted-foreground mb-1">Realistic monthly export USD, year one</label>
                    <input required type="number" min={0} value={form.monthlyCapacityUsd} onChange={onChange("monthlyCapacityUsd")} className="w-full rounded-md border border-border/50 bg-background/40 px-3 py-2 text-sm" />
                  </div>
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-wider text-muted-foreground mb-1">Product category</label>
                  <input required value={form.productCategory} onChange={onChange("productCategory")} className="w-full rounded-md border border-border/50 bg-background/40 px-3 py-2 text-sm" placeholder="e.g. leather sports gloves, surgical instruments, knitwear" />
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-wider text-muted-foreground mb-1">What are you exporting today — and to where?</label>
                  <textarea required rows={3} value={form.currentExportChannels} onChange={onChange("currentExportChannels")} className="w-full rounded-md border border-border/50 bg-background/40 px-3 py-2 text-sm" placeholder="e.g. Alibaba RFQs to EU buyers; one Amazon UK account; B2B wholesale to a Spanish distributor." />
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-wider text-muted-foreground mb-1">Why equity, not a flat fee?</label>
                  <textarea required rows={3} value={form.why} onChange={onChange("why")} className="w-full rounded-md border border-border/50 bg-background/40 px-3 py-2 text-sm" placeholder="Short and honest. Skip if 'because cashflow' is the truth — that's a fine answer." />
                </div>
                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex items-center gap-2 rounded-md bg-gold-gradient px-6 py-3 text-sm font-medium text-primary-foreground hover:opacity-90 disabled:opacity-60"
                >
                  {submitting ? "Sending…" : "Submit application"} <ArrowRight className="h-4 w-4" />
                </button>
                <p className="text-[11px] text-muted-foreground">
                  By submitting you agree we may evaluate your brand for suitability. No equity, IP, or contract is exchanged at this stage.
                </p>
              </form>
            )}
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
};

export default Ventures;