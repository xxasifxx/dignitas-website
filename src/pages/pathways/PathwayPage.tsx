import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight, CheckCircle2 } from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { BundleCard } from "@/components/BundleCard";
import { PriceTag } from "@/components/PriceTag";
import { getPathway, getBundle, servicesByPathway, type Pathway as PT } from "@/data/catalog";
import { useDocumentTitle } from "@/hooks/useDocumentTitle";
import expoBoothImg from "@/assets/expo-booth.jpg";
import usWarehouseImg from "@/assets/us-warehouse.jpg";

const PATHWAY_IMAGES: Record<PT, string> = {
  foundation: expoBoothImg,
  sovereign: usWarehouseImg,
  dignitas: usWarehouseImg,
};

export function PathwayPage({ slug }: { slug: PT }) {
  const pathway = getPathway(slug);
  useDocumentTitle(pathway ? `${pathway.name} — JITTS Pathway` : "Pathway");
  if (!pathway) return null;

  const services = servicesByPathway(slug);
  const primaryBundle = getBundle(pathway.bundleSlug);
  const allBundleSlugs = pathway.bundleSlugs ?? [pathway.bundleSlug];
  const heroImage = PATHWAY_IMAGES[slug];

  return (
    <div className="dark min-h-screen bg-background text-foreground">
      <SiteHeader />
      <main className="pb-20">
        <section className="relative overflow-hidden">
          <img
            src={heroImage}
            alt=""
            width={1536}
            height={1024}
            className="absolute inset-0 h-full w-full object-cover opacity-35"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background/70 via-background/80 to-background" />
          <div className="relative mx-auto max-w-5xl px-4 md:px-6 pt-28 md:pt-36 pb-12">
            <Link to="/" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary mb-6">
              <ArrowLeft className="h-4 w-4" /> Home
            </Link>
            <p className="text-xs uppercase tracking-[0.18em] text-primary mb-3">Pathway {pathway.number}</p>
            <h1 className="font-serif text-4xl md:text-6xl font-bold leading-tight">{pathway.name}</h1>
            <p className="mt-4 text-lg md:text-xl text-muted-foreground max-w-3xl">{pathway.tagline}</p>
          </div>
        </section>

        <div className="mx-auto max-w-5xl px-4 md:px-6">

          <section className="mt-10 grid gap-8 md:grid-cols-[1.4fr_1fr]">
            <div>
              <h2 className="font-serif text-2xl font-bold mb-3">Who it's for</h2>
              <p className="text-muted-foreground leading-relaxed">{pathway.whoItsFor}</p>

              <h2 className="font-serif text-2xl font-bold mt-8 mb-4">What you get</h2>
              <ul className="space-y-3">
                {pathway.whatYouGet.map((g) => (
                  <li key={g} className="flex items-start gap-3">
                    <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                    <span className="text-foreground/90">{g}</span>
                  </li>
                ))}
              </ul>

              {pathway.notes && pathway.notes.length > 0 && (
                <div className="mt-8 rounded-lg border border-border/50 bg-secondary/20 p-5 space-y-2">
                  {pathway.notes.map((n) => (
                    <p key={n} className="text-sm text-muted-foreground">{n}</p>
                  ))}
                </div>
              )}
            </div>

            <div className="space-y-4">
              <p className="text-xs uppercase tracking-wider text-primary/80">Recommended bundle</p>
              {primaryBundle && <BundleCard bundle={primaryBundle} featured />}
              {allBundleSlugs.length > 1 && (
                <div className="space-y-2 pt-2">
                  <p className="text-xs uppercase tracking-wider text-muted-foreground">Also fits</p>
                  {allBundleSlugs.slice(1).map((b) => {
                    const bundle = getBundle(b);
                    return bundle ? (
                      <Link key={b} to={`/bundles/${b}`} className="block rounded-lg border border-border/40 px-4 py-3 hover:border-primary/40 transition-colors">
                        <p className="text-sm font-medium">{bundle.name}</p>
                        <p className="text-xs text-muted-foreground">${bundle.investment.toLocaleString()}</p>
                      </Link>
                    ) : null;
                  })}
                </div>
              )}
            </div>
          </section>

          <section className="mt-16">
            <h2 className="font-serif text-2xl md:text-3xl font-bold mb-6">Services in this pathway</h2>
            <div className="divide-y divide-border/30 rounded-xl border border-border/40 bg-card/40 overflow-hidden">
              {services.map((s) => (
                <Link key={s.slug} to={`/services/${s.slug}`} className="flex items-center justify-between gap-4 px-5 py-4 hover:bg-secondary/30 transition-colors group">
                  <div className="flex items-start gap-3 flex-1">
                    <s.icon className="h-4 w-4 text-primary flex-shrink-0 mt-1" />
                    <div>
                      <p className="font-medium group-hover:text-primary transition-colors">{s.title}</p>
                      <p className="text-sm text-muted-foreground mt-0.5">{s.summary}</p>
                    </div>
                  </div>
                  <PriceTag price={s.price} />
                </Link>
              ))}
            </div>
          </section>

          <section className="mt-12 rounded-xl border border-primary/30 bg-primary/5 p-8 text-center">
            <h3 className="font-serif text-2xl font-bold mb-3">Ready to start?</h3>
            <p className="text-sm text-muted-foreground max-w-md mx-auto mb-5">
              Open a flat-fee inquiry and we'll send a scope and timeline within one business day.
            </p>
            <Link
              to={`/inquire?pathway=${slug}`}
              className="inline-flex items-center gap-2 rounded-md bg-gold-gradient px-6 py-3 text-sm font-medium text-primary-foreground hover:opacity-90"
            >
              Inquire about this pathway <ArrowRight className="h-4 w-4" />
            </Link>
          </section>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
