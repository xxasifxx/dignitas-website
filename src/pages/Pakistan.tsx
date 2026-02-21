import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";
import { CheckCircle2, Mail, Phone, MapPin, Star, ArrowRight, Smartphone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useAnalytics } from "@/hooks/useAnalytics";
import { supabase } from "@/integrations/supabase/client";
import { z } from "zod";
import dignitasLogo from "@/assets/dignitas-logo.png";

const HERO_IMAGES = [
  "/images/hero-1.jpg?v=3",
  "/images/hero-2.jpg?v=3",
  "/images/hero-3.jpg?v=3",
  "/images/hero-4.jpg?v=3",
];

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.12, duration: 0.5, ease: "easeOut" as const },
  }),
};

const emailSchema = z.string().trim().email("Please enter a valid email");
const phoneSchema = z
  .string()
  .trim()
  .min(7, "Phone number is too short")
  .max(20, "Phone number is too long")
  .regex(/^[+\d\s()-]+$/, "Please enter a valid phone number");

const TIMELINE = [
  { urdu: "ابتدائی رجسٹریشن", english: "Priority Registration Opens", detail: "Be among the first to register and secure your personalized product." },
  { urdu: "افتتاحی تقریب", english: "Grand Opening at Brands Village", detail: "Visit us in person at Brands Village, Sialkot. Every product sold includes the first owner's name." },
  { urdu: "محدود ایڈیشن", english: "Limited First-Owner Collection", detail: "A curated collection where each item carries your name — a mark of dignitas forever." },
];

