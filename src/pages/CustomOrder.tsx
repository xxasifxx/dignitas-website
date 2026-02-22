import { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { useToast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";
import { useAnalytics } from "@/hooks/useAnalytics";
import { z } from "zod";
import {
  MessageSquare,
  Pencil,
  Factory,
  CheckCircle2,
  ArrowRight,
  MessageCircle,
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

const formSchema = z.object({
  name: z.string().trim().min(1, "Name is required").max(100),
  email: z.string().trim().email("Please enter a valid email").max(255),
  phone: z.string().trim().max(20).optional().or(z.literal("")),
  category: z.enum(["Textiles", "Sport Goods"], {
    required_error: "Please select a category",
  }),
  description: z.string().trim().min(1, "Please describe what you're looking for").max(2000),
  quantity: z.string().optional().or(z.literal("")),
  reference_notes: z.string().trim().max(2000).optional().or(z.literal("")),
});

type FormData = z.infer<typeof formSchema>;

const steps = [
  {
    icon: MessageSquare,
    title: "Share Your Idea",
    description:
      "Fill out the form below with what you're looking for — type of product, materials, quantities, anything that helps us understand your vision.",
  },
  {
    icon: Pencil,
    title: "Review the Design",
    description:
      "We create a design based on your brief and send it to you for approval. You tell us what to change — we refine it until it's right.",
  },
  {
    icon: Factory,
    title: "We Produce It",
    description:
      "Once you approve the design, we manufacture the finished product — complete with its own NFC chip and digital product passport.",
  },
];

const CustomOrder = () => {
  const { toast } = useToast();
  const { trackEvent, observeSection } = useAnalytics("/custom");
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    category: "" as string,
    description: "",
    quantity: "",
    reference_notes: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const heroRef = useRef<HTMLElement>(null);
  const stepsRef = useRef<HTMLElement>(null);
  const formRef = useRef<HTMLElement>(null);

  useEffect(() => {
    observeSection(heroRef.current, "Hero");
    observeSection(stepsRef.current, "HowItWorks");
    observeSection(formRef.current, "Form");
  }, [observeSection]);

  const handleChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const parsed = formSchema.safeParse(formData);
    if (!parsed.success) {
      const fieldErrors: Record<string, string> = {};
      parsed.error.errors.forEach((err) => {
        const key = err.path[0] as string;
        if (!fieldErrors[key]) fieldErrors[key] = err.message;
      });
      setErrors(fieldErrors);
      return;
    }

    setIsSubmitting(true);
    try {
      const { error } = await supabase.from("custom_order_requests" as any).insert({
        name: parsed.data.name,
        email: parsed.data.email,
        phone: parsed.data.phone || null,
        category: parsed.data.category,
        description: parsed.data.description,
        quantity: parsed.data.quantity ? parseInt(parsed.data.quantity, 10) || null : null,
        reference_notes: parsed.data.reference_notes || null,
      } as any);

      if (error) throw error;

      await trackEvent("custom_order_submit", { category: parsed.data.category });
      setSubmitted(true);
      toast({ title: "Request received!", description: "We'll get back to you shortly." });
    } catch (err) {
      console.error("Custom order submission error:", err);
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
        <div className="mx-auto flex h-16 md:h-20 max-w-7xl items-center justify-between px-4 md:px-6">
          <Link to="/store">
            <img src={dignitasLogo} alt="Dignitas" className="h-10 md:h-12" />
          </Link>
          <div className="flex items-center gap-4">
            <Link
              to="/store"
              className="text-sm text-muted-foreground hover:text-primary transition-colors"
            >
              Shop
            </Link>
            <Link
              to="/manufacturers"
              className="hidden sm:inline text-sm text-muted-foreground hover:text-primary transition-colors"
            >
              For Manufacturers
            </Link>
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

      {/* Video Hero */}
      <section
        ref={heroRef}
        className="relative min-h-screen pt-16 md:pt-20 overflow-hidden"
      >
        <div className="mx-auto max-w-7xl flex flex-col md:flex-row items-center min-h-[calc(100vh-5rem)]">
          {/* Video - left side */}
          <div className="w-full md:w-1/2 relative flex items-center justify-center p-6 md:p-10">
            <div className="rounded-lg border border-primary/20 shadow-[0_0_60px_-15px_hsl(var(--primary)/0.25)] p-1 bg-card/30">
              <video
                autoPlay
                muted
                loop
                playsInline
                className="w-full max-h-[70vh] md:max-h-[80vh] rounded-md object-contain"
                src="/videos/custom-hero.mp4"
              />
            </div>
          </div>

          {/* Text - right side */}
          <div className="w-full md:w-1/2 px-6 md:px-10 pb-12 md:pb-0 text-center md:text-left">
            <motion.p
              className="mb-4 text-sm font-medium uppercase tracking-[0.3em] text-primary"
              initial="hidden"
              animate="visible"
              variants={fadeUp}
              custom={0}
            >
              Made to Order
            </motion.p>
            <motion.h1
              className="mb-6 font-serif text-4xl md:text-5xl lg:text-6xl font-bold leading-tight"
              initial="hidden"
              animate="visible"
              variants={fadeUp}
              custom={1}
            >
              Your Vision, <span className="text-gold-gradient">Our Craft</span>
            </motion.h1>
            <motion.p
              className="max-w-lg text-base md:text-lg text-muted-foreground"
              initial="hidden"
              animate="visible"
              variants={fadeUp}
              custom={2}
            >
              Tell us what you want. We'll design it, you approve it, we produce it —
              complete with its own NFC-authenticated Digital Product Passport.
            </motion.p>
            <motion.div
              className="mt-8"
              initial="hidden"
              animate="visible"
              variants={fadeUp}
              custom={3}
            >
              <Button
                size="lg"
                className="bg-gold-gradient text-primary-foreground px-10 py-6 text-base font-semibold hover:opacity-90 transition-opacity"
                onClick={() =>
                  document.getElementById("custom-form")?.scrollIntoView({ behavior: "smooth" })
                }
              >
                Start Your Order
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </motion.div>
          </div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gold-gradient opacity-30" />
      </section>

      {/* How It Works */}
      <section ref={stepsRef} className="py-24 md:py-32">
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
            <h2 className="font-serif text-4xl font-bold md:text-5xl">How It Works</h2>
          </motion.div>
          <div className="grid gap-8 md:grid-cols-3">
            {steps.map((step, i) => (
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
                <p className="text-sm leading-relaxed text-muted-foreground">{step.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Intake Form */}
      <section
        ref={formRef}
        id="custom-form"
        className="border-t border-border/30 bg-card py-24 md:py-32"
      >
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
            <h2 className="font-serif text-4xl font-bold md:text-5xl">
              Tell Us What You Need
            </h2>
            <p className="mt-4 text-muted-foreground">
              Fill out the details below and we'll get back to you with a design proposal.
            </p>
          </motion.div>

          {submitted ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="flex flex-col items-center gap-4 rounded-xl border border-border/50 bg-background p-12 text-center"
            >
              <CheckCircle2 className="h-16 w-16 text-primary" />
              <h3 className="font-serif text-2xl font-bold">Request Received!</h3>
              <p className="max-w-md text-muted-foreground">
                Thanks for your interest. We'll review your request and get back to you
                with a design proposal — usually within 2–3 business days.
              </p>
              <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer">
                <Button variant="outline" className="mt-4 border-primary/30 hover:bg-primary/10">
                  <MessageCircle className="mr-2 h-4 w-4" />
                  Questions? WhatsApp Us
                </Button>
              </a>
            </motion.div>
          ) : (
            <motion.form
              onSubmit={handleSubmit}
              className="space-y-6 rounded-xl border border-border/50 bg-background p-8 md:p-10"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
              custom={1}
            >
              {/* Name & Email */}
              <div className="grid gap-6 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="name">Name *</Label>
                  <Input
                    id="name"
                    placeholder="Your name"
                    value={formData.name}
                    onChange={(e) => handleChange("name", e.target.value)}
                  />
                  {errors.name && (
                    <p className="text-sm text-destructive">{errors.name}</p>
                  )}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email *</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="you@example.com"
                    value={formData.email}
                    onChange={(e) => handleChange("email", e.target.value)}
                  />
                  {errors.email && (
                    <p className="text-sm text-destructive">{errors.email}</p>
                  )}
                </div>
              </div>

              {/* Phone */}
              <div className="space-y-2">
                <Label htmlFor="phone">Phone (optional)</Label>
                <Input
                  id="phone"
                  type="tel"
                  placeholder="+1 (555) 123-4567"
                  value={formData.phone}
                  onChange={(e) => handleChange("phone", e.target.value)}
                />
              </div>

              {/* Category */}
              <div className="space-y-3">
                <Label>Category *</Label>
                <RadioGroup
                  value={formData.category}
                  onValueChange={(val) => handleChange("category", val)}
                  className="flex gap-6"
                >
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="Textiles" id="cat-textiles" />
                    <Label htmlFor="cat-textiles" className="font-normal cursor-pointer">
                      Textiles
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="Sport Goods" id="cat-sport" />
                    <Label htmlFor="cat-sport" className="font-normal cursor-pointer">
                      Sport Goods
                    </Label>
                  </div>
                </RadioGroup>
                {errors.category && (
                  <p className="text-sm text-destructive">{errors.category}</p>
                )}
              </div>

              {/* Description */}
              <div className="space-y-2">
                <Label htmlFor="description">What are you looking for? *</Label>
                <Textarea
                  id="description"
                  placeholder="Describe the product you have in mind — materials, style, colours, purpose, anything that helps us understand your vision."
                  rows={4}
                  value={formData.description}
                  onChange={(e) => handleChange("description", e.target.value)}
                />
                {errors.description && (
                  <p className="text-sm text-destructive">{errors.description}</p>
                )}
              </div>

              {/* Quantity */}
              <div className="space-y-2">
                <Label htmlFor="quantity">Quantity (optional)</Label>
                <Input
                  id="quantity"
                  type="number"
                  min="1"
                  placeholder="e.g. 500"
                  value={formData.quantity}
                  onChange={(e) => handleChange("quantity", e.target.value)}
                />
              </div>

              {/* References */}
              <div className="space-y-2">
                <Label htmlFor="references">References or inspiration (optional)</Label>
                <Textarea
                  id="references"
                  placeholder="Links to reference images, competitor products, mood boards — anything that helps us nail the design."
                  rows={3}
                  value={formData.reference_notes}
                  onChange={(e) => handleChange("reference_notes", e.target.value)}
                />
              </div>

              <Button
                type="submit"
                className="w-full h-12 bg-gold-gradient text-primary-foreground hover:opacity-90 text-base font-semibold"
                disabled={isSubmitting}
              >
                {isSubmitting ? "Submitting…" : "Submit Request"}
              </Button>
            </motion.form>
          )}
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border/30 bg-background px-4 md:px-6 py-10">
        <div className="mx-auto max-w-7xl text-center">
          <img src={dignitasLogo} alt="Dignitas" className="mx-auto mb-4 h-10" />
          <p className="text-xs text-muted-foreground">
            Every product is NFC-verified with a Digital Product Passport.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default CustomOrder;
