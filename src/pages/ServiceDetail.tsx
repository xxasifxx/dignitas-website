import { useParams, Link, Navigate } from "react-router-dom";
import { ArrowLeft, ArrowRight, CheckCircle2, Handshake, Info } from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { PriceTag } from "@/components/PriceTag";
import { getService, getPhase, getSubgroup } from "@/data/catalog";
import { offersFeaturingService } from "@/data/offers";
import { useDocumentTitle } from "@/hooks/useDocumentTitle";

const ServiceDetail = () => {
  const { slug } = useParams<{ slug: string }>();
  const service = slug ? getService(slug) : undefined;
  useDocumentTitle(service ? `${service.title} — JITTS` : "Service — JITTS");

  if (!service) return <Navigate to="/services" replace />;
  const Icon = service.icon;

  return (
    <div className="dark min-h-screen bg-background text-foreground">
      <SiteHeader />
      <main className="pt-24 md:pt-28 pb-20">
        <div className="mx-auto max-w-3xl px-4 md:px-6">
          <Link to="/services" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary mb-6">
            <ArrowLeft className="h-4 w-4" /> Back to services
          </Link>

          <div className="flex items-start gap-4 mb-6">
            <div className="rounded-lg border border-primary/30 bg-primary/10 p-3">
              <Icon className="h-6 w-6 text-primary" />
            </div>
            <div className="flex-1">
              <p className="text-xs uppercase tracking-[0.18em] text-muted-foreground mb-1">
                {getPhase(service.phase)?.label} &middot; {getSubgroup(service.phase, service.subgroup)?.label ?? service.subgroup}
              </p>
              <h1 className="font-serif text-3xl md:text-4xl font-bold">{service.title}</h1>
              <p className="text-[11px] uppercase tracking-wider text-amber-300/80 mt-2">
                {service.delivery === "recurring" ? "Recurring · monthly" : service.delivery === "per-unit" ? "Per-unit pricing" : service.delivery === "pass-through" ? "Pass-through fee" : "One-time"}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 mb-8">
            <PriceTag price={service.price} />
          </div>

          <p className="text-base md:text-lg text-foreground/90 leading-relaxed">{service.description}</p>

          {service.clientPaysDirect && (
            <div className="mt-6 flex items-start gap-3 rounded-lg border border-border/50 bg-secondary/20 p-4">
              <Info className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
              <p className="text-sm text-muted-foreground">{service.clientPaysDirect}</p>
            </div>
          )}

          {service.price.note && (
            <p className="mt-3 text-sm text-muted-foreground italic">Pricing note: {service.price.note}.</p>
          )}

          {(() => {
            const offers = offersFeaturingService(service.slug);
            if (offers.length === 0) return null;
            return (
              <div className="mt-10">
                <h2 className="text-sm font-semibold uppercase tracking-wider text-primary/80 mb-3">Bundled into these flat-rate offers</h2>
                <div className="grid gap-3 sm:grid-cols-2">
                  {offers.map((o) => (
                    <Link
                      key={o.slug}
                      to={`/offers/${o.slug}`}
                      className="rounded-lg border border-border/50 bg-card/50 p-4 hover:border-primary/40 transition-colors group"
                    >
                      <p className="text-[10px] uppercase tracking-wider text-muted-foreground mb-1">{o.eyebrow} · ${o.flatPrice}</p>
                      <p className="font-medium text-sm group-hover:text-primary transition-colors leading-snug">{o.heroHeadline}</p>
                    </Link>
                  ))}
                </div>
              </div>
            );
          })()}

          {service.equityOnly && (
            <div className="mt-10 rounded-xl border border-primary/40 bg-primary/5 p-5">
              <div className="flex items-start gap-3">
                <Handshake className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold mb-1">We only run this as part of a venture agreement.</p>
                  <p className="text-sm text-muted-foreground mb-3">
                    Recurring ads and marketplace retainers expose us to performance liability we
                    won't underwrite for a flat monthly fee. Qualifying brands engage us under a
                    minority equity stake instead — the monthly rate above is the reference price
                    used inside the venture agreement, not a standalone retainer.
                  </p>
                  <Link to="/ventures#apply" className="inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:underline">
                    Apply to engage under venture terms <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          )}

          <div className="mt-12 flex flex-col sm:flex-row gap-3">
            <Link
              to={`/contact?services=${service.slug}`}
              className="inline-flex items-center justify-center gap-2 rounded-md bg-gold-gradient px-6 py-3 text-sm font-medium text-primary-foreground hover:opacity-90"
            >
              <CheckCircle2 className="h-4 w-4" /> Send proposal
            </Link>
            <a
              href="https://wa.me/923091617191"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-md border border-border/50 px-6 py-3 text-sm font-medium hover:border-primary/40"
            >
              Message on WhatsApp <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
};

export default ServiceDetail;
