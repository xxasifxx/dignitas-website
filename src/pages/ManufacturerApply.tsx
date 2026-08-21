import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import { ArrowRight, Check, Copy, Link2, Loader2, ShieldCheck } from "lucide-react";
import { z } from "zod";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import { breadcrumbLd } from "@/lib/seo";

/**
 * Manufacturer / brand intake for NFC product passports.
 *
 * Three steps: brand + reserved URL → contact & catalogue detail →
 * on-screen confirmation showing the two live passport addresses
 * (path form and reserved subdomain form).
 */

const slugify = (raw: string) =>
  raw
    .toLowerCase()
    .trim()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 40);

const applicationSchema = z.object({
  brandName: z.string().trim().min(2, "Brand name is required").max(80),
  brandSlug: z
    .string()
    .trim()
    .min(3, "URL must be at least 3 characters")
    .max(40)
    .regex(/^[a-z0-9]+(-[a-z0-9]+)*$/, "Lowercase letters, numbers and hyphens only"),
  contactName: z.string().trim().min(2, "Your name is required").max(80),
  email: z.string().trim().email("Enter a valid email").max(255),
  phone: z.string().trim().max(40).optional().or(z.literal("")),
  country: z.string().trim().max(60).optional().or(z.literal("")),
  category: z.string().trim().max(60).optional().or(z.literal("")),
  productCount: z.string().trim().max(6).optional().or(z.literal("")),
  markets: z.string().trim().max(200).optional().or(z.literal("")),
  notes: z.string().trim().max(1000).optional().or(z.literal("")),
});

type SlugState = "idle" | "checking" | "free" | "taken" | "invalid";

