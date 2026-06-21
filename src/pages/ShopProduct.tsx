import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, Loader2, Shield, Bell, MessageCircle, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { supabase } from "@/integrations/supabase/client";
import { storefrontApiRequest, PRODUCT_BY_HANDLE_QUERY, type ShopifyProduct } from "@/lib/shopify";
import { z } from "zod";

const emailSchema = z.string().trim().email("Please enter a valid email");

const ShopProduct = () => {
  const { handle } = useParams<{ handle: string }>();
  const [product, setProduct] = useState<ShopifyProduct["node"] | null>(null);
  const [loading, setLoading] = useState(true);
  const [selectedVariantIdx, setSelectedVariantIdx] = useState(0);
  const [notifyEmail, setNotifyEmail] = useState("");
  const [notifyError, setNotifyError] = useState("");
  const [notifySubmitting, setNotifySubmitting] = useState(false);
  const [notifySuccess, setNotifySuccess] = useState(false);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const data = await storefrontApiRequest(PRODUCT_BY_HANDLE_QUERY, { handle });
        const p = data?.data?.product || null;
        setProduct(p);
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

  const handleNotify = async (e: React.FormEvent) => {
    e.preventDefault();
    setNotifyError("");
    const parsed = emailSchema.safeParse(notifyEmail);
    if (!parsed.success) { setNotifyError(parsed.error.errors[0].message); return; }
    setNotifySubmitting(true);
    try {
      const { error } = await supabase
        .from("waitlist_signups" as never)
        .insert({ contact_type: "email", contact_value: parsed.data, source: `product_${handle}` } as never);
      if (error) throw error;
      setNotifySuccess(true);
    } catch {
      setNotifyError("Something went wrong. Please try again.");
    } finally {
      setNotifySubmitting(false);
    }
  };

  return (
    <div className="dark min-h-screen bg-background text-foreground">
      <SiteHeader />

      <main className="mx-auto max-w-6xl px-4 md:px-6 pt-24 md:pt-28 pb-20">
        <Link to="/store" className="mb-6 md:mb-8 inline-flex items-center gap-2 py-2 text-sm text-muted-foreground hover:text-primary transition-colors">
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

            {/* Trust badge — non-interactive */}
            <div className="mb-6 flex items-start gap-3 rounded-lg border border-primary/20 bg-primary/5 p-4">
              <Shield className="mt-0.5 h-5 w-5 flex-shrink-0 text-primary" />
              <div>
                <p className="text-sm font-medium text-foreground">Includes Digital Product Passport</p>
                <p className="mt-1 text-xs text-muted-foreground">
                  NFC-authenticated. Tap the tag on your product to view its Digital Product Passport.
                </p>
              </div>
            </div>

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
              asChild
            >
              <a href="https://wa.me/923091617191" target="_blank" rel="noreferrer">
                <MessageCircle className="mr-2 h-5 w-5" /> Inquire on WhatsApp
              </a>
            </Button>

            {/* Notify-me form */}
            <div className="mt-4 rounded-lg border border-border/40 bg-card/40 p-4">
              <div className="flex items-center gap-2 mb-2">
                <Bell className="h-4 w-4 text-primary" />
                <p className="text-sm font-medium">Notify me when ordering reopens</p>
              </div>
              {notifySuccess ? (
                <p className="text-sm text-primary inline-flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4" /> You're on the list.
                </p>
              ) : (
                <form onSubmit={handleNotify} className="flex gap-2">
                  <Input
                    type="email"
                    value={notifyEmail}
                    onChange={(e) => { setNotifyEmail(e.target.value); setNotifyError(""); }}
                    placeholder="you@example.com"
                    className="bg-background/50 border-border/50"
                  />
                  <Button type="submit" disabled={notifySubmitting} size="sm" className="bg-gold-gradient text-primary-foreground whitespace-nowrap">
                    {notifySubmitting ? <Loader2 className="h-4 w-4 animate-spin" /> : "Notify me"}
                  </Button>
                </form>
              )}
              {notifyError && <p className="mt-2 text-xs text-destructive">{notifyError}</p>}
            </div>

            <Separator className="my-6 bg-border/30" />

            <p className="text-sm leading-relaxed text-muted-foreground">{product.description}</p>
          </motion.div>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
};

export default ShopProduct;
