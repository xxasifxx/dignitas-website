import { useState, useMemo, useEffect } from "react";
import { useSearchParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { CheckCircle2, Loader2, MessageCircle } from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { supabase } from "@/integrations/supabase/client";
import { PATHWAYS, BUNDLES, SERVICES, getService, getBundle, getPathway, getPlatform, paymentPlans } from "@/data/catalog";
import { useAnalytics } from "@/hooks/useAnalytics";
import { useDocumentTitle } from "@/hooks/useDocumentTitle";
import { z } from "zod";

const schema = z.object({
  name: z.string().trim().min(1, "Name is required").max(100),
  company: z.string().trim().min(1, "Company is required").max(150),
  email: z.string().trim().email("Valid email required").max(255),
  phone: z.string().trim().max(30).optional().or(z.literal("")),
});

const Inquire = () => {
  useDocumentTitle("Start an Inquiry — JITTS");
  const [params] = useSearchParams();
  const { trackEvent } = useAnalytics("/inquire");

  const initialPathway = (params.get("pathway") || "") as "" | "foundation" | "sovereign" | "dignitas";
  // ?bundles=a,b,c (CSV from Find Your Fit) takes precedence; ?bundle=slug kept for back-compat.
  const initialBundlesCsv = params.get("bundles") || "";
  const initialBundlesList = initialBundlesCsv.split(",").filter(Boolean);
  const initialBundle = initialBundlesList[0] || params.get("bundle") || "";
  const extraBundles = initialBundlesList.slice(1);
  const initialServices = (params.get("services") || "").split(",").filter(Boolean);
  const initialAddon = params.get("addon") || "";
  const initialPlatforms = (params.get("platforms") || "").split(",").filter(Boolean);
  const initialCustomPlatform = params.get("customPlatform") || "";
  const initialRecurring = (params.get("recurring") || "").split(",").filter(Boolean);

  const addonBundle = initialAddon ? getBundle(initialAddon) : undefined;
  const extraBundleNotes = extraBundles
    .map((slug) => getBundle(slug))
    .filter(Boolean)
    .map((b) => `+ ${b!.name} ($${b!.investment.toLocaleString()})`)
    .join("\n");
  const platformNotes = initialPlatforms
    .map((id) => getPlatform(id))
    .filter(Boolean)
    .map((p) => {
      const passLine = p!.passThroughFee > 0
        ? ` (+ $${p!.passThroughFee.toLocaleString()} ${p!.passThroughLabel} \u2014 paid directly to platform)`
        : "";
      return `- ${p!.label}: $${p!.laborFee.toLocaleString()} labor${passLine}`;
    })
    .join("\n");
  const recurringNotes = initialRecurring
    .map((slug) => getService(slug))
    .filter(Boolean)
    .map((s) => `- ${s!.title}: $${s!.price.amount}/mo (opt-in, starts month 2)`)
    .join("\n");
  const initialNotesParts = [
    addonBundle
      ? `Recommended add-on from your proposal: ${addonBundle.name} ($${addonBundle.investment.toLocaleString()}).`
      : null,
    extraBundleNotes
      ? `Additional bundles in your proposal:\n${extraBundleNotes}`
      : null,
    platformNotes ? `Platforms selected:\n${platformNotes}` : null,
    initialCustomPlatform ? `Other platform requested (to be priced on the call): ${initialCustomPlatform}` : null,
    recurringNotes ? `Ongoing management you opted into (starts month 2):\n${recurringNotes}` : null,
  ].filter(Boolean);
  const initialNotes = initialNotesParts.join("\n\n");

  // If a bundle is preselected via URL, infer its pathway for context.
  const inferredPathway = initialPathway || (initialBundle ? getBundle(initialBundle)?.pathway ?? "" : "");
  const [pathway, setPathway] = useState<string>(inferredPathway);
  const [bundle, setBundle] = useState<string>(initialBundle);
  const [services, setServices] = useState<string[]>(initialServices);
  const [planMonths, setPlanMonths] = useState<string>("1");
  const [form, setForm] = useState({ name: "", company: "", email: "", phone: "", notes: initialNotes });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    trackEvent("view_inquire", { pathway, bundle });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const relevantBundles = useMemo(
    () => (pathway ? BUNDLES.filter((b) => b.pathway === pathway) : BUNDLES),
    [pathway]
  );

  const relevantServices = useMemo(
    () => (pathway ? SERVICES.filter((s) => s.pathwayTags.includes(pathway as never)) : SERVICES),
    [pathway]
  );

  const bundlePlans = useMemo(() => {
    const b = bundle ? getBundle(bundle) : undefined;
    return b ? paymentPlans(b.investment) : [];
  }, [bundle]);

  useEffect(() => {
    // Reset plan when bundle changes and current plan isn't offered.
    if (!bundlePlans.some((p) => String(p.months) === planMonths)) {
      setPlanMonths("1");
    }
  }, [bundlePlans, planMonths]);

  const toggleService = (slug: string) => {
    setServices((prev) => (prev.includes(slug) ? prev.filter((s) => s !== slug) : [...prev, slug]));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = schema.safeParse(form);
    if (!parsed.success) {
      const errs: Record<string, string> = {};
      parsed.error.errors.forEach((er) => { errs[er.path[0] as string] = er.message; });
      setErrors(errs);
      return;
    }
    setErrors({});
    setSubmitting(true);
    try {
      const pathwayName = pathway ? getPathway(pathway as never)?.name : null;
      const bundleName = bundle ? getBundle(bundle as never)?.name : null;
      const serviceNames = services.map((s) => getService(s)?.title).filter(Boolean);
      const chosenPlan = bundlePlans.find((p) => String(p.months) === planMonths);
      const planLine = chosenPlan && chosenPlan.months > 1
        ? `Payment plan: ${chosenPlan.months}× $${chosenPlan.perMonth}/mo${chosenPlan.feePercent ? ` (+${chosenPlan.feePercent}% admin)` : " (0% interest)"}`
        : bundleName ? "Payment plan: Pay in full" : null;

      const messageLines = [
        pathwayName ? `Pathway: ${pathwayName}` : null,
        bundleName ? `Bundle: ${bundleName}` : null,
        planLine,
        serviceNames.length ? `Services of interest:\n - ${serviceNames.join("\n - ")}` : null,
        form.notes ? `\nNotes:\n${form.notes}` : null,
      ].filter(Boolean).join("\n\n");

      const { error } = await supabase.from("manufacturer_leads").insert({
        name: form.name,
        company: form.company,
        email: form.email,
        phone: form.phone || null,
        category: pathway || null,
        message: messageLines || form.notes || null,
      });
      if (error) throw error;
      trackEvent("inquiry_submit", { pathway, bundle, services_count: services.length });
      setSuccess(true);
    } catch (err) {
      console.error(err);
      setErrors({ form: "Something went wrong. Please try WhatsApp or try again." });
    } finally {
      setSubmitting(false);
    }
  };

  if (success) {
    return (
      <div className="dark min-h-screen bg-background text-foreground flex flex-col">
        <SiteHeader />
        <main className="flex-1 flex items-center justify-center pt-24 pb-20 px-4">
          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="max-w-md text-center">
            <CheckCircle2 className="h-14 w-14 text-primary mx-auto mb-4" />
            <h1 className="font-serif text-3xl font-bold mb-3">Proposal received.</h1>
            <p className="text-muted-foreground mb-6">
              We'll reply within one business day to schedule your free 30-minute walkthrough. No invoice is issued until after that call and your written go-ahead.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Link to="/" className="rounded-md border border-border/50 px-5 py-2.5 text-sm hover:border-primary/40">Back to home</Link>
              <a href="https://wa.me/923091617191" target="_blank" rel="noreferrer" className="rounded-md bg-gold-gradient px-5 py-2.5 text-sm font-medium text-primary-foreground">
                Message us on WhatsApp
              </a>
            </div>
          </motion.div>
        </main>
        <SiteFooter />
      </div>
    );
  }

  return (
    <div className="dark min-h-screen bg-background text-foreground">
      <SiteHeader />
      <main className="pt-24 md:pt-28 pb-20">
        <div className="mx-auto max-w-3xl px-4 md:px-6">
          <p className="text-xs uppercase tracking-[0.18em] text-primary mb-3">Send your proposal</p>
          <h1 className="font-serif text-4xl md:text-5xl font-bold mb-3">Book your free 30-min consultation.</h1>
          <p className="text-muted-foreground mb-8">
            Nothing here is final. Send your draft and we'll walk through every line on a call before any invoice is issued.
          </p>

          <form onSubmit={handleSubmit} className="space-y-8">
            <section>
              <Label className="text-sm font-semibold mb-3 block">Pathway</Label>
              <RadioGroup value={pathway} onValueChange={(v) => { setPathway(v); setBundle(""); }} className="grid sm:grid-cols-2 gap-2">
                {PATHWAYS.map((p) => (
                  <label key={p.slug} className={`flex items-start gap-3 rounded-lg border p-4 cursor-pointer transition-colors ${pathway === p.slug ? "border-primary bg-primary/5" : "border-border/50 hover:border-primary/30"}`}>
                    <RadioGroupItem value={p.slug} className="mt-0.5" />
                    <div>
                      <p className="font-medium text-sm">{p.name.replace("The ", "")}</p>
                      <p className="text-xs text-muted-foreground mt-0.5">{p.tagline}</p>
                    </div>
                  </label>
                ))}
                <label className={`flex items-center gap-3 rounded-lg border p-4 cursor-pointer transition-colors ${pathway === "" ? "border-primary bg-primary/5" : "border-border/50 hover:border-primary/30"}`}>
                  <RadioGroupItem value="" className="mt-0.5" />
                  <p className="text-sm">Not sure yet — help me decide.</p>
                </label>
              </RadioGroup>
            </section>

            {relevantBundles.length > 0 && (
              <section>
                <Label className="text-sm font-semibold mb-3 block">Bundle (optional)</Label>
                <Select value={bundle || "none"} onValueChange={(v) => setBundle(v === "none" ? "" : v)}>
                  <SelectTrigger className="bg-background/50 border-border/50">
                    <SelectValue placeholder="No bundle selected" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="none">No bundle</SelectItem>
                    {relevantBundles.map((b) => (
                      <SelectItem key={b.slug} value={b.slug}>{b.name} — ${b.investment.toLocaleString()}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </section>
            )}

            {bundle && bundlePlans.length > 1 && (
              <section>
                <Label className="text-sm font-semibold mb-3 block">Preferred payment plan</Label>
                <Select value={planMonths} onValueChange={setPlanMonths}>
                  <SelectTrigger className="bg-background/50 border-border/50">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {bundlePlans.map((p) => (
                      <SelectItem key={p.months} value={String(p.months)}>
                        {p.months === 1
                          ? `Pay in full — $${p.total.toLocaleString()}`
                          : `${p.months}× $${p.perMonth.toLocaleString()}/mo${p.feePercent ? ` (+${p.feePercent}% admin)` : " · 0% interest"}`}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <p className="mt-1.5 text-xs text-muted-foreground">
                  Recurring monthly services (when included) are billed month-by-month and aren't part of the split.
                </p>
              </section>
            )}

            <section>
              <Label className="text-sm font-semibold mb-3 block">Services of interest (optional)</Label>
              <div className="rounded-lg border border-border/50 bg-card/40 p-4 max-h-72 overflow-y-auto space-y-2">
                {relevantServices.map((s) => (
                  <label key={s.slug} className="flex items-start gap-3 cursor-pointer p-2 rounded hover:bg-secondary/30">
                    <Checkbox checked={services.includes(s.slug)} onCheckedChange={() => toggleService(s.slug)} className="mt-0.5" />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium">{s.title}</p>
                      <p className="text-xs text-muted-foreground truncate">{s.summary}</p>
                    </div>
                  </label>
                ))}
              </div>
            </section>

            <section className="grid gap-4 sm:grid-cols-2">
              <div>
                <Label htmlFor="name">Your name *</Label>
                <Input id="name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="mt-1.5 bg-background/50 border-border/50" />
                {errors.name && <p className="mt-1 text-xs text-destructive">{errors.name}</p>}
              </div>
              <div>
                <Label htmlFor="company">Factory / company *</Label>
                <Input id="company" value={form.company} onChange={(e) => setForm({ ...form, company: e.target.value })} className="mt-1.5 bg-background/50 border-border/50" />
                {errors.company && <p className="mt-1 text-xs text-destructive">{errors.company}</p>}
              </div>
              <div>
                <Label htmlFor="email">Email *</Label>
                <Input id="email" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="mt-1.5 bg-background/50 border-border/50" />
                {errors.email && <p className="mt-1 text-xs text-destructive">{errors.email}</p>}
              </div>
              <div>
                <Label htmlFor="phone">WhatsApp / phone</Label>
                <Input id="phone" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="mt-1.5 bg-background/50 border-border/50" />
              </div>
            </section>

            <section>
              <Label htmlFor="notes">Notes</Label>
              <Textarea id="notes" rows={5} value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} className="mt-1.5 bg-background/50 border-border/50" placeholder="Tell us about your factory, what you make, and what you're trying to ship." />
            </section>

            {errors.form && <p className="text-sm text-destructive">{errors.form}</p>}

            <div className="flex flex-col sm:flex-row gap-3">
              <Button type="submit" disabled={submitting} className="bg-gold-gradient text-primary-foreground hover:opacity-90 flex-1">
                {submitting ? <Loader2 className="h-4 w-4 animate-spin" /> : "Send proposal & book consultation"}
              </Button>
              <a href="https://wa.me/923091617191" target="_blank" rel="noreferrer" className="inline-flex items-center justify-center gap-2 rounded-md border border-border/50 px-6 py-2.5 text-sm font-medium hover:border-primary/40">
                <MessageCircle className="h-4 w-4" /> WhatsApp instead
              </a>
            </div>
          </form>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
};

export default Inquire;
