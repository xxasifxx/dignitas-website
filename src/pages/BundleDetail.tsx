import { useParams, Link, Navigate } from "react-router-dom";
import { ArrowLeft, ArrowRight, CheckCircle2, XCircle, Compass } from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { PriceTag } from "@/components/PriceTag";
import {
  getBundle, getService, servicesByBundle, bundleSavings, paymentPlans,
  PHASE_LABEL, type Phase,
} from "@/data/catalog";
import { useDocumentTitle } from "@/hooks/useDocumentTitle";

const RAIL_LABEL: Record<string, string> = {
  foundation: "Foundation",
  sovereign: "Sovereign",
  "fast-track": "Fast-Track & Growth",
};

const PHASE_ORDER: Phase[] = ["foundation", "storefront", "market-access", "growth"];

const BundleDetail = () => {
  const { slug } = useParams<{ slug: string }>();
  const bundle = slug ? getBundle(slug) : undefined;
  useDocumentTitle(bundle ? `${bundle.name} — JITTS Bundle` : "Bundle — JITTS");
  if (!bundle) return <Navigate to="/bundles" replace />;

  const composed = servicesByBundle(bundle.slug);
  const savings = bundleSavings(bundle.slug);
  const plans = paymentPlans(bundle.investment);
  const hasSplit = plans.some((p) => p.months > 1);

  const stages = [...bundle.stages].sort(
    (a, b) => PHASE_ORDER.indexOf(a.phase) - PHASE_ORDER.indexOf(b.phase)
  );

  return (
    <div className="dark min-h-screen bg-background text-foreground">
      <SiteHeader />
      <main className="pb-20">
        {/* Hero */}
        <section className="relative overflow-hidden">
          {bundle.image && (
            <img
              src={bundle.image}
              alt=""
              width={1536}
              height={1024}
              className="absolute inset-0 h-full w-full object-cover opacity-30"
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-b from-background/70 via-background/85 to-background" />
          <div className="relative mx-auto max-w-5xl px-4 md:px-6 pt-28 md:pt-36 pb-12">
            <Link to="/bundles" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary mb-6">
              <ArrowLeft className="h-4 w-4" /> All bundles
            </Link>
            <p className="text-xs uppercase tracking-[0.18em] text-primary mb-3">
              Bundle {bundle.number} &middot; {RAIL_LABEL[bundle.rail] ?? bundle.rail} rail
            </p>
            <h1 className="font-serif text-4xl md:text-6xl font-bold leading-tight">{bundle.name}</h1>
            <p className="mt-4 text-lg md:text-xl text-muted-foreground max-w-3xl">{bundle.tagline}</p>
          </div>
        </section>

        <div className="mx-auto max-w-5xl px-4 md:px-6">
          {/* Punchline + narrative */}
          <section className="mt-10 max-w-3xl">
            <h2 className="font-serif text-2xl md:text-3xl font-bold text-foreground">{bundle.headline}</h2>
            <div className="mt-4 space-y-4 text-foreground/85 leading-relaxed">
              {bundle.narrative.map((p, i) => <p key={i}>{p}</p>)}
            </div>
          </section>

          {/* Flat-rate offer card — moved up so ad traffic sees it */}
          <section className="mt-10 grid gap-4 sm:grid-cols-3">
            <div className="rounded-xl border border-primary/40 bg-primary/[0.06] p-5">
              <p className="text-xs uppercase tracking-wider text-muted-foreground">Flat investment</p>
              <p className="text-3xl font-bold text-primary mt-1">${bundle.investment.toLocaleString()}</p>
              {savings && savings.savings > 0 && (
                <p className="text-[11px] text-primary/80 mt-1.5">
                  Save ${savings.savings.toLocaleString()} &middot; {savings.percent}% off à la carte
                </p>
              )}
              {savings?.monthlyAfter && (
                <p className="text-[11px] text-amber-300/90 mt-1">
                  Then ${savings.monthlyAfter}/mo after launch month
                </p>
              )}
            </div>
            <div className="rounded-xl border border-border/40 bg-card/50 p-5">
              <p className="text-xs uppercase tracking-wider text-muted-foreground">Equity taken</p>
              <p className="text-3xl font-bold mt-1">0%</p>
              <p className="text-[11px] text-muted-foreground mt-1.5">You own every login.</p>
            </div>
            <div className="rounded-xl border border-border/40 bg-card/50 p-5">
              <p className="text-xs uppercase tracking-wider text-muted-foreground">Tier</p>
              <p className="text-xl font-semibold mt-1 capitalize">{bundle.tier}</p>
              <p className="text-[11px] text-muted-foreground mt-1.5">Flat fee, no surprises.</p>
            </div>
          </section>

          {/* Fit / Not fit */}
          <section className="mt-12 grid gap-4 md:grid-cols-2">
            <div className="rounded-xl border border-primary/30 bg-primary/[0.04] p-6">
              <p className="text-xs uppercase tracking-wider text-primary mb-3">This bundle fits if</p>
              <ul className="space-y-2.5">
                {bundle.forYouIf.map((g) => (
                  <li key={g} className="flex items-start gap-2.5 text-sm">
                    <CheckCircle2 className="h-4 w-4 text-primary flex-shrink-0 mt-0.5" />
                    <span className="text-foreground/90">{g}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-xl border border-border/50 bg-secondary/20 p-6">
              <p className="text-xs uppercase tracking-wider text-muted-foreground mb-3">It's the wrong fit if</p>
              <ul className="space-y-2.5">
                {bundle.notForYouIf.map((g) => (
                  <li key={g} className="flex items-start gap-2.5 text-sm">
                    <XCircle className="h-4 w-4 text-muted-foreground flex-shrink-0 mt-0.5" />
                    <span className="text-muted-foreground">{g}</span>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {/* Stages — phase-anchored atomic services */}
          <section className="mt-16">
            <p className="text-xs uppercase tracking-[0.18em] text-primary mb-2">How it unfolds</p>
            <h2 className="font-serif text-2xl md:text-3xl font-bold mb-2">What "good" looks like at each stage.</h2>
            <p className="text-sm text-muted-foreground max-w-2xl mb-8">
              Each stage maps to one of our four delivery phases. Underneath are the atomic deliverables that anchor it — every line is independently priced in the catalog.
            </p>

            <div className="space-y-6">
              {stages.map((stage, idx) => (
                <div key={`${stage.phase}-${idx}`} className="rounded-xl border border-border/40 bg-card/40 overflow-hidden">
                  <div className="border-b border-border/30 px-5 md:px-6 py-4">
                    <p className="text-[10px] uppercase tracking-[0.18em] text-primary/80">
                      Stage {idx + 1} · {PHASE_LABEL[stage.phase]}
                    </p>
                    <h3 className="font-serif text-xl md:text-2xl font-semibold mt-1">{stage.label}</h3>
                  </div>

                  <div className="grid md:grid-cols-[1fr_1.4fr]">
                    <div className="p-5 md:p-6 border-b md:border-b-0 md:border-r border-border/30">
                      <p className="text-xs uppercase tracking-wider text-muted-foreground mb-3">What it gets you</p>
                      <ul className="space-y-2.5">
                        {stage.beats.map((b) => (
                          <li key={b} className="flex items-start gap-2.5 text-sm">
                            <CheckCircle2 className="h-4 w-4 text-primary flex-shrink-0 mt-0.5" />
                            <span className="text-foreground/90">{b}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <p className="text-xs uppercase tracking-wider text-muted-foreground px-5 md:px-6 pt-5 pb-2">
                        Atomic deliverables
                      </p>
                      <div className="divide-y divide-border/30">
                        {stage.anchorSlugs.map((aSlug) => {
                          const s = getService(aSlug);
                          if (!s) return null;
                          return (
                            <Link
                              key={aSlug}
                              to={`/services/${aSlug}`}
                              className="flex items-center justify-between gap-3 px-5 md:px-6 py-3 hover:bg-secondary/30 transition-colors group"
                            >
                              <div className="flex items-start gap-3 flex-1 min-w-0">
                                <s.icon className="h-4 w-4 text-primary flex-shrink-0 mt-0.5" />
                                <div className="min-w-0">
                                  <p className="text-sm font-medium group-hover:text-primary transition-colors truncate">{s.title}</p>
                                  <p className="text-xs text-muted-foreground mt-0.5 line-clamp-1">{s.summary}</p>
                                </div>
                              </div>
                              <PriceTag price={s.price} />
                            </Link>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Flat-rate deliverables (contract list) */}
          <section className="mt-14">
            <h2 className="font-serif text-2xl font-bold mb-4">Flat-rate deliverables</h2>
            <ul className="space-y-3">
              {bundle.deliverables.map((d) => (
                <li key={d} className="flex items-start gap-3">
                  <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                  <span className="text-foreground/90">{d}</span>
                </li>
              ))}
            </ul>
            <p className="mt-5 text-sm text-muted-foreground italic">{bundle.investmentNote}</p>
          </section>

          {/* Composed services */}
          {composed.length > 0 && (
            <section className="mt-14">
              <h2 className="font-serif text-2xl font-bold mb-4">Every atomic service this bundle pulls from</h2>
              <div className="divide-y divide-border/30 rounded-xl border border-border/40 bg-card/40 overflow-hidden">
                {composed.map((s) => (
                  <Link key={s.slug} to={`/services/${s.slug}`} className="flex items-center justify-between px-5 py-3 hover:bg-secondary/30 transition-colors">
                    <div className="flex items-center gap-3">
                      <s.icon className="h-4 w-4 text-primary" />
                      <span className="text-sm">{s.title}</span>
                    </div>
                    <PriceTag price={s.price} />
                  </Link>
                ))}
              </div>
              {savings && savings.savings > 0 && (
                <p className="mt-3 text-sm text-muted-foreground">
                  À la carte: <span className="text-foreground">${savings.listPrice.toLocaleString()}</span>{" "}
                  &middot; bundle saves <span className="text-primary font-medium">${savings.savings.toLocaleString()}</span>{" "}
                  ({savings.percent}% off).
                  {savings.monthlyAfter && (
                    <> Ongoing: <span className="text-foreground">${savings.monthlyAfter}/mo</span> after launch month.</>
                  )}
                </p>
              )}
            </section>
          )}

          {/* Payment plans */}
          {hasSplit && (
            <section className="mt-14">
              <h2 className="font-serif text-2xl font-bold mb-4">Flexible payment plans</h2>
              <div className="grid gap-3 sm:grid-cols-2">
                {plans.map((p) => (
                  <div key={p.months} className="rounded-lg border border-border/40 bg-card/40 p-4">
                    <p className="text-sm font-medium">{p.label}</p>
                    <p className="text-xl font-bold text-primary mt-1">
                      {p.months === 1 ? `$${p.perMonth.toLocaleString()}` : `${p.months}× $${p.perMonth.toLocaleString()}/mo`}
                    </p>
                    <p className="text-[11px] text-muted-foreground mt-1">
                      {p.feePercent > 0
                        ? `Total $${p.total.toLocaleString()} · +${p.feePercent}% admin fee`
                        : p.months === 1
                          ? "Single payment"
                          : `Total $${p.total.toLocaleString()} · 0% interest`}
                    </p>
                  </div>
                ))}
              </div>
              <p className="mt-3 text-xs text-muted-foreground">
                Recurring monthly services (when included) are billed month-by-month and aren't part of the split.
              </p>
            </section>
          )}

          {/* Closing note + dual CTA */}
          <section className="mt-16 grid gap-6 md:grid-cols-[1.4fr_1fr]">
            <div className="rounded-xl border border-primary/40 bg-primary/[0.05] p-7">
              <p className="text-sm text-muted-foreground mb-5 max-w-md">{bundle.engagementNote}</p>
              <div className="flex flex-col sm:flex-row gap-3">
                <Link
                  to={`/inquire?bundle=${bundle.slug}`}
                  className="inline-flex items-center justify-center gap-2 rounded-md bg-gold-gradient px-6 py-3 text-sm font-medium text-primary-foreground hover:opacity-90"
                >
                  {bundle.ctaLabel ?? "Start with this bundle"} <ArrowRight className="h-4 w-4" />
                </Link>
                <a
                  href="https://wa.me/923091617191"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-md border border-border/50 px-6 py-3 text-sm font-medium hover:border-primary/40"
                >
                  Discuss on WhatsApp
                </a>
              </div>
            </div>
            <Link
              to={`/find-your-fit?situation=${bundle.wizardSituation}`}
              className="rounded-xl border border-border/40 bg-card/40 p-6 hover:border-primary/40 transition-colors flex flex-col justify-between"
            >
              <div>
                <Compass className="h-6 w-6 text-primary mb-3" />
                <p className="font-serif text-lg font-semibold mb-1">Want a custom scope instead?</p>
                <p className="text-xs text-muted-foreground">Open the wizard pre-filled for your situation and add/remove atomic services.</p>
              </div>
              <span className="inline-flex items-center gap-1 text-sm font-medium text-primary mt-4">
                Open the wizard <ArrowRight className="h-4 w-4" />
              </span>
            </Link>
          </section>

          {/* Who it's for (kept for SEO/long-tail) */}
          <section className="mt-12 max-w-3xl">
            <h2 className="font-serif text-xl font-bold mb-2">Who it's for</h2>
            <p className="text-sm text-muted-foreground leading-relaxed">{bundle.profile}</p>
          </section>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
};

export default BundleDetail;
