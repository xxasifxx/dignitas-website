import { Helmet } from "react-helmet-async";
import { Link, useLocation } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { COMMITMENT_STEPS, INFRASTRUCTURE, NETWORK_ENTRANCES, NETWORK_WINDOWS } from "@/data/network";

type PageConfig = {
  eyebrow: string;
  title: string;
  intro: string;
  sectionTitle: string;
  items: Array<{ title: string; description: string }>;
  cta: string;
  href: string;
};

const PAGES: Record<string, PageConfig> = {
  "/how-it-works": {
    eyebrow: "How Dignitas works",
    title: "Intent becomes a commitment people can act on.",
    intro: "Dignitas structures the requirement, verifies the parties, records the terms and gives failure a defined route to resolution.",
    sectionTitle: "The shared transaction standard",
    items: COMMITMENT_STEPS.map(({ title, description }) => ({ title, description })),
    cta: "Bring us a requirement",
    href: "/find",
  },
  "/network": {
    eyebrow: "The Dignitas network",
    title: "Many market-facing businesses. One trusted commercial system.",
    intro: "Each vertical owns its audience, workflow and economics. Dignitas supplies the standards, infrastructure and transaction record that make the network stronger together.",
    sectionTitle: "The first network windows",
    items: NETWORK_WINDOWS.map(({ title, description }) => ({ title, description })),
    cta: "Build a vertical with us",
    href: "/build-with-dignitas",
  },
  "/find": {
    eyebrow: "For buyers and clients",
    title: "Tell us what must be found, made or delivered.",
    intro: "We turn a high-intent requirement into a comparable brief, identify eligible supply and make responsibility clear before commitment.",
    sectionTitle: "What we structure",
    items: [
      { title: "The requirement", description: "Outcome, specification, quantity, timing, location and budget." },
      { title: "The eligible supply", description: "Capability, authority, capacity, evidence and conflicts." },
      { title: "The commitment", description: "Terms, milestones, acceptance and what happens if delivery fails." },
    ],
    cta: "Start with Dignitas",
    href: "/contact?intent=find",
  },
  "/provide": {
    eyebrow: "For makers and providers",
    title: "Turn capability into demand buyers can trust.",
    intro: "Publish what you can deliver, prove it once and receive opportunities that fit your capacity, location and standards.",
    sectionTitle: "What travels with you",
    items: [
      { title: "Verified capability", description: "Credentials, facilities, samples, production evidence and market readiness." },
      { title: "Relevant demand", description: "Structured requests routed by fit instead of indiscriminate lead volume." },
      { title: "Earned reputation", description: "Evidence from completed work that strengthens the next transaction." },
    ],
    cta: "Join the provider network",
    href: "/manufacturers/apply",
  },
  "/operate": {
    eyebrow: "For operators and partners",
    title: "Run the work that makes trusted exchange possible.",
    intro: "Dignitas works with specialists who can verify, move, document, finance, host and resolve real commercial activity.",
    sectionTitle: "Where operators fit",
    items: [
      { title: "Verification", description: "Identity, inspection, accreditation and product evidence." },
      { title: "Execution", description: "Facilities, production, logistics, customs, finance and events." },
      { title: "Exceptions", description: "Local response, replacement, make-good, escalation and resolution." },
    ],
    cta: "Discuss an operating role",
    href: "/contact?intent=operate",
  },
  "/build-with-dignitas": {
    eyebrow: "For category founders and institutions",
    title: "Build the next trusted market on shared infrastructure.",
    intro: "A Dignitas vertical can own its domain, audience, advertising and economics without rebuilding identity, verification, attribution and operating controls.",
    sectionTitle: "What a vertical inherits",
    items: [
      { title: "Commercial rails", description: "Requests, matching, commitments, evidence, recourse and reputation." },
      { title: "Export backbone", description: "Corporate, tax, trade, media, buyer acquisition, commerce and fulfillment capability." },
      { title: "Network leverage", description: "Shared learning, attribution, proof, operators and relevant cross-market demand." },
    ],
    cta: "Propose a vertical",
    href: "/ventures",
  },
  "/infrastructure": {
    eyebrow: "Shared export infrastructure",
    title: "The operating backbone beneath every Dignitas market.",
    intro: "A new vertical inherits a credible route from Pakistani capability to domestic or global demand.",
    sectionTitle: "Six connected capabilities",
    items: INFRASTRUCTURE.map(({ title, description }) => ({ title, description })),
    cta: "Explore the infrastructure",
    href: "/solutions",
  },
  "/export": {
    eyebrow: "Pakistani capability, made legible",
    title: "Every global impression should lead back to verified capability.",
    intro: "Products, passports, exhibitions and overseas listings connect buyers to the maker, evidence, market requirements and a clear next commitment.",
    sectionTitle: "The export graph",
    items: [
      { title: "Maker", description: "Identity, facilities, capability, capacity and operating history." },
      { title: "Product", description: "Origin, materials, compliance, passport and unit-level evidence." },
      { title: "Opportunity", description: "The scan, meeting or inquiry becomes attributable commercial intent." },
    ],
    cta: "See product proof",
    href: "/store",
  },
  "/how-it-works/trust-standard": {
    eyebrow: "Dignitas trust standard",
    title: "Trust must be evidenced, not advertised.",
    intro: "The standard separates identity, authority, capability and delivery evidence so one weak claim cannot stand in for proof.",
    sectionTitle: "Four checks before trust travels",
    items: [
      { title: "Identity", description: "The person and organization are known, contactable and attached to a real operating location." },
      { title: "Authority", description: "The person making the commitment has the right to bind the organization or asset." },
      { title: "Capability", description: "Credentials, facilities, samples, capacity and market requirements are checked for the specific job." },
      { title: "Performance", description: "Acceptance, exceptions and completed-work evidence become the basis of reputation." },
    ],
    cta: "Bring us a requirement",
    href: "/find",
  },
  "/how-it-works/commitment-and-recourse": {
    eyebrow: "Commitment and recourse",
    title: "Before work starts, failure needs an owner.",
    intro: "A Dignitas commitment records the parties, scope, money, milestones, acceptance test and remedy appropriate to the transaction.",
    sectionTitle: "What a commitment must answer",
    items: [
      { title: "Who is responsible?", description: "The contracting parties, operator and Dignitas legal role are named." },
      { title: "What has been promised?", description: "Scope, timing, price, dependencies and acceptance criteria are recorded." },
      { title: "When does it bind?", description: "The signature, deposit, booking, order or other commitment event is explicit." },
      { title: "What happens if it fails?", description: "Cancellation, replacement, make-good, refund and escalation rules are known in advance." },
    ],
    cta: "See how Dignitas works",
    href: "/how-it-works",
  },
  "/how-it-works/shared-infrastructure": {
    eyebrow: "Shared infrastructure",
    title: "Every vertical inherits a route from capability to demand.",
    intro: "Common commercial systems support distinct market experiences without forcing every category to rebuild the same machinery.",
    sectionTitle: "The inherited backbone",
    items: INFRASTRUCTURE.map(({ title, description }) => ({ title, description })),
    cta: "Explore all six capabilities",
    href: "/infrastructure",
  },
  "/how-it-works/network-governance": {
    eyebrow: "Network governance",
    title: "Shared trust requires explicit rights and boundaries.",
    intro: "Every member relationship states ownership, authority, data access, quality obligations, economics and exit terms.",
    sectionTitle: "What governance controls",
    items: [
      { title: "Relationship", description: "Owned vertical, joint venture, member, licensed operator, provider or specialist partner." },
      { title: "Rights", description: "Brand use, data access, customer ownership, territory and reputation portability." },
      { title: "Obligations", description: "Quality, response times, verification, shared services, reporting and audit." },
      { title: "Economics and exit", description: "Fees, advertising participation, conflict rules, termination and continuity for open commitments." },
    ],
    cta: "Build with Dignitas",
    href: "/build-with-dignitas",
  },
};

