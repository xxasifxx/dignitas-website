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
  Hash,
} from "lucide-react";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import dignitasLogo from "@/assets/dignitas-logo.png";
import { useAnalytics } from "@/hooks/useAnalytics";
import { supabase } from "@/integrations/supabase/client";

interface UnitData {
  id: string;
  template_id: string;
  tag_id: string;
  serial_number: string;
  manufactured_date: string;
  origin: string | null;
  verified: boolean;
  notes: string | null;
  first_owner: string | null;
}

interface TemplateData {
  id: string;
  name: string;
  brand: string;
  category: string;
  sku: string;
  origin: string;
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
  const { id, templateId } = useParams<{ id: string; templateId: string }>();
  const routeId = id || templateId;
  const isTemplateOnly = !!templateId;
  const { trackEvent } = useAnalytics(isTemplateOnly ? `/template/${templateId}` : `/product/${id}`);
  const [verificationAnimDone, setVerificationAnimDone] = useState(false);
  const [expandedMetric, setExpandedMetric] = useState<string | null>(null);
  const [unit, setUnit] = useState<UnitData | null>(null);
  const [template, setTemplate] = useState<TemplateData | null>(null);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    const fetchPassport = async () => {
      if (!routeId) { setNotFound(true); setLoading(false); return; }

      if (isTemplateOnly) {
        // Template-only view: fetch template directly by ID
        const { data: tmpl } = await supabase
          .from("product_templates")
          .select("*")
          .eq("id", routeId)
          .maybeSingle();

        if (!tmpl) { setNotFound(true); setLoading(false); return; }
        setTemplate(tmpl as unknown as TemplateData);
        setLoading(false);
        return;
      }

      // Unit-based view: lookup by UUID or tag_id
      let unitData: UnitData | null = null;
      const isUuid = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(routeId);

      if (isUuid) {
        const { data } = await supabase
          .from("product_units")
          .select("*")
          .eq("id", routeId)
          .maybeSingle();
        unitData = data as unknown as UnitData | null;
      }

      if (!unitData) {
        const { data } = await supabase
          .from("product_units")
          .select("*")
          .eq("tag_id", routeId)
          .maybeSingle();
        unitData = data as unknown as UnitData | null;
      }

      if (!unitData) { setNotFound(true); setLoading(false); return; }

      const { data: tmpl } = await supabase
        .from("product_templates")
        .select("*")
        .eq("id", unitData.template_id)
        .single();

      if (!tmpl) { setNotFound(true); setLoading(false); return; }

      setUnit(unitData);
      setTemplate(tmpl as unknown as TemplateData);
      setLoading(false);
    };
    fetchPassport();
  }, [routeId, isTemplateOnly]);

  useEffect(() => {
    if (unit?.verified) {
      const timer = setTimeout(() => setVerificationAnimDone(true), 2000);
      return () => clearTimeout(timer);
    }
  }, [unit]);

  useEffect(() => {
    if (unit && template) {
      trackEvent("passport_view", { unit_id: unit.id, template_id: template.id, brand: template.brand });
    }
  }, [unit, template, trackEvent]);

  if (loading) {
    return (
      <div className="dark flex min-h-screen items-center justify-center bg-background text-foreground">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  if (notFound || !template) {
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

  const displayOrigin = unit?.origin || template.origin;

  return (
    <div className="dark min-h-screen bg-background text-foreground">
      {/* Verification Banner — only for unit views */}
      {unit && (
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
      )}

      {/* Hero Image */}
      <section className={`relative ${unit ? 'pt-12' : 'pt-0'}`}>
        <div className="aspect-[4/3] w-full overflow-hidden sm:aspect-[16/9] sm:max-h-[500px]">
          <img src={template.hero_image} alt={template.name} className="h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />
        </div>
        <div className="absolute bottom-0 left-0 right-0 px-6 pb-8">
          <div className="mx-auto max-w-lg">
            <Badge className="mb-3 bg-primary/20 text-primary border-primary/30 hover:bg-primary/20">
              {template.category}
            </Badge>
            <h1 className="mb-2 font-serif text-3xl font-bold leading-tight sm:text-4xl">{template.name}</h1>
            <p className="text-lg text-muted-foreground">by {template.brand}</p>
          </div>
        </div>
      </section>

      {/* Product Details — unit-specific */}
      {unit && (
      <section className="px-6 py-8">
        <div className="mx-auto max-w-lg space-y-4">
          {unit.first_owner && (
            <motion.div
              className="rounded-lg border border-primary/30 bg-primary/5 p-4 text-center"
              initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={0}
            >
              <p className="text-xs text-muted-foreground mb-1">First Owner</p>
              <p className="font-serif text-lg font-bold text-primary">{unit.first_owner}</p>
              <p className="text-xs text-muted-foreground mt-1">This product's dignitas belongs to its first owner — permanently.</p>
            </motion.div>
          )}
          <div className="grid grid-cols-2 gap-4">
            {[
              { icon: Fingerprint, label: "Tag ID", value: unit.tag_id },
              { icon: Hash, label: "Serial Number", value: unit.serial_number },
              { icon: Calendar, label: "Manufactured", value: new Date(unit.manufactured_date).toLocaleDateString("en-GB", { month: "short", year: "numeric" }) },
              { icon: MapPin, label: "Origin", value: displayOrigin },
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
      )}

      {/* ESPR Compliance */}
      <section className="px-6 py-10">
        <div className="mx-auto max-w-lg">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={0}>
            <p className="mb-2 text-xs font-medium uppercase tracking-[0.25em] text-primary">EU ESPR Compliance</p>
            <h2 className="mb-8 font-serif text-2xl font-bold">Digital Product Passport</h2>
          </motion.div>

          {(() => {
            const bottleneckScore = Math.min(
              template.espr_durability,
              template.espr_repairability,
              template.espr_energy_efficiency,
              template.espr_recyclability
            );
            const tierLabel = bottleneckScore >= 80 ? "Prime" : bottleneckScore >= 60 ? "Good" : bottleneckScore >= 40 ? "Fair" : "Start";
            const bottleneckKey = esprMetrics.reduce((lowest, metric) => {
              const score = template[`espr_${metric.key}`] as number;
              const lowestScore = template[`espr_${lowest}`] as number;
              return score < lowestScore ? metric.key : lowest;
            }, esprMetrics[0].key);

            return (
              <>
                <motion.div
                  className="mb-8 flex items-center gap-6 rounded-lg border border-primary/20 bg-card p-6"
                  initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={1}
                >
                  <ScoreRing score={bottleneckScore} />
                  <div>
                    <p className="text-sm text-muted-foreground">ESPR Compliance Tier</p>
                    <p className="font-serif text-lg font-semibold">{tierLabel}</p>
                    <p className="mt-1 text-xs text-muted-foreground">
                      Tier is set by the lowest-scoring category, per EU ESPR non-compensatory rules
                    </p>
                  </div>
                </motion.div>

                <div className="space-y-3">
                  {esprMetrics.map((metric, i) => {
                    const score = template[`espr_${metric.key}`] as number;
                    const detail = template[`espr_${metric.key}_detail`] as string;
                    const isExpanded = expandedMetric === metric.key;
                    const isBottleneck = metric.key === bottleneckKey;
                    return (
                      <motion.button
                        key={metric.key}
                        className={`w-full rounded-lg border bg-card p-4 text-left transition-colors hover:border-primary/30 ${
                          isBottleneck ? "border-amber-500/50 ring-1 ring-amber-500/20" : "border-border/50"
                        }`}
                        onClick={() => setExpandedMetric(isExpanded ? null : metric.key)}
                        initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={i + 2}
                      >
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <div className={`flex h-9 w-9 items-center justify-center rounded-full ${
                              isBottleneck ? "bg-amber-500/10 text-amber-500" : "bg-primary/10 text-primary"
                            }`}>
                              <metric.icon className="h-4 w-4" />
                            </div>
                            <div>
                              <p className="text-sm font-medium">
                                {metric.label}
                                {isBottleneck && <span className="ml-2 text-xs text-amber-500">Bottleneck</span>}
                              </p>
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
              </>
            );
          })()}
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
            {(template.materials as { name: string; percentage: number; origin: string }[]).map((mat, i) => (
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
            <h2 className="mb-6 font-serif text-2xl font-bold">{template.brand}</h2>
          </motion.div>
          <motion.p
            className="mb-6 text-sm leading-relaxed text-muted-foreground"
            initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={1}
          >
            {template.brand_story}
          </motion.p>
          <motion.div
            className="flex flex-wrap gap-2"
            initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={2}
          >
            {template.brand_values.map((v) => (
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
          <div className="flex items-center justify-center gap-4">
            <a href="/store" className="inline-flex items-center gap-1 text-xs text-primary hover:underline">
              Visit Store<ExternalLink className="h-3 w-3" />
            </a>
            <span className="text-xs text-muted-foreground">·</span>
            <a href="/manufacturers" className="inline-flex items-center gap-1 text-xs text-primary hover:underline">
              Become a Dignitas Partner<ExternalLink className="h-3 w-3" />
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default ProductPassport;
