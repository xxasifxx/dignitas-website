import { useEffect, useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { ArrowRight, Loader2, ShieldCheck } from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { supabase } from "@/integrations/supabase/client";
import { breadcrumbLd } from "@/lib/seo";

/**
 * Public brand passport index — the page an NFC tag's brand-level URL lands on.
 * Lists every published product template belonging to the brand; each row links
 * to the full passport. Unreserved slugs get an invitation to apply instead.
 */

type Template = {
  id: string;
  name: string;
  brand: string;
  category: string;
  hero_image: string;
  espr_overall_score: number;
  origin: string;
};

const slugify = (raw: string) =>
  raw.toLowerCase().trim().replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");

const BrandPassportIndex = () => {
  const { slug = "" } = useParams();
  const [loading, setLoading] = useState(true);
  const [reserved, setReserved] = useState(false);
  const [templates, setTemplates] = useState<Template[]>([]);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      setLoading(true);
      const [{ data: slugRow }, { data: rows }] = await Promise.all([
        supabase.from("brand_slugs").select("slug").eq("slug", slug).maybeSingle(),
        supabase
          .from("product_templates")
          .select("id, name, brand, category, hero_image, espr_overall_score, origin"),
      ]);
      if (cancelled) return;
      setReserved(!!slugRow);
      setTemplates(((rows ?? []) as Template[]).filter((t) => slugify(t.brand) === slug));
      setLoading(false);
    })();
    return () => {
      cancelled = true;
    };
  }, [slug]);

  const brandName = useMemo(() => {
    if (templates[0]) return templates[0].brand;
    return slug.split("-").map((w) => w.charAt(0).toUpperCase() + w.slice(1)).join(" ");
  }, [templates, slug]);

  const canonical = `https://dignitas.pk/m/${slug}`;
  const title = `${brandName} — Product Passports — Dignitas`;
  const description = `Verified product passports for ${brandName}: materials, origin, ESPR scores and first-owner records for every registered unit.`;

  return (
    <div className="dark min-h-screen bg-background text-foreground">
      <Helmet>
        <title>{title}</title>
        <meta name="description" content={description} />
        <link rel="canonical" href={canonical} />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={description} />
        <meta property="og:url" content={canonical} />
        <meta property="og:type" content="website" />
        <meta property="og:site_name" content="Dignitas" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={title} />
        <meta name="twitter:description" content={description} />
        {!reserved && <meta name="robots" content="noindex" />}
        <script type="application/ld+json">
          {JSON.stringify(
            breadcrumbLd([
              { name: "Home", path: "/" },
              { name: brandName, path: `/m/${slug}` },
            ]),
          )}
        </script>
      </Helmet>
      <SiteHeader />

      <main className="pt-24 md:pt-28 pb-24">
        <section className="px-4 md:px-6 py-12 md:py-16 border-b border-border/30">
          <div className="mx-auto max-w-4xl">
            <p className="text-xs font-medium uppercase tracking-[0.25em] text-primary">Product passports</p>
            <h1 className="mt-3 font-serif text-3xl md:text-5xl font-bold">{brandName}</h1>
            <p className="mt-4 font-mono text-xs text-muted-foreground">{canonical.replace("https://", "")}</p>
            {reserved && (
              <p className="mt-5 inline-flex items-center gap-2 rounded-full border border-primary/40 px-3 py-1 text-[11px] uppercase tracking-[0.18em] text-primary">
                <ShieldCheck className="h-3.5 w-3.5" /> Address reserved with Dignitas
              </p>
            )}
          </div>
        </section>

        <section className="px-4 md:px-6 py-12">
          <div className="mx-auto max-w-4xl">
            {loading ? (
              <p className="inline-flex items-center gap-2 text-sm text-muted-foreground">
                <Loader2 className="h-4 w-4 animate-spin" /> Loading passports…
              </p>
            ) : templates.length > 0 ? (
              <>
                <h2 className="font-serif text-2xl font-bold mb-6">Registered products</h2>
                <div className="grid gap-4 md:grid-cols-2">
                  {templates.map((t) => (
                    <Link
                      key={t.id}
                      to={`/template/${t.id}`}
                      className="group flex gap-4 rounded-xl border border-border/50 bg-card/40 p-4 hover:border-primary/40 transition-colors"
                    >
                      <img
                        src={t.hero_image}
                        alt={`${t.name} by ${t.brand}`}
                        loading="lazy"
                        className="h-20 w-20 flex-shrink-0 rounded-lg object-cover"
                      />
                      <div className="min-w-0">
                        <p className="font-serif text-base font-semibold group-hover:text-primary transition-colors">
                          {t.name}
                        </p>
                        <p className="mt-1 text-xs text-muted-foreground">
                          {t.category} · {t.origin}
                        </p>
                        <p className="mt-2 text-[11px] uppercase tracking-[0.16em] text-primary">
                          ESPR {t.espr_overall_score}/100
                        </p>
                      </div>
                    </Link>
                  ))}
                </div>
              </>
            ) : reserved ? (
              <div className="rounded-2xl border border-border/50 bg-card/40 p-8">
                <h2 className="font-serif text-2xl font-bold">Passports are being prepared.</h2>
                <p className="mt-3 text-sm text-muted-foreground">
                  This address is reserved. Records appear here as soon as units are registered and tags are issued.
                </p>
              </div>
            ) : (
              <div className="rounded-2xl border border-border/50 bg-card/40 p-8">
                <h2 className="font-serif text-2xl font-bold">This address isn't claimed yet.</h2>
                <p className="mt-3 text-sm text-muted-foreground">
                  If this is your brand, reserve it and we'll set up NFC passports for every unit you ship.
                </p>
                <Link
                  to="/manufacturers/apply"
                  className="mt-6 inline-flex items-center gap-2 rounded-md bg-gold-gradient px-6 py-3 text-sm font-medium text-primary-foreground hover:opacity-90"
                >
                  Reserve this address <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            )}
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
};

export default BrandPassportIndex;
