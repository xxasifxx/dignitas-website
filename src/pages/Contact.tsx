import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Helmet } from "react-helmet-async";
import { CheckCircle2, Loader2, MessageCircle } from "lucide-react";
import { z } from "zod";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { supabase } from "@/integrations/supabase/client";
import { useAnalytics } from "@/hooks/useAnalytics";

const schema = z.object({
  name: z.string().trim().min(1, "Name is required").max(100),
  email: z.string().trim().email("Valid email required").max(255),
  company: z.string().trim().max(150).optional().or(z.literal("")),
  phone: z.string().trim().max(30).optional().or(z.literal("")),
  message: z.string().trim().min(10, "Tell us a bit more (10+ chars)").max(4000),
});

const Contact = () => {
  const { trackEvent } = useAnalytics("/contact");
  const [form, setForm] = useState({ name: "", email: "", company: "", phone: "", message: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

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
      const { error } = await supabase.from("manufacturer_leads").insert({
        name: form.name,
        email: form.email,
        company: form.company || "—",
        phone: form.phone || null,
        category: "general_contact",
        message: form.message,
      });
      if (error) throw error;
      trackEvent("contact_submit", {});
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
              <h1 className="font-serif text-3xl font-bold mb-3">Got it — message received.</h1>
              <p className="text-muted-foreground mb-6">We reply within one business day. For anything urgent, WhatsApp is faster.</p>
              <div className="flex flex-col sm:flex-row gap-3 justify-center">
                <Link to="/" className="rounded-md border border-border/50 px-5 py-2.5 text-sm hover:border-primary/40">Back to home</Link>
                <a href="https://wa.me/923091617191" target="_blank" rel="noreferrer" className="rounded-md bg-gold-gradient px-5 py-2.5 text-sm font-medium text-primary-foreground">Message us on WhatsApp</a>
              </div>
            </motion.div>
          ) : (
            <>
              <p className="text-xs uppercase tracking-[0.18em] text-primary mb-3">Contact</p>
              <h1 className="font-serif text-4xl md:text-5xl font-bold mb-3">Get in touch.</h1>
              <p className="text-muted-foreground mb-8">
                General questions, partnerships, press. If you're trying to <em>scope work</em> for your factory, the{" "}
                <Link to="/find-your-fit" className="text-primary font-medium hover:underline">wizard</Link> will get you there faster.
              </p>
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
                  <Label htmlFor="message">Message *</Label>
                  <Textarea id="message" rows={6} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} className="mt-1.5 bg-background/50 border-border/50" placeholder="What's on your mind?" />
                  {errors.message && <p className="mt-1 text-xs text-destructive">{errors.message}</p>}
                </div>
                {errors.form && <p className="text-sm text-destructive">{errors.form}</p>}
                <div className="flex flex-col sm:flex-row gap-3">
                  <Button type="submit" disabled={submitting} className="bg-gold-gradient text-primary-foreground hover:opacity-90 flex-1">
                    {submitting ? <Loader2 className="h-4 w-4 animate-spin" /> : "Send message"}
                  </Button>
                  <a href="https://wa.me/923091617191" target="_blank" rel="noreferrer" className="inline-flex items-center justify-center gap-2 rounded-md border border-border/50 px-6 py-2.5 text-sm font-medium hover:border-primary/40">
                    <MessageCircle className="h-4 w-4" /> WhatsApp instead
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