import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, Compass, MessageCircle, Table2 } from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { BundleCard } from "@/components/BundleCard";
import { BUNDLES, type BundleRail } from "@/data/catalog";
import { useDocumentTitle } from "@/hooks/useDocumentTitle";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";

const RAILS: { id: BundleRail; label: string; short: string; intro: string }[] = [
  {
    id: "foundation",
    label: "Foundation",
    short: "Look legitimate to international buyers — before the price conversation starts.",
    intro: "Close the 90-second gap between business-card exchange and the buyer's quiet Google search.",
  },
  {
    id: "sovereign",
    label: "Sovereign",
    short: "Own your US brand outright. 0% equity, every login transferred to you.",
    intro: "The proper way to enter the US, done once — clean LLC, digital silo, banking, storefront.",
  },
  {
    id: "fast-track",
    label: "Fast-Track & Growth",
    short: "When speed-to-revenue matters more than building from scratch.",
    intro: "Ship under our Dignitas™ trademark, or turn on the content, ads, and Amazon engines.",
  },
];

const Bundles = () => {
  useDocumentTitle("Strategy Bundles — Just In Time Tech Services");
  return (
    <div className="dark min-h-screen bg-background text-foreground">
      <SiteHeader />
      <main className="pt-24 md:pt-28 pb-20">
        {/* HERO — decision prompt */}
        <section className="mx-auto max-w-3xl px-4 md:px-6 text-center">
          <p className="mb-3 text-xs font-medium uppercase tracking-[0.25em] text-primary">Flat-rate landing bundles</p>
          <h1 className="font-serif text-4xl md:text-5xl font-bold mb-4">Three rails. Twelve flat-rate ways in.</h1>
          <p className="mx-auto max-w-xl text-muted-foreground">
            Most people get a better answer from the wizard than from scrolling. It's 4 questions.
          </p>
          <div className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link
              to="/find-your-fit"
              className="inline-flex items-center gap-2 rounded-md bg-gold-gradient px-6 py-3 text-sm font-medium text-primary-foreground hover:opacity-90"
            >
              <Compass className="h-4 w-4" /> Find my bundle in 4 questions
            </Link>
            <a
              href="#rails"
              className="text-sm text-muted-foreground hover:text-foreground underline-offset-4 hover:underline"
            >
              Or browse all 12 below
            </a>
          </div>
          <div id="rails" className="mt-8 flex flex-wrap items-center justify-center gap-2">
            {RAILS.map((r) => (
              <a
                key={r.id}
                href={`#${r.id}`}
                className="rounded-full border border-border/50 bg-card/40 px-3.5 py-1.5 text-xs text-muted-foreground hover:border-primary/40 hover:text-primary"
              >
                {r.label}
              </a>
            ))}
          </div>
        </section>

        {RAILS.map((rail) => {
          const bundles = BUNDLES.filter((b) => b.rail === rail.id);
          if (bundles.length === 0) return null;
          const featured = bundles.find((b) => b.featured) ?? bundles[0];
          const rest = bundles.filter((b) => b.slug !== featured.slug);
          return (
            <section key={rail.id} id={rail.id} className="mx-auto max-w-6xl px-4 md:px-6 mt-16 scroll-mt-24">
              <div className="mb-6 border-l-2 border-primary pl-5 max-w-3xl">
                <h2 className="font-serif text-2xl md:text-3xl font-bold">{rail.label}</h2>
                <p className="text-sm text-muted-foreground mt-2 leading-relaxed">{rail.short}</p>
              </div>
              <div className="grid gap-5 lg:grid-cols-5">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4 }}
                  className="lg:col-span-3"
                >
                  <BundleCard bundle={featured} variant="featured" />
                </motion.div>
                <div className="lg:col-span-2 flex flex-col gap-3">
                  <p className="text-[11px] uppercase tracking-wider text-muted-foreground px-1">
                    Also in this rail
                  </p>
                  {rest.map((b, i) => (
                    <motion.div
                      key={b.slug}
                      initial={{ opacity: 0, y: 12 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.3, delay: 0.08 + i * 0.05 }}
                    >
                      <BundleCard bundle={b} variant="slim" />
                    </motion.div>
                  ))}
                </div>
              </div>
            </section>
          );
        })}

        {/* COMPARE DRAWER + FOOTER CTAS */}
        <section className="mx-auto max-w-3xl px-4 md:px-6 mt-20 text-center">
          <Sheet>
            <SheetTrigger asChild>
              <button className="inline-flex items-center gap-2 rounded-md border border-border/50 px-5 py-2.5 text-sm text-muted-foreground hover:border-primary/40 hover:text-foreground">
                <Table2 className="h-4 w-4" /> Compare all 12 side-by-side
              </button>
            </SheetTrigger>
            <SheetContent side="bottom" className="max-h-[85vh] overflow-y-auto">
              <SheetHeader>
                <SheetTitle className="font-serif text-2xl">All twelve bundles</SheetTitle>
              </SheetHeader>
              <div className="mt-4 overflow-x-auto rounded-xl border border-border/40">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-border/40 bg-secondary/20">
                      <th className="text-left p-3 font-medium text-muted-foreground">Bundle</th>
                      <th className="text-left p-3 font-medium text-muted-foreground">Rail</th>
                      <th className="text-left p-3 font-medium text-muted-foreground">Best for</th>
                      <th className="text-right p-3 font-medium text-muted-foreground whitespace-nowrap">Investment</th>
                    </tr>
                  </thead>
                  <tbody>
                    {BUNDLES.map((b) => (
                      <tr key={b.slug} className="border-b border-border/20 hover:bg-secondary/20 transition-colors">
                        <td className="p-3">
                          <Link to={`/bundles/${b.slug}`} className="font-medium hover:text-primary">{b.name}</Link>
                        </td>
                        <td className="p-3 text-muted-foreground capitalize">{b.rail.replace("-", " ")}</td>
                        <td className="p-3 text-muted-foreground">{b.tagline}</td>
                        <td className="p-3 text-right font-semibold text-primary whitespace-nowrap">${b.investment.toLocaleString()}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </SheetContent>
          </Sheet>

          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link
              to="/find-your-fit"
              className="inline-flex items-center gap-2 rounded-md bg-gold-gradient px-6 py-3 text-sm font-medium text-primary-foreground hover:opacity-90"
            >
              <Compass className="h-4 w-4" /> Take the wizard
            </Link>
            <a
              href="https://wa.me/923091617191"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-md border border-border/50 px-6 py-3 text-sm font-medium hover:border-primary/40"
            >
              <MessageCircle className="h-4 w-4" /> Talk to us on WhatsApp
            </a>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
};

export default Bundles;
