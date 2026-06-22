import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight, CheckCircle2, XCircle, Compass } from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { BundleCard } from "@/components/BundleCard";
import { PriceTag } from "@/components/PriceTag";
import {
  getPathway, getBundle, getService, PHASE_LABEL,
  type Pathway as PT, type Phase,
} from "@/data/catalog";
import { useDocumentTitle } from "@/hooks/useDocumentTitle";
import expoBoothImg from "@/assets/expo-booth.jpg";
import usWarehouseImg from "@/assets/us-warehouse.jpg";

const PATHWAY_IMAGES: Record<PT, string> = {
  foundation: expoBoothImg,
  sovereign: usWarehouseImg,
  dignitas: usWarehouseImg,
};

const PHASE_ORDER: Phase[] = ["foundation", "storefront", "market-access", "growth"];

export function PathwayPage({ slug }: { slug: PT }) {
  const pathway = getPathway(slug);
  useDocumentTitle(pathway ? `${pathway.name} — JITTS Pathway` : "Pathway");
  if (!pathway) return null;

  const primaryBundle = getBundle(pathway.bundleSlug);
  const allBundleSlugs = pathway.bundleSlugs ?? [pathway.bundleSlug];
  const heroImage = PATHWAY_IMAGES[slug];

  // Sort stages by canonical phase order, but preserve duplicates (e.g. Dignitas has two market-access stages).
  const stages = [...pathway.stages].sort((a, b) => {
    const ai = PHASE_ORDER.indexOf(a.phase);
    const bi = PHASE_ORDER.indexOf(b.phase);
    return ai - bi;
  });

  const wizardHref = `/find-your-fit?situation=${pathway.wizardSituation}`;

  return (
    <div className="dark min-h-screen bg-background text-foreground">
      <SiteHeader />
      <main className="pb-20">
        {/* Hero */}
        <section className="relative overflow-hidden">
          <img
            src={heroImage}
            alt=""
            width={1536}
            height={1024}
            className="absolute inset-0 h-full w-full object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background/70 via-background/85 to-background" />
          <div className="relative mx-auto max-w-5xl px-4 md:px-6 pt-28 md:pt-36 pb-14">
            <Link to="/" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary mb-6">
              <ArrowLeft className="h-4 w-4" /> Home
            </Link>
            <p className="text-xs uppercase tracking-[0.18em] text-primary mb-3">Pathway {pathway.number}</p>
            <h1 className="font-serif text-4xl md:text-6xl font-bold leading-tight">{pathway.name}</h1>
            <p className="mt-4 text-lg md:text-xl text-muted-foreground max-w-3xl">{pathway.tagline}</p>
          </div>
        </section>

        <div className="mx-auto max-w-5xl px-4 md:px-6">
          {/* Headline + narrative */}
          <section className="mt-10">
            <h2 className="font-serif text-2xl md:text-3xl font-bold text-foreground">{pathway.headline}</h2>
            <div className="mt-4 space-y-4 text-foreground/85 leading-relaxed max-w-3xl">
              {pathway.narrative.map((p, i) => <p key={i}>{p}</p>)}
            </div>
          </section>

          {/* Fit / Not fit */}
          <section className="mt-10 grid gap-4 md:grid-cols-2">
            <div className="rounded-xl border border-primary/30 bg-primary/[0.04] p-6">
              <p className="text-xs uppercase tracking-wider text-primary mb-3">This pathway fits if</p>
              <ul className="space-y-2.5">
                {pathway.forYouIf.map((g) => (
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
                {pathway.notForYouIf.map((g) => (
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
              Each stage maps to one of our four delivery phases. Underneath are the exact atomic deliverables most clients on this pathway use — pick the ones you need; you don't have to buy the whole stage.
            </p>

            <div className="space-y-8">
              {stages.map((stage, idx) => (
                <div key={`${stage.phase}-${idx}`} className="rounded-xl border border-border/40 bg-card/40 overflow-hidden">
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2 border-b border-border/30 px-5 md:px-6 py-4">
                    <div>
                      <p className="text-[10px] uppercase tracking-[0.18em] text-primary/80">
                        Stage {idx + 1} · {PHASE_LABEL[stage.phase]}
                      </p>
                      <h3 className="font-serif text-xl md:text-2xl font-semibold mt-1">{stage.label}</h3>
                    </div>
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
                        {stage.anchorSlugs.map((slug) => {
                          const s = getService(slug);
                          if (!s) return null;
                          return (
                            <Link
                              key={slug}
                              to={`/services/${slug}`}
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

          {/* Notes (e.g. equity, fees) */}
          {pathway.notes && pathway.notes.length > 0 && (
            <div className="mt-10 rounded-lg border border-border/50 bg-secondary/20 p-5 space-y-2">
              {pathway.notes.map((n) => (
                <p key={n} className="text-sm text-muted-foreground">{n}</p>
              ))}
            </div>
          )}

          {/* Engagement: wizard primary, bundles secondary */}
          <section className="mt-14 grid gap-6 md:grid-cols-[1.4fr_1fr]">
            <div className="rounded-xl border border-primary/40 bg-primary/[0.05] p-7">
              <Compass className="h-7 w-7 text-primary mb-3" />
              <h3 className="font-serif text-2xl font-bold mb-2">Assemble your scope.</h3>
              <p className="text-sm text-muted-foreground mb-5 max-w-md">
                {pathway.engagementNote}
              </p>
              <div className="flex flex-col sm:flex-row gap-3">
                <Link
                  to={wizardHref}
                  className="inline-flex items-center justify-center gap-2 rounded-md bg-gold-gradient px-6 py-3 text-sm font-medium text-primary-foreground hover:opacity-90"
                >
                  Open the wizard <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  to={`/inquire?pathway=${slug}`}
                  className="inline-flex items-center justify-center gap-2 rounded-md border border-border/50 px-6 py-3 text-sm font-medium hover:border-primary/40"
                >
                  Skip to inquiry
                </Link>
              </div>
            </div>

            <div className="space-y-3">
              <p className="text-xs uppercase tracking-wider text-muted-foreground">Pre-assembled bundles for this pathway</p>
              {primaryBundle && <BundleCard bundle={primaryBundle} />}
              {allBundleSlugs.length > 1 && (
                <div className="space-y-2 pt-1">
                  {allBundleSlugs.slice(1).map((b) => {
                    const bundle = getBundle(b);
                    return bundle ? (
                      <Link
                        key={b}
                        to={`/bundles/${b}`}
                        className="block rounded-lg border border-border/40 px-4 py-3 hover:border-primary/40 transition-colors"
                      >
                        <p className="text-sm font-medium">{bundle.name}</p>
                        <p className="text-xs text-muted-foreground">${bundle.investment.toLocaleString()}</p>
                      </Link>
                    ) : null;
                  })}
                </div>
              )}
            </div>
          </section>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}