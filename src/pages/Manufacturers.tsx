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
      "Provide sample products at the retail price you want to validate. Instead of purchasing inventory, we invest that cost into ESPR compliance work — engaging with your production, quality, and sustainability departments to capture the data that matters.",
  },
  {
    icon: FileCheck,
    title: "ESPR Validation",
    description:
      "We work directly with your teams to document durability, repairability, energy efficiency, and recyclability — producing verified compliance data aligned with the EU Ecodesign for Sustainable Products Regulation. This is the real cost, and we absorb it.",
  },
  {
    icon: Nfc,
    title: "NFC + Digital Product Passport",
    description:
      "Each sample receives an NFC tag linked to a unique Digital Product Passport — a dedicated landing page combining your brand story, ESPR compliance data, and marketing material crafted for maximum alignment with your brand identity.",
  },
  {
    icon: Store,
    title: "Dual-Channel Sales",
    description:
      "Your samples are sold internationally online and locally in our Sialkot store — a premium destination for authentic, made-in-Pakistan products for Pakistanis. Track the price uplift that NFC authentication and the 'Made with Dignitas' seal delivers across both channels.",
  },
];

const benefits = [
  {
    icon: Shield,
    title: "Zero Inventory Risk",
    description:
      "You supply samples at your price — we invest the equivalent cost into ESPR compliance work with your teams, not into purchasing stock.",
  },
  {
    icon: FileCheck,
    title: "EU-Ready Compliance",
    description:
      "We produce verified ESPR data by engaging directly with your production, quality, and sustainability departments — you're market-ready before mandates hit.",
  },
  {
    icon: TrendingUp,
    title: "Two Sales Channels",
    description:
      "Your authenticated samples sell internationally online and at a premium in our Sialkot store — a destination for Pakistanis seeking genuine, made-in-Pakistan products.",
  },
  {
    icon: CheckCircle,
    title: "Validated Price Point",
    description:
      "See real sales data at the exact price you set. The 'Made with Dignitas' seal and NFC passport let you measure the true premium your products can command.",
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
            Elevate your products with NFC-powered authentication, EU ESPR compliance,
            and the prestige of the Dignitas seal. We bring dignity to every product
            we touch.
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
              Each product carries an NFC tag. When a customer holds their iPhone near
              the tag, a notification appears. One tap opens a unique Digital Product
              Passport — verifying authenticity, showcasing the brand story, and
              displaying full ESPR compliance data.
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
              <strong className="text-foreground">Dignitas</strong> — from the Latin for
              "dignity" and "high social standing" — represents our commitment to
              products created with integrity, grace, and respect for both people and
              planet.
            </p>
            <p className="text-lg leading-relaxed">
              The{" "}
              <strong className="text-foreground">
                EU Ecodesign for Sustainable Products Regulation (ESPR)
              </strong>
              , which entered into force in July 2024, mandates Digital Product Passports
              for goods sold in the EU. These passports must disclose key sustainability
              metrics including{" "}
              <span className="text-primary">
                durability, repairability, energy efficiency, and recyclability
              </span>
              . Capturing this data requires real engagement with your production floor — it's not a checkbox exercise.
            </p>
            <p className="text-lg leading-relaxed">
              That's why we invest directly: instead of buying your inventory, we spend the equivalent cost working with your production, quality, and sustainability teams to produce verified ESPR compliance data and marketing material aligned with your brand. Each item then receives an NFC-linked Digital Product Passport.
            </p>
            <p className="text-lg leading-relaxed">
              Your authenticated samples are sold through two channels — internationally online to EU and global buyers, and at a premium in our Sialkot store for Pakistanis who want genuine, locally-made products. You set the price; we prove the uplift.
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
              is a comprehensive legislative framework designed to ensure that environmentally sustainable products become the absolute standard within the EU. Replacing the older Ecodesign Directive, the ESPR now covers virtually all physical goods placed on the market, dictating strict new baselines for how products are manufactured, tracked, and eventually recycled.
            </p>
            <p className="text-lg leading-relaxed">Under the ESPR, manufacturers must comply with two main types of mandates:</p>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-lg border border-border/50 bg-card p-6">
                <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-primary">
                  <Shield className="h-5 w-5" />
                </div>
                <h4 className="mb-2 font-serif text-lg font-semibold text-foreground">Performance Requirements</h4>
                <p className="text-sm leading-relaxed">Strict physical standards regarding a product's durability, reliability, reusability, repairability, recycled content, and carbon footprint.</p>
              </div>
              <div className="rounded-lg border border-border/50 bg-card p-6">
                <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-primary">
                  <FileCheck className="h-5 w-5" />
                </div>
                <h4 className="mb-2 font-serif text-lg font-semibold text-foreground">Information Requirements</h4>
                <p className="text-sm leading-relaxed">Unprecedented supply chain transparency, mandated primarily through the deployment of a Digital Product Passport (DPP).</p>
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
              The DPP is a mandatory, structured digital record that provides comprehensive lifecycle data for every single product. Accessible via a machine-readable data carrier permanently affixed to the item (such as an NFC tag or QR code), the DPP acts as a digital twin. It guarantees that buyers, regulators, and recyclers have instant access to verified data regarding material composition, the presence of hazardous substances, supply chain traceability, and end-of-life handling instructions.
            </p>
            <p className="text-lg leading-relaxed font-medium text-foreground">
              If your product does not possess a compliant DPP, it will eventually lose access to the European market.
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
                  desc: "A strict ban on the destruction of unsold consumer products — specifically targeting textiles, apparel, and footwear — takes effect for large enterprises. Large companies must publish their first disclosure reports detailing discarded inventory. The first delegated acts for intermediate products like iron and steel will also be adopted.",
                },
                {
                  year: "2027",
                  title: "Apparel & Luxury Regulatory Cliff",
                  desc: "Delegated acts detailing specific ecodesign and DPP requirements for textiles, garments, and tyres will be implemented. A \"minimal and simplified\" DPP for textiles will begin deployment, mandating disclosure of product composition, recyclability, and supply chain traceability.",
                },
                {
                  year: "2028",
                  title: "Furniture & Aluminum",
                  desc: "Regulatory requirements expand to cover furniture and aluminum products.",
                },
                {
                  year: "2029",
                  title: "Mattresses & Electronics",
                  desc: "Products such as mattresses and electronics will face specific rules targeting durability, recyclability, and mandatory recycled content thresholds.",
                },
                {
                  year: "2030",
                  title: "Full DPP Rollout",
                  desc: "The prohibition on destroying unsold goods extends to medium-sized enterprises. The full rollout of the DPP system is expected to be complete across nearly all prioritized product categories.",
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
              <strong className="text-foreground">Partnering with Dignitas</strong> ensures that your brand is ahead of this regulatory curve, transforming complex legal liabilities into a verified, premium asset for your customers.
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
