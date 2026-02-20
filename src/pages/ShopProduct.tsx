import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, ShoppingCart, Loader2, Shield, Fingerprint } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { CartDrawer } from "@/components/CartDrawer";
import { useCartStore } from "@/stores/cartStore";
import { storefrontApiRequest, PRODUCT_BY_HANDLE_QUERY, type ShopifyProduct } from "@/lib/shopify";
import { supabase } from "@/integrations/supabase/client";
import dignitasLogo from "@/assets/dignitas-logo.png";

const ShopProduct = () => {
  const { handle } = useParams<{ handle: string }>();
  const [product, setProduct] = useState<ShopifyProduct["node"] | null>(null);
  const [loading, setLoading] = useState(true);
  const [selectedVariantIdx, setSelectedVariantIdx] = useState(0);
  const [passportUnitId, setPassportUnitId] = useState<string | null>(null);
  const addItem = useCartStore((s) => s.addItem);
  const isCartLoading = useCartStore((s) => s.isLoading);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const data = await storefrontApiRequest(PRODUCT_BY_HANDLE_QUERY, { handle });
        const p = data?.data?.product || null;
        setProduct(p);

        // Look up linked passport
        if (p?.id) {
          const { data: tmpl } = await supabase
            .from("product_templates")
            .select("id")
            .eq("shopify_product_id", p.id)
            .maybeSingle();

          if (tmpl) {
            const { data: unit } = await supabase
              .from("product_units")
              .select("id")
              .eq("template_id", tmpl.id)
              .limit(1)
              .maybeSingle();

            if (unit) setPassportUnitId(unit.id);
          }
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    if (handle) fetchProduct();
  }, [handle]);

  if (loading) {
    return (
      <div className="dark flex min-h-screen items-center justify-center bg-background">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  if (!product) {
    return (
      <div className="dark flex min-h-screen items-center justify-center bg-background text-foreground">
        <div className="text-center">
          <h1 className="mb-3 font-serif text-3xl font-bold">Product Not Found</h1>
          <Link to="/store" className="text-primary hover:underline">← Back to store</Link>
        </div>
      </div>
    );
  }

  const selectedVariant = product.variants.edges[selectedVariantIdx]?.node;
  const images = product.images.edges;

  const handleAddToCart = async () => {
    if (!selectedVariant) return;
    await addItem({
      product: { node: product },
      variantId: selectedVariant.id,
      variantTitle: selectedVariant.title,
      price: selectedVariant.price,
      quantity: 1,
      selectedOptions: selectedVariant.selectedOptions || [],
    });
  };

  return (
    <div className="dark min-h-screen bg-background text-foreground">
      <nav className="fixed top-0 z-50 w-full border-b border-border/40 bg-background/80 backdrop-blur-xl">
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6">
          <Link to="/store">
            <img src={dignitasLogo} alt="Dignitas" className="h-12" />
          </Link>
          <CartDrawer />
        </div>
      </nav>

      <main className="mx-auto max-w-6xl px-6 pt-28 pb-20">
        <Link to="/store" className="mb-8 inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors">
          <ArrowLeft className="h-4 w-4" /> Back to store
        </Link>

        <div className="grid gap-12 lg:grid-cols-2">
          {/* Images */}
          <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5 }}>
            {images.length > 0 ? (
              <div className="space-y-4">
                <div className="aspect-square overflow-hidden rounded-lg border border-border/50 bg-card">
                  <img src={images[0].node.url} alt={images[0].node.altText || product.title} className="h-full w-full object-cover" />
                </div>
                {images.length > 1 && (
                  <div className="grid grid-cols-4 gap-2">
                    {images.slice(1).map((img, i) => (
                      <div key={i} className="aspect-square overflow-hidden rounded-md border border-border/50">
                        <img src={img.node.url} alt={img.node.altText || ""} className="h-full w-full object-cover" />
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ) : (
              <div className="aspect-square flex items-center justify-center rounded-lg border border-border/50 bg-card text-muted-foreground">No image</div>
            )}
          </motion.div>

          {/* Details */}
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5, delay: 0.1 }}>
            <h1 className="mb-2 font-serif text-3xl font-bold md:text-4xl">{product.title}</h1>
            <p className="mb-6 text-2xl font-bold text-primary">
              {selectedVariant?.price.currencyCode} {parseFloat(selectedVariant?.price.amount || "0").toFixed(2)}
            </p>

            <div className="mb-6 flex items-center gap-2">
              <Shield className="h-4 w-4 text-primary" />
              <span className="text-sm text-muted-foreground">NFC-Authenticated · Digital Product Passport Included</span>
            </div>

            {passportUnitId && (
              <Link to={`/product/${passportUnitId}`}>
                <Button variant="outline" className="mb-6 w-full border-primary/30 text-primary hover:bg-primary/10">
                  <Fingerprint className="mr-2 h-4 w-4" />
                  View Digital Product Passport
                </Button>
              </Link>
            )}

            <Separator className="mb-6 bg-border/30" />

            {/* Variant selection */}
            {product.options.filter((o) => o.name !== "Title" || o.values.length > 1).map((option) => (
              <div key={option.name} className="mb-6">
                <p className="mb-2 text-sm font-medium">{option.name}</p>
                <div className="flex flex-wrap gap-2">
                  {option.values.map((value) => {
                    const variantIdx = product.variants.edges.findIndex((v) =>
                      v.node.selectedOptions.some((o) => o.name === option.name && o.value === value)
                    );
                    const isSelected = variantIdx === selectedVariantIdx;
                    return (
                      <button
                        key={value}
                        onClick={() => variantIdx >= 0 && setSelectedVariantIdx(variantIdx)}
                        className={`rounded-md border px-4 py-2 text-sm transition-colors ${
                          isSelected ? "border-primary bg-primary/10 text-primary" : "border-border/50 hover:border-primary/30"
                        }`}
                      >
                        {value}
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}

            <Button
              size="lg"
              className="w-full bg-gold-gradient text-primary-foreground hover:opacity-90"
              onClick={handleAddToCart}
              disabled={isCartLoading || !selectedVariant?.availableForSale}
            >
              {isCartLoading ? (
                <Loader2 className="h-5 w-5 animate-spin" />
              ) : !selectedVariant?.availableForSale ? (
                "Sold Out"
              ) : (
                <>
                  <ShoppingCart className="mr-2 h-5 w-5" />
                  Add to Cart
                </>
              )}
            </Button>

            <Separator className="my-6 bg-border/30" />

            <p className="text-sm leading-relaxed text-muted-foreground">{product.description}</p>
          </motion.div>
        </div>
      </main>
    </div>
  );
};

export default ShopProduct;
