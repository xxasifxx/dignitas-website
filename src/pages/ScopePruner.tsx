import { useMemo, useState } from "react";
import { Link, useParams, useSearchParams, Navigate } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { ArrowRight, ArrowLeft, Check, MessageCircle } from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { getDeliverable } from "@/data/deliverables";
import { getBundle, getBundleDeliverables } from "@/data/bundles";
import { getPractice } from "@/data/practices";
import { getHardCosts } from "@/data/hardCosts";
import { WHATSAPP_NUMBER } from "@/data/ctas";
import { breadcrumbLd, clampDescription } from "@/lib/seo";

/** Unified shape the pruner UI works from — either a deliverable or a bundle. */
type ScopeTarget = {
  slug: string;
  name: string;
  blurb: string;
  outcomes: string[];
  startingAt: number;
  hardCostIds: string[];
  scopeBlurb: string;
  backHref: string;
  backLabel: string;
};


function resolveTarget(slug: string): ScopeTarget | null {
  const d = getDeliverable(slug);
  if (d) {
    const practice = getPractice(d.practiceSlug);
    return {
      slug: d.slug,
      name: d.name,
      blurb: d.blurb,
      outcomes: d.outcomes,
      startingAt: d.startingAt,
      hardCostIds: d.hardCostIds,
      scopeBlurb: d.scopeBlurb,
      backHref: `/solutions/${d.practiceSlug}#${d.slug}`,
      backLabel: practice ? `Back to ${practice.name}` : "Back",
    };
  }
  const b = getBundle(slug);
  if (b) {
    // Bundle hard costs = union across included deliverables
    const hardCostIds = Array.from(
      new Set(getBundleDeliverables(b).flatMap((x) => x.hardCostIds)),
    );
    return {
      slug: b.slug,
      name: b.name,
      blurb: b.tagline,
      outcomes: b.outcomes,
      startingAt: b.startingAt,
      hardCostIds,
      scopeBlurb: b.scopeBlurb,
      backHref: `/bundles/${b.slug}`,
      backLabel: "Back to the bundle",
    };
  }
  return null;
}

/**
 * Shared 3-screen scope pruner. Slug picks the solution.
 *
 *   1. Confirm outcomes — uncheck what the buyer already has.
 *   2. Asset declaration — what assets exist (signal capture only).
 *   3. Transparent estimate + book.
 *
 * State lives in URL params so a half-filled pruner is shareable into the
 * consultation call. The actual fee is set by the human — software's job is
 * to anchor the conversation honestly.
 */
const COMMON_ASSETS = [
  { id: "us-llc", label: "US LLC + EIN" },
  { id: "pk-ntn", label: "PK NTN / business registration" },
  { id: "stripe", label: "Stripe account in good standing" },
  { id: "mercury", label: "Mercury / Relay business banking" },
  { id: "domain", label: ".com domain" },
  { id: "shopify-live", label: "Shopify store live" },
  { id: "amazon-sc", label: "Amazon Seller Central US" },
  { id: "walmart", label: "Walmart Seller Center" },
  { id: "trademark", label: "Registered or pending USPTO trademark" },
  { id: "logo", label: "Logo + brand guidelines" },
  { id: "catalog", label: "Product catalog (PDF / line sheet)" },
  { id: "3pl", label: "US 3PL relationship" },
];

function parseList(s: string | null): string[] {
  return s ? s.split(",").filter(Boolean) : [];
}

