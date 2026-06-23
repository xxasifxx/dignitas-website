import { useMemo } from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import { ArrowRight, Check, Compass, MessageCircle } from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { useDocumentTitle } from "@/hooks/useDocumentTitle";
import {
  SERVICES,
  getPhase,
  PHASE_LABEL,
  buildProposal,
  MAX_COMBINED_LABOR_DISCOUNT_PCT,
  type Phase,
} from "@/data/catalog";
import {
  SITUATION_LANDINGS,
  getSituationLanding,
} from "@/data/situations";

const RUNG_OG: Record<string, string> = {
  credibility: "/og/rung-01-credibility.jpg",
  expo: "/og/rung-02-expo.jpg",
  "eu-customs": "/og/rung-03-eu-customs.jpg",
  "us-now": "/og/rung-04-us-now.jpg",
  "own-brand": "/og/rung-05-own-brand.jpg",
  "already-selling": "/og/rung-06-growth.jpg",
};

const fmt = (n: number) => `$${Math.round(n).toLocaleString()}`;

const BundleLanding = () => {
  const { slug } = useParams<{ slug: string }>();
  const landing = slug ? getSituationLanding(slug) : undefined;

  useDocumentTitle(landing ? landing.metaTitle : "Bundle — JITTS");

  // Stack: every service whose appliesTo.situations includes this situation.
  const stack = useMemo(() => {
    if (!landing) return [];
    return SERVICES.filter((s) =>
      (s.appliesTo?.situations ?? []).includes(landing.id),
    );
  }, [landing]);

  const totals = useMemo(() => {
    if (!landing)
      return {
        subtotal: 0,
        volumePct: 0,
        volumeAmt: 0,
        bonusPct: 0,
        bonusAmt: 0,
        combinedPct: 0,
        combinedAmt: 0,
        capReached: false,
        total: 0,
        monthly: 0,
      };
    const oneTimeSlugs = stack
      .filter((s) => s.price.type !== "monthly")
      .map((s) => s.slug);
    const recurringSlugs = stack
      .filter((s) => s.price.type === "monthly")
      .map((s) => s.slug);
    const p = buildProposal({
      situationId: landing.id,
      serviceSlugs: oneTimeSlugs,
      platformIds: [],
      recurringSlugs,
      bundleBonusPct: landing.bundleBonusPct,
      bundleGateMet: true, // landing page always shows the full curated stack
    });
    return {
      subtotal: p.laborSubtotal,
      volumePct: p.volumeDiscountPct,
      volumeAmt: p.volumeDiscountAmt,
      bonusPct: p.bundleBonusPct,
      bonusAmt: p.bundleBonusAmt,
      combinedPct: p.combinedDiscountPct,
      combinedAmt: p.combinedDiscountAmt,
      capReached: p.capReached,
      total: p.laborSubtotal - p.combinedDiscountAmt,
      monthly: p.monthlyTotal,
    };
  }, [stack, landing]);

  const grouped = useMemo(() => {
    const map = new Map<Phase, typeof stack>();
    for (const s of stack) {
      const arr = map.get(s.phase) ?? [];
      arr.push(s);
      map.set(s.phase, arr);
    }
    return map;
  }, [stack]);

  if (!landing) return <Navigate to="/bundles" replace />;

  // Seed the wizard with these service slugs + this situation.
  const wizardHref = `/find-your-fit?situation=${landing.id}&services=${stack.map((s) => s.slug).join(",")}`;

  const others = SITUATION_LANDINGS.filter((s) => s.id !== landing.id);

  return (
    <div className="dark min-h-screen bg-background text-foreground">
      <Helmet>
        <title>{landing.metaTitle}</title>
        <meta name="description" content={landing.metaDesc} />
        <link rel="canonical" href={`https://dignitas.pk/bundles/${landing.slug}`} />
        <meta property="og:title" content={landing.metaTitle} />
        <meta property="og:description" content={landing.metaDesc} />
        <meta property="og:url" content={`https://dignitas.pk/bundles/${landing.slug}`} />
        <meta property="og:image" content={`https://dignitas.pk${RUNG_OG[landing.id] ?? "/og/rung-01-credibility.jpg"}`} />
        <meta name="twitter:image" content={`https://dignitas.pk${RUNG_OG[landing.id] ?? "/og/rung-01-credibility.jpg"}`} />
        <script type="application/ld+json">{JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: landing.faq.map((f) => ({
            "@type": "Question",
            name: f.q,
            acceptedAnswer: { "@type": "Answer", text: f.a },
          })),
        })}</script>
      </Helmet>
      <SiteHeader />
      <main className="pt-24 md:pt-28 pb-20">
        {/* HERO */}
        <section className="mx-auto max-w-3xl px-4 md:px-6">
          <p className="text-xs uppercase tracking-[0.22em] text-primary mb-3">{landing.eyebrow}</p>
          <h1 className="font-serif text-4xl md:text-5xl font-bold leading-[1.05] mb-4">
            {landing.h1}
          </h1>
          <p className="text-base md:text-lg text-muted-foreground">{landing.sub}</p>

          <div className="mt-7 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <Link
              to={wizardHref}
              className="inline-flex items-center justify-center gap-2 rounded-md bg-gold-gradient px-6 py-3 text-sm font-medium text-primary-foreground hover:opacity-90"
            >
              <Compass className="h-4 w-4" /> Customize this in the wizard
            </Link>
            <a
              href="https://wa.me/923091617191"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-md border border-border/50 px-6 py-3 text-sm font-medium hover:border-primary/40"
            >
              <MessageCircle className="h-4 w-4" /> Talk to us on WhatsApp
            </a>
          </div>
        </section>

        {/* EDUCATIONAL INTRO */}
        <section className="mx-auto max-w-3xl px-4 md:px-6 mt-14">
          <div className="prose-invert space-y-5 text-foreground/90 leading-relaxed">
            {landing.intro.map((p, i) => (
              <p key={i} className="text-base md:text-[17px]">{p}</p>
            ))}
          </div>
        </section>

        {/* PREFILLED STACK */}
        <section className="mx-auto max-w-3xl px-4 md:px-6 mt-16">
          <div className="mb-6 border-l-2 border-primary pl-5">
            <p className="text-xs uppercase tracking-[0.22em] text-primary mb-2">What most people in your situation buy</p>
            <h2 className="font-serif text-2xl md:text-3xl font-bold">The prefilled stack</h2>
            <p className="text-sm text-muted-foreground mt-2">
              Every line is an atomic service from our catalog. Open the wizard to add, remove, or swap before you send it over.
            </p>
          </div>

          <div className="rounded-xl border border-border/50 bg-card/40 overflow-hidden">
            {Array.from(grouped.entries()).map(([phase, items]) => (
              <div key={phase} className="border-b border-border/30 last:border-b-0">
                <div className="px-5 py-2.5 bg-secondary/20 text-[11px] uppercase tracking-wider text-muted-foreground">
                  {PHASE_LABEL[phase]} &middot; {getPhase(phase)?.oneLiner}
                </div>
                <ul>
                  {items.map((s) => (
                    <li
                      key={s.slug}
                      className="flex items-start justify-between gap-4 px-5 py-3 border-t border-border/20 first:border-t-0"
                    >
                      <div className="min-w-0">
                        <Link
                          to={`/services/${s.slug}`}
                          className="text-sm font-medium hover:text-primary"
                        >
                          {s.title}
                        </Link>
                        <p className="text-xs text-muted-foreground mt-0.5">{s.summary}</p>
                      </div>
                      <div className="text-sm whitespace-nowrap text-right">
                        {s.price.type === "monthly" ? (
                          <span className="text-primary">{fmt(s.price.amount)}<span className="text-muted-foreground text-xs">/mo</span></span>
                        ) : s.price.type === "perUnit" ? (
                          <span className="text-foreground">{fmt(s.price.amount)}<span className="text-muted-foreground text-xs"> /{s.price.unit ?? "unit"}</span></span>
                        ) : (
                          <span className="text-foreground">{fmt(s.price.amount)}</span>
                        )}
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            ))}

            <div className="px-5 py-4 bg-secondary/10 border-t border-border/30">
              <div className="flex justify-between text-sm text-muted-foreground">
                <span>À la carte ({stack.filter((s) => s.price.type !== "monthly").length} modules)</span>
                <span className="line-through">{fmt(totals.subtotal)}</span>
              </div>
              {totals.volumeAmt > 0 && (
                <div className="flex justify-between text-xs mt-1 text-amber-300/90">
                  <span>Volume discount ({totals.volumePct}%)</span>
                  <span>− {fmt(totals.volumeAmt)}</span>
                </div>
              )}
              {totals.bonusAmt > 0 && (
                <div className="flex justify-between text-xs mt-1 text-amber-300/90">
                  <span>Preset bundle bonus ({totals.bonusPct}% on remainder)</span>
                  <span>− {fmt(totals.bonusAmt)}</span>
                </div>
              )}
              {totals.capReached && (
                <p className="text-[10px] text-muted-foreground mt-1 italic">
                  Max bundle savings reached ({MAX_COMBINED_LABOR_DISCOUNT_PCT}% cap on labor).
                </p>
              )}
              <div className="flex justify-between text-base font-semibold mt-2 pt-2 border-t border-border/30">
                <span>One-time total</span>
                <span className="text-primary">{fmt(totals.total)}</span>
              </div>
              {totals.combinedAmt > 0 && (
                <div className="flex justify-between text-xs mt-1 font-semibold text-primary">
                  <span>You save</span>
                  <span>{fmt(totals.combinedAmt)} ({totals.combinedPct}% off à la carte)</span>
                </div>
              )}
              {totals.monthly > 0 && (
                <div className="flex justify-between text-xs text-muted-foreground mt-2">
                  <span>Optional retainers (month two onward)</span>
                  <span>{fmt(totals.monthly)}/mo</span>
                </div>
              )}
            </div>
          </div>

          <div className="mt-5 flex flex-col sm:flex-row gap-3">
            <Link
              to={wizardHref}
              className="inline-flex items-center justify-center gap-2 rounded-md bg-gold-gradient px-6 py-3 text-sm font-medium text-primary-foreground hover:opacity-90"
            >
              Edit in the wizard <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to={`/inquire?services=${stack.map((s) => s.slug).join(",")}`}
              className="inline-flex items-center justify-center gap-2 rounded-md border border-border/50 px-6 py-3 text-sm font-medium hover:border-primary/40"
            >
              Send as-is for a quote
            </Link>
          </div>
        </section>

        {/* OUTCOMES */}
        <section className="mx-auto max-w-3xl px-4 md:px-6 mt-16">
          <h2 className="font-serif text-xl md:text-2xl font-bold mb-4">What you walk away with</h2>
          <ul className="space-y-2.5">
            {landing.outcomes.map((o) => (
              <li key={o} className="flex items-start gap-3 text-sm text-foreground/90">
                <Check className="h-4 w-4 text-primary flex-shrink-0 mt-1" />
                <span>{o}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* FAQ */}
        <section className="mx-auto max-w-3xl px-4 md:px-6 mt-16">
          <h2 className="font-serif text-xl md:text-2xl font-bold mb-5">Common questions</h2>
          <div className="space-y-4">
            {landing.faq.map((f) => (
              <div key={f.q} className="rounded-lg border border-border/40 bg-card/40 p-5">
                <h3 className="text-sm font-semibold mb-1.5">{f.q}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{f.a}</p>
              </div>
            ))}
          </div>
        </section>

        {/* CROSS-LINKS */}
        <section className="mx-auto max-w-3xl px-4 md:px-6 mt-20">
          <p className="text-xs uppercase tracking-[0.22em] text-muted-foreground mb-4">Not quite you?</p>
          <div className="grid gap-3 sm:grid-cols-2">
            {others.map((o) => (
              <Link
                key={o.slug}
                to={`/bundles/${o.slug}`}
                className="group rounded-lg border border-border/50 bg-card/40 p-4 hover:border-primary/40 transition-colors"
              >
                <p className="text-[11px] uppercase tracking-wider text-muted-foreground/80 mb-1">{o.eyebrow}</p>
                <p className="text-sm font-medium group-hover:text-primary">{o.h1}</p>
              </Link>
            ))}
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
};

export default BundleLanding;