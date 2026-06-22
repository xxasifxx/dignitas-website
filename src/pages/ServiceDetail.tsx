import { useParams, Link, Navigate } from "react-router-dom";
import { ArrowLeft, ArrowRight, CheckCircle2, Info } from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { PriceTag } from "@/components/PriceTag";
import { getService, getBundle, getPathway, getPhase, getSubgroup } from "@/data/catalog";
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
            {service.pathwayTags.map((p) => {
              const pw = getPathway(p);
              return (
                <Link
                  key={p}
                  to={`/pathways/${p}`}
                  className="rounded-md border border-border/50 px-2.5 py-1 text-xs text-muted-foreground hover:text-primary hover:border-primary/40"
                >
                  {pw?.name.replace("The ", "")}
                </Link>
              );
            })}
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

          {service.bundles.length > 0 && (
            <div className="mt-10">
              <h2 className="text-sm font-semibold uppercase tracking-wider text-primary/80 mb-3">Included in bundles</h2>
              <div className="grid gap-3 sm:grid-cols-2">
                {service.bundles.map((b) => {
                  const bundle = getBundle(b);
                  if (!bundle) return null;
                  return (
                    <Link
                      key={b}
                      to={`/bundles/${b}`}
                      className="rounded-lg border border-border/50 bg-card/50 p-4 hover:border-primary/40 transition-colors group"
                    >
                      <p className="font-medium group-hover:text-primary transition-colors">{bundle.name}</p>
                      <p className="text-xs text-muted-foreground mt-1">${bundle.investment.toLocaleString()} &middot; {bundle.tier}</p>
                    </Link>
                  );
                })}
              </div>
            </div>
          )}

          <div className="mt-12 flex flex-col sm:flex-row gap-3">
            <Link
              to={`/inquire?services=${service.slug}`}
              className="inline-flex items-center justify-center gap-2 rounded-md bg-gold-gradient px-6 py-3 text-sm font-medium text-primary-foreground hover:opacity-90"
            >
              <CheckCircle2 className="h-4 w-4" /> Add to inquiry
            </Link>
            <a
              href="https://wa.me/923091617191"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-md border border-border/50 px-6 py-3 text-sm font-medium hover:border-primary/40"
            >
              Ask on WhatsApp <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
};

export default ServiceDetail;
