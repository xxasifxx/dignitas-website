import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { PriceTag } from "@/components/PriceTag";
import { SERVICES, PHASES, type Phase } from "@/data/catalog";
import { useDocumentTitle } from "@/hooks/useDocumentTitle";
import craftsmanImg from "@/assets/craftsman-hands.jpg";

const PHASE_FILTERS: { value: "all" | Phase; label: string }[] = [
  { value: "all", label: "All phases" },
  { value: "foundation", label: "Foundation" },
  { value: "storefront", label: "Storefront" },
  { value: "market-access", label: "Market access" },
  { value: "growth", label: "Growth" },
];

const Services = () => {
  useDocumentTitle("Services Catalog — Just In Time Tech Services");
  const [params, setParams] = useSearchParams();
  const initial = (params.get("phase") as Phase | null) ?? "all";
  const [filter, setFilter] = useState<"all" | Phase>(initial);

  useEffect(() => {
    const next = new URLSearchParams(params);
    if (filter === "all") next.delete("phase");
    else next.set("phase", filter);
    setParams(next, { replace: true });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filter]);

  const filtered = filter === "all" ? SERVICES : SERVICES.filter((s) => s.phase === filter);

  return (
    <div className="dark min-h-screen bg-background text-foreground">
      <SiteHeader />
      <main className="pt-24 md:pt-28">
        <section className="relative mb-10 overflow-hidden border-b border-border/30">
          <img
            src={craftsmanImg}
            alt=""
            loading="lazy"
            width={1536}
            height={1024}
            className="absolute inset-0 h-full w-full object-cover opacity-25"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background/70 via-background/85 to-background" />
          <div className="relative mx-auto max-w-5xl px-4 md:px-6 py-14 md:py-20 text-center">
            <p className="mb-3 text-xs font-medium uppercase tracking-[0.25em] text-primary">Strategic Capability Catalog</p>
            <h1 className="font-serif text-4xl md:text-5xl font-bold mb-4">Services</h1>
            <p className="mx-auto max-w-2xl text-muted-foreground">
              Pick line items, build a package, or jump straight to a bundle. Flat, transparent fees. 0% equity.
            </p>
            <div className="mt-6">
              <Link
                to="/find-your-fit"
                className="inline-flex items-center gap-2 rounded-md bg-gold-gradient px-5 py-2.5 text-sm font-medium text-primary-foreground hover:opacity-90"
              >
                Not sure? Build my export plan <ArrowRight className="h-4 w-4" />
              </Link>
              <p className="mt-2 text-[11px] text-muted-foreground">5–7 questions, ~2 min. We'll scope it for you.</p>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-5xl px-4 md:px-6 pb-10 text-center">
          <div className="mt-8 inline-flex flex-wrap justify-center gap-2 rounded-lg border border-border/50 bg-secondary/20 p-1.5">
            {PHASE_FILTERS.map((p) => (
              <button
                key={p.value}
                onClick={() => setFilter(p.value)}
                className={`rounded-md px-4 py-2 text-sm font-medium transition-all ${
                  filter === p.value ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {p.label}
              </button>
            ))}
          </div>
        </section>

        <section className="mx-auto max-w-5xl px-4 md:px-6 pb-24">
          {PHASES.map((phase) => {
            const items = filtered.filter((s) => s.phase === phase.id);
            if (items.length === 0) return null;
            return (
              <div key={phase.id} id={phase.id} className="mt-12 first:mt-0">
                <div className="mb-6 border-l-2 border-primary pl-4">
                  <h2 className="font-serif text-2xl md:text-3xl font-bold">{phase.label}</h2>
                  <p className="text-sm text-muted-foreground mt-1">{phase.blurb}</p>
                </div>

                {phase.subgroups.map((sg) => {
                  const subItems = items.filter((s) => s.subgroup === sg.id);
                  if (subItems.length === 0) return null;
                  return (
                  <div key={sg.id} className="mb-8">
                    <h3 className="mb-1 text-sm font-semibold uppercase tracking-wider text-primary/80">{sg.label}</h3>
                    <p className="mb-3 text-xs text-muted-foreground">{sg.blurb}</p>
                    <div className="divide-y divide-border/30 rounded-xl border border-border/40 bg-card/40 overflow-hidden">
                      {subItems.map((s, i) => (
                        <motion.div
                          key={s.slug}
                          initial={{ opacity: 0, y: 10 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.3, delay: i * 0.03 }}
                        >
                          <Link
                            to={`/services/${s.slug}`}
                            className="grid md:grid-cols-[1fr_auto] gap-3 md:gap-6 px-5 py-4 hover:bg-secondary/30 transition-colors group"
                          >
                            <div>
                              <div className="flex items-center gap-3 mb-1">
                                <s.icon className="h-4 w-4 text-primary flex-shrink-0" />
                                <p className="font-medium text-foreground group-hover:text-primary transition-colors">{s.title}</p>
                              </div>
                              <p className="text-sm text-muted-foreground md:ml-7">{s.summary}</p>
                            </div>
                            <div className="flex md:flex-col items-center md:items-end gap-2 md:gap-1 md:ml-7">
                              <PriceTag price={s.price} />
                              <span className="inline-flex items-center gap-1 text-xs text-primary opacity-0 group-hover:opacity-100 transition-opacity">
                                Details <ArrowRight className="h-3 w-3" />
                              </span>
                            </div>
                          </Link>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                  );
                })}
              </div>
            );
          })}

          <div className="mt-16 rounded-xl border border-primary/30 bg-primary/5 px-6 py-10 text-center">
            <h2 className="font-serif text-2xl font-bold mb-2">Not sure what you need?</h2>
            <p className="text-sm text-muted-foreground mb-5 max-w-md mx-auto">
              Take the 4-step wizard. We'll assemble the right atomic services for what you're trying to ship.
            </p>
            <Link
              to="/find-your-fit"
              className="inline-flex items-center gap-2 rounded-md bg-gold-gradient px-6 py-3 text-sm font-medium text-primary-foreground hover:opacity-90"
            >
              Build my export plan <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
};

export default Services;
