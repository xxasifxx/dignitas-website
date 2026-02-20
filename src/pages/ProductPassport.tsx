import { useParams } from "react-router-dom";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import {
  Shield,
  Leaf,
  Wrench,
  Zap,
  Recycle,
  MapPin,
  Calendar,
  Award,
  ExternalLink,
  ShieldCheck,
  Fingerprint,
  Loader2,
} from "lucide-react";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton";
import dignitasLogo from "@/assets/dignitas-logo.png";
import { useAnalytics } from "@/hooks/useAnalytics";
import { supabase } from "@/integrations/supabase/client";

interface ProductData {
  id: string;
  name: string;
  brand: string;
  category: string;
  sku: string;
  manufactured_date: string;
  origin: string;
  tag_id: string;
  verified: boolean;
  hero_image: string;
  brand_story: string;
  brand_values: string[];
  espr_durability: number;
  espr_repairability: number;
  espr_energy_efficiency: number;
  espr_recyclability: number;
  espr_overall_score: number;
  espr_durability_detail: string;
  espr_repairability_detail: string;
  espr_energy_efficiency_detail: string;
  espr_recyclability_detail: string;
  materials: { name: string; percentage: number; origin: string }[];
}

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.5, ease: "easeOut" as const },
  }),
};

const esprMetrics = [
  { key: "durability" as const, icon: Shield, label: "Durability" },
  { key: "repairability" as const, icon: Wrench, label: "Repairability" },
  { key: "energy_efficiency" as const, icon: Zap, label: "Energy Efficiency" },
  { key: "recyclability" as const, icon: Recycle, label: "Recyclability" },
];

function ScoreRing({ score, size = 100 }: { score: number; size?: number }) {
  const strokeWidth = 6;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (score / 100) * circumference;

  return (
    <div className="relative inline-flex items-center justify-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <circle cx={size / 2} cy={size / 2} r={radius} fill="none" stroke="hsl(var(--border))" strokeWidth={strokeWidth} />
        <motion.circle
          cx={size / 2} cy={size / 2} r={radius} fill="none"
          stroke="hsl(var(--primary))" strokeWidth={strokeWidth} strokeLinecap="round"
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset: offset }}
          transition={{ duration: 1.2, ease: "easeOut", delay: 0.3 }}
        />
      </svg>
      <span className="absolute font-serif text-2xl font-bold text-foreground">{score}</span>
    </div>
  );
}

