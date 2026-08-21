import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import { ArrowRight, Check, X, ShieldCheck, ListChecks, AlertTriangle } from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { WHATSAPP_HREF } from "@/data/ctas";
import { absoluteUrl, breadcrumbLd } from "@/lib/seo";

/**
 * "Bring me customers" — the one surface where Dignitas carries outcome risk
 * instead of transferring it. The mechanic *is* the marketing: what counts as
 * a qualified conversation, what the make-good is, what the buyer owes us,
 * and what we refuse to promise.
 */

const QUALIFIES = [
  "The contact is a decision-maker or the direct sourcing gatekeeper — buyer, category manager, head of procurement, owner.",
  "The company sells in your target market and your category.",
  "The company clears the size floor we agree in writing before the first send.",
  "They replied. A real reply from a human — not an open, not a click, not an accepted connection.",
  "They agreed to a next step: a call, a sample request, a quote request, or a linesheet review.",
];

const DOES_NOT_QUALIFY = [
  "An accepted connection request or a profile view.",
  "\"Not now, circle back next season.\"",
  "An out-of-office or an auto-reply.",
  "A competitor, or an agency or reseller — unless your ICP includes them.",
  "A buyer you already had a live relationship with.",
  "Any lead you don't respond to within five business days.",
];

const NEVER_PROMISE = [
  "Revenue, orders, or purchase orders.",
  "A conversion rate from conversation to PO.",
  "A specific named retailer.",
  "\"Customers\" as a unit — the contract says conversations.",
];

const WE_PROMISE = [
  "A stated minimum of qualified buyer conversations per 90-day cycle, written into the agreement.",
  "The target account list, named and approved by you, before anything is sent.",
  "A shared lead ledger where either side marks every lead accepted or rejected.",
  "Make-good weeks at no fee if we miss the minimum, up to a capped period.",
  "You keep everything — lists, sequences, contacts, replies — whether we continue or not.",
];

const YOUR_OBLIGATIONS = [
  "Respond to leads within five business days. Unmarked leads default to accepted.",
  "Take the calls that get booked, at the times Western buyers actually work.",
  "Supply samples, prices and lead times when a buyer asks for them.",
  "Tell us honestly what your floor price is. We'd rather decline than take a fee we can't earn.",
];

const LEDGER_SAMPLE = [
  { company: "Northfield Outfitters", market: "US", title: "Category Manager", status: "Accepted", next: "Sample request" },
  { company: "Maison Lavoie", market: "FR", title: "Head of Sourcing", status: "Accepted", next: "Call booked 12 Sep" },
  { company: "Peak & Pine Supply", market: "US", title: "Owner", status: "Rejected", next: "Below size floor" },
  { company: "Bergmann Sport", market: "DE", title: "Buyer", status: "Accepted", next: "Linesheet review" },
  { company: "Trade agency (unnamed)", market: "UK", title: "Agent", status: "Rejected", next: "Reseller — outside ICP" },
];

const PATH = "/get-customers";