const Pakistan = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [contactType, setContactType] = useState<"email" | "phone">("phone");
  const [contactValue, setContactValue] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const { trackEvent } = useAnalytics("/pakistan");
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    intervalRef.current = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % HERO_IMAGES.length);
    }, 5000);
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    const schema = contactType === "email" ? emailSchema : phoneSchema;
    const result = schema.safeParse(contactValue);
    if (!result.success) {
      setError(result.error.errors[0].message);
      return;
    }

    setSubmitting(true);
    try {
      const { error: dbError } = await supabase
        .from("waitlist_signups")
        .insert({ contact_type: contactType, contact_value: result.data, source: "pakistan" });
      if (dbError) throw dbError;
      setSuccess(true);
      trackEvent("waitlist_signup", { contact_type: contactType, source: "pakistan" });
    } catch (err) {
      console.error("Waitlist signup failed:", err);
      setError("Something went wrong. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="dark min-h-screen bg-background text-foreground">
      {/* Nav */}
      <nav className="fixed top-0 z-50 w-full border-b border-border/40 bg-background/80 backdrop-blur-xl">
        <div className="mx-auto flex h-16 md:h-20 max-w-7xl items-center justify-between px-4 md:px-6">
          <Link to="/pakistan">
            <img src={dignitasLogo} alt="Dignitas" className="h-10 md:h-12" />
          </Link>
          <div className="flex items-center gap-4">
            <Link to="/store" className="text-sm text-muted-foreground hover:text-primary transition-colors">
              Global Store
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative flex min-h-[75vh] md:min-h-[80vh] items-center justify-center pt-16 md:pt-20 overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide}
            className="absolute inset-0"
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1, ease: "easeInOut" }}
          >
            <img
              src={HERO_IMAGES[currentSlide]}
              alt=""
              className="h-full w-full object-cover"
            />
          </motion.div>
        </AnimatePresence>
        <div className="absolute inset-0 bg-black/60 z-[1]" />

        <div className="relative z-10 mx-auto max-w-4xl px-6 text-center">
          <motion.p
            className="mb-3 text-sm font-medium uppercase tracking-[0.3em] text-primary"
            initial="hidden" animate="visible" variants={fadeUp} custom={0}
          >
            سیالکوٹ سے دنیا تک
          </motion.p>
          <motion.h1
            className="mb-4 font-serif text-4xl md:text-5xl lg:text-7xl font-bold leading-tight text-white"
            initial="hidden" animate="visible" variants={fadeUp} custom={1}
          >
            آپ کا نام، آپ کی{" "}
            <span className="text-gold-gradient">عزت</span>
          </motion.h1>
          <motion.p
            className="mx-auto mb-2 max-w-2xl text-lg md:text-xl text-white/85 font-light"
            initial="hidden" animate="visible" variants={fadeUp} custom={2}
          >
            Your Name, Your Dignitas
          </motion.p>
          <motion.p
            className="mx-auto max-w-xl text-sm md:text-base text-white/70"
            initial="hidden" animate="visible" variants={fadeUp} custom={3}
          >
            For a limited time, every product from our Brands Village Sialkot storefront
            will carry the first owner's name — a permanent mark of honor and authenticity.
          </motion.p>

          <motion.div
            className="mt-8 flex justify-center gap-2"
            initial="hidden" animate="visible" variants={fadeUp} custom={4}
          >
            {HERO_IMAGES.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentSlide(idx)}
                className={`h-2 rounded-full transition-all duration-300 ${
                  idx === currentSlide ? "w-6 bg-primary" : "w-2 bg-white/40"
                }`}
                aria-label={`Go to slide ${idx + 1}`}
              />
            ))}
          </motion.div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gold-gradient opacity-30 z-10" />
      </section>

      {/* Personalization Feature */}
      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-5xl px-4 md:px-6">
          <motion.div
            className="text-center mb-14"
            initial="hidden" whileInView="visible" viewport={{ once: true }}
            variants={fadeUp} custom={0}
          >
            <p className="text-xs font-medium uppercase tracking-[0.25em] text-primary mb-3">
              محدود پیشکش · Limited Offer
            </p>
            <h2 className="font-serif text-3xl md:text-4xl font-bold mb-4">
              پہلے مالک کا نام — <span className="text-gold-gradient">ہمیشہ کے لیے</span>
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              The First Owner's Name — Forever
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                icon: <Star className="h-6 w-6 text-primary" />,
                urdu: "شخصی تصدیق",
                title: "Personalized Authentication",
                desc: "Your name is permanently inscribed on the NFC-authenticated Digital Product Passport. It travels with the product forever.",
              },
              {
                icon: <Smartphone className="h-6 w-6 text-primary" />,
                urdu: "ڈیجیٹل پاسپورٹ",
                title: "Digital Product Passport",
                desc: "Tap the NFC tag to instantly verify authenticity, see full supply chain data, and confirm the dignitas of the first owner.",
              },
              {
                icon: <MapPin className="h-6 w-6 text-primary" />,
                urdu: "سیالکوٹ سے",
                title: "Made in Sialkot",
                desc: "Products crafted with the world-renowned expertise of Sialkot's artisans — now with digital proof of origin and ownership.",
              },
            ].map((item, i) => (
              <motion.div
                key={item.title}
                className="rounded-xl border border-border/50 bg-card p-6 md:p-8 text-center"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
                custom={i + 1}
              >
                <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                  {item.icon}
                </div>
                <p className="text-primary text-sm font-medium mb-1" dir="rtl">{item.urdu}</p>
                <h3 className="font-serif text-lg font-bold mb-2">{item.title}</h3>
                <p className="text-sm text-muted-foreground">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Brands Village Announcement */}
      <section className="py-16 md:py-24 border-t border-border/30">
        <div className="mx-auto max-w-4xl px-4 md:px-6">
          <motion.div
            className="rounded-xl border border-primary/20 bg-gradient-to-b from-primary/5 to-transparent p-8 md:p-12 text-center"
            initial="hidden" whileInView="visible" viewport={{ once: true }}
            variants={fadeUp} custom={0}
          >
            <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 border border-primary/20">
              <MapPin className="h-8 w-8 text-primary" />
            </div>
            <p className="text-xs font-medium uppercase tracking-[0.25em] text-primary mb-3">
              جلد آ رہا ہے · Coming Soon
            </p>
            <h2 className="font-serif text-3xl md:text-4xl font-bold mb-4">
              Brands Village, <span className="text-gold-gradient">Sialkot</span>
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto mb-8">
              ہماری پہلی فزیکل دکان سیالکوٹ کے مشہور برانڈز ولیج میں کھل رہی ہے۔
            </p>
            <p className="text-sm text-muted-foreground max-w-lg mx-auto">
              Our first physical storefront is opening at Brands Village, Sialkot — the heartland
              of Pakistan's manufacturing excellence. Visit us to experience authenticated products
              crafted with dignitas, and be among the first to own a product with your name forever inscribed.
            </p>
          </motion.div>

          {/* Timeline */}
          <div className="mt-16 space-y-0">
            <motion.p
              className="text-center text-xs font-medium uppercase tracking-[0.25em] text-primary mb-10"
              initial="hidden" whileInView="visible" viewport={{ once: true }}
              variants={fadeUp} custom={0}
            >
              منصوبہ · Roadmap
            </motion.p>
            <div className="relative border-l-2 border-primary/20 ml-4 md:ml-0 md:mx-auto md:max-w-lg pl-8 space-y-10">
              {TIMELINE.map((step, i) => (
                <motion.div
                  key={step.english}
                  className="relative"
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  variants={fadeUp}
                  custom={i + 1}
                >
                  <div className="absolute -left-[2.55rem] top-1 h-4 w-4 rounded-full border-2 border-primary bg-background" />
                  <p className="text-primary text-sm font-semibold mb-0.5" dir="rtl">{step.urdu}</p>
                  <h3 className="font-serif text-lg font-bold mb-1">{step.english}</h3>
                  <p className="text-sm text-muted-foreground">{step.detail}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Example DPP */}
      <section className="pb-4 pt-4">
        <div className="mx-auto max-w-lg px-4 md:px-6 text-center">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={0}>
            <Link
              to="/product/NFC-7A3F-B2C1"
              className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/5 px-5 py-2.5 text-sm font-medium text-primary hover:bg-primary/10 transition-colors"
            >
              <Smartphone className="h-4 w-4" />
              ڈیجیٹل پروڈکٹ پاسپورٹ دیکھیں
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Waitlist */}
      <section className="py-10 md:py-24">
        <div className="mx-auto max-w-lg px-4 md:px-6">
          <motion.div
            className="rounded-xl border border-border/50 bg-card p-8 md:p-10 text-center"
            initial="hidden" whileInView="visible" viewport={{ once: true }}
            variants={fadeUp} custom={0}
          >
            {success ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex flex-col items-center gap-4 py-6"
              >
                <CheckCircle2 className="h-14 w-14 text-primary" />
                <h2 className="font-serif text-2xl font-bold">!آپ کی رجسٹریشن ہو گئی</h2>
                <p className="text-muted-foreground">
                  You're on the list! We'll notify you when Brands Village opens.
                </p>
              </motion.div>
            ) : (
              <>
                <p className="mb-2 text-xs font-medium uppercase tracking-[0.25em] text-primary">
                  ابھی رجسٹر کریں · Register Now
                </p>
                <h2 className="mb-3 font-serif text-2xl md:text-3xl font-bold">
                  سب سے پہلے جانیں
                </h2>
                <p className="text-sm text-foreground/80 mb-1">Be the First to Know</p>
                <p className="mb-8 text-sm text-muted-foreground">
                  Register to secure priority access when our Brands Village storefront opens.
                  Early registrants get exclusive first-owner personalization.
                </p>

                {/* Toggle */}
                <div className="mx-auto mb-6 flex w-fit rounded-lg border border-border/50 bg-secondary/20 p-1">
                  <button
                    type="button"
                    onClick={() => { setContactType("phone"); setError(""); }}
                    className={`flex items-center gap-1.5 rounded-md px-4 py-2 text-sm font-medium transition-all ${
                      contactType === "phone"
                        ? "bg-primary text-primary-foreground shadow-sm"
                        : "text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    <Phone className="h-4 w-4" /> Phone
                  </button>
                  <button
                    type="button"
                    onClick={() => { setContactType("email"); setError(""); }}
                    className={`flex items-center gap-1.5 rounded-md px-4 py-2 text-sm font-medium transition-all ${
                      contactType === "email"
                        ? "bg-primary text-primary-foreground shadow-sm"
                        : "text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    <Mail className="h-4 w-4" /> Email
                  </button>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                  <Input
                    type={contactType === "email" ? "email" : "tel"}
                    placeholder={contactType === "email" ? "you@example.com" : "+92 300 1234567"}
                    value={contactValue}
                    onChange={(e) => { setContactValue(e.target.value); setError(""); }}
                    className="h-12 text-center text-base"
                  />
                  {error && <p className="text-sm text-destructive">{error}</p>}
                  <Button
                    type="submit"
                    className="w-full h-12 bg-gold-gradient text-primary-foreground hover:opacity-90 text-base font-semibold"
                    disabled={submitting}
                  >
                    {submitting ? "...رجسٹر ہو رہا ہے" : "ابھی رجسٹر کریں — Register Now"}
                  </Button>
                </form>
              </>
            )}
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border/30 bg-card px-4 md:px-6 py-10">
        <div className="mx-auto max-w-7xl text-center">
          <img src={dignitasLogo} alt="Dignitas" className="mx-auto mb-4 h-10" />
          <p className="text-sm text-muted-foreground mb-1">Brands Village, Sialkot — جلد آ رہا ہے</p>
          <p className="text-xs text-muted-foreground">ہر پروڈکٹ NFC سے تصدیق شدہ · Every product NFC-verified with a Digital Product Passport.</p>
        </div>
      </footer>
    </div>
  );
};

export default Pakistan;
