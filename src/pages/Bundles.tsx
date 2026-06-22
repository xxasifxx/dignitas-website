import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, Compass, MessageCircle } from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { useDocumentTitle } from "@/hooks/useDocumentTitle";
import { SITUATION_LANDINGS } from "@/data/situations";

const Bundles = () => {
  useDocumentTitle("Prefilled offers by buyer situation — JITTS");

  return (
    <div className="dark min-h-screen bg-background text-foreground">
      <SiteHeader />
      <main className="pt-24 md:pt-28 pb-20">
        {/* HERO */}
        <section className="mx-auto max-w-3xl px-4 md:px-6 text-center">
          <p className="mb-3 text-xs font-medium uppercase tracking-[0.25em] text-primary">
            Prefilled offers, one per buyer situation
          </p>
          <h1 className="font-serif text-4xl md:text-5xl font-bold mb-4">
            Six ways in. The wizard does the rest.
          </h1>
          <p className="mx-auto max-w-xl text-muted-foreground">
            Each page below is a real, prefilled stack of atomic services for one situation. Open the one closest to yours,
            then customize it in the wizard — add, remove, or swap any line before you send anything over.
          </p>
          <div className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link
              to="/find-your-fit"
              className="inline-flex items-center gap-2 rounded-md bg-gold-gradient px-6 py-3 text-sm font-medium text-primary-foreground hover:opacity-90"
            >
              <Compass className="h-4 w-4" /> Skip ahead — open the wizard
            </Link>
            <a
              href="https://wa.me/923091617191"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-md border border-border/50 px-6 py-3 text-sm font-medium hover:border-primary/40"
            >
              <MessageCircle className="h-4 w-4" /> WhatsApp us
            </a>
          </div>
        </section>

        {/* GRID OF 6 SITUATION CARDS */}
        <section className="mx-auto max-w-5xl px-4 md:px-6 mt-14">
          <div className="grid gap-5 md:grid-cols-2">
            {SITUATION_LANDINGS.map((s, i) => (
              <motion.div
                key={s.slug}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35, delay: i * 0.04 }}
              >
                <Link
                  to={`/bundles/${s.slug}`}
                  className="group flex h-full flex-col rounded-xl border border-border/50 bg-card/50 p-6 hover:border-primary/40 hover:bg-card transition-all hover:shadow-[0_0_40px_-12px_hsl(var(--primary)/0.25)]"
                >
                  <p className="text-[11px] uppercase tracking-[0.18em] text-primary mb-2">{s.eyebrow}</p>
                  <h2 className="font-serif text-xl md:text-2xl font-semibold leading-snug mb-2">
                    {s.h1}
                  </h2>
                  <p className="text-sm text-muted-foreground flex-1">{s.sub}</p>
                  <span className="mt-5 inline-flex items-center gap-1 text-sm font-medium text-primary">
                    See the prefilled stack
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </Link>
              </motion.div>
            ))}
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
};

export default Bundles;
