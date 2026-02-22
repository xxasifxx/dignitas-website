import { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";
import { useAnalytics } from "@/hooks/useAnalytics";
import {
  Shield,
  Smartphone,
  TrendingUp,
  Package,
  CheckCircle,
  ArrowRight,
  MessageCircle,
  Nfc,
  FileCheck,
  Store,
} from "lucide-react";
import dignitasLogo from "@/assets/dignitas-logo.png";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.15, duration: 0.6, ease: "easeOut" as const },
  }),
};

const WHATSAPP_NUMBER = "923091617191";
const WHATSAPP_LINK = `https://wa.me/${WHATSAPP_NUMBER}`;

const processSteps = [
  {
    icon: Package,
    title: "Supply Samples at Your Price",
    description:
      "Give us samples at the price you'd sell them for. We don't buy inventory — we spend that money getting your products EU-compliant instead.",
  },
  {
    icon: FileCheck,
    title: "ESPR Validation",
    description:
      "We sit down with your production, quality, and sustainability people to document what the EU now requires — durability, repairability, energy use, recyclability. We cover the cost.",
  },
  {
    icon: Nfc,
    title: "NFC + Digital Product Passport",
    description:
      "We attach an NFC chip to each sample. When a buyer taps it with their phone, they see a page with your brand story, compliance proof, and product details.",
  },
  {
    icon: Store,
    title: "Dual-Channel Sales",
    description:
      "We sell your samples two ways: online to international buyers, and in our premium Sialkot store for local customers. You pick the price — we show you what people will pay.",
  },
];

const benefits = [
  {
    icon: Shield,
    title: "Zero Inventory Risk",
    description:
      "You give us samples, not stock. We spend that money making your products EU-compliant — you risk nothing.",
  },
  {
    icon: FileCheck,
    title: "EU-Ready Compliance",
    description:
      "The EU is making compliance mandatory. We get your data ready now, using your own teams — so you're not scrambling later.",
  },
  {
    icon: TrendingUp,
    title: "Two Sales Channels",
    description:
      "Your products sell online to global buyers and in-store at our premium Sialkot location — two markets, one partnership.",
  },
  {
    icon: CheckCircle,
    title: "Validated Price Point",
    description:
      "You set the price. We sell at that price. You see exactly how much more people pay for a certified, NFC-verified product.",
  },
];

const productCategories = [
  "Fashion & Apparel",
  "Footwear",
  "Accessories & Jewelry",
  "Home & Living",
  "Electronics & Gadgets",
  "Health & Beauty",
  "Other",
];

