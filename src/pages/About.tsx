import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ShieldCheck, Building2, Globe2, Handshake, Sparkles } from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { OPERATIONAL_FLOOR } from "@/data/guarantees";
import { useDocumentTitle } from "@/hooks/useDocumentTitle";

const About = () => {
  useDocumentTitle("About Dignitas — Export infrastructure for Pakistani makers");
  return (
    <div className="dark min-h-screen bg-background text-foreground">
      <SiteHeader />
      <main className="pt-24 md:pt-28 pb-20">
        <div className="mx-auto max-w-3xl px-4 md:px-6">
          <p className="text-xs uppercase tracking-[0.18em] text-primary mb-3">About</p>
          <h1 className="font-serif text-4xl md:text-5xl font-bold mb-4">
            We engineer the e-commerce pipeline for Sialkot's manufacturers.
          </h1>
          <p className="text-lg text-muted-foreground mb-10">
            Dignitas is one firm with six practices &mdash; corporate, tax, customs, growth, brand, and systems &mdash;
            built so that the factory keeps its brand, its margin, and its enterprise value.
          </p>

          <motion.section initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="grid gap-5 sm:grid-cols-2 mb-12">
            <div className="rounded-xl border border-border/50 bg-card/50 p-6">
              <Building2 className="h-6 w-6 text-primary mb-3" />
              <h2 className="font-serif text-xl font-semibold mb-2">Built in Sialkot</h2>
              <p className="text-sm text-muted-foreground">Our engineering, design, and documentation teams sit in Pakistan. We build, configure, administer, and ship the stack that gets your factory exporting.</p>
            </div>
            <div className="rounded-xl border border-border/50 bg-card/50 p-6">
              <Globe2 className="h-6 w-6 text-primary mb-3" />
              <h2 className="font-serif text-xl font-semibold mb-2">Anchored in the US</h2>
              <p className="text-sm text-muted-foreground">Our US side carries the compliance, seller-of-record and listing work &mdash; branded or generic &mdash; so a first order never waits on your entity being ready.</p>
            </div>
          </motion.section>

          <section className="mb-12">
            <h2 className="font-serif text-2xl md:text-3xl font-bold mb-4 flex items-center gap-3">
              <ShieldCheck className="h-7 w-7 text-primary" /> 0% equity by default
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              Local incumbent agencies routinely demand massive upfront fees <em>and</em> a permanent equity stake. Our default
              is the opposite: <span className="text-foreground font-medium">a flat, transparent fee — and 0% of your brand</span>.
              You keep 100% of your factory's brand equity and enterprise value.
            </p>
            <p className="mt-3 text-muted-foreground leading-relaxed">
              For exporters who'd rather pay in revenue than in cash, we run a <Link to="/ventures" className="text-primary hover:underline">limited equity-aligned venture program</Link> —
              minority stake, written kill-switches, your call.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="font-serif text-2xl md:text-3xl font-bold mb-1 flex items-center gap-3">
              <Handshake className="h-7 w-7 text-primary" /> The operational floor
            </h2>
            <p className="text-sm text-muted-foreground mb-5">
              The things we do on every single setup. This is what separates us from a $200 Lahore shop — and the reason our
              accounts don't end up in suspension queues.
            </p>
            <div className="grid gap-3 sm:grid-cols-2">
              {OPERATIONAL_FLOOR.map((o) => (
                <div key={o.title} className="rounded-lg border border-border/50 bg-card/40 p-4">
                  <p className="text-sm font-semibold mb-1">{o.title}</p>
                  <p className="text-xs text-muted-foreground">{o.detail}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="mb-12">
            <h2 className="font-serif text-2xl md:text-3xl font-bold mb-4 flex items-center gap-3">
              <Sparkles className="h-7 w-7 text-primary" /> Dignitas &mdash; proof of pipeline
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              <Link to="/store" className="text-primary hover:underline">Dignitas</Link> is our showcase brand: a curated catalog of NFC-authenticated,
              EU-DPP-ready products that demonstrates exactly what the pipeline produces &mdash; from manufacturing to compliance to a tap-to-verify
              digital passport. When you engage us, your factory's products run on the same infrastructure.
            </p>
          </section>

          <p className="mb-10 text-xs text-muted-foreground/80 leading-relaxed">
            Dignitas&trade; is the firm you hire. Contracts and invoices are issued by Just In Time Trading Company LLC
            (Wyoming, USA) and Just In Time Tech Services (Sialkot, Pakistan).
          </p>

          <section className="rounded-xl border border-primary/30 bg-primary/5 p-8 text-center">
            <h3 className="font-serif text-2xl font-bold mb-3">Talk to us</h3>
            <p className="text-sm text-muted-foreground mb-5">WhatsApp is fastest. We reply within a business day.</p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <a href="https://wa.me/923091617191" target="_blank" rel="noreferrer" className="rounded-md bg-gold-gradient px-6 py-3 text-sm font-medium text-primary-foreground">
                Message on WhatsApp
              </a>
              <Link to="/contact" className="rounded-md border border-border/50 px-6 py-3 text-sm font-medium hover:border-primary/40">
                Send a written message
              </Link>
            </div>
          </section>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
};

export default About;
