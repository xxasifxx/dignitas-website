import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ShoppingBag, Factory, Paintbrush, ArrowRight } from "lucide-react";
import dignitasLogo from "@/assets/dignitas-logo.png";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.12, duration: 0.5, ease: "easeOut" as const },
  }),
};

const pathways = [
  {
    to: "/store",
    icon: ShoppingBag,
    title: "Shop",
    description: "Browse products you can trust — each one verified and traceable.",
  },
  {
    to: "/manufacturers",
    icon: Factory,
    title: "For Manufacturers",
    description: "Add digital labels to your products. Stay ahead of EU compliance.",
  },
  {
    to: "/custom",
    icon: Paintbrush,
    title: "Made to Order",
    description: "Tell us what you need. We design, produce, and authenticate it.",
  },
];

const Index = () => {
  return (
    <div className="dark min-h-screen bg-background text-foreground flex flex-col">
      {/* Full-screen hero */}
      <div className="flex flex-1 flex-col items-center justify-center px-6 py-20 text-center">
        <motion.img
          src={dignitasLogo}
          alt="Dignitas"
          className="mb-10 h-14 md:h-16"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
        />

        <motion.h1
          className="mb-4 font-serif text-4xl font-bold leading-tight md:text-5xl lg:text-6xl"
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          custom={0}
        >
          Products made with <span className="text-gold-gradient">dignity</span>.
          <br className="hidden sm:block" />
          Proven with a tap.
        </motion.h1>

        <motion.p
          className="mx-auto mb-14 max-w-lg text-base text-muted-foreground md:text-lg"
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          custom={1}
        >
          We only sell what we've personally verified — ethically made, sustainably
          sourced, and each product carries a digital label you can check with your
          phone.
        </motion.p>

        {/* Pathway cards */}
        <div className="mx-auto grid w-full max-w-3xl gap-4 sm:grid-cols-3">
          {pathways.map((p, i) => (
            <motion.div
              key={p.to}
              initial="hidden"
              animate="visible"
              variants={fadeUp}
              custom={i + 2}
            >
              <Link
                to={p.to}
                className="group flex flex-col items-center rounded-xl border border-border/50 bg-card/60 p-6 text-center transition-all hover:border-primary/40 hover:bg-card hover:shadow-[0_0_40px_-12px_hsl(var(--primary)/0.2)]"
              >
                <p.icon className="mb-3 h-6 w-6 text-primary" />
                <h2 className="mb-1.5 font-serif text-lg font-semibold">{p.title}</h2>
                <p className="mb-4 text-sm text-muted-foreground leading-relaxed">
                  {p.description}
                </p>
                <span className="inline-flex items-center gap-1 text-xs font-medium text-primary opacity-0 transition-opacity group-hover:opacity-100">
                  Explore <ArrowRight className="h-3 w-3" />
                </span>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Minimal footer */}
      <footer className="border-t border-border/20 py-6 text-center">
        <p className="text-xs text-muted-foreground">
          © {new Date().getFullYear()} Dignitas — Every product verified.
        </p>
      </footer>
    </div>
  );
};

export default Index;