const Manufacturers = () => {
  const { toast } = useToast();
  const { trackEvent, observeSection } = useAnalytics("/manufacturers");
  const [formData, setFormData] = useState({
    name: "",
    company: "",
    category: "",
    email: "",
    phone: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Section refs for analytics
  const heroRef = useRef<HTMLElement>(null);
  const processRef = useRef<HTMLElement>(null);
  const nfcRef = useRef<HTMLElement>(null);
  const benefitsRef = useRef<HTMLElement>(null);
  const trustRef = useRef<HTMLElement>(null);
  const formRef = useRef<HTMLElement>(null);

  useEffect(() => {
    observeSection(heroRef.current, "Hero");
    observeSection(processRef.current, "Process");
    observeSection(nfcRef.current, "NFC");
    observeSection(benefitsRef.current, "Benefits");
    observeSection(trustRef.current, "Trust");
    observeSection(formRef.current, "Form");
  }, [observeSection]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.company || !formData.email) {
      toast({
        title: "Please fill in required fields",
        description: "Name, Company, and Email are required.",
        variant: "destructive",
      });
      return;
    }

    setIsSubmitting(true);
    try {
      const { error } = await supabase.from("manufacturer_leads").insert({
        name: formData.name,
        company: formData.company,
        email: formData.email,
        category: formData.category || null,
        phone: formData.phone || null,
        message: formData.message || null,
      });

      if (error) throw error;

      await trackEvent("form_submit", {
        category: formData.category || null,
        has_message: !!formData.message,
      });

      setSubmitted(true);
      toast({ title: "Application received", description: "We'll be in touch shortly." });
    } catch (err) {
      console.error("Submission error:", err);
      toast({
        title: "Something went wrong",
        description: "Please try again or contact us on WhatsApp.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="dark min-h-screen bg-background text-foreground">
      {/* Navigation */}
      <nav className="fixed top-0 z-50 w-full border-b border-border/40 bg-background/80 backdrop-blur-xl">
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6">
          <a href="/store">
            <img src={dignitasLogo} alt="Dignitas" className="h-12" />
          </a>
          <div className="flex items-center gap-4">
            <a href="/store" className="text-sm text-muted-foreground hover:text-primary transition-colors">
              Shop
            </a>
            <a
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-sm text-primary hover:text-gold-light transition-colors"
            >
              <MessageCircle className="h-4 w-4" />
              <span className="hidden sm:inline">WhatsApp Us</span>
            </a>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section ref={heroRef} className="relative flex min-h-screen items-center justify-center overflow-hidden pt-20">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_hsl(43_54%_51%_/_0.08)_0%,_transparent_70%)]" />
        <div className="relative z-10 mx-auto max-w-5xl px-6 text-center">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            custom={0}
          >
            <p className="mb-6 text-sm font-medium uppercase tracking-[0.3em] text-primary">
              Manufacturer Partnership Program
            </p>
          </motion.div>
          <motion.h1
            className="mb-8 font-serif text-5xl font-bold leading-tight md:text-7xl lg:text-8xl"
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            custom={1}
          >
            Made with{" "}
            <span className="text-gold-gradient">Dignitas</span>
          </motion.h1>
          <motion.p
            className="mx-auto mb-12 max-w-2xl text-lg text-muted-foreground md:text-xl"
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            custom={2}
          >
            We handle NFC authentication, EU compliance, and premium branding — so you don't have to. One partnership covers all three.
          </motion.p>
          <motion.div
            className="flex flex-col items-center gap-4 sm:flex-row sm:justify-center"
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            custom={3}
          >
            <Button
              size="lg"
              className="bg-gold-gradient text-primary-foreground px-10 py-6 text-base font-semibold hover:opacity-90 transition-opacity"
              onClick={() =>
                document.getElementById("intake-form")?.scrollIntoView({ behavior: "smooth" })
              }
            >
              Become a Partner
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer">
              <Button
                variant="outline"
                size="lg"
                className="border-primary/30 px-10 py-6 text-base hover:bg-primary/10"
              >
                <MessageCircle className="mr-2 h-5 w-5" />
                Contact on WhatsApp
              </Button>
            </a>
          </motion.div>
        </div>
        {/* Decorative gold line */}
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gold-gradient opacity-30" />
      </section>

      {/* Process */}
      <section ref={processRef} className="relative py-32">
        <div className="mx-auto max-w-7xl px-6">
          <motion.div
            className="mb-20 text-center"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeUp}
            custom={0}
          >
            <p className="mb-4 text-sm font-medium uppercase tracking-[0.3em] text-primary">
              The Process
            </p>
            <h2 className="font-serif text-4xl font-bold md:text-5xl">
              How It Works
            </h2>
          </motion.div>
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {processSteps.map((step, i) => (
              <motion.div
                key={step.title}
                className="group relative rounded-lg border border-border/50 bg-card p-8 transition-all hover:border-primary/40 hover:shadow-[0_0_40px_-10px_hsl(43_54%_51%_/_0.15)]"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-50px" }}
                variants={fadeUp}
                custom={i}
              >
                <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-full border border-primary/30 text-primary">
                  <step.icon className="h-6 w-6" />
                </div>
                <span className="mb-2 block text-xs font-semibold uppercase tracking-widest text-primary">
                  Step {i + 1}
                </span>
                <h3 className="mb-3 font-serif text-xl font-semibold">{step.title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {step.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* NFC Explainer */}
      <section ref={nfcRef} className="relative border-y border-border/30 bg-card py-32">
        <div className="mx-auto max-w-5xl px-6">
          <motion.div
            className="text-center"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeUp}
            custom={0}
          >
            <p className="mb-4 text-sm font-medium uppercase tracking-[0.3em] text-primary">
              NFC Authentication
            </p>
            <h2 className="mb-8 font-serif text-4xl font-bold md:text-5xl">
              One Tap. Instant Trust.
            </h2>
            <p className="mx-auto mb-16 max-w-2xl text-lg text-muted-foreground">
              Every product gets a small NFC chip. When a customer holds their phone near it, a page opens showing the product is genuine — plus your brand story and compliance data. No app needed.
            </p>
          </motion.div>
          <div className="grid gap-8 md:grid-cols-3">
            {[
              {
                icon: Smartphone,
                title: "Hover Phone Near Tag",
                desc: "iPhone detects the NFC tag automatically — no app required.",
              },
              {
                icon: CheckCircle,
                title: "Notification Appears",
                desc: "A push notification invites the customer to view the product passport.",
              },
              {
                icon: Shield,
                title: "Product Passport Opens",
                desc: "A unique landing page with authenticity, ESPR data, and brand story.",
              },
            ].map((item, i) => (
              <motion.div
                key={item.title}
                className="text-center"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
                custom={i}
              >
                <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 text-primary">
                  <item.icon className="h-7 w-7" />
                </div>
                <h3 className="mb-2 font-serif text-lg font-semibold">{item.title}</h3>
                <p className="text-sm text-muted-foreground">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section ref={benefitsRef} className="py-32">
        <div className="mx-auto max-w-7xl px-6">
          <motion.div
            className="mb-20 text-center"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeUp}
            custom={0}
          >
            <p className="mb-4 text-sm font-medium uppercase tracking-[0.3em] text-primary">
              Why Partner with Us
            </p>
            <h2 className="font-serif text-4xl font-bold md:text-5xl">
              The Dignitas Advantage
            </h2>
          </motion.div>
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {benefits.map((b, i) => (
              <motion.div
                key={b.title}
                className="rounded-lg border border-border/50 bg-card p-8 text-center transition-all hover:border-primary/30"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
                custom={i}
              >
                <div className="mx-auto mb-5 flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary">
                  <b.icon className="h-5 w-5" />
                </div>
                <h3 className="mb-2 font-serif text-lg font-semibold">{b.title}</h3>
                <p className="text-sm text-muted-foreground">{b.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ESPR / Trust Section */}
      <section ref={trustRef} className="border-y border-border/30 bg-card py-32">
        <div className="mx-auto max-w-4xl px-6">
          <motion.div
            className="text-center"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeUp}
            custom={0}
          >
            <p className="mb-4 text-sm font-medium uppercase tracking-[0.3em] text-primary">
              Trust & Compliance
            </p>
            <h2 className="mb-8 font-serif text-4xl font-bold md:text-5xl">
              What "Made with Dignitas" Means
            </h2>
          </motion.div>
          <motion.div
            className="space-y-8 text-muted-foreground"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            custom={1}
          >
            <p className="text-lg leading-relaxed">
              <strong className="text-foreground">Dignitas</strong> means "dignity" in Latin. We don't buy your inventory — we invest in making your products EU-compliant and internationally sellable.
            </p>
            <p className="text-lg leading-relaxed">
              We work with your production, quality, and sustainability teams to create verified compliance records. Then we sell your samples online to global buyers and at a premium in our Sialkot store. You choose the price — we prove what customers will pay.
            </p>
          </motion.div>
        </div>
      </section>

      {/* ESPR Regulatory Explainer */}
      <section className="py-32">
        <div className="mx-auto max-w-4xl px-6">
          <motion.div
            className="mb-16 text-center"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeUp}
            custom={0}
          >
            <p className="mb-4 text-sm font-medium uppercase tracking-[0.3em] text-primary">
              Regulatory Intelligence
            </p>
            <h2 className="font-serif text-4xl font-bold md:text-5xl">
              Understanding the ESPR
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">The Future of Compliance and The Digital Product Passport</p>
          </motion.div>

          {/* The Regulatory Shift */}
          <motion.div
            className="mb-12 space-y-6 text-muted-foreground"
            initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={1}
          >
            <h3 className="font-serif text-2xl font-bold text-foreground">The Regulatory Shift</h3>
            <p className="text-lg leading-relaxed">
              The European Union has fundamentally changed the rules of global commerce. The{" "}
              <strong className="text-foreground">Ecodesign for Sustainable Products Regulation (ESPR)</strong>{" "}
              replaces the old EU product rules. It now applies to almost every physical product sold in Europe — setting strict standards for how things are made, tracked, and recycled.
            </p>
            <p className="text-lg leading-relaxed">Under the ESPR, manufacturers must comply with two main types of mandates:</p>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-lg border border-border/50 bg-card p-6">
                <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-primary">
                  <Shield className="h-5 w-5" />
                </div>
                <h4 className="mb-2 font-serif text-lg font-semibold text-foreground">Performance Requirements</h4>
                <p className="text-sm leading-relaxed">Your product must meet minimum standards for durability, repairability, recycled content, and carbon footprint.</p>
              </div>
              <div className="rounded-lg border border-border/50 bg-card p-6">
                <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-primary">
                  <FileCheck className="h-5 w-5" />
                </div>
                <h4 className="mb-2 font-serif text-lg font-semibold text-foreground">Information Requirements</h4>
                <p className="text-sm leading-relaxed">Every product needs a digital record — a "Product Passport" — showing where it came from, what it's made of, and how to recycle it.</p>
              </div>
            </div>
          </motion.div>

          {/* The Digital Product Passport */}
          <motion.div
            className="mb-12 space-y-6 text-muted-foreground"
            initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={2}
          >
            <h3 className="font-serif text-2xl font-bold text-foreground">The Digital Product Passport (DPP)</h3>
            <p className="text-lg leading-relaxed">
              Think of it as a digital label that lives on a chip inside the product. A buyer taps it with their phone and sees everything: what it's made of, where it came from, whether it contains anything harmful, and how to recycle it. If your product doesn't have one, it can't be sold in the EU.
            </p>
          </motion.div>

          {/* Implementation Timeline */}
          <motion.div
            className="mb-12"
            initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={3}
          >
            <h3 className="mb-8 font-serif text-2xl font-bold text-foreground">Implementation Timeline</h3>
            <p className="mb-8 text-lg text-muted-foreground">When do you need to be ready? The European Commission is rolling out requirements in a phased approach:</p>
            <div className="relative space-y-6 border-l-2 border-primary/30 pl-8">
              {[
                {
                  year: "2026",
                  title: "Destruction Ban & First Delegated Acts",
                  desc: "Ban on destroying unsold textiles and footwear for large enterprises. First disclosure reports required.",
                },
                {
                  year: "2027",
                  title: "Apparel & Luxury Regulatory Cliff",
                  desc: "DPP requirements hit textiles and garments. Mandatory disclosure of composition, recyclability, and supply chain.",
                },
                {
                  year: "2028",
                  title: "Furniture & Aluminum",
                  desc: "Furniture and aluminum products added.",
                },
                {
                  year: "2029",
                  title: "Mattresses & Electronics",
                  desc: "Mattresses and electronics face durability, recyclability, and recycled content rules.",
                },
                {
                  year: "2030",
                  title: "Full DPP Rollout",
                  desc: "Destruction ban extends to medium enterprises. Full DPP rollout across all product categories.",
                },
              ].map((milestone, i) => (
                <motion.div
                  key={milestone.year}
                  className="relative"
                  initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={i}
                >
                  <div className="absolute -left-[2.55rem] top-1 flex h-6 w-6 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground">
                    {i + 1}
                  </div>
                  <div className="rounded-lg border border-border/50 bg-card p-6">
                    <span className="mb-2 inline-block rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
                      {milestone.year}
                    </span>
                    <h4 className="mb-2 font-serif text-lg font-semibold text-foreground">{milestone.title}</h4>
                    <p className="text-sm leading-relaxed text-muted-foreground">{milestone.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Closing CTA */}
          <motion.div
            className="rounded-lg border border-primary/30 bg-primary/5 p-8 text-center"
            initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={4}
          >
            <p className="text-lg leading-relaxed text-muted-foreground">
              <strong className="text-foreground">We handle all of this for you.</strong> Partner with Dignitas and your products are compliant before the deadlines — turning a regulatory headache into a selling point.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Example Product Template */}
      <section className="py-12">
        <div className="mx-auto max-w-4xl px-6 text-center">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={0}>
            <p className="mb-4 text-sm text-muted-foreground">See how easy it is to tell your brand story and generate an ESPR scorecard</p>
            <Link
              to="/template/dignitas-001"
              className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/5 px-5 py-2.5 text-sm font-medium text-primary hover:bg-primary/10 transition-colors"
            >
              <Smartphone className="h-4 w-4" />
              View Example Product Template
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </motion.div>
        </div>
      </section>

      <section ref={formRef} id="intake-form" className="py-32">
        <div className="mx-auto max-w-2xl px-6">
          <motion.div
            className="mb-12 text-center"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeUp}
            custom={0}
          >
            <p className="mb-4 text-sm font-medium uppercase tracking-[0.3em] text-primary">
              Get Started
            </p>
            <h2 className="mb-4 font-serif text-4xl font-bold md:text-5xl">
              Partner with Dignitas
            </h2>
            <p className="text-muted-foreground">
              Fill in the form below and we'll reach out to discuss next steps.
            </p>
          </motion.div>

          {submitted ? (
            <motion.div
              className="rounded-lg border border-primary/30 bg-card p-12 text-center"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
            >
              <CheckCircle className="mx-auto mb-6 h-16 w-16 text-primary" />
              <h3 className="mb-3 font-serif text-2xl font-bold">Application Received</h3>
              <p className="mb-8 text-muted-foreground">
                Thank you for your interest. We'll be in touch shortly.
              </p>
              <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer">
                <Button className="bg-gold-gradient text-primary-foreground px-8 py-6 text-base hover:opacity-90">
                  <MessageCircle className="mr-2 h-5 w-5" />
                  Continue on WhatsApp
                </Button>
              </a>
              <p className="mt-4 text-sm text-muted-foreground">
                Or reach us directly at{" "}
                <a
                  href={WHATSAPP_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary hover:underline"
                >
                  +92 309 161 7191
                </a>
              </p>
            </motion.div>
          ) : (
            <motion.form
              onSubmit={handleSubmit}
              className="space-y-6 rounded-lg border border-border/50 bg-card p-8 md:p-12"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
              custom={1}
            >
              <div className="grid gap-6 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="name">
                    Full Name <span className="text-primary">*</span>
                  </Label>
                  <Input
                    id="name"
                    placeholder="Your name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="bg-background border-border"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="company">
                    Company Name <span className="text-primary">*</span>
                  </Label>
                  <Input
                    id="company"
                    placeholder="Your company"
                    value={formData.company}
                    onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                    className="bg-background border-border"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="category">Product Category</Label>
                <select
                  id="category"
                  value={formData.category}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                  className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                >
                  <option value="">Select a category</option>
                  {productCategories.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>
              <div className="grid gap-6 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="email">
                    Email <span className="text-primary">*</span>
                  </Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="you@company.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="bg-background border-border"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="phone">Phone / WhatsApp</Label>
                  <Input
                    id="phone"
                    placeholder="+1 234 567 8900"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="bg-background border-border"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="message">Message (Optional)</Label>
                <Textarea
                  id="message"
                  placeholder="Tell us about your products..."
                  rows={4}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="bg-background border-border"
                />
              </div>
              <Button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-gold-gradient text-primary-foreground py-6 text-base font-semibold hover:opacity-90 transition-opacity disabled:opacity-50"
              >
                {isSubmitting ? "Submitting…" : "Submit Application"}
                {!isSubmitting && <ArrowRight className="ml-2 h-5 w-5" />}
              </Button>
              <p className="text-center text-sm text-muted-foreground">
                Prefer to chat?{" "}
                <a
                  href={WHATSAPP_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary hover:underline"
                >
                  Message us on WhatsApp →
                </a>
              </p>
            </motion.form>
          )}
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border/30 py-12">
        <div className="mx-auto max-w-7xl px-6 text-center">
          <img src={dignitasLogo} alt="Dignitas" className="mx-auto mb-6 h-10" />
          <p className="mb-4 text-sm text-muted-foreground">
            Products Made with Dignitas — Dignity in Every Detail
          </p>
          <a
            href={WHATSAPP_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm text-primary hover:underline"
          >
            <MessageCircle className="h-4 w-4" />
            +92 309 161 7191
          </a>
          <p className="mt-6 text-xs text-muted-foreground/60">
            © {new Date().getFullYear()} Dignitas. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Manufacturers;
