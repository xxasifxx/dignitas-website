import { useParams } from "react-router-dom";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import {
  Shield,
  CheckCircle,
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
} from "lucide-react";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import dignitasLogo from "@/assets/dignitas-logo.png";
import { useAnalytics } from "@/hooks/useAnalytics";

// Sample product data keyed by ID
const PRODUCTS: Record<string, ProductData> = {
  "dignitas-001": {
    name: "Heritage Leather Weekender",
    brand: "Artisan & Co.",
    category: "Fashion & Accessories",
    sku: "AC-HLW-2026",
    manufacturedDate: "2026-01-15",
    origin: "Florence, Italy",
    tagId: "NFC-7A3F-B2C1",
    verified: true,
    heroImage: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=800&q=80",
    brandStory:
      "Artisan & Co. has been crafting fine leather goods in Florence since 1987. Every piece is hand-stitched by master artisans using vegetable-tanned leather sourced from local tanneries that have operated for generations. Our commitment to tradition means no two pieces are exactly alike — each carries the subtle marks of human craftsmanship.",
    brandValues: ["Handcrafted", "Sustainable Leather", "Fair Wages", "Zero Waste"],
    espr: {
      durability: 92,
      repairability: 88,
      energyEfficiency: 75,
      recyclability: 81,
      overallScore: 84,
      details: {
        durability: "Full-grain vegetable-tanned leather rated for 15+ years of regular use. Stress-tested at 50,000 flex cycles.",
        repairability: "All stitching is hand-sewn with accessible seams. Replacement hardware available. Repair guide included.",
        energyEfficiency: "Low-energy tanning process. Workshop powered by 60% renewable energy.",
        recyclability: "Leather is biodegradable. Metal hardware is separable and fully recyclable. No synthetic linings.",
      },
    },
    materials: [
      { name: "Full-grain leather", percentage: 72, origin: "Tuscany, Italy" },
      { name: "Brass hardware", percentage: 8, origin: "Birmingham, UK" },
      { name: "Organic cotton lining", percentage: 15, origin: "Gujarat, India" },
      { name: "Waxed thread", percentage: 5, origin: "Lyon, France" },
    ],
  },
  "dignitas-002": {
    name: "Meridian Ceramic Timepiece",
    brand: "Kairos Watches",
    category: "Accessories & Jewelry",
    sku: "KW-MCT-2026",
    manufacturedDate: "2026-02-01",
    origin: "Pforzheim, Germany",
    tagId: "NFC-9D4E-A1F8",
    verified: true,
    heroImage: "https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=800&q=80",
    brandStory:
      "Kairos Watches emerged from a collective of former Swiss and German watchmakers who wanted to prove that exceptional timepieces could be made with radical environmental responsibility. Every Kairos watch uses conflict-free materials, solar-assisted movements, and ceramic cases that outlast steel.",
    brandValues: ["Conflict-Free", "Solar Movement", "Lifetime Warranty", "Carbon Neutral"],
    espr: {
      durability: 96,
      repairability: 90,
      energyEfficiency: 88,
      recyclability: 72,
      overallScore: 87,
      details: {
        durability: "Ceramic case rated to 10 ATM. Sapphire crystal. Movement certified for 20-year service life.",
        repairability: "Modular movement design. Battery and crystal replaceable at any authorized service point.",
        energyEfficiency: "Solar-assisted quartz movement reduces battery replacements by 80%.",
        recyclability: "Ceramic case is inert and long-lasting. Strap and packaging fully recyclable.",
      },
    },
    materials: [
      { name: "Zirconia ceramic", percentage: 45, origin: "Pforzheim, Germany" },
      { name: "Sapphire crystal", percentage: 10, origin: "Lucerne, Switzerland" },
      { name: "Recycled steel", percentage: 25, origin: "Solingen, Germany" },
      { name: "Organic leather strap", percentage: 20, origin: "Córdoba, Spain" },
    ],
  },
};

