import { useEffect, useMemo, useState } from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import { ArrowRight, Check, Clock, MessageCircle, ShieldCheck, Handshake, X } from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { PLATFORM_GUARANTEES, UMBRELLA_PROMISE } from "@/data/guarantees";
import {
  OFFERS,
  OFFER_AUDIENCE_LABELS,
  OFFER_RUNG_LABELS,
  TRUST_MOAT_BULLETS,
  computeOfferAnchor,
  getOffer,
  getOfferLineItems,
} from "@/data/offers";
import { offerWhatsAppLink } from "@/data/ctas";
import { LEGACY_OFFER_REDIRECTS } from "@/data/legacyRedirects";
import { useAnalytics } from "@/hooks/useAnalytics";

const fmt = (n: number) => `$${Math.round(n).toLocaleString()}`;

const OfferLanding = () => {
  const { slug } = useParams<{ slug: string }>();
  const offer = slug ? getOffer(slug) : undefined;
  const { trackEvent } = useAnalytics(`/offers/${slug ?? ""}`);
  // Pricing-mode toggle: flat fee vs. shared revenue. Only renders when
  // `offer.shared` is present. Default is flat — the toggle is opt-in.
  const [priceMode, setPriceMode] = useState<"flat" | "shared">("flat");

  // Fire a richer `offer_view` event once we know which offer this is.
  useEffect(() => {
    if (!offer) return;
    trackEvent("offer_view", {
      slug: offer.slug,
      audience: offer.audience,
      rung: offer.rung,
      price: offer.flatPrice,
    });
  }, [offer, trackEvent]);

  const lineItems = useMemo(() => (offer ? getOfferLineItems(offer) : []), [offer]);
  const anchor = useMemo(() => (offer ? computeOfferAnchor(offer) : 0), [offer]);

  if (!offer) {
    const renamed = slug ? LEGACY_OFFER_REDIRECTS[slug] : undefined;
    return <Navigate to={renamed ? `/offers/${renamed}` : "/offers"} replace />;
  }

  const savedAmount = Math.max(0, anchor - offer.flatPrice);
  const savedPct = anchor > 0 ? Math.round((savedAmount / anchor) * 100) : 0;
  const waHref = offerWhatsAppLink({
    offerName: offer.heroHeadline.replace(/\s—.*$/, ""),
    flatPrice: offer.flatPrice,
    offerSlug: offer.slug,
  });

  const others = OFFERS.filter((o) => o.slug !== offer.slug && o.audience === offer.audience);
  const titleForChrome = offer.displayTitle ?? offer.heroHeadline.replace(/\s—.*$/, "");
  const showSharedToggle = Boolean(offer.shared);
  const showEquityCta = Boolean(offer.equity);

  return (
    <div className="dark min-h-screen bg-background text-foreground">
      <Helmet>
        {/* Paid-traffic landing pages stay out of organic index by default —
            they're a sales surface, not a content surface. */}
        <meta name="robots" content="noindex,follow" />
        <title>{`${titleForChrome} — $${offer.flatPrice} | JITTS`}</title>
        <meta name="description" content={offer.metaDescription} />
        <link rel="canonical" href={`https://dignitas.pk/offers/${offer.slug}`} />
        <meta property="og:title" content={`${offer.heroHeadline} — $${offer.flatPrice}`} />
        <meta property="og:description" content={offer.metaDescription} />
        <meta property="og:url" content={`https://dignitas.pk/offers/${offer.slug}`} />
        <meta property="og:image" content={`https://dignitas.pk${offer.ogImage}`} />
        <meta name="twitter:image" content={`https://dignitas.pk${offer.ogImage}`} />
        <script type="application/ld+json">{JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Offer",
          name: offer.heroHeadline,
          description: offer.subhead,
          price: offer.flatPrice,
          priceCurrency: "USD",
          availability: "https://schema.org/InStock",
          url: `https://dignitas.pk/offers/${offer.slug}`,
          seller: { "@type": "Organization", name: "Dignitas" },
        })}</script>
      </Helmet>
      <SiteHeader />
      <main className="pt-24 md:pt-28 pb-20">
        {/* HERO */}
        <section className="mx-auto max-w-3xl px-4 md:px-6">
          <div className="flex items-center gap-2 mb-3">
            <span className="rounded-full border border-primary/40 bg-primary/10 px-2.5 py-0.5 text-[10px] uppercase tracking-[0.2em] text-primary">
              {OFFER_RUNG_LABELS[offer.rung]}
            </span>
            <span className="text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
              {OFFER_AUDIENCE_LABELS[offer.audience]}
            </span>
          </div>
          <motion.h1
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="font-serif text-4xl md:text-5xl font-bold leading-[1.05] mb-4"
          >
            {offer.heroHeadline}
          </motion.h1>
          <p className="text-base md:text-lg text-muted-foreground">{offer.subhead}</p>

          {/* PRICE CARD */}
          <div className="mt-7 rounded-xl border border-primary/30 bg-card/50 p-6 shadow-[0_0_50px_-20px_hsl(var(--primary)/0.5)]">
            {showSharedToggle && (
              <div
                role="tablist"
                aria-label="Pricing structure"
                className="mb-4 inline-flex rounded-md border border-border/50 bg-background/40 p-0.5 text-xs"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={priceMode === "flat"}
                  onClick={() => setPriceMode("flat")}
                  className={`px-3 py-1.5 rounded-[5px] transition ${
                    priceMode === "flat" ? "bg-primary/15 text-primary" : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  Flat fee
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={priceMode === "shared"}
                  onClick={() => {
                    setPriceMode("shared");
                    trackEvent("offer_pricing_toggle", { slug: offer.slug, mode: "shared" });
                  }}
                  className={`px-3 py-1.5 rounded-[5px] transition ${
                    priceMode === "shared" ? "bg-primary/15 text-primary" : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  Shared revenue
                </button>
              </div>
            )}
            <div className="flex items-baseline gap-4 flex-wrap">
              {priceMode === "flat" ? (
                <>
                  <span className="text-4xl md:text-5xl font-bold text-primary">{fmt(offer.flatPrice)}</span>
                  {anchor > offer.flatPrice && (
                    <span className="text-lg text-muted-foreground line-through">{fmt(anchor)}</span>
                  )}
                  {savedAmount > 0 && (
                    <span className="rounded-full border border-amber-300/40 bg-amber-300/10 px-2.5 py-0.5 text-xs uppercase tracking-[0.18em] text-amber-300/90">
                      Save {fmt(savedAmount)} · {savedPct}% off
                    </span>
                  )}
                </>
              ) : (
                offer.shared && (
                  <>
                    <span className="text-4xl md:text-5xl font-bold text-primary">{fmt(offer.shared.upfront)}</span>
                    <span className="text-sm text-muted-foreground">
                      upfront <span className="mx-1">+</span>
                      <span className="text-foreground font-medium">{offer.shared.pct}% of {offer.shared.basis === "ad-revenue" ? "ad-attributable revenue" : offer.shared.basis === "gmv" ? "GMV" : "export revenue"}</span>
                      , {offer.shared.months} months, capped at {fmt(offer.shared.cap)}.
                    </span>
                  </>
                )
              )}
              {/* keep accessibility of the unused branch silent */}
              {priceMode === "flat" && false && anchor > offer.flatPrice && (
                <span className="text-lg text-muted-foreground line-through">{fmt(anchor)}</span>
              )}
            </div>
            <div className="mt-3 flex items-center gap-2 text-sm text-muted-foreground">
              <Clock className="h-4 w-4" />
              Delivery in <span className="text-foreground font-medium">{offer.timelineDays}</span>
            </div>
            <div className="mt-5 flex flex-col sm:flex-row gap-3">
              <a
                href={waHref}
                target="_blank"
                rel="noreferrer"
                onClick={() =>
                  trackEvent("offer_cta_click", {
                    slug: offer.slug,
                    audience: offer.audience,
                    rung: offer.rung,
                    price: offer.flatPrice,
                    target: "whatsapp",
                  })
                }
                className="inline-flex items-center justify-center gap-2 rounded-md bg-gold-gradient px-6 py-3 text-sm font-medium text-primary-foreground hover:opacity-90"
              >
                <MessageCircle className="h-4 w-4" /> Claim on WhatsApp · {fmt(offer.flatPrice)}
              </a>
              <Link
                to={`/contact?services=${offer.includedSlugs.map((s) => s.slug).join(",")}`}
                onClick={() =>
                  trackEvent("offer_cta_click", {
                    slug: offer.slug,
                    audience: offer.audience,
                    rung: offer.rung,
                    price: offer.flatPrice,
                    target: "contact",
                  })
                }
                className="inline-flex items-center justify-center gap-2 rounded-md border border-border/50 px-6 py-3 text-sm font-medium hover:border-primary/40"
              >
                Or send a written brief
              </Link>
            </div>
            <p className="mt-3 text-[11px] text-muted-foreground italic">
              Flat-rate offers cannot be combined with wizard volume discounts. One offer per buyer.
            </p>
            {offer.guaranteeBadge && (
              <div className="mt-5 rounded-lg border border-amber-300/30 bg-amber-300/5 p-4">
                <p className="text-sm font-semibold text-amber-200/90">
                  {offer.guaranteeBadge.headline}
                </p>
                <p className="text-xs text-muted-foreground mt-1">
                  {offer.guaranteeBadge.detail}
                </p>
              </div>
            )}
            {showEquityCta && offer.equity && (
              <div className="mt-5 rounded-lg border border-primary/30 bg-primary/5 p-4">
                <div className="flex items-start gap-3">
                  <Handshake className="h-4 w-4 text-primary flex-shrink-0 mt-0.5" />
                  <div className="min-w-0">
                    <p className="text-sm font-semibold">
                      Want it built with no upfront fee?
                    </p>
                    <p className="text-xs text-muted-foreground mt-1">
                      Qualifying brands can have us build this under a venture agreement —
                      we take on the setup risk and a {offer.equity.pct}% minority equity stake instead.
                      Short application; we run a handful per year.
                    </p>
                    <Link
                      to="/ventures#apply"
                      onClick={() =>
                        trackEvent("offer_cta_click", {
                          slug: offer.slug,
                          target: "ventures",
                        })
                      }
                      className="mt-2 inline-flex items-center gap-1.5 text-xs font-medium text-primary hover:underline"
                    >
                      Apply to build under venture terms
                      <ArrowRight className="h-3 w-3" />
                    </Link>
                  </div>
                </div>
              </div>
            )}
          </div>
        </section>

        {/* SETUP INTEGRITY PROMISE — only renders if the offer touches
            platforms we contractually guarantee. */}
        {offer.guaranteePlatforms && offer.guaranteePlatforms.length > 0 && (
          <section className="mx-auto max-w-3xl px-4 md:px-6 mt-14">
            <div className="flex items-start gap-3 mb-3">
              <ShieldCheck className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
              <div>
                <h2 className="font-serif text-2xl md:text-3xl font-bold">Setup Integrity Promise</h2>
                <p className="text-sm text-muted-foreground mt-1">{UMBRELLA_PROMISE}</p>
              </div>
            </div>
            <div className="rounded-xl border border-border/50 bg-card/40 px-2">
              <Accordion type="single" collapsible>
                {offer.guaranteePlatforms.map((p) => {
                  const g = PLATFORM_GUARANTEES[p];
                  return (
                    <AccordionItem key={p} value={p} className="border-border/30">
                      <AccordionTrigger className="text-sm font-medium">
                        {g.headline}
                      </AccordionTrigger>
                      <AccordionContent className="text-sm space-y-2 text-foreground/90">
                        <p><span className="text-primary font-semibold">Remedy. </span>{g.remedy}</p>
                        <p className="text-muted-foreground"><span className="font-semibold">Exclusions. </span>{g.exclusions}</p>
                      </AccordionContent>
                    </AccordionItem>
                  );
                })}
              </Accordion>
            </div>
          </section>
        )}


        {/* WHAT'S INCLUDED */}
        <section className="mx-auto max-w-3xl px-4 md:px-6 mt-14">
          <h2 className="font-serif text-2xl md:text-3xl font-bold mb-2">What's included</h2>
          <p className="text-sm text-muted-foreground mb-5">
            Every line below is a real atomic service in our catalog at its full à la carte rate. You're paying
            for the bundled outcome, not for each line — that's why the flat price is {savedPct}% under the sum.
          </p>
          <div className="rounded-xl border border-border/50 bg-card/40 overflow-hidden">
            <ul>
              {lineItems.map((it, idx) => (
                <li
                  key={`${it.slug ?? it.label}-${idx}`}
                  className="flex items-start justify-between gap-4 px-5 py-3 border-t border-border/20 first:border-t-0"
                >
                  <div className="min-w-0">
                    {it.slug ? (
                      <Link to={`/services/${it.slug}`} className="text-sm font-medium hover:text-primary">
                        {it.label}
                      </Link>
                    ) : (
                      <span className="text-sm font-medium">{it.label}</span>
                    )}
                    {it.note && <p className="text-xs text-muted-foreground mt-0.5">{it.note}</p>}
                  </div>
                  <span className="text-sm whitespace-nowrap text-muted-foreground line-through">
                    {fmt(it.anchor)}
                  </span>
                </li>
              ))}
            </ul>
            <div className="px-5 py-4 bg-secondary/10 border-t border-border/30 space-y-1">
              <div className="flex justify-between text-sm text-muted-foreground">
                <span>À la carte total</span>
                <span className="line-through">{fmt(anchor)}</span>
              </div>
              <div className="flex justify-between text-base font-semibold pt-1 border-t border-border/30">
                <span>This offer, flat</span>
                <span className="text-primary">{fmt(offer.flatPrice)}</span>
              </div>
              {savedAmount > 0 && (
                <div className="flex justify-between text-xs pt-1 font-semibold text-primary">
                  <span>You save</span>
                  <span>{fmt(savedAmount)} ({savedPct}% off)</span>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* SCOPE & EXCLUSIONS */}
        <section className="mx-auto max-w-3xl px-4 md:px-6 mt-12 grid gap-6 md:grid-cols-2">
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-primary/80 mb-3">Scope</h3>
            <ul className="space-y-2">
              {offer.scopeCaps.map((s) => (
                <li key={s} className="flex items-start gap-2 text-sm text-foreground/90">
                  <Check className="h-4 w-4 text-primary flex-shrink-0 mt-0.5" />
                  <span>{s}</span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground mb-3">Not included</h3>
            <ul className="space-y-2">
              {offer.excludes.map((s) => (
                <li key={s} className="flex items-start gap-2 text-sm text-muted-foreground">
                  <X className="h-4 w-4 flex-shrink-0 mt-0.5" />
                  <span>{s}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* SECONDARY CTA */}
        <section className="mx-auto max-w-3xl px-4 md:px-6 mt-14">
          <div className="rounded-xl border border-border/50 bg-card/40 p-6 text-center">
            <p className="font-serif text-xl md:text-2xl font-semibold mb-2">
              Ready when you are.
            </p>
            <p className="text-sm text-muted-foreground mb-5">
              One WhatsApp message — we'll confirm scope, send a contract, and start.
            </p>
            <a
              href={waHref}
              target="_blank"
              rel="noreferrer"
              onClick={() =>
                trackEvent("offer_cta_click", {
                  slug: offer.slug,
                  audience: offer.audience,
                  rung: offer.rung,
                  price: offer.flatPrice,
                  target: "whatsapp_footer",
                })
              }
              className="inline-flex items-center justify-center gap-2 rounded-md bg-gold-gradient px-6 py-3 text-sm font-medium text-primary-foreground hover:opacity-90"
            >
              <MessageCircle className="h-4 w-4" /> Claim on WhatsApp · {fmt(offer.flatPrice)}
            </a>
          </div>
        </section>

        {/* WHY NOT A LOCAL AGENCY */}
        <section className="mx-auto max-w-3xl px-4 md:px-6 mt-16">
          <h2 className="font-serif text-2xl md:text-3xl font-bold mb-2">
            Why not a local agency?
          </h2>
          <p className="text-sm text-muted-foreground mb-5">
            A Sialkot shop can clone the deliverables. They cannot clone what sits underneath them.
          </p>
          <ul className="space-y-3">
            {TRUST_MOAT_BULLETS.map((b) => (
              <li key={b} className="flex items-start gap-3 text-sm text-foreground/90">
                <Check className="h-4 w-4 text-primary flex-shrink-0 mt-0.5" />
                <span>{b}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* CROSS-LINKS */}
        {others.length > 0 && (
          <section className="mx-auto max-w-3xl px-4 md:px-6 mt-16">
            <p className="text-xs uppercase tracking-[0.22em] text-muted-foreground mb-4">
              Also for {OFFER_AUDIENCE_LABELS[offer.audience]}
            </p>
            <div className="grid gap-3 sm:grid-cols-2">
              {others.map((o) => (
                <Link
                  key={o.slug}
                  to={`/offers/${o.slug}`}
                  className="group rounded-lg border border-border/50 bg-card/40 p-4 hover:border-primary/40 transition-colors"
                >
                  <p className="text-[11px] uppercase tracking-wider text-muted-foreground/80 mb-1">
                    {OFFER_RUNG_LABELS[o.rung]} · {fmt(o.flatPrice)}
                  </p>
                  <p className="text-sm font-medium group-hover:text-primary flex items-center gap-1">
                    {o.heroHeadline} <ArrowRight className="h-3 w-3" />
                  </p>
                </Link>
              ))}
            </div>
          </section>
        )}
      </main>
      <SiteFooter />
    </div>
  );
};

export default OfferLanding;