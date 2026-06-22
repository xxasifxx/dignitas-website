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
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { supabase } from "@/integrations/supabase/client";
import { SERVICES, getService, getPlatform } from "@/data/catalog";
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

  // Inquire is a simple submission form. It can be pre-filled by URL params
  // produced by the wizard or by a bundle landing page.
  const initialServices = (params.get("services") || "").split(",").filter(Boolean);
  const initialPlatforms = (params.get("platforms") || "").split(",").filter(Boolean);
  const initialCustomPlatform = params.get("customPlatform") || "";
  const initialRecurring = (params.get("recurring") || "").split(",").filter(Boolean);
  const initialSituation = params.get("situation") || "";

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
    initialSituation ? `Situation: ${initialSituation}` : null,
    platformNotes ? `Platforms selected:\n${platformNotes}` : null,
    initialCustomPlatform ? `Other platform requested (to be priced on the call): ${initialCustomPlatform}` : null,
    recurringNotes ? `Ongoing management you opted into (starts month 2):\n${recurringNotes}` : null,
  ].filter(Boolean);
  const initialNotes = initialNotesParts.join("\n\n");

  const [services, setServices] = useState<string[]>(initialServices);
  const [form, setForm] = useState({ name: "", company: "", email: "", phone: "", notes: initialNotes });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    trackEvent("view_inquire", { situation: initialSituation });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const relevantServices = useMemo(() => SERVICES, []);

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
      const serviceNames = services.map((s) => getService(s)?.title).filter(Boolean);
      const messageLines = [
        initialSituation ? `Situation: ${initialSituation}` : null,
        serviceNames.length ? `Services of interest:\n - ${serviceNames.join("\n - ")}` : null,
        form.notes ? `\nNotes:\n${form.notes}` : null,
      ].filter(Boolean).join("\n\n");

      const { error } = await supabase.from("manufacturer_leads").insert({
        name: form.name,
        company: form.company,
        email: form.email,
        phone: form.phone || null,
        category: initialSituation || null,
        message: messageLines || form.notes || null,
      });
      if (error) throw error;
      trackEvent("inquiry_submit", { situation: initialSituation, services_count: services.length });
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
            <div className="rounded-lg border border-primary/30 bg-primary/5 p-4 text-sm text-foreground/85">
              Not sure what you need? <Link to="/find-your-fit" className="text-primary font-medium hover:underline">Take the wizard</Link> — it
              assembles the exact atomic services for your situation, then sends you back here pre-filled.
            </div>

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