interface ProductData {
  name: string;
  brand: string;
  category: string;
  sku: string;
  manufacturedDate: string;
  origin: string;
  tagId: string;
  verified: boolean;
  heroImage: string;
  brandStory: string;
  brandValues: string[];
  espr: {
    durability: number;
    repairability: number;
    energyEfficiency: number;
    recyclability: number;
    overallScore: number;
    details: {
      durability: string;
      repairability: string;
      energyEfficiency: string;
      recyclability: string;
    };
  };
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

const esprIcons = {
  durability: Shield,
  repairability: Wrench,
  energyEfficiency: Zap,
  recyclability: Recycle,
};

const esprLabels = {
  durability: "Durability",
  repairability: "Repairability",
  energyEfficiency: "Energy Efficiency",
  recyclability: "Recyclability",
};

function ScoreRing({ score, size = 100 }: { score: number; size?: number }) {
  const strokeWidth = 6;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (score / 100) * circumference;

  return (
    <div className="relative inline-flex items-center justify-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="hsl(var(--border))"
          strokeWidth={strokeWidth}
        />
        <motion.circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="hsl(var(--primary))"
          strokeWidth={strokeWidth}
          strokeLinecap="round"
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

  const product = id ? PRODUCTS[id] : undefined;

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

  if (!product) {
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
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
              >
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
          <img
            src={product.heroImage}
            alt={product.name}
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />
        </div>
        <div className="absolute bottom-0 left-0 right-0 px-6 pb-8">
          <div className="mx-auto max-w-lg">
            <Badge className="mb-3 bg-primary/20 text-primary border-primary/30 hover:bg-primary/20">
              {product.category}
            </Badge>
            <h1 className="mb-2 font-serif text-3xl font-bold leading-tight sm:text-4xl">
              {product.name}
            </h1>
            <p className="text-lg text-muted-foreground">by {product.brand}</p>
          </div>
        </div>
      </section>

      {/* Product Details */}
      <section className="px-6 py-8">
        <div className="mx-auto max-w-lg space-y-4">
          <div className="grid grid-cols-2 gap-4">
            {[
              { icon: Fingerprint, label: "Tag ID", value: product.tagId },
              { icon: Calendar, label: "Manufactured", value: new Date(product.manufacturedDate).toLocaleDateString("en-GB", { month: "short", year: "numeric" }) },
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

      <div className="mx-auto max-w-lg px-6">
        <Separator className="bg-border/30" />
      </div>

      {/* ESPR Compliance */}
      <section className="px-6 py-10">
        <div className="mx-auto max-w-lg">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            custom={0}
          >
            <p className="mb-2 text-xs font-medium uppercase tracking-[0.25em] text-primary">
              EU ESPR Compliance
            </p>
            <h2 className="mb-8 font-serif text-2xl font-bold">
              Digital Product Passport
            </h2>
          </motion.div>

          {/* Overall Score */}
          <motion.div
            className="mb-8 flex items-center gap-6 rounded-lg border border-primary/20 bg-card p-6"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            custom={1}
          >
            <ScoreRing score={product.espr.overallScore} />
            <div>
              <p className="text-sm text-muted-foreground">Overall ESPR Score</p>
              <p className="font-serif text-lg font-semibold">Excellent</p>
              <p className="mt-1 text-xs text-muted-foreground">
                Based on EU Ecodesign for Sustainable Products Regulation criteria
              </p>
            </div>
          </motion.div>

          {/* Individual Metrics */}
          <div className="space-y-3">
            {(["durability", "repairability", "energyEfficiency", "recyclability"] as const).map(
              (key, i) => {
                const Icon = esprIcons[key];
                const score = product.espr[key];
                const isExpanded = expandedMetric === key;
                return (
                  <motion.button
                    key={key}
                    className="w-full rounded-lg border border-border/50 bg-card p-4 text-left transition-colors hover:border-primary/30"
                    onClick={() => setExpandedMetric(isExpanded ? null : key)}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    variants={fadeUp}
                    custom={i + 2}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="flex h-9 w-9 items-center justify-center rounded-full bg-primary/10 text-primary">
                          <Icon className="h-4 w-4" />
                        </div>
                        <div>
                          <p className="text-sm font-medium">{esprLabels[key]}</p>
                          <p className="text-xs text-muted-foreground">{score}/100</p>
                        </div>
                      </div>
                      <div className="w-24">
                        <Progress value={score} className="h-2" />
                      </div>
                    </div>
                    {isExpanded && (
                      <motion.p
                        className="mt-3 text-xs leading-relaxed text-muted-foreground"
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        transition={{ duration: 0.2 }}
                      >
                        {product.espr.details[key]}
                      </motion.p>
                    )}
                  </motion.button>
                );
              }
            )}
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-lg px-6">
        <Separator className="bg-border/30" />
      </div>

      {/* Materials */}
      <section className="px-6 py-10">
        <div className="mx-auto max-w-lg">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            custom={0}
          >
            <p className="mb-2 text-xs font-medium uppercase tracking-[0.25em] text-primary">
              Composition
            </p>
            <h2 className="mb-6 font-serif text-2xl font-bold">Materials</h2>
          </motion.div>
          <div className="space-y-3">
            {product.materials.map((mat, i) => (
              <motion.div
                key={mat.name}
                className="flex items-center justify-between rounded-lg border border-border/50 bg-card px-4 py-3"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
                custom={i}
              >
                <div>
                  <p className="text-sm font-medium">{mat.name}</p>
                  <p className="text-xs text-muted-foreground">
                    <MapPin className="mr-1 inline h-3 w-3" />
                    {mat.origin}
                  </p>
                </div>
                <span className="text-sm font-semibold text-primary">{mat.percentage}%</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-lg px-6">
        <Separator className="bg-border/30" />
      </div>

      {/* Brand Story */}
      <section className="px-6 py-10">
        <div className="mx-auto max-w-lg">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            custom={0}
          >
            <p className="mb-2 text-xs font-medium uppercase tracking-[0.25em] text-primary">
              The Maker
            </p>
            <h2 className="mb-6 font-serif text-2xl font-bold">{product.brand}</h2>
          </motion.div>
          <motion.p
            className="mb-6 text-sm leading-relaxed text-muted-foreground"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            custom={1}
          >
            {product.brandStory}
          </motion.p>
          <motion.div
            className="flex flex-wrap gap-2"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            custom={2}
          >
            {product.brandValues.map((v) => (
              <Badge
                key={v}
                variant="outline"
                className="border-primary/30 text-primary"
              >
                <Leaf className="mr-1 h-3 w-3" />
                {v}
              </Badge>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border/30 bg-card px-6 py-10">
        <div className="mx-auto max-w-lg text-center">
          <img src={dignitasLogo} alt="Dignitas" className="mx-auto mb-4 h-10" />
          <p className="mb-1 text-xs text-muted-foreground">
            Made with Dignitas — Verified by NFC Authentication
          </p>
          <p className="mb-4 text-xs text-muted-foreground">
            This Digital Product Passport complies with the EU Ecodesign for Sustainable Products Regulation (ESPR).
          </p>
          <a
            href="/manufacturers"
            className="inline-flex items-center gap-1 text-xs text-primary hover:underline"
          >
            Become a Dignitas Partner
            <ExternalLink className="h-3 w-3" />
          </a>
        </div>
      </footer>
    </div>
  );
};

export default ProductPassport;
