import { useState, useMemo, useEffect } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { motion } from "framer-motion";
import { Helmet } from "react-helmet-async";
import { CheckCircle2, Loader2, MessageCircle, Sparkles } from "lucide-react";
import { z } from "zod";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { supabase } from "@/integrations/supabase/client";
import { useAnalytics } from "@/hooks/useAnalytics";
import { SERVICES, getService, getPlatform } from "@/data/catalog";
import { CTA, WHATSAPP_HREF } from "@/data/ctas";

// General-contact path requires a real message; the proposal-context path
// (services pre-attached from the wizard) treats notes as optional.
const baseSchema = z.object({
  name: z.string().trim().min(1, "Name is required").max(100),
  email: z.string().trim().email("Valid email required").max(255),
  company: z.string().trim().max(150).optional().or(z.literal("")),
  phone: z.string().trim().max(30).optional().or(z.literal("")),
});
const generalSchema = baseSchema.extend({
  message: z.string().trim().min(10, "Tell us a bit more (10+ chars)").max(4000),
});
const proposalSchema = baseSchema.extend({
  message: z.string().trim().max(4000).optional().or(z.literal("")),
});

const Contact = () => {
  const { trackEvent } = useAnalytics("/contact");
  const [params] = useSearchParams();

  // Prefill from wizard / bundle landing query params. When ANY of these
  // are present we treat the page as a "send proposal" view, otherwise a
  // plain general-contact form. One URL, two intents.
  const initialServices = useMemo(
    () => (params.get("services") || "").split(",").filter(Boolean),
    [params],
  );
  const initialPlatforms = (params.get("platforms") || "").split(",").filter(Boolean);
  const initialCustomPlatform = params.get("customPlatform") || "";
  const initialRecurring = (params.get("recurring") || "").split(",").filter(Boolean);
  const initialSituation = params.get("situation") || "";

  const hasProposalContext =
    initialServices.length > 0 ||
    initialPlatforms.length > 0 ||
    initialRecurring.length > 0 ||
    Boolean(initialSituation) ||
    Boolean(initialCustomPlatform);

  const platformNotes = initialPlatforms
    .map((id) => getPlatform(id))
    .filter(Boolean)
    .map((p) => {
      const passLine =
        p!.passThroughFee > 0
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
  const initialNotes = [
    initialSituation ? `Situation: ${initialSituation}` : null,
    platformNotes ? `Platforms selected:\n${platformNotes}` : null,
    initialCustomPlatform ? `Other platform requested (to be priced on the call): ${initialCustomPlatform}` : null,
    recurringNotes ? `Ongoing management you opted into (starts month 2):\n${recurringNotes}` : null,
  ]
    .filter(Boolean)
    .join("\n\n");

  const [services, setServices] = useState<string[]>(initialServices);
  const [form, setForm] = useState({
    name: "",
    email: "",
    company: "",
    phone: "",
    message: hasProposalContext ? initialNotes : "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    if (hasProposalContext) trackEvent("view_proposal_contact", { situation: initialSituation });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const toggleService = (slug: string) =>
    setServices((prev) => (prev.includes(slug) ? prev.filter((s) => s !== slug) : [...prev, slug]));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = (hasProposalContext ? proposalSchema : generalSchema).safeParse(form);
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
        hasProposalContext && initialSituation ? `Situation: ${initialSituation}` : null,
        serviceNames.length ? `Services of interest:\n - ${serviceNames.join("\n - ")}` : null,
        form.message ? `\nNotes:\n${form.message}` : null,
      ]
        .filter(Boolean)
        .join("\n\n");

      const { error } = await supabase.from("manufacturer_leads").insert({
        name: form.name,
        email: form.email,
        company: form.company || "—",
        phone: form.phone || null,
        category: hasProposalContext ? initialSituation || "proposal" : "general_contact",
        message: messageLines || form.message,
      });
      if (error) throw error;
      trackEvent(hasProposalContext ? "inquiry_submit" : "contact_submit", {
        situation: initialSituation,
        services_count: services.length,
      });
      setSuccess(true);
    } catch (err) {
      console.error(err);
      setErrors({ form: "Something went wrong. Please try WhatsApp or try again." });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="dark min-h-screen bg-background text-foreground">
      <Helmet>
        <title>Contact — Just In Time Tech Services</title>
        <meta name="description" content="Get in touch with Just In Time Tech Services. General questions, partnerships, press — we reply within one business day." />
        <link rel="canonical" href="https://dignitas.pk/contact" />
        <meta property="og:title" content="Contact — Just In Time Tech Services" />
        <meta property="og:description" content="General questions, partnerships, press. We reply within one business day." />
        <meta property="og:url" content="https://dignitas.pk/contact" />
      </Helmet>
      <SiteHeader />
      <main className="pt-24 md:pt-28 pb-20">
        <div className="mx-auto max-w-3xl px-4 md:px-6">
          {success ? (
            <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="text-center py-16">
              <CheckCircle2 className="h-14 w-14 text-primary mx-auto mb-4" />
              <h1 className="font-serif text-3xl font-bold mb-3">
                {hasProposalContext ? "Proposal received." : "Got it — message received."}
              </h1>
              <p className="text-muted-foreground mb-6">
                {hasProposalContext
                  ? "We'll reply within one business day to schedule your free 30-minute walkthrough. No invoice is issued until after that call and your written go-ahead."
                  : "We reply within one business day. For anything urgent, WhatsApp is faster."}
              </p>
              <div className="flex flex-col sm:flex-row gap-3 justify-center">
                <Link to="/" className="rounded-md border border-border/50 px-5 py-2.5 text-sm hover:border-primary/40">Back to home</Link>
                <a href={WHATSAPP_HREF} target="_blank" rel="noreferrer" className="rounded-md bg-gold-gradient px-5 py-2.5 text-sm font-medium text-primary-foreground">{CTA.whatsapp}</a>
              </div>
            </motion.div>
          ) : (
            <>
              <p className="text-xs uppercase tracking-[0.18em] text-primary mb-3">
                {hasProposalContext ? "Send your proposal" : "Contact"}
              </p>
              <h1 className="font-serif text-4xl md:text-5xl font-bold mb-3">
                {hasProposalContext ? "Book your free 30-min consultation." : "Get in touch."}
              </h1>
              <p className="text-muted-foreground mb-8">
                {hasProposalContext
                  ? "Nothing here is final. Send your draft and we'll walk through every line on a call before any invoice is issued."
                  : (
                    <>
                      General questions, partnerships, press. If you're trying to <em>scope work</em> for your factory, the{" "}
                      <Link to="/solutions" className="text-primary font-medium hover:underline">solutions index</Link> will get you there faster.
                    </>
                  )}
              </p>

              {hasProposalContext && services.length > 0 && (
                <div className="mb-6 rounded-lg border border-primary/30 bg-primary/5 p-4">
                  <div className="flex items-start gap-2 mb-3">
                    <Sparkles className="h-4 w-4 text-primary mt-0.5" />
                    <p className="text-sm font-medium">Your proposal — {services.length} service{services.length === 1 ? "" : "s"} attached</p>
                  </div>
                  <div className="max-h-56 overflow-y-auto space-y-1.5">
                    {SERVICES.filter((s) => services.includes(s.slug)).map((s) => (
                      <label key={s.slug} className="flex items-start gap-3 cursor-pointer p-1.5 rounded hover:bg-secondary/30">
                        <Checkbox checked={services.includes(s.slug)} onCheckedChange={() => toggleService(s.slug)} className="mt-0.5" />
                        <span className="flex-1 text-xs text-foreground/85">{s.title}</span>
                      </label>
                    ))}
                  </div>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <Label htmlFor="name">Your name *</Label>
                    <Input id="name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="mt-1.5 bg-background/50 border-border/50" />
                    {errors.name && <p className="mt-1 text-xs text-destructive">{errors.name}</p>}
                  </div>
                  <div>
                    <Label htmlFor="email">Email *</Label>
                    <Input id="email" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="mt-1.5 bg-background/50 border-border/50" />
                    {errors.email && <p className="mt-1 text-xs text-destructive">{errors.email}</p>}
                  </div>
                  <div>
                    <Label htmlFor="company">Company</Label>
                    <Input id="company" value={form.company} onChange={(e) => setForm({ ...form, company: e.target.value })} className="mt-1.5 bg-background/50 border-border/50" />
                  </div>
                  <div>
                    <Label htmlFor="phone">WhatsApp / phone</Label>
                    <Input id="phone" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="mt-1.5 bg-background/50 border-border/50" />
                  </div>
                </div>
                <div>
                  <Label htmlFor="message">{hasProposalContext ? "Notes" : "Message *"}</Label>
                  <Textarea
                    id="message"
                    rows={6}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    className="mt-1.5 bg-background/50 border-border/50"
                    placeholder={hasProposalContext ? "Anything else we should know?" : "What's on your mind?"}
                  />
                  {errors.message && <p className="mt-1 text-xs text-destructive">{errors.message}</p>}
                </div>
                {errors.form && <p className="text-sm text-destructive">{errors.form}</p>}
                <div className="flex flex-col sm:flex-row gap-3">
                  <Button type="submit" disabled={submitting} className="bg-gold-gradient text-primary-foreground hover:opacity-90 flex-1">
                    {submitting ? <Loader2 className="h-4 w-4 animate-spin" /> : (hasProposalContext ? CTA.sendProposalFull : CTA.sendMessage)}
                  </Button>
                  <a href={WHATSAPP_HREF} target="_blank" rel="noreferrer" className="inline-flex items-center justify-center gap-2 rounded-md border border-border/50 px-6 py-2.5 text-sm font-medium hover:border-primary/40">
                    <MessageCircle className="h-4 w-4 text-emerald-400" /> {CTA.whatsapp}
                  </a>
                </div>
              </form>
            </>
          )}
        </div>
      </main>
      <SiteFooter />
    </div>
  );
};

export default Contact;