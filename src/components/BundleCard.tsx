import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import type { Bundle } from "@/data/catalog";

const TIER_STYLES: Record<Bundle["tier"], { ring: string; chip: string; label: string }> = {
  essentials: { ring: "border-zinc-500/40", chip: "bg-zinc-500/15 text-zinc-300", label: "Essentials" },
  beginner: { ring: "border-emerald-500/40", chip: "bg-emerald-500/15 text-emerald-300", label: "Beginner Fast-Track" },
  enterprise: { ring: "border-rose-500/40", chip: "bg-rose-500/15 text-rose-300", label: "Enterprise" },
};

export function BundleCard({ bundle, featured = false }: { bundle: Bundle; featured?: boolean }) {
  const t = TIER_STYLES[bundle.tier];
  return (
    <Link
      to={`/bundles/${bundle.slug}`}
      className={`group flex flex-col rounded-xl border bg-card/60 p-6 transition-all hover:bg-card hover:shadow-[0_0_40px_-12px_hsl(var(--primary)/0.2)] ${t.ring} ${featured ? "ring-1 ring-primary/30" : ""}`}
    >
      <div className="flex items-center justify-between mb-3">
        <span className={`rounded-full px-2.5 py-0.5 text-[10px] uppercase tracking-wider font-medium ${t.chip}`}>
          Bundle {bundle.number} &middot; {t.label}
        </span>
      </div>
      <h3 className="font-serif text-xl font-semibold mb-1.5">{bundle.name}</h3>
      <p className="text-sm text-muted-foreground mb-5 flex-1">{bundle.headline ?? bundle.tagline}</p>
      <div className="flex items-baseline justify-between border-t border-border/30 pt-4">
        <div>
          <p className="text-2xl font-bold text-primary">${bundle.investment.toLocaleString()}</p>
          <p className="text-[10px] uppercase tracking-wider text-muted-foreground">Flat investment</p>
        </div>
        <span className="inline-flex items-center gap-1 text-xs font-medium text-primary opacity-0 group-hover:opacity-100 transition-opacity">
          View <ArrowRight className="h-3 w-3" />
        </span>
      </div>
    </Link>
  );
}
