import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { BundleCard } from "@/components/BundleCard";
import { BUNDLES } from "@/data/catalog";
import { useDocumentTitle } from "@/hooks/useDocumentTitle";

const Bundles = () => {
  useDocumentTitle("Strategy Bundles — Just In Time Tech Services");
  return (
    <div className="dark min-h-screen bg-background text-foreground">
      <SiteHeader />
      <main className="pt-24 md:pt-28 pb-20">
        <section className="mx-auto max-w-5xl px-4 md:px-6 text-center">
          <p className="mb-3 text-xs font-medium uppercase tracking-[0.25em] text-primary">Core Strategy Bundles</p>
          <h1 className="font-serif text-4xl md:text-5xl font-bold mb-4">Pick a starting point.</h1>
          <p className="mx-auto max-w-2xl text-muted-foreground">
            Four packaged routes from local credibility to a full omnichannel US launch. Flat investments. 0% equity.
          </p>
        </section>

        <section className="mx-auto max-w-6xl px-4 md:px-6 mt-12">
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {BUNDLES.map((b, i) => (
              <motion.div
                key={b.slug}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
              >
                <BundleCard bundle={b} />
              </motion.div>
            ))}
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-4 md:px-6 mt-16">
          <h2 className="font-serif text-2xl md:text-3xl font-bold mb-6 text-center">What's included</h2>
          <div className="overflow-x-auto rounded-xl border border-border/40">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border/40 bg-secondary/20">
                  <th className="text-left p-4 font-medium text-muted-foreground">Bundle</th>
                  <th className="text-left p-4 font-medium text-muted-foreground">Pathway</th>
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
                    <td className="p-4 text-muted-foreground capitalize">{b.pathway}</td>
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
