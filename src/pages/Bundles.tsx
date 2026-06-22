import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, Compass } from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { BundleCard } from "@/components/BundleCard";
import { BUNDLES, type BundleRail } from "@/data/catalog";
import { useDocumentTitle } from "@/hooks/useDocumentTitle";

const RAILS: { id: BundleRail; label: string; intro: string }[] = [
  {
    id: "foundation",
    label: "Foundation",
    intro: "Look legitimate to international buyers. These bundles close the 90-second gap between business-card exchange and the buyer's quiet Google search — before the price conversation ever starts.",
  },
  {
    id: "sovereign",
    label: "Sovereign — own your US brand",
    intro: "The proper way to enter the US, done once. A clean LLC and EIN in your name, a digital silo so the device fingerprint matches the address, banking and telecom that won't get frozen, and the storefront layer on top. 0% equity, every login transferred to you.",
  },
  {
    id: "fast-track",
    label: "Fast-Track & Growth",
    intro: "When speed-to-revenue or growth velocity matters more than building from scratch. Ship under our Dignitas™ trademark while your own brand catches up, or turn on the content, ads, and Amazon engines that move listings into rankings.",
  },
];

const Bundles = () => {
  useDocumentTitle("Strategy Bundles — Just In Time Tech Services");
  return (
    <div className="dark min-h-screen bg-background text-foreground">
      <SiteHeader />
      <main className="pt-24 md:pt-28 pb-20">
        <section className="mx-auto max-w-5xl px-4 md:px-6 text-center">
          <p className="mb-3 text-xs font-medium uppercase tracking-[0.25em] text-primary">Flat-rate landing bundles</p>
          <h1 className="font-serif text-4xl md:text-5xl font-bold mb-4">Three rails. Twelve flat-rate ways in.</h1>
          <p className="mx-auto max-w-2xl text-muted-foreground">
            Each bundle is a complete, flat-priced scope built from our atomic service catalog. Pick the one that matches your situation — or
            use the wizard to assemble a custom stack.
          </p>
          <Link
            to="/find-your-fit"
            className="mt-2 inline-flex items-center gap-2 rounded-md border border-primary/40 bg-primary/5 px-5 py-2.5 text-sm text-primary hover:bg-primary/10"
          >
            <Compass className="h-4 w-4" /> Not sure? Take the 4-step wizard
          </Link>
        </section>

        {RAILS.map((rail) => {
          const bundles = BUNDLES.filter((b) => b.rail === rail.id);
          if (bundles.length === 0) return null;
          return (
            <section key={rail.id} id={rail.id} className="mx-auto max-w-6xl px-4 md:px-6 mt-16 scroll-mt-24">
              <div className="mb-6 border-l-2 border-primary pl-5 max-w-3xl">
                <h2 className="font-serif text-2xl md:text-3xl font-bold">{rail.label}</h2>
                <p className="text-sm text-muted-foreground mt-2 leading-relaxed">{rail.intro}</p>
              </div>
              <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {bundles.map((b, i) => (
                  <motion.div
                    key={b.slug}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: i * 0.06 }}
                  >
                    <BundleCard bundle={b} />
                  </motion.div>
                ))}
              </div>
            </section>
          );
        })}

        <section className="mx-auto max-w-6xl px-4 md:px-6 mt-16">
          <h2 className="font-serif text-2xl md:text-3xl font-bold mb-6 text-center">What's included</h2>
          <div className="overflow-x-auto rounded-xl border border-border/40">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border/40 bg-secondary/20">
                  <th className="text-left p-4 font-medium text-muted-foreground">Bundle</th>
                  <th className="text-left p-4 font-medium text-muted-foreground">Rail</th>
                  <th className="text-left p-4 font-medium text-muted-foreground">Best for</th>
                  <th className="text-right p-4 font-medium text-muted-foreground whitespace-nowrap">Investment</th>
                </tr>
              </thead>
              <tbody>
                {BUNDLES.map((b) => (
                  <tr key={b.slug} className="border-b border-border/20 hover:bg-secondary/20 transition-colors">
                    <td className="p-4">
                      <Link to={`/bundles/${b.slug}`} className="font-medium hover:text-primary">{b.name}</Link>
                    </td>
                    <td className="p-4 text-muted-foreground capitalize">{b.rail.replace("-", " ")}</td>
                    <td className="p-4 text-muted-foreground">{b.tagline}</td>
                    <td className="p-4 text-right font-semibold text-primary whitespace-nowrap">${b.investment.toLocaleString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="mx-auto max-w-3xl px-4 md:px-6 mt-16 text-center">
          <Link
            to="/inquire"
            className="inline-flex items-center gap-2 rounded-md bg-gold-gradient px-6 py-3 text-sm font-medium text-primary-foreground hover:opacity-90"
          >
            Start an inquiry <ArrowRight className="h-4 w-4" />
          </Link>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
};

export default Bundles;
