import { useCallback, useEffect, useMemo, useState } from "react";
import { Link, useParams, useSearchParams } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import {
  ArrowRight,
  Check,
  Copy,
  ExternalLink,
  Eye,
  KeyRound,
  Loader2,
  Package,
  Plus,
  RefreshCw,
  Tag,
} from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";

/**
 * Manufacturer portal — token-gated.
 *
 * A brand reaches this from the link in their application confirmation. The
 * token in the URL (or pasted) is the only credential; the edge function scopes
 * every read and write to that brand's slug.
 *
 * What it does:
 *  - list products (templates) and their registered NFC units
 *  - create / edit product details, which the passport page reads live
 *  - register an NFC tag, which mints a unique landing page URL for that unit
 */

type Template = {
  id: string;
  name: string;
  brand: string;
  category: string;
  sku: string;
  origin: string;
  hero_image: string;
  brand_story: string;
  espr_durability: number;
  espr_durability_detail: string;
  espr_repairability: number;
  espr_repairability_detail: string;
  espr_energy_efficiency: number;
  espr_energy_efficiency_detail: string;
  espr_recyclability: number;
  espr_recyclability_detail: string;
  espr_overall_score: number;
};

type Unit = {
  id: string;
  template_id: string;
  tag_id: string;
  serial_number: string;
  first_owner: string | null;
  origin: string | null;
  verified: boolean;
  notes: string | null;
  created_at: string;
};

type Brand = {
  brand_slug: string;
  brand_name: string;
  contact_name: string;
  status: string;
};

const EMPTY_TEMPLATE = {
  id: "",
  name: "",
  category: "",
  sku: "",
  origin: "",
  hero_image: "",
  brand_story: "",
  espr_durability: 0,
  espr_durability_detail: "",
  espr_repairability: 0,
  espr_repairability_detail: "",
  espr_energy_efficiency: 0,
  espr_energy_efficiency_detail: "",
  espr_recyclability: 0,
  espr_recyclability_detail: "",
};

type TemplateDraft = typeof EMPTY_TEMPLATE;

const FUNCTION_URL = `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/brand-portal`;

function LabelledInput({
  label,
  value,
  onChange,
  placeholder,
  type = "text",
}: {
  label: string;
  value: string | number;
  onChange: (v: string) => void;
  placeholder?: string;
  type?: string;
}) {
  return (
    <label className="block">
      <span className="text-[11px] uppercase tracking-[0.16em] text-muted-foreground">{label}</span>
      <input
        type={type}
        value={value}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
        className="mt-1.5 w-full rounded-lg border border-border/50 bg-background/60 px-3 py-2 text-sm outline-none focus:border-primary/60"
      />
    </label>
  );
}

