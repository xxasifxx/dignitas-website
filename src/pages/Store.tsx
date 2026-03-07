import { useState, useEffect, useRef, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";
import { CheckCircle2, Mail, Phone, Smartphone, ArrowRight, ShoppingCart, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { CartDrawer } from "@/components/CartDrawer";
import { useCartStore } from "@/stores/cartStore";
import { useAnalytics } from "@/hooks/useAnalytics";
import { supabase } from "@/integrations/supabase/client";
import { storefrontApiRequest, PRODUCTS_QUERY, type ShopifyProduct } from "@/lib/shopify";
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
    transition: { delay: i * 0.1, duration: 0.5, ease: "easeOut" as const },
  }),
};

const emailSchema = z.string().trim().email("Please enter a valid email");
const phoneSchema = z
  .string()
  .trim()
  .min(7, "Phone number is too short")
  .max(20, "Phone number is too long")
  .regex(/^[+\d\s()-]+$/, "Please enter a valid phone number");

const CATEGORIES = [
  { label: "All", value: "all" },
  { label: "Office Furniture", value: "Office Furniture" },
  { label: "Hair Care", value: "Hair Care" },
  { label: "Skin Care", value: "Skin Care" },
] as const;

const Store = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [contactType, setContactType] = useState<"email" | "phone">("email");
  const [contactValue, setContactValue] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [notifyEmail, setNotifyEmail] = useState("");
  const [notifyError, setNotifyError] = useState("");
  const [notifySubmitting, setNotifySubmitting] = useState(false);
  const [notifySuccess, setNotifySuccess] = useState(false);
  const [products, setProducts] = useState<ShopifyProduct[]>([]);
  const [productsLoading, setProductsLoading] = useState(true);
  const { trackEvent } = useAnalytics("/store");
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const addItem = useCartStore((s) => s.addItem);
  const isCartLoading = useCartStore((s) => s.isLoading);

  // Auto-advance carousel
  useEffect(() => {
    intervalRef.current = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % HERO_IMAGES.length);
    }, 5000);
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, []);

  // Fetch products
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const data = await storefrontApiRequest(PRODUCTS_QUERY, { first: 50 });
        setProducts(data?.data?.products?.edges || []);
      } catch (err) {
        console.error("Failed to fetch products:", err);
      } finally {
        setProductsLoading(false);
      }
    };
    fetchProducts();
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
        .from("waitlist_signups" as any)
        .insert({ contact_type: contactType, contact_value: result.data } as any);
      if (dbError) throw dbError;
      setSuccess(true);
      trackEvent("waitlist_signup", { contact_type: contactType });
    } catch (err) {
      console.error("Waitlist signup failed:", err);
      setError("Something went wrong. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleNotifySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setNotifyError("");
    const result = emailSchema.safeParse(notifyEmail);
    if (!result.success) {
      setNotifyError(result.error.errors[0].message);
      return;
    }
    setNotifySubmitting(true);
    try {
      const { error: dbError } = await supabase
        .from("waitlist_signups" as any)
        .insert({ contact_type: "email", contact_value: result.data, source: "new_products" } as any);
      if (dbError) throw dbError;
      setNotifySuccess(true);
      trackEvent("notify_signup", { source: "new_products" });
    } catch {
      setNotifyError("Something went wrong. Please try again.");
    } finally {
      setNotifySubmitting(false);
    }
  };

  const handleQuickAdd = async (product: ShopifyProduct) => {
    const variant = product.node.variants.edges[0]?.node;
    if (!variant) return;
    await addItem({
      product,
      variantId: variant.id,
      variantTitle: variant.title,
      price: variant.price,
      quantity: 1,
      selectedOptions: variant.selectedOptions || [],
    });
  };

  const filteredProducts = useMemo(() => {
    if (selectedCategory === "all") return products;
    return products.filter((p) => p.node.productType === selectedCategory);
  }, [products, selectedCategory]);

  return (
    <div className="dark min-h-screen bg-background text-foreground">
      {/* Nav */}
      <nav className="fixed top-0 z-50 w-full border-b border-border/40 bg-background/80 backdrop-blur-xl">
        <div className="mx-auto flex h-16 md:h-20 max-w-7xl items-center justify-between px-4 md:px-6">
          <Link to="/store">
            <img src={dignitasLogo} alt="Dignitas" className="h-10 md:h-12" />
          </Link>
          <div className="flex items-center gap-4">
            <Link to="/custom" className="hidden sm:inline text-sm text-muted-foreground hover:text-primary transition-colors">
              Made to Order
            </Link>
            <Link to="/manufacturers" className="hidden sm:inline text-sm text-muted-foreground hover:text-primary transition-colors">
              For Manufacturers
            </Link>
            <CartDrawer />
          </div>
        </div>
      </nav>

      {/* Hero with background carousel */}
      <section className="relative flex min-h-[70vh] md:min-h-[70vh] items-center justify-center pt-16 md:pt-20 overflow-hidden">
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
        <div className="absolute inset-0 bg-black/55 z-[1]" />

        <div className="relative z-10 mx-auto max-w-4xl px-6 text-center">
          <motion.p
            className="mb-4 text-sm font-medium uppercase tracking-[0.3em] text-primary"
            initial="hidden" animate="visible" variants={fadeUp} custom={0}
          >
            Know What You're Buying
          </motion.p>
          <motion.h1
            className="mb-6 font-serif text-4xl md:text-5xl lg:text-6xl font-bold leading-tight text-white"
            initial="hidden" animate="visible" variants={fadeUp} custom={1}
          >
            Real Products. <span className="text-gold-gradient">Proven.</span>
          </motion.h1>
          <motion.p
            className="mx-auto max-w-xl text-base md:text-lg text-white/80"
            initial="hidden" animate="visible" variants={fadeUp} custom={2}
          >
            Tap your phone on any Dignitas product to see exactly where it came from,
            what it's made of, and that it's the real thing.
          </motion.p>

          <div className="mt-8 flex justify-center gap-2">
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
          </div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gold-gradient opacity-30 z-10" />
      </section>

      {/* Products */}
      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <motion.div
            className="mb-12 text-center"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            custom={0}
          >
            <p className="mb-2 text-xs font-medium uppercase tracking-[0.25em] text-primary">
              Curated Collection
            </p>
            <h2 className="font-serif text-3xl md:text-4xl font-bold">
              Our Products
            </h2>
          </motion.div>

          {/* Category Tabs */}
          <div className="mb-10 flex justify-center">
            <div className="flex flex-wrap justify-center gap-2 rounded-lg border border-border/50 bg-secondary/20 p-1.5">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat.value}
                  type="button"
                  onClick={() => setSelectedCategory(cat.value)}
                  className={`rounded-md px-4 py-2 text-sm font-medium transition-all ${
                    selectedCategory === cat.value
                      ? "bg-primary text-primary-foreground shadow-sm"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </div>

          {productsLoading ? (
            <div className="flex justify-center py-20">
              <Loader2 className="h-8 w-8 animate-spin text-primary" />
            </div>
          ) : filteredProducts.length === 0 ? (
            <p className="text-center text-muted-foreground py-20">No products found in this category.</p>
          ) : (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {filteredProducts.map((product, i) => {
                const p = product.node;
                const image = p.images.edges[0]?.node;
                const price = p.priceRange.minVariantPrice;
                const variant = p.variants.edges[0]?.node;

                return (
                  <motion.div
                    key={p.id}
                    className="group rounded-xl border border-border/50 bg-card overflow-hidden transition-colors hover:border-primary/30"
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    variants={fadeUp}
                    custom={i}
                  >
                    <Link to={`/shop/${p.handle}`} className="block">
                      <div className="aspect-square bg-secondary/10 overflow-hidden">
                        {image ? (
                          <img
                            src={image.url}
                            alt={image.altText || p.title}
                            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                          />
                        ) : (
                          <div className="flex h-full items-center justify-center text-muted-foreground">
                            No image
                          </div>
                        )}
                      </div>
                    </Link>
                    <div className="p-5">
                      <Link to={`/shop/${p.handle}`}>
                        <h3 className="mb-1 font-serif text-lg font-semibold group-hover:text-primary transition-colors">
                          {p.title}
                        </h3>
                      </Link>
                      <p className="mb-4 text-lg font-bold text-primary">
                        {price.currencyCode} {parseFloat(price.amount).toLocaleString()}
                      </p>
                      <Button
                        size="sm"
                        className="w-full bg-gold-gradient text-primary-foreground hover:opacity-90"
                        onClick={() => handleQuickAdd(product)}
                        disabled={isCartLoading || !variant?.availableForSale}
                      >
                        {!variant?.availableForSale ? (
                          "Sold Out"
                        ) : (
                          <>
                            <ShoppingCart className="mr-2 h-4 w-4" />
                            Add to Cart
                          </>
                        )}
                      </Button>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          )}

          {/* Coming Soon banner */}
          <motion.div
            className="mt-12 rounded-xl border border-dashed border-primary/30 bg-primary/5 px-6 py-10 text-center"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <p className="font-serif text-2xl font-semibold text-foreground">More Products Coming Soon</p>
            <p className="mt-2 text-sm text-muted-foreground">
              We're expanding our catalog with new brands and categories. Get notified when they drop.
            </p>

            {notifySuccess ? (
              <div className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-primary">
                <CheckCircle2 className="h-4 w-4" />
                You're on the list! We'll notify you.
              </div>
            ) : (
              <form onSubmit={handleNotifySubmit} className="mx-auto mt-5 flex max-w-md gap-2">
                <Input
                  type="email"
                  placeholder="Enter your email"
                  value={notifyEmail}
                  onChange={(e) => { setNotifyEmail(e.target.value); setNotifyError(""); }}
                  className="flex-1 border-border/50 bg-background/50"
                />
                <Button
                  type="submit"
                  size="sm"
                  className="bg-gold-gradient text-primary-foreground hover:opacity-90 whitespace-nowrap"
                  disabled={notifySubmitting}
                >
                  {notifySubmitting ? <Loader2 className="h-4 w-4 animate-spin" /> : "Notify Me"}
                </Button>
              </form>
            )}
            {notifyError && <p className="mt-2 text-xs text-destructive">{notifyError}</p>}
          </motion.div>
        </div>
      </section>

      {/* Example Product Passport */}
      <section className="pb-4">
        <div className="mx-auto max-w-lg px-4 md:px-6 text-center">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={0}>
            <Link
              to="/template/chair-959-r"
              className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/5 px-5 py-2.5 text-sm font-medium text-primary hover:bg-primary/10 transition-colors"
            >
              <Smartphone className="h-4 w-4" />
              See an example Digital Product Passport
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
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            custom={0}
          >
            {success ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex flex-col items-center gap-4 py-6"
              >
                <CheckCircle2 className="h-14 w-14 text-primary" />
                <h2 className="font-serif text-2xl font-bold">You're on the list!</h2>
                <p className="text-muted-foreground">
                  We'll notify you as soon as the Dignitas shop opens.
                </p>
              </motion.div>
            ) : (
              <>
                <p className="mb-2 text-xs font-medium uppercase tracking-[0.25em] text-primary">
                  Coming Soon
                </p>
                <h2 className="mb-3 font-serif text-2xl md:text-3xl font-bold">
                  Be the First to Know
                </h2>
                <p className="mb-8 text-sm text-muted-foreground">
                  Dignitas is launching a curated collection of NFC-authenticated products.
                  Sign up to get notified when we go live.
                </p>

                {/* Toggle */}
                <div className="mx-auto mb-6 flex w-fit rounded-lg border border-border/50 bg-secondary/20 p-1">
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
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                  <Input
                    type={contactType === "email" ? "email" : "tel"}
                    placeholder={contactType === "email" ? "you@example.com" : "+1 (555) 123-4567"}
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
                    {submitting ? "Signing up…" : "Notify Me"}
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
          <p className="text-xs text-muted-foreground">Every product is NFC-verified with a Digital Product Passport.</p>
        </div>
      </footer>
    </div>
  );
};

export default Store;
