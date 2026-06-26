import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import { ArrowRight, MessageCircle, Compass } from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import {
  OFFERS,
  OFFER_AUDIENCE_LABELS,
  OFFER_RUNG_LABELS,
  computeOfferAnchor,
  type OfferAudience,
} from "@/data/offers";
import { WHATSAPP_HREF } from "@/data/ctas";
import { useAnalytics } from "@/hooks/useAnalytics";

const fmt = (n: number) => `$${Math.round(n).toLocaleString()}`;

const AUDIENCE_ORDER: OfferAudience[] = ["factory", "foreign-buyer", "pk-brand", "returning"];

const Offers = () => {
  const { trackEvent } = useAnalytics("/offers");

  return (
    <div className="dark min-h-screen bg-background text-foreground">
      <Helmet>
        <title>Flat-rate offers — JITTS</title>
        <meta
          name="description"
          content="Nine flat-rate offers, $49–$2,499. One promise, one price, one WhatsApp message. For Sialkot factories, foreign brands sourcing PK, and PK brands going US."
        />
        <link rel="canonical" href="https://dignitas.pk/offers" />
        <meta property="og:title" content="Flat-rate offers — JITTS" />
        <meta property="og:description" content="One promise, one price, one WhatsApp message." />
        <meta property="og:url" content="https://dignitas.pk/offers" />
      </Helmet>
      <SiteHeader />
      <main className="pt-24 md:pt-28 pb-20">
        {/* HERO */}
        <section className="mx-auto max-w-3xl px-4 md:px-6 text-center">
          <p className="mb-3 text-xs font-medium uppercase tracking-[0.25em] text-primary">
            One promise · One price · One WhatsApp message
          </p>
          <h1 className="font-serif text-4xl md:text-5xl font-bold mb-4">
            Flat-rate offers, no configuration required.
          </h1>
          <p className="mx-auto max-w-xl text-muted-foreground">
            Each offer below is a single deliverable at a flat price — every line item is in
            our atomic catalog at full rate, but you pay 40–60% less because you're buying the
            stack, not à la carte. Claim one on WhatsApp; we'll confirm scope and start.
          </p>
          <div className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-3">
            <a
              href={WHATSAPP_HREF}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-md bg-gold-gradient px-6 py-3 text-sm font-medium text-primary-foreground hover:opacity-90"
            >
              <MessageCircle className="h-4 w-4" /> Message on WhatsApp
            </a>
            <Link
              to="/find-your-fit"
              className="inline-flex items-center gap-2 rounded-md border border-border/50 px-6 py-3 text-sm font-medium hover:border-primary/40"
            >
              <Compass className="h-4 w-4" /> Or scope something custom in the wizard
            </Link>
          </div>
        </section>

        {/* OFFERS BY AUDIENCE */}
        {AUDIENCE_ORDER.map((aud) => {
          const offers = OFFERS.filter((o) => o.audience === aud);
          if (offers.length === 0) return null;
          return (
            <section key={aud} className="mx-auto max-w-6xl px-4 md:px-6 mt-16">
              <div className="mb-6 border-l-2 border-primary pl-5">
                <p className="text-[11px] uppercase tracking-[0.22em] text-primary mb-1">
                  {OFFER_AUDIENCE_LABELS[aud]}
                </p>
                <h2 className="font-serif text-2xl md:text-3xl font-bold">
                  {offers.length} offer{offers.length === 1 ? "" : "s"}
                </h2>
              </div>
              <div className="grid gap-5 md:grid-cols-3">
                {offers.map((o, i) => {
                  const anchor = computeOfferAnchor(o);
                  const savedPct = anchor > 0 ? Math.round(((anchor - o.flatPrice) / anchor) * 100) : 0;
                  return (
                    <motion.div
                      key={o.slug}
                      initial={{ opacity: 0, y: 16 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.35, delay: i * 0.05 }}
                    >
                      <Link
                        to={`/offers/${o.slug}`}
                        onClick={() => trackEvent("offer_card_click", { slug: o.slug, audience: o.audience, rung: o.rung })}
                        className="group flex h-full flex-col rounded-xl border border-border/50 bg-card/50 p-6 hover:border-primary/40 hover:bg-card transition-all hover:shadow-[0_0_40px_-12px_hsl(var(--primary)/0.25)]"
                      >
                        <div className="flex items-center justify-between mb-3">
                          <p className="text-[10px] uppercase tracking-[0.2em] text-primary">{OFFER_RUNG_LABELS[o.rung]}</p>
                          <p className="text-[10px] uppercase tracking-[0.18em] text-muted-foreground">{o.timelineDays}</p>
                        </div>
                        <h3 className="font-serif text-lg md:text-xl font-semibold leading-snug mb-2">
                          {o.heroHeadline}
                        </h3>
                        <p className="text-sm text-muted-foreground flex-1">{o.subhead}</p>
                        <div className="mt-5 flex items-baseline gap-3">
                          <span className="text-2xl font-bold text-primary">{fmt(o.flatPrice)}</span>
                          {anchor > o.flatPrice && (
                            <>
                              <span className="text-sm text-muted-foreground line-through">{fmt(anchor)}</span>
                              <span className="text-[11px] uppercase tracking-wider text-amber-300/90">save {savedPct}%</span>
                            </>
                          )}
                        </div>
                        <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-primary">
                          See the offer
                          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                        </span>
                      </Link>
                    </motion.div>
                  );
                })}
              </div>
            </section>
          );
        })}
      </main>
      <SiteFooter />
    </div>
  );
};

export default Offers;