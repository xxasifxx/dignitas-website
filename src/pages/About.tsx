import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import sialkotImg from "@/assets/sialkot-skyline.jpg";

const ROLES = [
  { number: "01", title: "Consortium steward", text: "Shared standards, identity, governance and strategic direction across the network." },
  { number: "02", title: "Infrastructure operator", text: "Reusable commercial, export, media, technology, logistics and data capability." },
  { number: "03", title: "Trusted transaction layer", text: "Structured intent, verified parties, recorded commitments, execution evidence and recourse." },
  { number: "04", title: "Venture platform", text: "A way to launch complete category businesses without rebuilding institutional machinery." },
];

export default function About() {
  return (
    <div className="dark min-h-screen bg-background text-foreground">
      <Helmet>
        <title>About Dignitas — A Pakistani commercial institution</title>
        <meta name="description" content="Dignitas is a Pakistani consortium, shared infrastructure operator, trusted transaction layer and venture platform." />
        <link rel="canonical" href="https://dignitas.pk/about" />
        <meta property="og:title" content="About Dignitas — A Pakistani commercial institution" />
        <meta property="og:description" content="A shared system for turning demand into trusted commitments and Pakistani capability into global trade." />
      </Helmet>
      <SiteHeader />
      <main className="pt-16 md:pt-20">
        <section className="grid min-h-[650px] lg:grid-cols-2">
          <div className="section-x flex items-end border-b border-border py-16 lg:border-b-0 lg:border-r lg:py-24">
            <div className="mx-auto w-full max-w-xl lg:mr-12">
              <p className="eyebrow">About Dignitas</p>
              <h1 className="type-display mt-5">A Pakistani institution for trusted commercial exchange.</h1>
              <p className="type-lead mt-6">Dignitas organizes demand, capability and execution so people can make commitments without relying on blind trust.</p>
              <Link to="/network" className="btn-primary mt-9">See the network <ArrowRight className="h-4 w-4" /></Link>
            </div>
          </div>
          <div className="relative min-h-[420px]"><img src={sialkotImg} alt="Sialkot, Pakistan" className="absolute inset-0 h-full w-full object-cover" /><div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent" /><p className="absolute bottom-7 left-7 type-micro text-foreground">Sialkot · Pakistan</p></div>
        </section>

        <section className="section-x section-y border-t border-border">
          <div className="mx-auto max-w-6xl">
            <div className="grid gap-8 md:grid-cols-[0.7fr_1.3fr]"><p className="eyebrow">One system, four roles</p><h2 className="type-h2">Dignitas works above and beneath the markets it helps create.</h2></div>
            <div className="mt-12 ml-auto max-w-4xl">
              {ROLES.map((role) => <article key={role.number} className="grid grid-cols-[4.5rem_1fr] gap-4 border-t border-border py-8 last:border-b"><span className="ledger-number">{role.number}</span><div><h3 className="type-h3">{role.title}</h3><p className="mt-2 max-w-xl text-sm text-muted-foreground">{role.text}</p></div></article>)}
            </div>
          </div>
        </section>

        <section className="section-x section-y border-y border-border bg-card">
          <div className="mx-auto max-w-6xl grid gap-10 md:grid-cols-2">
            <div><p className="eyebrow">What stays local</p><h2 className="type-h2 mt-4">Category knowledge, relationships and operations.</h2><p className="type-lead mt-5">Each vertical has its own audience, language, workflow, economics and team. Photography is not governed like surgical instruments. Events do not transact like logistics.</p></div>
            <div><p className="eyebrow">What becomes shared</p><h2 className="type-h2 mt-4">Trust, evidence and commercial infrastructure.</h2><p className="type-lead mt-5">Identity, verification, commitments, attribution, export capability and earned reputation can strengthen every market without flattening their differences.</p></div>
          </div>
        </section>

        <section className="section-x py-16 md:py-20"><div className="mx-auto max-w-6xl flex flex-col gap-7 md:flex-row md:items-end md:justify-between"><div><p className="eyebrow">The legal role matters</p><h2 className="type-h2 mt-4 max-w-2xl">We state who is responsible in every transaction.</h2><p className="mt-4 max-w-2xl text-sm text-muted-foreground">Dignitas may act as infrastructure provider, contractor, agent, marketplace or seller of record. The applicable entity, obligations and recourse are stated before commitment.</p></div><Link to="/how-it-works" className="btn-quiet shrink-0">How it works <ArrowRight className="h-4 w-4" /></Link></div></section>
      </main>
      <SiteFooter />
    </div>
  );
}