import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ShieldCheck, Building2, Globe2, Sparkles } from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { useDocumentTitle } from "@/hooks/useDocumentTitle";

const About = () => {
  useDocumentTitle("About — Just In Time Tech Services");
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
            Just In Time is two companies and one consultative wizard that assembles the right atomic services
            &mdash; built so that the factory keeps its brand, its margin, and its enterprise value.
          </p>

          <motion.section initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="grid gap-5 sm:grid-cols-2 mb-12">
            <div className="rounded-xl border border-border/50 bg-card/50 p-6">
              <Building2 className="h-6 w-6 text-primary mb-3" />
              <h2 className="font-serif text-xl font-semibold mb-2">Just In Time Tech Services</h2>
              <p className="text-sm text-muted-foreground">Pakistan. The infrastructure company. We build, configure, administer, and ship the technical stack that gets your factory exporting.</p>
            </div>
            <div className="rounded-xl border border-border/50 bg-card/50 p-6">
              <Globe2 className="h-6 w-6 text-primary mb-3" />
              <h2 className="font-serif text-xl font-semibold mb-2">Just In Time Trading Company</h2>
              <p className="text-sm text-muted-foreground">USA. The trading and brand-licensing arm. Operator of the Dignitas&trade; trademark and the entity behind US-side compliance and listings (branded and generic).</p>
            </div>
          </motion.section>

          <section className="mb-12">
            <h2 className="font-serif text-2xl md:text-3xl font-bold mb-4 flex items-center gap-3">
              <ShieldCheck className="h-7 w-7 text-primary" /> Our 0% equity promise
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              Local incumbent e-commerce agencies routinely demand massive upfront fees while extorting a permanent equity stake in your brand.
              Just In Time operates on a strictly <span className="text-foreground font-medium">0% Equity policy</span>. We are an Infrastructure-as-a-Service
              provider. You pay a flat, transparent fee for our administrative and technical setup. You retain 100% of your factory's brand equity
              and enterprise value.
            </p>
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

          <section className="rounded-xl border border-primary/30 bg-primary/5 p-8 text-center">
            <h3 className="font-serif text-2xl font-bold mb-3">Talk to us</h3>
            <p className="text-sm text-muted-foreground mb-5">WhatsApp is fastest. We reply within a business day.</p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <a href="https://wa.me/923091617191" target="_blank" rel="noreferrer" className="rounded-md bg-gold-gradient px-6 py-3 text-sm font-medium text-primary-foreground">
                WhatsApp +92 309 161 7191
              </a>
              <Link to="/inquire" className="rounded-md border border-border/50 px-6 py-3 text-sm font-medium hover:border-primary/40">
                Start a written inquiry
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