export default function NetworkPage() {
  const { pathname } = useLocation();
  const page = PAGES[pathname] ?? PAGES["/network"];
  const canonical = `https://dignitas.pk${pathname}`;

  return (
    <div className="dark min-h-screen bg-background text-foreground">
      <Helmet>
        <title>{page.title} — Dignitas</title>
        <meta name="description" content={page.intro} />
        <link rel="canonical" href={canonical} />
        <meta property="og:title" content={`${page.title} — Dignitas`} />
        <meta property="og:description" content={page.intro} />
        <meta property="og:url" content={canonical} />
      </Helmet>
      <SiteHeader />
      <main className="pt-24 md:pt-28">
        <section className="section-x border-b border-border py-16 md:py-24">
          <div className="mx-auto max-w-6xl grid gap-10 lg:grid-cols-[0.72fr_1.28fr]">
            <p className="eyebrow">{page.eyebrow}</p>
            <div>
              <h1 className="type-display max-w-4xl">{page.title}</h1>
              <p className="type-lead mt-6 max-w-2xl">{page.intro}</p>
              <Link to={page.href} className="btn-primary mt-9">{page.cta}<ArrowRight className="h-4 w-4" /></Link>
            </div>
          </div>
        </section>

        <section className="section-x section-y">
          <div className="mx-auto max-w-6xl">
            <div className="grid gap-8 border-b border-border pb-8 md:grid-cols-[0.72fr_1.28fr]">
              <p className="eyebrow">The system</p>
              <h2 className="type-h2">{page.sectionTitle}</h2>
            </div>
            <div className="ml-auto max-w-4xl">
              {page.items.map((item, index) => (
                <article key={item.title} className="grid gap-4 border-b border-border py-8 sm:grid-cols-[5rem_1fr] md:py-10">
                  <span className="ledger-number">{String(index + 1).padStart(2, "0")}</span>
                  <div>
                    <h3 className="type-h3">{item.title}</h3>
                    <p className="mt-2 max-w-xl text-sm text-muted-foreground md:text-base">{item.description}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {pathname === "/network" && (
          <section className="section-x border-t border-border py-16">
            <div className="mx-auto max-w-6xl">
              <p className="eyebrow">Enter the network</p>
              <div className="mt-8 grid hairline-grid md:grid-cols-2">
                {NETWORK_ENTRANCES.map((entrance) => (
                  <Link key={entrance.key} to={entrance.href} className="hairline-cell group p-7 md:p-9">
                    <span className="ledger-number">{entrance.number}</span>
                    <h3 className="type-h3 mt-6 group-hover:text-primary">{entrance.title}</h3>
                    <p className="mt-2 max-w-sm text-sm text-muted-foreground">{entrance.description}</p>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        )}
      </main>
      <SiteFooter />
    </div>
  );
}