export default function BrandPortal() {
  const { slug = "" } = useParams();
  const [params] = useSearchParams();
  const storageKey = `dignitas_portal_token_${slug}`;

  const [token, setToken] = useState(
    () => params.get("t") || localStorage.getItem(storageKey) || "",
  );
  const [tokenInput, setTokenInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [authed, setAuthed] = useState(false);
  const [brand, setBrand] = useState<Brand | null>(null);
  const [templates, setTemplates] = useState<Template[]>([]);
  const [units, setUnits] = useState<Unit[]>([]);

  const [draft, setDraft] = useState<TemplateDraft>(EMPTY_TEMPLATE);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  // Bumped after every save so the embedded /m/:slug preview re-fetches.
  const [previewKey, setPreviewKey] = useState(0);
  // Bottleneck score: the weakest category, never averaged away.
  const previewOverall = Math.min(
    draft.espr_durability,
    draft.espr_repairability,
    draft.espr_energy_efficiency,
    draft.espr_recyclability,
  );



  const [unitTemplate, setUnitTemplate] = useState("");
  const [unitTag, setUnitTag] = useState("");
  const [unitSerial, setUnitSerial] = useState("");
  const [unitOwner, setUnitOwner] = useState("");
  const [registering, setRegistering] = useState(false);

  const call = useCallback(
    async (method: "GET" | "POST", body?: Record<string, unknown>, useToken?: string) => {
      const res = await fetch(`${FUNCTION_URL}?slug=${encodeURIComponent(slug)}`, {
        method,
        headers: {
          "Content-Type": "application/json",
          "x-portal-token": useToken ?? token,
        },
        body: body ? JSON.stringify(body) : undefined,
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || "Request failed");
      return json;
    },
    [slug, token],
  );

  const load = useCallback(
    async (useToken: string) => {
      setLoading(true);
      try {
        const json = await call("GET", undefined, useToken);
        setBrand(json.brand);
        setTemplates(json.templates ?? []);
        setUnits(json.units ?? []);
        setAuthed(true);
        localStorage.setItem(storageKey, useToken);
      } catch (err) {
        setAuthed(false);
        if (err instanceof Error && /unauthor/i.test(err.message)) {
          localStorage.removeItem(storageKey);
        }
      } finally {
        setLoading(false);
      }
    },
    [call, storageKey],
  );

  useEffect(() => {
    if (token) void load(token);
  }, [token, load]);

  const unlock = (e: React.FormEvent) => {
    e.preventDefault();
    const t = tokenInput.trim();
    if (t.length < 16) {
      toast.error("That access code doesn't look right.");
      return;
    }
    setToken(t);
  };

  const startEdit = (t: Template) => {
    setEditingId(t.id);
    setDraft({
      id: t.id,
      name: t.name,
      category: t.category,
      sku: t.sku,
      origin: t.origin,
      hero_image: t.hero_image,
      brand_story: t.brand_story,
      espr_durability: t.espr_durability,
      espr_durability_detail: t.espr_durability_detail,
      espr_repairability: t.espr_repairability,
      espr_repairability_detail: t.espr_repairability_detail,
      espr_energy_efficiency: t.espr_energy_efficiency,
      espr_energy_efficiency_detail: t.espr_energy_efficiency_detail,
      espr_recyclability: t.espr_recyclability,
      espr_recyclability_detail: t.espr_recyclability_detail,
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const saveTemplate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!draft.name.trim()) {
      toast.error("Give the product a name.");
      return;
    }
    setSaving(true);
    try {
      await call("POST", { action: "save_template", template: draft });
      toast.success(editingId ? "Product updated" : "Product added");
      // Keep the draft loaded while editing so the live preview stays on-screen.
      if (!editingId) setDraft(EMPTY_TEMPLATE);
      await load(token);
      setPreviewKey((k) => k + 1);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Could not save");
    } finally {
      setSaving(false);
    }
  };

  const registerUnit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!unitTemplate || !unitTag.trim()) {
      toast.error("Pick a product and enter the NFC tag id.");
      return;
    }
    setRegistering(true);
    try {
      const json = await call("POST", {
        action: "register_unit",
        template_id: unitTemplate,
        tag_id: unitTag.trim(),
        serial_number: unitSerial.trim(),
        first_owner: unitOwner.trim(),
      });
      const url = `${window.location.origin}/product/${json.unit.id}`;
      void navigator.clipboard.writeText(url).catch(() => undefined);
      toast.success("Tag registered — landing page URL copied");
      setUnitTag("");
      setUnitSerial("");
      setUnitOwner("");
      await load(token);
      setPreviewKey((k) => k + 1);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Could not register the tag");
    } finally {
      setRegistering(false);
    }
  };

  const unitsByTemplate = useMemo(() => {
    const map = new Map<string, Unit[]>();
    for (const u of units) {
      const arr = map.get(u.template_id) ?? [];
      arr.push(u);
      map.set(u.template_id, arr);
    }
    return map;
  }, [units]);

  const copyUrl = (unitId: string) => {
    void navigator.clipboard.writeText(`${window.location.origin}/product/${unitId}`);
    toast.success("Landing page URL copied");
  };

  const title = brand ? `${brand.brand_name} — passport portal | Dignitas` : "Brand portal | Dignitas";

  return (
    <div className="dark min-h-screen bg-background text-foreground">
      <Helmet>
        <title>{title}</title>
        <meta name="robots" content="noindex" />
      </Helmet>
      <SiteHeader />

      <main className="pt-24 md:pt-28 pb-20">
        <div className="mx-auto max-w-4xl px-4 md:px-6">
          {!authed ? (
            <div className="mx-auto max-w-md rounded-2xl border border-border/50 bg-card/40 p-6 md:p-8">
              <div className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-primary">
                <KeyRound className="h-4 w-4" /> Brand portal
              </div>
              <h1 className="mt-3 font-serif text-2xl font-bold">/{slug}</h1>
              <p className="mt-3 text-sm text-muted-foreground">
                Paste the access code from your application confirmation email. It's the only credential — no password to
                remember.
              </p>
              <form onSubmit={unlock} className="mt-6 space-y-4">
                <LabelledInput label="Access code" value={tokenInput} onChange={setTokenInput} placeholder="32-character code" />
                <button
                  type="submit"
                  disabled={loading}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-gold-gradient px-6 py-3 text-sm font-medium text-primary-foreground disabled:opacity-50"
                >
                  {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <ArrowRight className="h-4 w-4" />}
                  Open portal
                </button>
              </form>
              <p className="mt-4 text-xs text-muted-foreground">
                Lost the code?{" "}
                <Link to="/manufacturers/apply" className="text-primary hover:underline">
                  Re-apply
                </Link>{" "}
                or message us and we'll re-issue it.
              </p>
            </div>
          ) : (
            <>
              <header>
                <p className="text-[11px] uppercase tracking-[0.2em] text-primary">Brand portal</p>
                <h1 className="mt-2 font-serif text-3xl md:text-4xl font-bold">{brand?.brand_name}</h1>
                <p className="mt-2 text-sm text-muted-foreground">
                  Public passport index:{" "}
                  <Link to={`/m/${slug}`} className="text-primary hover:underline">
                    /m/{slug}
                  </Link>{" "}
                  · {templates.length} product{templates.length === 1 ? "" : "s"} · {units.length} registered tag
                  {units.length === 1 ? "" : "s"}
                </p>
              </header>

              {/* Product editor */}
              <section className="mt-8 rounded-2xl border border-border/50 bg-card/30 p-6 md:p-8">
                <h2 className="font-serif text-xl font-bold">
                  {editingId ? `Editing "${draft.name || editingId}"` : "Add a product"}
                </h2>
                <p className="mt-2 text-xs text-muted-foreground">
                  Everything here shows on the passport page. You can come back and change any of it later — tags already
                  in the field pick up the new details immediately.
                </p>
                <form onSubmit={saveTemplate} className="mt-6 space-y-5">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <LabelledInput label="Product name" value={draft.name} onChange={(v) => setDraft((d) => ({ ...d, name: v }))} placeholder="Signature Tote" />
                    <LabelledInput label="Category" value={draft.category} onChange={(v) => setDraft((d) => ({ ...d, category: v }))} placeholder="Leather goods" />
                    <LabelledInput label="SKU" value={draft.sku} onChange={(v) => setDraft((d) => ({ ...d, sku: v }))} placeholder="TOTE-001" />
                    <LabelledInput label="Origin" value={draft.origin} onChange={(v) => setDraft((d) => ({ ...d, origin: v }))} placeholder="Sialkot, Pakistan" />
                    <div className="sm:col-span-2">
                      <LabelledInput label="Hero image URL" value={draft.hero_image} onChange={(v) => setDraft((d) => ({ ...d, hero_image: v }))} placeholder="https://…" />
                    </div>
                  </div>
                  <label className="block">
                    <span className="text-[11px] uppercase tracking-[0.16em] text-muted-foreground">Product story</span>
                    <textarea
                      value={draft.brand_story}
                      onChange={(e) => setDraft((d) => ({ ...d, brand_story: e.target.value }))}
                      rows={3}
                      className="mt-1.5 w-full rounded-lg border border-border/50 bg-background/60 px-3 py-2 text-sm outline-none focus:border-primary/60"
                      placeholder="How it's made, who makes it, what it's for."
                    />
                  </label>

                  <div>
                    <p className="text-[11px] uppercase tracking-[0.16em] text-muted-foreground">
                      EU compliance scores (0–100)
                    </p>
                    <p className="mt-1 text-xs text-muted-foreground">
                      The overall score is the lowest of the four — a weak link isn't averaged away.
                    </p>
                    <div className="mt-3 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                      {(
                        [
                          ["Durability", "espr_durability"],
                          ["Repairability", "espr_repairability"],
                          ["Energy efficiency", "espr_energy_efficiency"],
                          ["Recyclability", "espr_recyclability"],
                        ] as const
                      ).map(([label, key]) => (
                        <LabelledInput
                          key={key}
                          label={label}
                          type="number"
                          value={draft[key]}
                          onChange={(v) => setDraft((d) => ({ ...d, [key]: Math.max(0, Math.min(100, Number(v) || 0)) }))}
                        />
                      ))}
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-3">
                    <button
                      type="submit"
                      disabled={saving}
                      className="inline-flex items-center gap-2 rounded-md bg-gold-gradient px-6 py-2.5 text-sm font-medium text-primary-foreground disabled:opacity-50"
                    >
                      {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Check className="h-4 w-4" />}
                      {editingId ? "Save changes" : "Add product"}
                    </button>
                    {editingId && (
                      <button
                        type="button"
                        onClick={() => {
                          setEditingId(null);
                          setDraft(EMPTY_TEMPLATE);
                        }}
                        className="rounded-md border border-border/50 px-5 py-2.5 text-sm"
                      >
                        Cancel
                      </button>
                    )}
                  </div>
                </form>
              </section>

              {/* Live preview — the draft exactly as the NFC landing page renders it */}
              <section className="mt-6 rounded-2xl border border-primary/25 bg-background/40 p-6 md:p-8">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <h2 className="font-serif text-xl font-bold flex items-center gap-2">
                    <Eye className="h-5 w-5 text-primary" /> Live preview
                  </h2>
                  <div className="flex items-center gap-3 text-xs">
                    <button
                      type="button"
                      onClick={() => setPreviewKey((k) => k + 1)}
                      className="inline-flex items-center gap-1 rounded-md border border-border/50 px-3 py-1.5 hover:border-primary/40"
                    >
                      <RefreshCw className="h-3 w-3" /> Refresh page preview
                    </button>
                    <a
                      href={`/m/${slug}`}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 text-primary hover:underline"
                    >
                      Open /m/{slug} <ExternalLink className="h-3 w-3" />
                    </a>
                  </div>
                </div>
                <p className="mt-2 text-xs text-muted-foreground">
                  The card updates as you type. The page below is your real public passport index — it refreshes the
                  moment you save.
                </p>

                <div className="mt-5 overflow-hidden rounded-xl border border-border/50 bg-card/40">
                  <div className="aspect-[16/9] w-full bg-muted/40">
                    {draft.hero_image ? (
                      <img
                        src={draft.hero_image}
                        alt={draft.name || "Product hero image"}
                        className="h-full w-full object-cover"
                        onError={(e) => {
                          (e.currentTarget as HTMLImageElement).style.visibility = "hidden";
                        }}
                      />
                    ) : (
                      <div className="flex h-full items-center justify-center text-xs text-muted-foreground">
                        Hero image goes here
                      </div>
                    )}
                  </div>
                  <div className="p-5">
                    <p className="text-[11px] uppercase tracking-[0.2em] text-primary">
                      {brand?.brand_name} · {draft.origin || "Origin not set"}
                    </p>
                    <h3 className="mt-2 font-serif text-2xl font-bold">{draft.name || "Untitled product"}</h3>
                    <p className="mt-1 text-xs text-muted-foreground">
                      {draft.category || "Uncategorised"} · SKU {draft.sku || "—"}
                    </p>
                    <p className="mt-3 text-sm text-muted-foreground">
                      {draft.brand_story || "Your product story will read here."}
                    </p>
                    <div className="mt-5 grid gap-3 sm:grid-cols-2">
                      {(
                        [
                          ["Durability", draft.espr_durability],
                          ["Repairability", draft.espr_repairability],
                          ["Energy efficiency", draft.espr_energy_efficiency],
                          ["Recyclability", draft.espr_recyclability],
                        ] as const
                      ).map(([label, score]) => (
                        <div key={label}>
                          <div className="flex items-center justify-between text-xs">
                            <span>{label}</span>
                            <span className="text-muted-foreground">{score}/100</span>
                          </div>
                          <div className="mt-1 h-1.5 w-full rounded-full bg-muted">
                            <div className="h-1.5 rounded-full bg-primary" style={{ width: `${score}%` }} />
                          </div>
                        </div>
                      ))}
                    </div>
                    <p className="mt-4 text-xs text-muted-foreground">
                      Overall EU-compliance score:{" "}
                      <span className="font-medium text-foreground">{previewOverall}/100</span> — the lowest of the four.
                    </p>
                  </div>
                </div>

                <div className="mt-5 overflow-hidden rounded-xl border border-border/50">
                  <iframe
                    key={previewKey}
                    src={`/m/${slug}`}
                    title={`Live preview of /m/${slug}`}
                    className="h-[520px] w-full bg-background"
                  />
                </div>
              </section>


              {/* Register an NFC tag */}
              <section className="mt-6 rounded-2xl border border-border/50 bg-background/40 p-6 md:p-8">
                <h2 className="font-serif text-xl font-bold flex items-center gap-2">
                  <Tag className="h-5 w-5 text-primary" /> Register an NFC tag
                </h2>
                <p className="mt-2 text-xs text-muted-foreground">
                  Each tag gets its own landing page URL. Write that URL to the tag — it never changes, even when you edit
                  the product details.
                </p>
                <form onSubmit={registerUnit} className="mt-5 grid gap-4 sm:grid-cols-2">
                  <label className="block">
                    <span className="text-[11px] uppercase tracking-[0.16em] text-muted-foreground">Product</span>
                    <select
                      value={unitTemplate}
                      onChange={(e) => setUnitTemplate(e.target.value)}
                      className="mt-1.5 w-full rounded-lg border border-border/50 bg-background/60 px-3 py-2 text-sm outline-none focus:border-primary/60"
                    >
                      <option value="">Select a product…</option>
                      {templates.map((t) => (
                        <option key={t.id} value={t.id}>
                          {t.name}
                        </option>
                      ))}
                    </select>
                  </label>
                  <LabelledInput label="NFC tag id" value={unitTag} onChange={setUnitTag} placeholder="NFC-0001" />
                  <LabelledInput label="Serial number" value={unitSerial} onChange={setUnitSerial} placeholder="Optional — defaults to tag id" />
                  <LabelledInput label="First owner" value={unitOwner} onChange={setUnitOwner} placeholder="Optional, permanent on the passport" />
                  <div className="sm:col-span-2">
                    <button
                      type="submit"
                      disabled={registering || templates.length === 0}
                      className="inline-flex items-center gap-2 rounded-md bg-gold-gradient px-6 py-2.5 text-sm font-medium text-primary-foreground disabled:opacity-50"
                    >
                      {registering ? <Loader2 className="h-4 w-4 animate-spin" /> : <Plus className="h-4 w-4" />}
                      Mint the landing page
                    </button>
                    {templates.length === 0 && (
                      <p className="mt-2 text-xs text-muted-foreground">Add a product first.</p>
                    )}
                  </div>
                </form>
              </section>

              {/* Catalogue */}
              <section className="mt-6 space-y-4">
                <h2 className="font-serif text-xl font-bold flex items-center gap-2">
                  <Package className="h-5 w-5 text-primary" /> Your products
                </h2>
                {templates.length === 0 ? (
                  <p className="rounded-xl border border-border/50 bg-background/40 p-6 text-sm text-muted-foreground">
                    Nothing registered yet.
                  </p>
                ) : (
                  templates.map((t) => {
                    const list = unitsByTemplate.get(t.id) ?? [];
                    return (
                      <div key={t.id} className="rounded-xl border border-border/50 bg-background/40 p-5">
                        <div className="flex flex-wrap items-start justify-between gap-3">
                          <div>
                            <p className="font-medium">{t.name}</p>
                            <p className="mt-0.5 text-xs text-muted-foreground">
                              {t.category || "Uncategorised"} · SKU {t.sku || "—"} · overall score {t.espr_overall_score}
                              /100 · {list.length} tag{list.length === 1 ? "" : "s"}
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => startEdit(t)}
                            className="rounded-md border border-border/50 px-4 py-2 text-xs hover:border-primary/40"
                          >
                            Edit details
                          </button>
                        </div>
                        {list.length > 0 && (
                          <ul className="mt-4 space-y-2">
                            {list.map((u) => (
                              <li
                                key={u.id}
                                className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-border/40 px-3 py-2 text-xs"
                              >
                                <span className="font-mono">
                                  {u.tag_id} · {u.serial_number}
                                  {u.first_owner ? ` · ${u.first_owner}` : ""}
                                </span>
                                <span className="flex items-center gap-3">
                                  <a
                                    href={`/product/${u.id}`}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="inline-flex items-center gap-1 text-primary hover:underline"
                                  >
                                    Open <ExternalLink className="h-3 w-3" />
                                  </a>
                                  <button
                                    type="button"
                                    onClick={() => copyUrl(u.id)}
                                    className="inline-flex items-center gap-1 text-muted-foreground hover:text-primary"
                                  >
                                    <Copy className="h-3 w-3" /> Copy URL
                                  </button>
                                </span>
                              </li>
                            ))}
                          </ul>
                        )}
                      </div>
                    );
                  })
                )}
              </section>
            </>
          )}
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