const ProductPassport = () => {
  const { id } = useParams<{ id: string }>();
  const { trackEvent } = useAnalytics(`/product/${id}`);
  const [verificationAnimDone, setVerificationAnimDone] = useState(false);
  const [expandedMetric, setExpandedMetric] = useState<string | null>(null);
  const [product, setProduct] = useState<ProductData | null>(null);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    const fetchProduct = async () => {
      if (!id) { setNotFound(true); setLoading(false); return; }
      const { data, error } = await supabase
        .from("products")
        .select("*")
        .eq("id", id)
        .maybeSingle();
      if (error || !data) {
        setNotFound(true);
      } else {
        setProduct(data as unknown as ProductData);
      }
      setLoading(false);
    };
    fetchProduct();
  }, [id]);

  useEffect(() => {
    if (product?.verified) {
      const timer = setTimeout(() => setVerificationAnimDone(true), 2000);
      return () => clearTimeout(timer);
    }
  }, [product]);

  useEffect(() => {
    if (product) {
      trackEvent("passport_view", { product_id: id, brand: product.brand });
    }
  }, [product, id, trackEvent]);

  if (loading) {
    return (
      <div className="dark flex min-h-screen items-center justify-center bg-background text-foreground">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  if (notFound || !product) {
    return (
      <div className="dark flex min-h-screen items-center justify-center bg-background text-foreground">
        <div className="text-center px-6">
          <Fingerprint className="mx-auto mb-6 h-16 w-16 text-muted-foreground/40" />
          <h1 className="mb-3 font-serif text-3xl font-bold">Product Not Found</h1>
          <p className="text-muted-foreground">
            This product passport does not exist or the NFC tag may be invalid.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="dark min-h-screen bg-background text-foreground">
      {/* Verification Banner */}
      <motion.div
        className="fixed top-0 z-50 w-full"
        initial={{ y: -60 }}
        animate={{ y: 0 }}
        transition={{ delay: 0.5, type: "spring", stiffness: 200 }}
      >
        <div className={`flex items-center justify-center gap-2 py-3 text-sm font-medium transition-colors duration-700 ${
          verificationAnimDone
            ? "bg-emerald-900/90 text-emerald-100 backdrop-blur-md"
            : "bg-primary/90 text-primary-foreground backdrop-blur-md"
        }`}>
          {verificationAnimDone ? (
            <>
              <ShieldCheck className="h-4 w-4" />
              Authenticity Verified — Genuine Product
            </>
          ) : (
            <>
              <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 1, ease: "linear" }}>
                <Shield className="h-4 w-4" />
              </motion.div>
              Verifying authenticity…
            </>
          )}
        </div>
      </motion.div>

      {/* Hero Image */}
      <section className="relative pt-12">
        <div className="aspect-[4/3] w-full overflow-hidden sm:aspect-[16/9] sm:max-h-[500px]">
          <img src={product.hero_image} alt={product.name} className="h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />
        </div>
        <div className="absolute bottom-0 left-0 right-0 px-6 pb-8">
          <div className="mx-auto max-w-lg">
            <Badge className="mb-3 bg-primary/20 text-primary border-primary/30 hover:bg-primary/20">
              {product.category}
            </Badge>
            <h1 className="mb-2 font-serif text-3xl font-bold leading-tight sm:text-4xl">{product.name}</h1>
            <p className="text-lg text-muted-foreground">by {product.brand}</p>
          </div>
        </div>
      </section>

      {/* Product Details */}
      <section className="px-6 py-8">
        <div className="mx-auto max-w-lg space-y-4">
          <div className="grid grid-cols-2 gap-4">
            {[
              { icon: Fingerprint, label: "Tag ID", value: product.tag_id },
              { icon: Calendar, label: "Manufactured", value: new Date(product.manufactured_date).toLocaleDateString("en-GB", { month: "short", year: "numeric" }) },
              { icon: MapPin, label: "Origin", value: product.origin },
              { icon: Award, label: "SKU", value: product.sku },
            ].map((item) => (
              <div key={item.label} className="rounded-lg border border-border/50 bg-card p-4">
                <div className="mb-1 flex items-center gap-2 text-xs text-muted-foreground">
                  <item.icon className="h-3 w-3" />
                  {item.label}
                </div>
                <p className="text-sm font-medium">{item.value}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-lg px-6"><Separator className="bg-border/30" /></div>

      {/* ESPR Compliance */}
      <section className="px-6 py-10">
        <div className="mx-auto max-w-lg">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={0}>
            <p className="mb-2 text-xs font-medium uppercase tracking-[0.25em] text-primary">EU ESPR Compliance</p>
            <h2 className="mb-8 font-serif text-2xl font-bold">Digital Product Passport</h2>
          </motion.div>

          <motion.div
            className="mb-8 flex items-center gap-6 rounded-lg border border-primary/20 bg-card p-6"
            initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={1}
          >
            <ScoreRing score={product.espr_overall_score} />
            <div>
              <p className="text-sm text-muted-foreground">Overall ESPR Score</p>
              <p className="font-serif text-lg font-semibold">
                {product.espr_overall_score >= 80 ? "Excellent" : product.espr_overall_score >= 60 ? "Good" : "Fair"}
              </p>
              <p className="mt-1 text-xs text-muted-foreground">Based on EU Ecodesign for Sustainable Products Regulation criteria</p>
            </div>
          </motion.div>

          <div className="space-y-3">
            {esprMetrics.map((metric, i) => {
              const score = product[`espr_${metric.key}`] as number;
              const detail = product[`espr_${metric.key}_detail`] as string;
              const isExpanded = expandedMetric === metric.key;
              return (
                <motion.button
                  key={metric.key}
                  className="w-full rounded-lg border border-border/50 bg-card p-4 text-left transition-colors hover:border-primary/30"
                  onClick={() => setExpandedMetric(isExpanded ? null : metric.key)}
                  initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={i + 2}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="flex h-9 w-9 items-center justify-center rounded-full bg-primary/10 text-primary">
                        <metric.icon className="h-4 w-4" />
                      </div>
                      <div>
                        <p className="text-sm font-medium">{metric.label}</p>
                        <p className="text-xs text-muted-foreground">{score}/100</p>
                      </div>
                    </div>
                    <div className="w-24"><Progress value={score} className="h-2" /></div>
                  </div>
                  {isExpanded && (
                    <motion.p
                      className="mt-3 text-xs leading-relaxed text-muted-foreground"
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      transition={{ duration: 0.2 }}
                    >
                      {detail}
                    </motion.p>
                  )}
                </motion.button>
              );
            })}
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-lg px-6"><Separator className="bg-border/30" /></div>

      {/* Materials */}
      <section className="px-6 py-10">
        <div className="mx-auto max-w-lg">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={0}>
            <p className="mb-2 text-xs font-medium uppercase tracking-[0.25em] text-primary">Composition</p>
            <h2 className="mb-6 font-serif text-2xl font-bold">Materials</h2>
          </motion.div>
          <div className="space-y-3">
            {(product.materials as { name: string; percentage: number; origin: string }[]).map((mat, i) => (
              <motion.div
                key={mat.name}
                className="flex items-center justify-between rounded-lg border border-border/50 bg-card px-4 py-3"
                initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={i}
              >
                <div>
                  <p className="text-sm font-medium">{mat.name}</p>
                  <p className="text-xs text-muted-foreground"><MapPin className="mr-1 inline h-3 w-3" />{mat.origin}</p>
                </div>
                <span className="text-sm font-semibold text-primary">{mat.percentage}%</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-lg px-6"><Separator className="bg-border/30" /></div>

      {/* Brand Story */}
      <section className="px-6 py-10">
        <div className="mx-auto max-w-lg">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={0}>
            <p className="mb-2 text-xs font-medium uppercase tracking-[0.25em] text-primary">The Maker</p>
            <h2 className="mb-6 font-serif text-2xl font-bold">{product.brand}</h2>
          </motion.div>
          <motion.p
            className="mb-6 text-sm leading-relaxed text-muted-foreground"
            initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={1}
          >
            {product.brand_story}
          </motion.p>
          <motion.div
            className="flex flex-wrap gap-2"
            initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={2}
          >
            {product.brand_values.map((v) => (
              <Badge key={v} variant="outline" className="border-primary/30 text-primary">
                <Leaf className="mr-1 h-3 w-3" />{v}
              </Badge>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border/30 bg-card px-6 py-10">
        <div className="mx-auto max-w-lg text-center">
          <img src={dignitasLogo} alt="Dignitas" className="mx-auto mb-4 h-10" />
          <p className="mb-1 text-xs text-muted-foreground">Made with Dignitas — Verified by NFC Authentication</p>
          <p className="mb-4 text-xs text-muted-foreground">This Digital Product Passport complies with the EU Ecodesign for Sustainable Products Regulation (ESPR).</p>
          <a href="/manufacturers" className="inline-flex items-center gap-1 text-xs text-primary hover:underline">
            Become a Dignitas Partner<ExternalLink className="h-3 w-3" />
          </a>
        </div>
      </footer>
    </div>
  );
};

export default ProductPassport;
