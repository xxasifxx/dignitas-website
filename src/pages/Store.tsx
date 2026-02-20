import { useState, useEffect, useCallback, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";
import { ShoppingCart, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CartDrawer } from "@/components/CartDrawer";
import { useCartStore } from "@/stores/cartStore";
import { storefrontApiRequest, PRODUCTS_QUERY, type ShopifyProduct } from "@/lib/shopify";
import { useAnalytics } from "@/hooks/useAnalytics";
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

const Store = () => {
  const [products, setProducts] = useState<ShopifyProduct[]>([]);
  const [loading, setLoading] = useState(true);
  const [currentSlide, setCurrentSlide] = useState(0);
  const addItem = useCartStore((s) => s.addItem);
  const isCartLoading = useCartStore((s) => s.isLoading);
  const { trackEvent } = useAnalytics("/store");
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  // Auto-advance carousel
  useEffect(() => {
    intervalRef.current = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % HERO_IMAGES.length);
    }, 5000);
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, []);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const data = await storefrontApiRequest(PRODUCTS_QUERY, { first: 50 });
        setProducts(data?.data?.products?.edges || []);
      } catch (err) {
        console.error("Failed to fetch products:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  const handleAddToCart = async (product: ShopifyProduct) => {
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
    trackEvent("add_to_cart", { product_id: product.node.id, title: product.node.title });
  };

  return (
    <div className="dark min-h-screen bg-background text-foreground">
      {/* Nav */}
      <nav className="fixed top-0 z-50 w-full border-b border-border/40 bg-background/80 backdrop-blur-xl">
        <div className="mx-auto flex h-16 md:h-20 max-w-7xl items-center justify-between px-4 md:px-6">
          <Link to="/store">
            <img src={dignitasLogo} alt="Dignitas" className="h-10 md:h-12" />
          </Link>
          <div className="flex items-center gap-3 md:gap-4">
            <Link to="/manufacturers" className="hidden sm:inline text-sm text-muted-foreground hover:text-primary transition-colors">
              For Manufacturers
            </Link>
            <CartDrawer />
          </div>
        </div>
      </nav>

      {/* Hero with background carousel */}
      <section className="relative flex min-h-[70vh] md:min-h-[70vh] items-center justify-center pt-16 md:pt-20 overflow-hidden">
        {/* Background images */}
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
        {/* Dark overlay */}
        <div className="absolute inset-0 bg-black/55 z-[1]" />

        {/* Hero text */}
        <div className="relative z-10 mx-auto max-w-4xl px-6 text-center">
          <motion.p
            className="mb-4 text-sm font-medium uppercase tracking-[0.3em] text-primary"
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            custom={0}
          >
            Authenticated Products
          </motion.p>
          <motion.h1
            className="mb-6 font-serif text-4xl md:text-5xl lg:text-6xl font-bold leading-tight text-white"
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            custom={1}
          >
            Shop with <span className="text-gold-gradient">Dignity</span>
          </motion.h1>
          <motion.p
            className="mx-auto max-w-xl text-base md:text-lg text-white/80"
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            custom={2}
          >
            Every product is NFC-authenticated with a Digital Product Passport.
            Tap to verify. Trust what you buy.
          </motion.p>

          {/* Dot indicators */}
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
      <section className="py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <motion.div
            className="mb-12 text-center"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            custom={0}
          >
            <p className="mb-2 text-xs font-medium uppercase tracking-[0.25em] text-primary">Our Collection</p>
            <h2 className="font-serif text-3xl font-bold md:text-4xl">Featured Products</h2>
          </motion.div>

          {loading ? (
            <div className="flex justify-center py-20">
              <Loader2 className="h-8 w-8 animate-spin text-primary" />
            </div>
          ) : products.length === 0 ? (
            <div className="py-20 text-center">
              <ShoppingCart className="mx-auto mb-4 h-12 w-12 text-muted-foreground/40" />
              <p className="text-lg text-muted-foreground">No products found</p>
              <p className="mt-2 text-sm text-muted-foreground">Products will appear here once added to the store.</p>
            </div>
          ) : (
            <div className="grid gap-6 md:gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {products.map((product, i) => {
                const image = product.node.images.edges[0]?.node;
                const price = product.node.priceRange.minVariantPrice;
                return (
                  <motion.div
                    key={product.node.id}
                    className="group rounded-lg border border-border/50 bg-card overflow-hidden transition-all hover:border-primary/30 hover:shadow-[0_0_40px_-10px_hsl(43_54%_51%_/_0.15)]"
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    variants={fadeUp}
                    custom={i}
                  >
                    <Link to={`/shop/${product.node.handle}`}>
                      <div className="aspect-square overflow-hidden bg-secondary/10">
                        {image ? (
                          <img src={image.url} alt={image.altText || product.node.title} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                        ) : (
                          <div className="flex h-full items-center justify-center text-muted-foreground">No image</div>
                        )}
                      </div>
                    </Link>
                    <div className="p-4 md:p-6">
                      <Link to={`/shop/${product.node.handle}`}>
                        <h3 className="mb-1 font-serif text-lg font-semibold hover:text-primary transition-colors">{product.node.title}</h3>
                      </Link>
                      <p className="mb-3 text-sm text-muted-foreground line-clamp-2">{product.node.description}</p>
                      <div className="flex items-center justify-between">
                        <p className="text-lg font-bold text-primary">
                          {price.currencyCode} {parseFloat(price.amount).toFixed(2)}
                        </p>
                        <Button
                          size="sm"
                          className="bg-gold-gradient text-primary-foreground hover:opacity-90"
                          onClick={() => handleAddToCart(product)}
                          disabled={isCartLoading}
                        >
                          {isCartLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : <>
                            <ShoppingCart className="mr-1 h-4 w-4" />
                            Add
                          </>}
                        </Button>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          )}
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
