import { Link } from "react-router-dom";
import { ArrowRight, Check } from "lucide-react";
import { bundleSavings, paymentPlans, type Bundle } from "@/data/catalog";

const TIER_STYLES: Record<Bundle["tier"], { ring: string; chip: string; label: string }> = {
  essentials: { ring: "border-zinc-500/40", chip: "bg-zinc-500/15 text-zinc-300", label: "Essentials" },
  beginner: { ring: "border-emerald-500/40", chip: "bg-emerald-500/15 text-emerald-300", label: "Beginner Fast-Track" },
  enterprise: { ring: "border-rose-500/40", chip: "bg-rose-500/15 text-rose-300", label: "Enterprise" },
  growth: { ring: "border-amber-500/40", chip: "bg-amber-500/15 text-amber-300", label: "Marketing & Growth" },
};

export type BundleCardVariant = "default" | "featured" | "slim";

export function BundleCard({
  bundle,
  featured = false,
  variant = "default",
}: {
  bundle: Bundle;
  featured?: boolean;
  variant?: BundleCardVariant;
}) {
  const t = TIER_STYLES[bundle.tier];
  const savings = bundleSavings(bundle.slug);
  const plans = paymentPlans(bundle.investment);
  const splitPlan = plans.find((p) => p.months > 1 && p.feePercent === 0);

  if (variant === "slim") {
    return (
      <Link
        to={`/bundles/${bundle.slug}`}
        className="group flex items-center justify-between gap-4 rounded-lg border border-border/40 bg-card/40 p-4 transition-colors hover:border-primary/40 hover:bg-card/70"
      >
        <div className="min-w-0 flex-1">
          <h3 className="font-serif text-base font-semibold leading-tight truncate">{bundle.name}</h3>
          <p className="mt-0.5 text-xs text-muted-foreground line-clamp-2">{bundle.tagline}</p>
        </div>
        <div className="flex flex-col items-end shrink-0">
          <p className="text-base font-bold text-primary leading-none">${bundle.investment.toLocaleString()}</p>
          {savings && savings.percent > 0 && (
            <span className="mt-1 text-[10px] uppercase tracking-wider text-primary/80">Save {savings.percent}%</span>
          )}
        </div>
        <ArrowRight className="h-4 w-4 text-muted-foreground shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:text-primary" />
      </Link>
    );
  }

  if (variant === "featured") {
    return (
      <Link
        to={`/bundles/${bundle.slug}`}
        className="group relative flex flex-col overflow-hidden rounded-xl border border-primary/40 bg-card/70 transition-all hover:bg-card hover:shadow-[0_0_60px_-12px_hsl(var(--primary)/0.35)]"
      >
        {bundle.image && (
          <div className="relative h-40 w-full overflow-hidden bg-secondary/30 md:h-44">
            <img
              src={bundle.image}
              alt=""
              loading="lazy"
              width={1536}
              height={1024}
              className="h-full w-full object-cover opacity-70 transition-opacity group-hover:opacity-90"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-card/95 via-card/40 to-transparent" />
            <span className="absolute top-3 left-3 rounded-full bg-primary/90 px-2.5 py-0.5 text-[10px] uppercase tracking-wider font-semibold text-primary-foreground">
              Most popular in this rail
            </span>
          </div>
        )}
        <div className="flex flex-1 flex-col p-6">
          <h3 className="font-serif text-2xl font-bold mb-2">{bundle.name}</h3>
          <p className="text-sm text-muted-foreground mb-4">{bundle.headline ?? bundle.tagline}</p>
          {bundle.outcomes && bundle.outcomes.length > 0 && (
            <ul className="mb-5 space-y-2">
              {bundle.outcomes.map((o) => (
                <li key={o} className="flex gap-2 text-sm">
                  <Check className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                  <span>{o}</span>
                </li>
              ))}
            </ul>
          )}
          <div className="mt-auto flex items-end justify-between border-t border-border/30 pt-4">
            <div>
              <p className="text-3xl font-bold text-primary leading-none">${bundle.investment.toLocaleString()}</p>
              {savings && savings.savings > 0 ? (
                <p className="mt-1 text-[10px] uppercase tracking-wider text-muted-foreground">
                  Save ${savings.savings.toLocaleString()} vs à la carte
                </p>
              ) : (
                <p className="mt-1 text-[10px] uppercase tracking-wider text-muted-foreground">Flat investment</p>
              )}
            </div>
            <span className="inline-flex items-center gap-1 rounded-md bg-primary/10 px-3 py-2 text-sm font-medium text-primary group-hover:bg-primary/20">
              See the offer <ArrowRight className="h-3.5 w-3.5" />
            </span>
          </div>
        </div>
      </Link>
    );
  }

  return (
    <Link
      to={`/bundles/${bundle.slug}`}
      className={`group flex flex-col overflow-hidden rounded-xl border bg-card/60 transition-all hover:bg-card hover:shadow-[0_0_40px_-12px_hsl(var(--primary)/0.2)] ${t.ring} ${featured ? "ring-1 ring-primary/30" : ""}`}
    >
      {bundle.image && (
        <div className="relative h-32 w-full overflow-hidden bg-secondary/30">
          <img
            src={bundle.image}
            alt=""
            loading="lazy"
            width={1536}
            height={1024}
            className="h-full w-full object-cover opacity-70 transition-opacity group-hover:opacity-90"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-card/95 via-card/30 to-transparent" />
        </div>
      )}
      <div className="flex flex-col flex-1 p-6">
      <div className="flex items-center justify-between mb-3">
        <span className={`rounded-full px-2.5 py-0.5 text-[10px] uppercase tracking-wider font-medium ${t.chip}`}>
          Bundle {bundle.number} &middot; {t.label}
        </span>
        {savings && savings.percent > 0 && (
          <span className="rounded-full bg-primary/15 px-2 py-0.5 text-[10px] uppercase tracking-wider font-semibold text-primary">
            Save {savings.percent}%
          </span>
        )}
      </div>
      <h3 className="font-serif text-xl font-semibold mb-1.5">{bundle.name}</h3>
      <p className="text-sm text-muted-foreground mb-5 flex-1">{bundle.headline ?? bundle.tagline}</p>
      <div className="flex items-baseline justify-between border-t border-border/30 pt-4">
        <div>
          <p className="text-2xl font-bold text-primary">${bundle.investment.toLocaleString()}</p>
          {savings && savings.savings > 0 ? (
            <p className="text-[10px] uppercase tracking-wider text-muted-foreground">
              vs ${savings.listPrice.toLocaleString()} à la carte
            </p>
          ) : (
            <p className="text-[10px] uppercase tracking-wider text-muted-foreground">Flat investment</p>
          )}
          {savings?.monthlyAfter && (
            <p className="text-[10px] uppercase tracking-wider text-amber-300/80 mt-0.5">
              Launch month included · then ${savings.monthlyAfter}/mo if you continue
            </p>
          )}
          {splitPlan && (
            <p className="text-[10px] uppercase tracking-wider text-emerald-300/80 mt-0.5">
              or {splitPlan.months}× ${splitPlan.perMonth}/mo · 0% interest
            </p>
          )}
        </div>
        <span className="inline-flex items-center gap-1 text-xs font-medium text-primary opacity-0 group-hover:opacity-100 transition-opacity">
          View <ArrowRight className="h-3 w-3" />
        </span>
      </div>
      </div>
    </Link>
  );
}
