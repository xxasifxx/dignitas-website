import { useParams, Link, Navigate } from "react-router-dom";
import { ArrowLeft, ArrowRight, CheckCircle2 } from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { PriceTag } from "@/components/PriceTag";
import { getBundle, servicesByBundle, getPathway, bundleSavings, paymentPlans } from "@/data/catalog";
import { useDocumentTitle } from "@/hooks/useDocumentTitle";

const BundleDetail = () => {
  const { slug } = useParams<{ slug: string }>();
  const bundle = slug ? getBundle(slug) : undefined;
  useDocumentTitle(bundle ? `${bundle.name} — JITTS Bundle` : "Bundle — JITTS");
  if (!bundle) return <Navigate to="/bundles" replace />;

  const composed = servicesByBundle(bundle.slug);
  const pathway = getPathway(bundle.pathway);
  const savings = bundleSavings(bundle.slug);
  const plans = paymentPlans(bundle.investment);
  const hasSplit = plans.some((p) => p.months > 1);

  return (
    <div className="dark min-h-screen bg-background text-foreground">
      <SiteHeader />
      <main className="pt-24 md:pt-28 pb-20">
        <div className="mx-auto max-w-3xl px-4 md:px-6">
          <Link to="/bundles" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary mb-6">
            <ArrowLeft className="h-4 w-4" /> All bundles
          </Link>

          <p className="text-xs uppercase tracking-[0.18em] text-primary mb-2">Bundle {bundle.number} &middot; {bundle.tier}</p>
          <h1 className="font-serif text-4xl md:text-5xl font-bold mb-3">{bundle.name}</h1>
          {bundle.headline ? (
            <p className="font-serif text-xl md:text-2xl text-foreground/90 mb-4 leading-snug">{bundle.headline}</p>
          ) : (
            <p className="text-lg text-muted-foreground mb-8">{bundle.tagline}</p>
          )}
          {bundle.pitch && (
            <p className="text-base text-muted-foreground mb-6 leading-relaxed">{bundle.pitch}</p>
          )}
          {bundle.proofPoint && (
            <div className="mb-8 rounded-lg border-l-2 border-primary bg-primary/5 px-4 py-3 text-sm text-foreground/85">
              {bundle.proofPoint}
            </div>
          )}

          <div className="grid gap-4 sm:grid-cols-3 mb-10">
            <div className="rounded-lg border border-primary/30 bg-primary/5 p-4">
              <p className="text-xs uppercase tracking-wider text-muted-foreground">Flat investment</p>
              <p className="text-2xl font-bold text-primary mt-1">${bundle.investment.toLocaleString()}</p>
              {savings && savings.savings > 0 && (
                <p className="text-[11px] text-primary/80 mt-1">
                  Save ${savings.savings.toLocaleString()} &middot; {savings.percent}% off à la carte
                </p>
              )}
              {savings?.monthlyAfter && (
                <p className="text-[11px] text-amber-300/90 mt-1">
                  Then ${savings.monthlyAfter}/mo after month one
                </p>
              )}
            </div>
            <div className="rounded-lg border border-border/40 bg-card/50 p-4">
              <p className="text-xs uppercase tracking-wider text-muted-foreground">Equity taken</p>
              <p className="text-2xl font-bold mt-1">0%</p>
            </div>
            <div className="rounded-lg border border-border/40 bg-card/50 p-4">
              <p className="text-xs uppercase tracking-wider text-muted-foreground">Pathway</p>
              <p className="font-medium mt-1">
                {pathway && <Link to={`/pathways/${pathway.slug}`} className="hover:text-primary">{pathway.name.replace("The ", "")}</Link>}
              </p>
            </div>
          </div>

          <section className="mb-10">
            <h2 className="font-serif text-2xl font-bold mb-3">Who it's for</h2>
            <p className="text-muted-foreground leading-relaxed">{bundle.profile}</p>
          </section>

          <section className="mb-10">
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

          {composed.length > 0 && (
            <section className="mb-10">
              <h2 className="font-serif text-2xl font-bold mb-4">Composed of these services</h2>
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
                    <> Ongoing: <span className="text-foreground">${savings.monthlyAfter}/mo</span> after month one.</>
                  )}
                </p>
              )}
            </section>
          )}

          {hasSplit && (
            <section className="mb-10">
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
      </main>
      <SiteFooter />
    </div>
  );
};

export default BundleDetail;
