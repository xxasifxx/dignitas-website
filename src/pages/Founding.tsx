import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, Check, Circle } from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { LiveRails } from "@/components/prospectus/LiveRails";

const PRECEDENT = [
  { y: "1984", t: "Sialkot Dry Port Trust", b: "Exporters paid for their own customs port." },
  { y: "2001", t: "Sialkot International Airport", b: "The Chamber built, owned and ran an airport." },
  { y: "2015", t: "AirSial", b: "Chamber members started an airline." },
  { y: "2026", t: "Dignitas", b: "Shared trust and product infrastructure, in formation." },
];

const EXISTS = [
  { t: "Product passport registry", b: "Every tagged product opens its own verified record.", to: "/store" },
  { t: "Event and photography bookings", b: "dignitas-events.com and photo-studio.online take bookings.", href: "https://dignitas-events.com" },
  { t: "Manufacturer applications", b: "Makers apply and get a brand page and passports.", to: "/manufacturers/apply" },
  { t: "Buyer-conversation offer", b: "A written standard for what counts as a qualified lead.", to: "/get-customers" },
  { t: "Published rules", b: "Trust standard, commitment and recourse, governance.", to: "/how-it-works" },
];

const PLANNED = [
  { t: "Shareholders", b: "Founding owners. Not yet formed. No shares are on offer." },
  { t: "Board", b: "Independent oversight of decisions and capital. Seats not filled." },
  { t: "Executive leadership", b: "People who originate and run work under written limits." },
  { t: "Institutional capital", b: "Equity, development money and trade finance, each approved separately." },
  { t: "December 2026 programme", b: "First round of work areas. Subject to authorization and resources." },
];

export default function Founding() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Helmet>
        <title>Founding Dignitas, 2026 — Sialkot</title>
        <meta name="description" content="Dignitas is being founded in Sialkot in 2026. What already runs, what is still planned, and how to take part." />
        <meta property="og:title" content="Founding Dignitas, 2026" />
        <meta property="og:description" content="What already runs, what is still planned, and how to take part." />
        <link rel="canonical" href="https://dignitas.pk/founding" />
      </Helmet>
      <SiteHeader />
      <main>
        <section className="section-x pb-16 pt-32 md:pt-40">
          <div className="mx-auto max-w-6xl">
            <p className="eyebrow">Sialkot · 2026 · In formation</p>
            <h1 className="type-display mt-5 max-w-4xl">Dignitas is being founded. <span className="text-gold-gradient">Here is where it stands.</span></h1>
            <p className="type-lead mt-6 max-w-2xl">Some of it already runs. The rest is planned and written down. This page keeps the two apart.</p>
          </div>
        </section>

        <section className="section-x border-t border-border py-16">
          <ol className="mx-auto grid max-w-6xl gap-8 md:grid-cols-4">
            {PRECEDENT.map((p, i) => (
              <motion.li key={p.y} initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.12 }}
                className={`border-t pt-5 ${i === 3 ? "border-primary" : "border-border"}`}>
                <p className={`font-serif text-4xl ${i === 3 ? "text-primary" : ""}`}>{p.y}</p>
                <p className="mt-2 font-medium">{p.t}</p>
                <p className="mt-1 text-sm text-muted-foreground">{p.b}</p>
              </motion.li>
            ))}
          </ol>
          <p className="mx-auto mt-8 max-w-6xl text-sm text-muted-foreground">Sialkot's businesses have built missing infrastructure together before. <Link to="/prospectus/sialkot" className="text-primary underline-offset-4 hover:underline">Read the precedent</Link>.</p>
        </section>

        <section className="section-x border-t border-border py-16">
          <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-2">
            <div>
              <p className="type-micro text-primary">Running today</p>
              <ul className="mt-6 space-y-5">
                {EXISTS.map((e) => {
                  const inner = (<><Check className="mt-1 h-4 w-4 shrink-0 text-primary" /><span><span className="font-medium">{e.t}</span><span className="block text-sm text-muted-foreground">{e.b}</span></span>{e.href ? <ArrowUpRight className="ml-auto h-4 w-4 shrink-0" /> : <ArrowRight className="ml-auto h-4 w-4 shrink-0" />}</>);
                  return <li key={e.t}>{e.href
                    ? <a href={e.href} target="_blank" rel="noreferrer" className="flex gap-3 rounded-xl p-2 hover:bg-card">{inner}</a>
                    : <Link to={e.to!} className="flex gap-3 rounded-xl p-2 hover:bg-card">{inner}</Link>}</li>;
                })}
              </ul>
            </div>
            <div>
              <p className="type-micro">Planned, not yet formed</p>
              <ul className="mt-6 space-y-5">
                {PLANNED.map((p) => (
                  <li key={p.t} className="flex gap-3 p-2"><Circle className="mt-1 h-4 w-4 shrink-0 text-muted-foreground" /><span><span className="font-medium">{p.t}</span><span className="block text-sm text-muted-foreground">{p.b}</span></span></li>
                ))}
              </ul>
              <div className="mt-6 flex flex-wrap gap-2 text-sm">
                <Link to="/prospectus/founding" className="btn-quiet">Founding proposition</Link>
                <Link to="/prospectus/programme" className="btn-quiet">The 2026 programme</Link>
                <Link to="/prospectus/leadership" className="btn-quiet">Leadership</Link>
              </div>
            </div>
          </div>
        </section>

        <LiveRails rails={["passport", "events", "clearing"]} />

        <section className="section-x border-t border-border py-20 text-center">
          <h2 className="type-h2 mx-auto max-w-2xl">Founding roles are open to operators, makers and capital.</h2>
          <p className="mx-auto mt-4 max-w-xl text-sm text-muted-foreground">Register interest to be contacted when terms exist. This is not an offer of shares or an invitation to invest.</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link to="/prospectus/prosperity#register" className="btn-primary">Register interest <ArrowRight className="h-4 w-4" /></Link>
            <Link to="/prospectus" className="btn-quiet">Read the prospectus</Link>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