export default function GetCustomers() {
  const canonical = absoluteUrl(PATH);
  const title = "Get Customers — Qualified Buyer Conversations, Guaranteed in Writing | Dignitas";
  const description =
    "For factories with product and no pipeline: a stated minimum of qualified Western buyer conversations per 90-day cycle, or we run make-good weeks free. What we will and won't promise, in plain language.";

  const serviceLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Buyer Pipeline — qualified-lead guarantee",
    serviceType: "B2B demand generation for export manufacturers",
    provider: { "@type": "Organization", name: "Dignitas", url: absoluteUrl("/") },
    areaServed: ["US", "EU", "GB", "CA", "AU"],
    description,
    url: canonical,
  };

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
        <script type="application/ld+json">{JSON.stringify(serviceLd)}</script>
        <script type="application/ld+json">
          {JSON.stringify(
            breadcrumbLd([
              { name: "Home", path: "/" },
              { name: "Get customers", path: PATH },
            ]),
          )}
        </script>
      </Helmet>
      <SiteHeader />

      <main className="pt-24 md:pt-28">
        {/* Hero */}
        <section className="px-4 md:px-6 py-14 md:py-20 border-b border-border/30 bg-[radial-gradient(ellipse_at_top,hsl(var(--primary)/0.14),transparent_65%)]">
          <div className="mx-auto max-w-4xl">
            <p className="text-xs font-medium uppercase tracking-[0.3em] text-primary">Buyer pipeline</p>
            <h1 className="mt-4 font-serif text-4xl md:text-6xl font-bold leading-[1.05]">
              You make the product. We put <span className="text-gold-gradient">real Western buyers</span> in front of you.
            </h1>
            <p className="mt-5 max-w-2xl text-base md:text-lg text-muted-foreground">
              A stated number of qualified buyer conversations per 90-day cycle, written into the agreement. If we miss the
              number, we keep working at no fee until we hit it. This page is the mechanic — read it before you talk to us.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row gap-3">
              <Link
                to="/get-customers/apply"
                className="inline-flex items-center justify-center gap-2 rounded-md bg-gold-gradient px-6 py-3 text-sm font-medium text-primary-foreground hover:opacity-90"
              >
                Check if we can guarantee your pipeline <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href={WHATSAPP_HREF}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-md border border-border/50 px-6 py-3 text-sm font-medium hover:border-primary/40"
              >
                Ask on WhatsApp first
              </a>
            </div>
            <p className="mt-4 text-xs text-muted-foreground">
              Five minutes, nine questions. You get a readiness score and the missing-asset list on screen — before any call.
            </p>
          </div>
        </section>

        {/* Who it's for */}
        <section className="px-4 md:px-6 py-14 md:py-18 border-b border-border/30">
          <div className="mx-auto max-w-5xl grid gap-8 md:grid-cols-2">
            <div className="rounded-2xl border border-primary/30 bg-card/40 p-6 md:p-8">
              <p className="text-[11px] uppercase tracking-[0.2em] text-primary">This is for you if</p>
              <ul className="mt-4 space-y-3 text-sm text-foreground/90">
                {[
                  "You have product, capacity and samples — and no pipeline at all.",
                  "Your demand comes from one agent or one expo a year, and you want your own.",
                  "You've been told to build a brand first, and you'd rather build a buyer list first.",
                ].map((t) => (
                  <li key={t} className="flex gap-3">
                    <Check className="mt-0.5 h-4 w-4 flex-shrink-0 text-primary" /> <span>{t}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-2xl border border-border/50 bg-background/40 p-6 md:p-8">
              <p className="text-[11px] uppercase tracking-[0.2em] text-muted-foreground">This is not for you if</p>
              <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
                {[
                  "You're already selling and want ads, attribution and retention — that's the Growth practice.",
                  "You can't ship a sample inside three weeks.",
                  "Your price is far above the market and you don't want to hear it said out loud.",
                ].map((t) => (
                  <li key={t} className="flex gap-3">
                    <X className="mt-0.5 h-4 w-4 flex-shrink-0 text-muted-foreground" /> <span>{t}</span>
                  </li>
                ))}
              </ul>
              <Link
                to="/solutions/growth-marketing-performance"
                className="mt-5 inline-flex items-center gap-1 text-xs font-medium text-primary hover:underline underline-offset-4"
              >
                Already selling? Go to Growth Marketing <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </section>

        {/* What counts */}
        <section className="px-4 md:px-6 py-14 md:py-20 bg-card/30 border-b border-border/30">
          <div className="mx-auto max-w-5xl">
            <div className="max-w-2xl">
              <p className="text-xs font-medium uppercase tracking-[0.25em] text-primary">The definition</p>
              <h2 className="mt-3 font-serif text-3xl md:text-4xl font-bold leading-tight">
                What counts as a qualified conversation
              </h2>
              <p className="mt-3 text-sm text-muted-foreground">
                All five have to be true. If one isn't, the lead doesn't count toward your minimum — and we don't get to
                argue about it later, because it's written down here first.
              </p>
            </div>
            <div className="mt-8 grid gap-6 md:grid-cols-2">
              <ol className="space-y-3">
                {QUALIFIES.map((t, i) => (
                  <li key={t} className="flex gap-3 rounded-lg border border-primary/25 bg-background/50 p-4 text-sm">
                    <span className="font-mono text-xs text-primary">{String(i + 1).padStart(2, "0")}</span>
                    <span className="text-foreground/90">{t}</span>
                  </li>
                ))}
              </ol>
              <div className="rounded-2xl border border-destructive/30 bg-background/40 p-6">
                <p className="text-[11px] uppercase tracking-[0.2em] text-muted-foreground">Never counts</p>
                <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
                  {DOES_NOT_QUALIFY.map((t) => (
                    <li key={t} className="flex gap-3">
                      <X className="mt-0.5 h-4 w-4 flex-shrink-0 text-destructive/80" /> <span>{t}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Promise / won't promise */}
        <section className="px-4 md:px-6 py-14 md:py-20 border-b border-border/30">
          <div className="mx-auto max-w-5xl">
            <p className="text-xs font-medium uppercase tracking-[0.25em] text-primary">The promise, both halves</p>
            <h2 className="mt-3 font-serif text-3xl md:text-4xl font-bold leading-tight">
              What we will promise — and what we never will.
            </h2>
            <div className="mt-8 grid gap-6 md:grid-cols-2">
              <div className="rounded-2xl border border-primary/30 bg-card/40 p-6 md:p-8">
                <div className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-primary">
                  <ShieldCheck className="h-4 w-4" /> We will promise
                </div>
                <ul className="mt-4 space-y-3 text-sm text-foreground/90">
                  {WE_PROMISE.map((t) => (
                    <li key={t} className="flex gap-3">
                      <Check className="mt-0.5 h-4 w-4 flex-shrink-0 text-primary" /> <span>{t}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="rounded-2xl border border-border/50 bg-background/40 p-6 md:p-8">
                <div className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
                  <AlertTriangle className="h-4 w-4" /> We will never promise
                </div>
                <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
                  {NEVER_PROMISE.map((t) => (
                    <li key={t} className="flex gap-3">
                      <X className="mt-0.5 h-4 w-4 flex-shrink-0" /> <span>{t}</span>
                    </li>
                  ))}
                </ul>
                <p className="mt-5 text-xs text-muted-foreground">
                  Results depend on category and price competitiveness. A factory priced 30% above market will get meetings
                  and no orders — we say that during the ICP call, not after taking a fee, and we reserve the right to
                  decline the engagement on that basis.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Make-good mechanic */}
        <section className="px-4 md:px-6 py-14 md:py-20 bg-card/30 border-b border-border/30">
          <div className="mx-auto max-w-5xl grid gap-10 md:grid-cols-2 items-start">
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.25em] text-primary">The make-good</p>
              <h2 className="mt-3 font-serif text-3xl md:text-4xl font-bold leading-tight">
                We don't write cheques. We keep working.
              </h2>
              <ul className="mt-6 space-y-4 text-sm text-foreground/90">
                {[
                  "Your minimum is set at signing, based on category, market and price point. It is never a single site-wide number, so we don't print one.",
                  "Both sides mark leads accepted or rejected in the shared ledger within five business days. Unmarked leads default to accepted.",
                  "Miss the minimum and we run additional cycle weeks at no fee until it's met — capped at a period stated in the contract, so the obligation is finite.",
                  "The input we control is effort, so the remedy is more effort. That's the honest version of a guarantee.",
                ].map((t) => (
                  <li key={t} className="flex gap-3">
                    <Check className="mt-0.5 h-4 w-4 flex-shrink-0 text-primary" /> <span>{t}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-2xl border border-primary/30 bg-background/50 p-6 md:p-8">
              <p className="text-[11px] uppercase tracking-[0.2em] text-primary">Your side of the deal</p>
              <p className="mt-3 text-sm text-muted-foreground">
                This is printed here, not in fine print, because it's the single biggest reason guarantees like this fail.
                If these slip, the minimum is suspended.
              </p>
              <ul className="mt-5 space-y-3 text-sm text-foreground/90">
                {YOUR_OBLIGATIONS.map((t) => (
                  <li key={t} className="flex gap-3">
                    <ListChecks className="mt-0.5 h-4 w-4 flex-shrink-0 text-primary" /> <span>{t}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Ledger sample */}
        <section className="px-4 md:px-6 py-14 md:py-20 border-b border-border/30">
          <div className="mx-auto max-w-5xl">
            <p className="text-xs font-medium uppercase tracking-[0.25em] text-primary">The lead ledger</p>
            <h2 className="mt-3 font-serif text-3xl md:text-4xl font-bold leading-tight">
              Every lead, marked by both sides. This is the actual product.
            </h2>
            <p className="mt-3 max-w-2xl text-sm text-muted-foreground">
              Outreach is a commodity. The ledger is what makes the guarantee enforceable and un-arguable. Sample rows,
              with names changed:
            </p>
            <div className="mt-7 overflow-x-auto rounded-2xl border border-border/50 bg-card/40">
              <table className="w-full min-w-[640px] text-sm">
                <thead className="text-[11px] uppercase tracking-[0.16em] text-muted-foreground">
                  <tr className="border-b border-border/40">
                    <th className="px-4 py-3 text-left font-normal">Company</th>
                    <th className="px-4 py-3 text-left font-normal">Market</th>
                    <th className="px-4 py-3 text-left font-normal">Contact role</th>
                    <th className="px-4 py-3 text-left font-normal">Status</th>
                    <th className="px-4 py-3 text-left font-normal">Next step / reason</th>
                  </tr>
                </thead>
                <tbody>
                  {LEDGER_SAMPLE.map((r) => (
                    <tr key={r.company} className="border-b border-border/20 last:border-0">
                      <td className="px-4 py-3 text-foreground/90">{r.company}</td>
                      <td className="px-4 py-3 text-muted-foreground">{r.market}</td>
                      <td className="px-4 py-3 text-muted-foreground">{r.title}</td>
                      <td className="px-4 py-3">
                        <span
                          className={`rounded-full border px-2.5 py-0.5 text-[11px] ${
                            r.status === "Accepted"
                              ? "border-primary/40 text-primary"
                              : "border-border/60 text-muted-foreground"
                          }`}
                        >
                          {r.status}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-muted-foreground">{r.next}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* Prerequisites */}
        <section className="px-4 md:px-6 py-14 md:py-20 bg-card/30 border-b border-border/30">
          <div className="mx-auto max-w-5xl">
            <p className="text-xs font-medium uppercase tracking-[0.25em] text-primary">Before the first send</p>
            <h2 className="mt-3 font-serif text-3xl md:text-4xl font-bold leading-tight">
              Four things have to exist. Not fourteen.
            </h2>
            <p className="mt-3 max-w-2xl text-sm text-muted-foreground">
              If you already have them, we start. If not, we install only the missing ones on a flat fee — no brand
              identity, no US entity, no full stack you don't need yet.
            </p>
            <div className="mt-8 grid gap-4 md:grid-cols-2">
              {[
                ["Photography buyers accept", "Non-negotiable. Outbound without it fails, and we won't run it."],
                ["A linesheet with real numbers", "MOQs, wholesale prices, lead times. It's what a buyer asks for on reply."],
                ["A sending domain and mailbox", "Tuned for deliverability before anything goes out."],
                ["Somewhere to send them", "A factory showcase page is enough. Full brand identity is not a prerequisite."],
              ].map(([h, s]) => (
                <div key={h} className="rounded-xl border border-border/50 bg-background/50 p-5">
                  <p className="font-medium text-foreground/95">{h}</p>
                  <p className="mt-1.5 text-sm text-muted-foreground">{s}</p>
                </div>
              ))}
            </div>
            <p className="mt-6 text-sm text-muted-foreground">
              Only two of those are ours to install if they're missing:{" "}
              <Link to="/scope/packaging-photography" className="text-primary underline underline-offset-4 hover:opacity-80">
                product &amp; packaging photography
              </Link>{" "}
              and a{" "}
              <Link to="/scope/wholesale-linesheet-faire" className="text-primary underline underline-offset-4 hover:opacity-80">
                wholesale linesheet
              </Link>
              . Both are priced flat, and neither requires a brand-identity package first.
            </p>
            <p className="mt-4 rounded-xl border border-primary/25 bg-background/50 p-5 text-sm text-muted-foreground">
              <span className="text-foreground/90 font-medium">
                A brand identity and a US entity are not prerequisites for conversations.
              </span>{" "}
              The entity only matters at PO stage — and our seller-of-record route exists precisely so it never blocks a
              first order.
            </p>
          </div>
        </section>

        {/* CTA */}
        <section className="px-4 md:px-6 py-16 md:py-24">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mx-auto max-w-3xl text-center"
          >
            <h2 className="font-serif text-3xl md:text-4xl font-bold leading-tight">
              Find out whether we'd take the risk on your pipeline.
            </h2>
            <p className="mt-4 text-sm md:text-base text-muted-foreground">
              Nine questions about your product, your markets and what you already have. You get the readiness score and
              the gap list on screen, and we get enough to write a real minimum.
            </p>
            <Link
              to="/get-customers/apply"
              className="mt-8 inline-flex items-center justify-center gap-2 rounded-md bg-gold-gradient px-7 py-3.5 text-sm font-medium text-primary-foreground hover:opacity-90"
            >
              Start the pipeline check <ArrowRight className="h-4 w-4" />
            </Link>
          </motion.div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