const ManufacturerApply = () => {
  const { toast } = useToast();
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [submitting, setSubmitting] = useState(false);
  const [slugState, setSlugState] = useState<SlugState>("idle");
  const [portalToken, setPortalToken] = useState("");
  const [form, setForm] = useState({
    brandName: "",
    brandSlug: "",
    contactName: "",
    email: "",
    phone: "",
    country: "Pakistan",
    category: "",
    productCount: "",
    markets: "",
    notes: "",
  });

  const set = (key: keyof typeof form) => (value: string) =>
    setForm((f) => ({ ...f, [key]: value }));

  const pathUrl = useMemo(() => `dignitas.pk/m/${form.brandSlug || "your-brand"}`, [form.brandSlug]);
  const subdomainUrl = useMemo(
    () => `${form.brandSlug || "your-brand"}.dignitas.pk`,
    [form.brandSlug],
  );

  const checkSlug = async () => {
    const slug = slugify(form.brandSlug || form.brandName);
    setForm((f) => ({ ...f, brandSlug: slug }));
    if (slug.length < 3) {
      setSlugState("invalid");
      return;
    }
    setSlugState("checking");
    const { data, error } = await supabase.from("brand_slugs").select("slug").eq("slug", slug).maybeSingle();
    if (error) {
      setSlugState("idle");
      toast({ title: "Couldn't check that URL", description: "Try again in a moment.", variant: "destructive" });
      return;
    }
    setSlugState(data ? "taken" : "free");
  };

  const goToStep2 = async () => {
    if (!form.brandName.trim()) {
      toast({ title: "Brand name required", variant: "destructive" });
      return;
    }
    if (slugState !== "free") {
      await checkSlug();
      return;
    }
    setStep(2);
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = applicationSchema.safeParse(form);
    if (!parsed.success) {
      toast({
        title: "Check the form",
        description: parsed.error.issues[0]?.message ?? "Some fields need attention.",
        variant: "destructive",
      });
      return;
    }
    setSubmitting(true);
    try {
      const v = parsed.data;
      // Portal credential. Generated client-side, stored with the application,
      // shown once on the confirmation screen and repeated in the email.
      const token = Array.from(crypto.getRandomValues(new Uint8Array(16)))
        .map((b) => b.toString(16).padStart(2, "0"))
        .join("");
      const { error } = await supabase.from("brand_applications").insert({
        brand_slug: v.brandSlug,
        brand_name: v.brandName,
        contact_name: v.contactName,
        email: v.email,
        phone: v.phone || null,
        country: v.country || null,
        category: v.category || null,
        product_count: v.productCount ? Number(v.productCount) : null,
        markets: v.markets || null,
        notes: v.notes || null,
        portal_token: token,
      });
      if (error) throw error;
      setPortalToken(token);

      // Best-effort confirmation email. The application is already stored, so a
      // mail failure must not block the confirmation screen.
      void supabase.functions.invoke("brand-application-confirm", {
        body: {
          email: v.email,
          brandName: v.brandName,
          contactName: v.contactName,
          brandSlug: v.brandSlug,
          portalToken: token,
        },
      });

      setStep(3);
    } catch (err) {
      const taken = err instanceof Error && /duplicate|unique/i.test(err.message);
      toast({
        title: taken ? "That URL was just taken" : "Submission failed",
        description: taken ? "Pick a different brand URL and try again." : "Please try again in a moment.",
        variant: "destructive",
      });
      if (taken) {
        setSlugState("taken");
        setStep(1);
      }
    } finally {
      setSubmitting(false);
    }
  };

  const copy = (value: string) => {
    void navigator.clipboard.writeText(`https://${value}`);
    toast({ title: "Copied", description: `https://${value}` });
  };

  const canonical = "https://dignitas.pk/manufacturers/apply";
  const title = "Apply for NFC Product Passports — Dignitas";
  const description =
    "Reserve your brand's passport URL. Every unit gets an NFC tag that resolves to a verified page with materials, origin, ESPR scores and first-owner record.";

  return (
    <div className="dark min-h-screen bg-background text-foreground">
      <Helmet>
        <title>{title}</title>
        <meta name="description" content={description} />
        <link rel="canonical" href={canonical} />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={description} />
        <meta property="og:url" content={canonical} />
        <meta property="og:type" content="website" />
        <meta property="og:site_name" content="Dignitas" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={title} />
        <meta name="twitter:description" content={description} />
        <script type="application/ld+json">
          {JSON.stringify(
            breadcrumbLd([
              { name: "Home", path: "/" },
              { name: "Product passports", path: "/manufacturers/apply" },
            ]),
          )}
        </script>
      </Helmet>
      <SiteHeader />

      <main className="pt-24 md:pt-28 pb-24">
        <section className="px-4 md:px-6 py-12 md:py-16 border-b border-border/30">
          <div className="mx-auto max-w-3xl">
            <p className="text-xs font-medium uppercase tracking-[0.25em] text-primary">Product passports</p>
            <h1 className="mt-3 font-serif text-3xl md:text-5xl font-bold leading-[1.08]">
              Give every unit you ship a verifiable identity.
            </h1>
            <p className="mt-4 text-muted-foreground max-w-2xl">
              You get a reserved passport address for your brand. We register each unit against it, print or embed the NFC
              tag, and buyers tap to see materials, origin, ESPR scores and the permanent first-owner record.
            </p>
            <div className="mt-6 flex flex-wrap gap-2 text-xs text-muted-foreground">
              {["EU ESPR / DPP ready", "One tag per unit", "Permanent first-owner record"].map((t) => (
                <span key={t} className="inline-flex items-center gap-1.5 rounded-full border border-border/50 px-3 py-1">
                  <ShieldCheck className="h-3.5 w-3.5 text-primary" /> {t}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* Progress */}
        <section className="px-4 md:px-6 pt-10">
          <div className="mx-auto max-w-3xl flex items-center gap-3 text-[11px] uppercase tracking-[0.2em]">
            {["Brand URL", "Details", "Confirmed"].map((label, i) => {
              const n = (i + 1) as 1 | 2 | 3;
              const active = step >= n;
              return (
                <div key={label} className="flex items-center gap-3">
                  <span className={active ? "text-primary" : "text-muted-foreground"}>
                    {n}. {label}
                  </span>
                  {i < 2 && <span className="h-px w-6 bg-border" />}
                </div>
              );
            })}
          </div>
        </section>

        {/* Step 1 */}
        {step === 1 && (
          <section className="px-4 md:px-6 py-8">
            <div className="mx-auto max-w-3xl rounded-2xl border border-border/50 bg-card/40 p-6 md:p-8">
              <h2 className="font-serif text-2xl font-semibold">Reserve your passport address</h2>
              <p className="mt-2 text-sm text-muted-foreground">
                This becomes the permanent home of your product records. Pick carefully — it appears on tags and packaging.
              </p>

              <label className="mt-6 block text-xs uppercase tracking-[0.18em] text-muted-foreground">Brand name</label>
              <input
                value={form.brandName}
                maxLength={80}
                onChange={(e) => {
                  set("brandName")(e.target.value);
                  if (slugState !== "idle") setSlugState("idle");
                }}
                onBlur={() => {
                  if (!form.brandSlug) setForm((f) => ({ ...f, brandSlug: slugify(f.brandName) }));
                }}
                placeholder="Sialkot Leather Works"
                className="mt-2 w-full rounded-md border border-border/60 bg-background px-4 py-3 text-sm outline-none focus:border-primary"
              />

              <label className="mt-5 block text-xs uppercase tracking-[0.18em] text-muted-foreground">Brand URL</label>
              <div className="mt-2 flex flex-col gap-2 sm:flex-row">
                <input
                  value={form.brandSlug}
                  maxLength={40}
                  onChange={(e) => {
                    set("brandSlug")(slugify(e.target.value));
                    setSlugState("idle");
                  }}
                  placeholder="sialkot-leather-works"
                  className="flex-1 rounded-md border border-border/60 bg-background px-4 py-3 font-mono text-sm outline-none focus:border-primary"
                />
                <button
                  type="button"
                  onClick={checkSlug}
                  disabled={slugState === "checking"}
                  className="rounded-md border border-primary/50 px-4 py-3 text-xs font-medium text-primary hover:bg-primary/10 disabled:opacity-60"
                >
                  {slugState === "checking" ? "Checking…" : "Check availability"}
                </button>
              </div>

              {slugState === "free" && (
                <p className="mt-3 inline-flex items-center gap-2 text-xs text-primary">
                  <Check className="h-3.5 w-3.5" /> Available — we'll hold it for you.
                </p>
              )}
              {slugState === "taken" && (
                <p className="mt-3 text-xs text-destructive">Already reserved. Try another variation.</p>
              )}
              {slugState === "invalid" && (
                <p className="mt-3 text-xs text-destructive">Use at least 3 characters: letters, numbers, hyphens.</p>
              )}

              <div className="mt-6 space-y-2 rounded-lg border border-border/40 bg-background/60 p-4">
                <p className="text-[11px] uppercase tracking-[0.2em] text-muted-foreground">Your tags will resolve to</p>
                <p className="font-mono text-sm text-foreground/90">https://{pathUrl}</p>
                <p className="font-mono text-sm text-muted-foreground">https://{subdomainUrl}</p>
              </div>

              <button
                type="button"
                onClick={goToStep2}
                className="mt-7 inline-flex items-center gap-2 rounded-md bg-gold-gradient px-6 py-3 text-sm font-medium text-primary-foreground hover:opacity-90"
              >
                Continue <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </section>
        )}

        {/* Step 2 */}
        {step === 2 && (
          <section className="px-4 md:px-6 py-8">
            <form onSubmit={submit} className="mx-auto max-w-3xl rounded-2xl border border-border/50 bg-card/40 p-6 md:p-8">
              <h2 className="font-serif text-2xl font-semibold">Tell us what you make</h2>
              <p className="mt-2 text-sm text-muted-foreground">
                Reserved: <span className="font-mono text-foreground/90">{pathUrl}</span>
              </p>

              <div className="mt-6 grid gap-5 md:grid-cols-2">
                {([
                  ["contactName", "Your name", "Ayesha Khan", true],
                  ["email", "Email", "you@factory.com", true],
                  ["phone", "Phone / WhatsApp", "+92 …", false],
                  ["country", "Country", "Pakistan", false],
                  ["category", "Product category", "Leather goods", false],
                  ["productCount", "How many SKUs?", "12", false],
                ] as const).map(([key, label, placeholder, required]) => (
                  <div key={key}>
                    <label className="block text-xs uppercase tracking-[0.18em] text-muted-foreground">
                      {label} {required && <span className="text-primary">*</span>}
                    </label>
                    <input
                      value={form[key]}
                      onChange={(e) => set(key)(e.target.value)}
                      placeholder={placeholder}
                      inputMode={key === "productCount" ? "numeric" : undefined}
                      maxLength={key === "email" ? 255 : 80}
                      className="mt-2 w-full rounded-md border border-border/60 bg-background px-4 py-3 text-sm outline-none focus:border-primary"
                    />
                  </div>
                ))}
              </div>

              <div className="mt-5">
                <label className="block text-xs uppercase tracking-[0.18em] text-muted-foreground">Target markets</label>
                <input
                  value={form.markets}
                  maxLength={200}
                  onChange={(e) => set("markets")(e.target.value)}
                  placeholder="EU (Germany, France), US"
                  className="mt-2 w-full rounded-md border border-border/60 bg-background px-4 py-3 text-sm outline-none focus:border-primary"
                />
              </div>

              <div className="mt-5">
                <label className="block text-xs uppercase tracking-[0.18em] text-muted-foreground">
                  Anything we should know
                </label>
                <textarea
                  value={form.notes}
                  maxLength={1000}
                  rows={4}
                  onChange={(e) => set("notes")(e.target.value)}
                  placeholder="Certifications you hold, buyers asking for DPP, timelines…"
                  className="mt-2 w-full rounded-md border border-border/60 bg-background px-4 py-3 text-sm outline-none focus:border-primary"
                />
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="rounded-md border border-border/60 px-5 py-3 text-sm"
                >
                  Back
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex items-center gap-2 rounded-md bg-gold-gradient px-6 py-3 text-sm font-medium text-primary-foreground hover:opacity-90 disabled:opacity-60"
                >
                  {submitting ? <Loader2 className="h-4 w-4 animate-spin" /> : <ArrowRight className="h-4 w-4" />}
                  Submit application
                </button>
              </div>
            </form>
          </section>
        )}

        {/* Step 3 — confirmation */}
        {step === 3 && (
          <section className="px-4 md:px-6 py-8">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              className="mx-auto max-w-3xl rounded-2xl border border-primary/40 bg-card/50 p-6 md:p-8"
            >
              <div className="inline-flex items-center gap-2 rounded-full border border-primary/40 px-3 py-1 text-[11px] uppercase tracking-[0.2em] text-primary">
                <Check className="h-3.5 w-3.5" /> Application received
              </div>
              <h2 className="mt-4 font-serif text-2xl md:text-3xl font-bold">
                {form.brandName}, your passport address is reserved.
              </h2>
              <p className="mt-3 text-sm text-muted-foreground">
                We've emailed a copy of this to {form.email}. Our team reviews the catalogue and comes back within two
                working days with the tag format and unit registration sheet.
              </p>

              <div className="mt-6 space-y-3">
                {[pathUrl, subdomainUrl].map((url) => (
                  <div
                    key={url}
                    className="flex items-center justify-between gap-3 rounded-lg border border-border/50 bg-background/60 px-4 py-3"
                  >
                    <span className="flex min-w-0 items-center gap-2 font-mono text-xs md:text-sm">
                      <Link2 className="h-3.5 w-3.5 flex-shrink-0 text-primary" />
                      <span className="truncate">https://{url}</span>
                    </span>
                    <button
                      type="button"
                      onClick={() => copy(url)}
                      className="inline-flex flex-shrink-0 items-center gap-1.5 text-[11px] uppercase tracking-[0.16em] text-muted-foreground hover:text-primary"
                    >
                      <Copy className="h-3.5 w-3.5" /> Copy
                    </button>
                  </div>
                ))}
              </div>

              {/* Portal credential — shown once, also emailed. */}
              <div className="mt-6 rounded-lg border border-primary/30 bg-primary/5 px-4 py-4">
                <p className="text-[11px] uppercase tracking-[0.2em] text-primary">Your portal access code</p>
                <p className="mt-2 break-all font-mono text-xs md:text-sm">{portalToken}</p>
                <p className="mt-2 text-xs text-muted-foreground">
                  Save this. It's the only credential for your portal, where you add products, edit their details later,
                  and register an NFC tag to mint that unit's landing page.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    void navigator.clipboard.writeText(portalToken);
                    toast({ title: "Access code copied" });
                  }}
                  className="mt-3 inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.16em] text-muted-foreground hover:text-primary"
                >
                  <Copy className="h-3.5 w-3.5" /> Copy code
                </button>
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  to={`/m/${form.brandSlug}/manage?t=${portalToken}`}
                  className="inline-flex items-center gap-2 rounded-md bg-gold-gradient px-6 py-3 text-sm font-medium text-primary-foreground hover:opacity-90"
                >
                  Open your portal <ArrowRight className="h-4 w-4" />
                </Link>
                <Link to={`/m/${form.brandSlug}`} className="rounded-md border border-border/60 px-5 py-3 text-sm">
                  View your public passport page
                </Link>
              </div>

            </motion.div>
          </section>
        )}
      </main>
      <SiteFooter />
    </div>
  );
};

export default ManufacturerApply;
