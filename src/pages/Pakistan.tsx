import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import sialkotImg from "@/assets/sialkot-skyline.jpg";
import craftsmanImg from "@/assets/craftsman-hands.jpg";
import expoImg from "@/assets/expo-booth.jpg";

const MOVES = [
  { number: "01", title: "Make capability legible", text: "Products, facilities, specialists and standards become clear enough for an unfamiliar buyer to evaluate." },
  { number: "02", title: "Make trust portable", text: "Verification and completed-work evidence travel across events, products, sites and markets." },
  { number: "03", title: "Make demand actionable", text: "Searches, scans and meetings become structured intent with a clear path to commitment." },
  { number: "04", title: "Keep value in the network", text: "Shared infrastructure lowers the cost of launching each market and strengthens the next Pakistani operator." },
];

export default function Pakistan() {
  return (
    <div className="dark min-h-screen bg-background text-foreground">
      <Helmet>
        <title>Pakistan — The productive base of Dignitas</title>
        <meta name="description" content="Dignitas makes Pakistani productive capacity discoverable, verifiable, purchasable and exportable." />
        <link rel="canonical" href="https://dignitas.pk/pakistan" />
        <meta property="og:title" content="Pakistan — The productive base of Dignitas" />
        <meta property="og:description" content="A trusted route from Pakistani capability to domestic and global demand." />
      </Helmet>
      <SiteHeader />
      <main className="pt-16 md:pt-20">
        <section className="section-x relative flex min-h-[720px] items-end overflow-hidden py-16 md:py-24">
          <img src={sialkotImg} alt="Sialkot, Pakistan" className="absolute inset-0 h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/45 to-background/10" />
          <div className="relative mx-auto w-full max-w-6xl"><p className="eyebrow">Pakistan is the productive base</p><h1 className="type-display mt-5 max-w-4xl">Capability exists here. Dignitas builds the route to demand.</h1><p className="type-lead mt-6 max-w-2xl text-foreground/85">Pakistan already has the makers, specialists, facilities and ambition. The missing layer is commercial trust that can travel.</p><Link to="/provide" className="btn-primary mt-9">Bring your capability <ArrowRight className="h-4 w-4" /></Link></div>
        </section>

        <section className="section-x section-y"><div className="mx-auto max-w-6xl grid gap-12 lg:grid-cols-[0.75fr_1.25fr]"><div><p className="eyebrow">The work</p><h2 className="type-h2 mt-4">Build proof once. Let it compound.</h2></div><div>{MOVES.map((move) => <article key={move.number} className="grid grid-cols-[4.5rem_1fr] gap-4 border-t border-border py-8 last:border-b"><span className="ledger-number">{move.number}</span><div><h3 className="type-h3">{move.title}</h3><p className="mt-2 text-sm text-muted-foreground">{move.text}</p></div></article>)}</div></div></section>

        <section className="border-y border-border bg-card"><div className="grid lg:grid-cols-2"><div className="relative min-h-[440px]"><img src={craftsmanImg} alt="Pakistani craft and production" className="absolute inset-0 h-full w-full object-cover" /></div><div className="section-x flex items-center py-16 lg:py-20"><div className="max-w-xl lg:pl-10"><p className="eyebrow">Domestic strength</p><h2 className="type-h2 mt-4">Fast local cycles build the operating base.</h2><p className="type-lead mt-5">Photography, events, staging and future service markets create dense local exchange. Deposits, delivery and repeat work build the relationships and operating discipline the larger network needs.</p><Link to="/network" className="link-quiet mt-7">See the network model <ArrowRight className="h-4 w-4" /></Link></div></div></div></section>

        <section className="border-b border-border"><div className="grid lg:grid-cols-2"><div className="section-x flex items-center py-16 lg:order-1 lg:py-20"><div className="max-w-xl lg:ml-auto lg:pr-10"><p className="eyebrow">Global proof</p><h2 className="type-h2 mt-4">Products and events make capability tangible.</h2><p className="type-lead mt-5">A delivered product, passport scan or exhibition meeting should not disappear. It should connect to the maker, evidence, market requirements and a clear next transaction.</p><Link to="/export" className="link-quiet mt-7">Explore the export graph <ArrowRight className="h-4 w-4" /></Link></div></div><div className="relative min-h-[440px] lg:order-2"><img src={expoImg} alt="Pakistani products presented at an international exhibition" className="absolute inset-0 h-full w-full object-cover" /></div></div></section>

        <section className="section-x py-16 md:py-20"><div className="mx-auto max-w-6xl flex flex-col gap-8 md:flex-row md:items-end md:justify-between"><div><p className="eyebrow">Build from Pakistan</p><h2 className="type-h2 mt-4 max-w-2xl">A larger commercial surface, without a fixed ceiling.</h2></div><Link to="/build-with-dignitas" className="btn-primary shrink-0">Build with Dignitas <ArrowRight className="h-4 w-4" /></Link></div></section>
      </main>
      <SiteFooter />
    </div>
  );
}