const ScopePruner = () => {
  const { slug = "" } = useParams();
  const target = resolveTarget(slug);
  const [params, setParams] = useSearchParams();

  // step persisted in URL too so the back button works the way users expect.
  const stepParam = parseInt(params.get("step") ?? "1", 10);
  const step = Number.isFinite(stepParam) && stepParam >= 1 && stepParam <= 3 ? stepParam : 1;

  const initialDropped = useMemo(() => new Set(parseList(params.get("dropped"))), [params]);
  const initialAssets = useMemo(() => new Set(parseList(params.get("assets"))), [params]);

  const [dropped, setDropped] = useState<Set<string>>(initialDropped);
  const [assets, setAssets] = useState<Set<string>>(initialAssets);
  const [contact, setContact] = useState({ name: "", email: "", whatsapp: "", note: "" });

  if (!target) return <Navigate to="/solutions" replace />;

  const writeUrl = (next: { step?: number; dropped?: Set<string>; assets?: Set<string> }) => {
    const p = new URLSearchParams(params);
    if (next.step !== undefined) p.set("step", String(next.step));
    if (next.dropped) {
      const arr = [...next.dropped];
      if (arr.length) p.set("dropped", arr.join(",")); else p.delete("dropped");
    }
    if (next.assets) {
      const arr = [...next.assets];
      if (arr.length) p.set("assets", arr.join(",")); else p.delete("assets");
    }
    setParams(p, { replace: true });
  };

  const toggle = (set: Set<string>, id: string) => {
    const n = new Set(set);
    n.has(id) ? n.delete(id) : n.add(id);
    return n;
  };

  const confirmedOutcomes = target.outcomes.filter((o) => !dropped.has(o));
  const hardCosts = getHardCosts(target.hardCostIds);

  const goTo = (s: number) => writeUrl({ step: s });

  const waMessage = encodeURIComponent(
    [
      `Hi — I'm scoping "${target.name}".`,
      ``,
      `Confirmed outcomes:`,
      ...confirmedOutcomes.map((o) => `• ${o}`),
      dropped.size ? `\nDropped (I've already got these):\n${[...dropped].map((d) => `• ${d}`).join("\n")}` : "",
      assets.size ? `\nAssets I already have:\n${[...assets].map((a) => `• ${COMMON_ASSETS.find((c) => c.id === a)?.label ?? a}`).join("\n")}` : "",
      contact.note ? `\nNotes:\n${contact.note}` : "",
      ``,
      `Ref: /scope/${target.slug}`,
    ]
      .filter(Boolean)
      .join("\n"),
  );
  const waHref = `https://wa.me/923091617191?text=${waMessage}`;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    window.location.href = waHref;
  };

  const scopeUrl = `https://dignitas.pk/scope/${target.slug}`;
  const metaTitle = `${target.name} — pricing & scope — Dignitas`;
  const metaDescription = clampDescription(
    `${target.blurb} Starting at $${target.startingAt.toLocaleString()} plus itemised third-party costs. Uncheck what you already have and get an honest estimate.`,
  );
  const serviceLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: target.name,
    description: target.blurb,
    url: scopeUrl,
    provider: { "@type": "Organization", name: "Dignitas", url: "https://dignitas.pk" },
    areaServed: "Worldwide",
    offers: {
      "@type": "Offer",
      priceCurrency: "USD",
      price: target.startingAt,
      url: scopeUrl,
    },
  };
  const crumbsLd = breadcrumbLd([
    { name: "Home", path: "/" },
    { name: "Practices", path: "/solutions" },
    { name: target.name, path: `/scope/${target.slug}` },
  ]);

  return (
    <div className="dark min-h-screen bg-background text-foreground">
      <Helmet>
        <title>{metaTitle}</title>
        <meta name="description" content={metaDescription} />
        <link rel="canonical" href={scopeUrl} />
        <meta property="og:title" content={metaTitle} />
        <meta property="og:description" content={metaDescription} />
        <meta property="og:url" content={scopeUrl} />
        <meta property="og:type" content="website" />
        <meta property="og:site_name" content="Dignitas" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={metaTitle} />
        <meta name="twitter:description" content={metaDescription} />
        <script type="application/ld+json">{JSON.stringify(serviceLd)}</script>
        <script type="application/ld+json">{JSON.stringify(crumbsLd)}</script>
      </Helmet>

      <SiteHeader />

      <main className="pt-24 md:pt-28 pb-20">
        <section className="px-4 md:px-6 py-10 border-b border-border/30">
          <div className="mx-auto max-w-3xl">
            <Link to={target.backHref} className="text-xs uppercase tracking-[0.18em] text-muted-foreground hover:text-primary inline-flex items-center gap-1">
              <ArrowLeft className="h-3 w-3" /> {target.backLabel}
            </Link>
            <h1 className="font-serif text-3xl md:text-4xl font-bold mt-3">{target.name}</h1>
            <p className="mt-2 text-sm text-muted-foreground">{target.scopeBlurb}</p>

            {/* progress */}
            <div className="mt-6 flex items-center gap-2 text-xs">
              {[1, 2, 3].map((n) => (
                <div key={n} className={`flex-1 h-1 rounded-full ${step >= n ? "bg-primary" : "bg-border/50"}`} />
              ))}
            </div>
            <p className="mt-2 text-xs text-muted-foreground">Step {step} of 3</p>
          </div>
        </section>

        <section className="px-4 md:px-6 py-10">
          <div className="mx-auto max-w-3xl">
            {step === 1 && (
              <>
                <h2 className="font-serif text-2xl font-bold mb-2">Confirm what you still need.</h2>
                <p className="text-sm text-muted-foreground mb-6">
                  Uncheck anything you already have. The consultation drops scope (and cost) for everything you uncheck.
                </p>
                <ul className="space-y-3">
                  {target.outcomes.map((o) => {
                    const checked = !dropped.has(o);
                    return (
                      <li key={o}>
                        <label className={`flex items-start gap-3 rounded-lg border p-4 cursor-pointer transition-colors ${checked ? "border-primary/50 bg-primary/5" : "border-border/40 bg-card/30 opacity-60"}`}>
                          <input
                            type="checkbox"
                            checked={checked}
                            onChange={() => {
                              const next = toggle(dropped, o);
                              setDropped(next);
                              writeUrl({ dropped: next });
                            }}
                            className="mt-0.5 h-4 w-4 accent-primary"
                          />
                          <span className="text-sm text-foreground/90">{o}</span>
                        </label>
                      </li>
                    );
                  })}
                </ul>
                <div className="mt-8 flex justify-end">
                  <button onClick={() => goTo(2)} className="inline-flex items-center gap-2 rounded-md bg-gold-gradient px-6 py-2.5 text-sm font-medium text-primary-foreground hover:opacity-90">
                    Continue <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </>
            )}

            {step === 2 && (
              <>
                <h2 className="font-serif text-2xl font-bold mb-2">What do you already have?</h2>
                <p className="text-sm text-muted-foreground mb-6">
                  Just a checklist — no judgment. The more accurately you tell us, the faster we can quote.
                </p>
                <ul className="grid sm:grid-cols-2 gap-2">
                  {COMMON_ASSETS.map((a) => {
                    const checked = assets.has(a.id);
                    return (
                      <li key={a.id}>
                        <label className={`flex items-center gap-3 rounded-lg border p-3 cursor-pointer transition-colors ${checked ? "border-primary/50 bg-primary/5" : "border-border/40 bg-card/30"}`}>
                          <input
                            type="checkbox"
                            checked={checked}
                            onChange={() => {
                              const next = toggle(assets, a.id);
                              setAssets(next);
                              writeUrl({ assets: next });
                            }}
                            className="h-4 w-4 accent-primary"
                          />
                          <span className="text-sm text-foreground/90">{a.label}</span>
                        </label>
                      </li>
                    );
                  })}
                </ul>
                <div className="mt-8 flex justify-between">
                  <button onClick={() => goTo(1)} className="inline-flex items-center gap-2 rounded-md border border-border/50 px-5 py-2.5 text-sm hover:border-primary/40">
                    <ArrowLeft className="h-4 w-4" /> Back
                  </button>
                  <button onClick={() => goTo(3)} className="inline-flex items-center gap-2 rounded-md bg-gold-gradient px-6 py-2.5 text-sm font-medium text-primary-foreground hover:opacity-90">
                    See the estimate <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </>
            )}

            {step === 3 && (
              <>
                <h2 className="font-serif text-2xl font-bold mb-2">Your honest estimate.</h2>
                <p className="text-sm text-muted-foreground mb-6">
                  Two stacks below. Third-party costs go to platforms and governments. Dignitas execution is our fee — the call prunes it down to what you actually need.
                </p>

                {/* Confirmed outcomes */}
                <div className="rounded-xl border border-primary/30 bg-primary/5 p-5 mb-5">
                  <p className="text-xs uppercase tracking-[0.2em] text-primary mb-3">Scope you confirmed</p>
                  {confirmedOutcomes.length === 0 ? (
                    <p className="text-sm text-muted-foreground italic">You've unchecked everything — looks like you don't need this solution. Try another one or message us.</p>
                  ) : (
                    <ul className="space-y-2">
                      {confirmedOutcomes.map((o) => (
                        <li key={o} className="flex items-start gap-3 text-sm text-foreground/90">
                          <Check className="h-4 w-4 text-primary flex-shrink-0 mt-0.5" />
                          <span>{o}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>

                {/* Hard costs */}
                {hardCosts.length > 0 && (
                  <div className="rounded-xl border border-border/40 bg-card/30 p-5 mb-5">
                    <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground mb-1">Third-party operational costs</p>
                    <p className="text-xs text-muted-foreground mb-3">Paid by you, to platforms and governments — not to us.</p>
                    <ul className="divide-y divide-border/30">
                      {hardCosts.map((c) => (
                        <li key={c.id} className="py-2.5 flex items-start justify-between gap-4 text-sm">
                          <div>
                            <p className="text-foreground/90">{c.label}</p>
                            {c.note && <p className="text-xs text-muted-foreground mt-0.5">{c.note}</p>}
                          </div>
                          <span className="text-right whitespace-nowrap">
                            <span className="text-foreground/90">{c.amount}</span>
                            <span className="text-xs text-muted-foreground ml-1">/ {c.cadence}</span>
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Dignitas anchor */}
                <div className="rounded-xl border border-primary/40 bg-gradient-to-br from-primary/10 to-transparent p-5 mb-8">
                  <p className="text-xs uppercase tracking-[0.2em] text-primary mb-1">Dignitas execution</p>
                  <p className="font-serif text-3xl md:text-4xl font-bold">Starts at ${target.startingAt.toLocaleString()}</p>
                  <p className="text-xs text-muted-foreground mt-2">
                    Flat anchor. We apply manual discounts on the call by pruning anything you don't need from the scope above.
                  </p>
                </div>

                {/* Lead capture */}
                <form onSubmit={handleSubmit} className="rounded-xl border border-border/40 bg-card/30 p-5 space-y-3">
                  <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">Book the call</p>
                  <div className="grid sm:grid-cols-2 gap-3">
                    <input required placeholder="Your name" value={contact.name} onChange={(e) => setContact({ ...contact, name: e.target.value })} className="rounded-md border border-border/50 bg-background px-3 py-2 text-sm" />
                    <input required type="email" placeholder="Email" value={contact.email} onChange={(e) => setContact({ ...contact, email: e.target.value })} className="rounded-md border border-border/50 bg-background px-3 py-2 text-sm" />
                  </div>
                  <input placeholder="WhatsApp (optional)" value={contact.whatsapp} onChange={(e) => setContact({ ...contact, whatsapp: e.target.value })} className="w-full rounded-md border border-border/50 bg-background px-3 py-2 text-sm" />
                  <textarea placeholder="Anything we should know? (timeline, target market, weird constraints)" value={contact.note} onChange={(e) => setContact({ ...contact, note: e.target.value })} rows={3} className="w-full rounded-md border border-border/50 bg-background px-3 py-2 text-sm" />
                  <div className="flex flex-col sm:flex-row gap-3 pt-1">
                    <button type="submit" className="inline-flex items-center justify-center gap-2 rounded-md bg-gold-gradient px-6 py-2.5 text-sm font-medium text-primary-foreground hover:opacity-90">
                      <MessageCircle className="h-4 w-4" /> Send via WhatsApp
                    </button>
                    <a href={`mailto:hello@dignitas.pk?subject=${encodeURIComponent(`Scope: ${target.name}`)}&body=${waMessage}`} className="inline-flex items-center justify-center gap-2 rounded-md border border-border/50 px-6 py-2.5 text-sm hover:border-primary/40">
                      Or email instead
                    </a>
                  </div>
                  <p className="text-xs text-muted-foreground pt-1">
                    We reply on {WHATSAPP_NUMBER} within one business day. No autoresponders, no sales sequence.
                  </p>
                </form>

                <div className="mt-6">
                  <button onClick={() => goTo(2)} className="inline-flex items-center gap-2 rounded-md border border-border/50 px-5 py-2.5 text-sm hover:border-primary/40">
                    <ArrowLeft className="h-4 w-4" /> Adjust scope
                  </button>
                </div>
              </>
            )}
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
};

export default ScopePruner;
