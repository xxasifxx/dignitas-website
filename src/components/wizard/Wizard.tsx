/**
 * The new wizard. Seven screens, multi-select, URL-bound, fully driven by
 * `wizardSolver`. No persona-coded branches; no legacy adapter.
 */
import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight, Check, Lock, RefreshCw, Share2, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { toast } from "sonner";
import { useWizardUrlState } from "@/hooks/useWizardUrlState";
import { useAnalytics } from "@/hooks/useAnalytics";
import { buildProposal, getService, PLATFORMS, SERVICES } from "@/data/catalog";
import { ALL_ASSETS, type Asset, type Objective, type Persona, type Region } from "@/lib/catalogSchema";
import type { ProposalItem } from "@/lib/wizardSolver";
import { cn } from "@/lib/utils";

// ---------- Static option catalogs (rendered chips) ----------

const PERSONA_OPTIONS: { id: Persona; label: string; blurb: string }[] = [
  { id: "pk-factory",    label: "Pakistani factory",          blurb: "Sialkot, Faisalabad, Karachi — making the goods." },
  { id: "pk-brand",      label: "Pakistani brand",            blurb: "PK-owned brand exporting or going DTC abroad." },
  { id: "foreign-brand", label: "Foreign brand sourcing PK",  blurb: "US/EU/UK/GCC company sourcing from Pakistan." },
  { id: "diaspora",      label: "Diaspora founder",           blurb: "PK heritage, foreign passport / entity, building bridges." },
];

const OBJECTIVE_OPTIONS: { id: Objective; label: string; blurb: string }[] = [
  { id: "first-intl-order",     label: "Win our first international order",      blurb: "Buyers need to find and trust us." },
  { id: "us-market",            label: "Sell in the US",                          blurb: "Marketplaces, D2C, or both." },
  { id: "eu-market",            label: "Sell in the EU",                          blurb: "Clear ESPR / DPP customs cleanly." },
  { id: "uk-market",            label: "Sell in the UK",                          blurb: "Non-standard track — scoping deposit required." },
  { id: "gcc-market",           label: "Sell in the GCC",                         blurb: "Non-standard track — scoping deposit required." },
  { id: "payment-rails",        label: "Get paid in USD/EUR cleanly",             blurb: "Stripe, Mercury, Wise — without bounces." },
  { id: "suspension-defense",   label: "Avoid getting suspended",                 blurb: "Stripe / Walmart / Amazon clean-hands setup." },
  { id: "find-pk-manufacturer", label: "Source from a Pakistani factory",         blurb: "Shortlist, QC, inspections." },
  { id: "domestic-b2b",         label: "Win domestic PK B2B contracts",           blurb: "Sell to other PK factories and buyers." },
];

const REGION_OPTIONS: { id: Region; label: string }[] = [
  { id: "US",  label: "United States" },
  { id: "EU",  label: "European Union" },
  { id: "UK",  label: "United Kingdom" },
  { id: "GCC", label: "GCC (UAE, Saudi, …)" },
  { id: "PK",  label: "Pakistan (domestic)" },
];

const ASSET_OPTIONS: { id: Asset; group: "US" | "EU/UK" | "PK" | "Digital"; label: string; tooltip: string }[] = [
  { id: "us-llc",                group: "US",      label: "Active US LLC",          tooltip: "You maintain a registered US LLC in good standing." },
  { id: "us-c-corp",             group: "US",      label: "Active US C-Corp",       tooltip: "You operate a registered US C-Corporation." },
  { id: "us-ein",                group: "US",      label: "US EIN (Tax ID)",        tooltip: "You possess an active Employer Identification Number from the IRS." },
  { id: "us-bank",               group: "US",      label: "US Business Bank",       tooltip: "You have a US-domiciled corporate bank account." },
  { id: "eu-oss-vat",            group: "EU/UK",   label: "EU OSS VAT Reg.",        tooltip: "You are registered for the EU One-Stop Shop VAT scheme." },
  { id: "eu-rp",                 group: "EU/UK",   label: "EU Responsible Person",  tooltip: "You have a contracted local representative for EU CE/EPR compliance." },
  { id: "uk-ltd",                group: "EU/UK",   label: "UK Ltd Company",         tooltip: "You operate an active UK Private Limited Company." },
  { id: "offshore-jurisdiction", group: "EU/UK",   label: "Offshore Jurisdiction",  tooltip: "You maintain an entity in a zero-tax or offshore financial center." },
  { id: "pk-ntn",                group: "PK",      label: "Active PK NTN",          tooltip: "You are actively registered with the Federal Board of Revenue in Pakistan." },
  { id: "alibaba-gold",          group: "PK",      label: "Alibaba Gold Supplier",  tooltip: "You are a verified Gold-tier supplier on Alibaba.com." },
  { id: "amazon-sc-us",          group: "Digital", label: "Amazon Seller Central",  tooltip: "You have an active Amazon US Seller Central account." },
  { id: "shopify-live",          group: "Digital", label: "Active Shopify Store",   tooltip: "You operate an independent Shopify storefront currently processing sales." },
];

const GMV_BUCKETS: { value: number; label: string }[] = [
  { value: 5000,   label: "Under $10k/month" },
  { value: 25000,  label: "$10k – $50k/month" },
  { value: 75000,  label: "$50k – $100k/month" },
  { value: 150000, label: "$100k+/month" },
];

const MOR_TIERS = [
  { gmvCap: 25000,  pct: 18, label: "Under $25k/mo" },
  { gmvCap: 100000, pct: 12, label: "$25k – $100k/mo" },
  { gmvCap: 400000, pct: 8,  label: "$100k – $400k/mo" },
  { gmvCap: Infinity, pct: 5, label: "$400k+/mo" },
];

// Channels: derived directly from PLATFORMS so we never drift.
const CHANNEL_OPTIONS = PLATFORMS.map((p) => ({ id: p.id, label: p.label }));

// ---------- Screen plumbing ----------

const SCREENS = [
  { n: 1, label: "Footprint" },
  { n: 2, label: "Assets" },
  { n: 3, label: "Markets" },
  { n: 4, label: "Objectives" },
  { n: 5, label: "Channels" },
  { n: 6, label: "Logistics" },
  { n: 7, label: "Contact" },
  { n: 8, label: "Plan" },
] as const;

type LeadForm = { company: string; name: string; email: string; whatsapp: string };

export function Wizard() {
  const { state, set, toggleIn, reset, proposal } = useWizardUrlState();
  const { trackEvent } = useAnalytics("/find-your-fit");
  const [screen, setScreen] = useState<number>(1);
  const [lead, setLead] = useState<LeadForm>({ company: "", name: "", email: "", whatsapp: "" });

  const canAdvance = useMemo(() => {
    switch (screen) {
      case 1: return state.personas.length > 0;
      case 2: return true;  // assets optional
      case 3: return state.regions.length > 0;
      case 4: return state.objectives.length > 0;
      case 5: return true;  // channels optional
      case 6: return !!state.projectedMonthlyGmv;
      case 7: return Boolean(lead.company.trim() && lead.name.trim() && /.+@.+\..+/.test(lead.email));
      default: return true;
    }
  }, [screen, state, lead]);

  function advance() {
    if (!canAdvance) return;
    trackEvent("wizard_screen_advance", { from: screen, state });
    setScreen((s) => Math.min(8, s + 1));
  }

  function back() {
    setScreen((s) => Math.max(1, s - 1));
  }

  return (
    <div className="mx-auto max-w-3xl px-4 md:px-6">
      <ProgressRail current={screen} />
      <div className="mt-8 rounded-2xl border border-border/40 bg-card/40 p-6 md:p-8">
        {screen === 1 && (
          <ScreenFootprint state={state} toggleIn={toggleIn} />
        )}
        {screen === 2 && (
          <ScreenAssets state={state} toggleIn={toggleIn} />
        )}
        {screen === 3 && (
          <ScreenMarkets state={state} toggleIn={toggleIn} set={set} />
        )}
        {screen === 4 && (
          <ScreenObjectives state={state} toggleIn={toggleIn} />
        )}
        {screen === 5 && (
          <ScreenChannels state={state} toggleIn={toggleIn} />
        )}
        {screen === 6 && (
          <ScreenLogistics state={state} set={set} />
        )}
        {screen === 7 && (
          <ScreenCapture lead={lead} setLead={setLead} proposal={proposal} />
        )}
        {screen === 8 && (
          <ScreenWorkspace proposal={proposal} state={state} lead={lead} onReset={() => { reset(); setScreen(1); }} />
        )}
      </div>
      {screen < 8 && (
        <div className="mt-6 flex items-center justify-between">
          <Button variant="ghost" onClick={back} disabled={screen === 1}>
            <ArrowLeft className="h-4 w-4 mr-1" /> Back
          </Button>
          <Button onClick={advance} disabled={!canAdvance}>
            {screen === 7 ? "See my plan" : "Continue"} <ArrowRight className="h-4 w-4 ml-1" />
          </Button>
        </div>
      )}
    </div>
  );
}

export default Wizard;

// ---------- Progress rail ----------

function ProgressRail({ current }: { current: number }) {
  return (
    <ol className="flex flex-wrap gap-2 text-xs">
      {SCREENS.map((s) => (
        <li
          key={s.n}
          className={cn(
            "flex items-center gap-2 rounded-full border px-3 py-1",
            s.n === current
              ? "border-primary text-primary"
              : s.n < current
              ? "border-border/40 text-muted-foreground"
              : "border-border/20 text-muted-foreground/60",
          )}
        >
          <span className="font-mono">{s.n}</span>
          <span>{s.label}</span>
          {s.n < current && <Check className="h-3 w-3" />}
        </li>
      ))}
    </ol>
  );
}

// ---------- Chip primitive ----------

function Chip({ active, onClick, children, sub }: {
  active: boolean; onClick: () => void; children: React.ReactNode; sub?: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "text-left rounded-xl border px-4 py-3 transition w-full",
        active
          ? "border-primary bg-primary/10"
          : "border-border/40 hover:border-primary/40",
      )}
    >
      <div className="flex items-center gap-2 font-medium">
        {active && <Check className="h-4 w-4 text-primary" />}
        {children}
      </div>
      {sub && <p className="mt-1 text-xs text-muted-foreground">{sub}</p>}
    </button>
  );
}

// ---------- Screens ----------

type ScreenProps = {
  state: ReturnType<typeof useWizardUrlState>["state"];
  toggleIn?: ReturnType<typeof useWizardUrlState>["toggleIn"];
  set?: ReturnType<typeof useWizardUrlState>["set"];
};

function ScreenFootprint({ state, toggleIn }: ScreenProps) {
  return (
    <div>
      <h2 className="font-serif text-2xl md:text-3xl font-bold">Who's coming to the table?</h2>
      <p className="mt-2 text-sm text-muted-foreground">Pick one or more — many engagements span two (e.g. PK factory + diaspora founder).</p>
      <div className="mt-6 grid gap-3 sm:grid-cols-2">
        {PERSONA_OPTIONS.map((o) => (
          <Chip key={o.id} active={state.personas.includes(o.id)} onClick={() => toggleIn?.("personas", o.id)} sub={o.blurb}>
            {o.label}
          </Chip>
        ))}
      </div>
    </div>
  );
}

function ScreenMarkets({ state, toggleIn, set }: ScreenProps) {
  const hasOfframp = state.regions.includes("UK") || state.regions.includes("GCC");
  const hasMain = state.regions.includes("US") || state.regions.includes("EU");
  return (
    <div>
      <h2 className="font-serif text-2xl md:text-3xl font-bold">Where do you want to sell?</h2>
      <p className="mt-2 text-sm text-muted-foreground">Multi-select within US / EU / PK. UK and GCC are non-standard — picking one resets the rest into a scoping deposit path.</p>
      <div className="mt-6 grid gap-3 sm:grid-cols-2">
        {REGION_OPTIONS.map((o) => (
          <Chip key={o.id} active={state.regions.includes(o.id)} onClick={() => toggleIn?.("regions", o.id)}>
            {o.label}
          </Chip>
        ))}
      </div>
      {hasOfframp && (
        <p className="mt-3 text-xs text-amber-600">
          UK/GCC selected — we'll ship a $199 scoping deposit instead of the full plan. Other regions deselected automatically.
        </p>
      )}
      <div className="mt-6 flex items-center justify-between rounded-xl border border-border/40 px-4 py-3">
        <div>
          <p className="text-sm font-medium">I already have a foreign entity</p>
          <p className="text-xs text-muted-foreground">LLC, Ltd, GmbH — anywhere outside Pakistan.</p>
        </div>
        <Switch
          checked={state.hasForeignEntity}
          onCheckedChange={(v) => set?.("hasForeignEntity", !!v)}
        />
      </div>
    </div>
  );
}

function ScreenAssets({ state, toggleIn }: ScreenProps) {
  const groups: Array<"US" | "EU/UK" | "PK" | "Digital"> = ["US", "EU/UK", "PK", "Digital"];
  return (
    <div>
      <h2 className="font-serif text-2xl md:text-3xl font-bold">What's already in place?</h2>
      <p className="mt-2 text-sm text-muted-foreground">
        Pick everything you already own. We'll skip the SKUs that would just duplicate it. Skip the screen if you're starting from zero.
      </p>
      <div className="mt-6 space-y-5">
        {groups.map((g) => (
          <div key={g}>
            <p className="text-xs uppercase tracking-wider text-muted-foreground mb-2">{g}</p>
            <div className="grid gap-2 sm:grid-cols-2">
              {ASSET_OPTIONS.filter((a) => a.group === g).map((a) => (
                <Chip
                  key={a.id}
                  active={state.assets.includes(a.id)}
                  onClick={() => toggleIn?.("assets", a.id)}
                  sub={a.tooltip}
                >
                  {a.label}
                </Chip>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function ScreenObjectives({ state, toggleIn }: ScreenProps) {
  const atMax = state.objectives.length >= 3;
  return (
    <div>
      <h2 className="font-serif text-2xl md:text-3xl font-bold">What's the bottleneck?</h2>
      <p className="mt-2 text-sm text-muted-foreground">Pick up to 3. The narrower your answer, the sharper the plan.</p>
      <div className="mt-6 grid gap-3 sm:grid-cols-2">
        {OBJECTIVE_OPTIONS.map((o) => {
          const active = state.objectives.includes(o.id);
          const disabled = atMax && !active;
          return (
            <button
              key={o.id}
              type="button"
              disabled={disabled}
              onClick={() => toggleIn?.("objectives", o.id)}
              className={cn(
                "text-left rounded-xl border px-4 py-3 transition",
                active ? "border-primary bg-primary/10" : "border-border/40 hover:border-primary/40",
                disabled && "opacity-40 cursor-not-allowed",
              )}
            >
              <div className="flex items-center gap-2 font-medium">
                {active && <Check className="h-4 w-4 text-primary" />}
                {o.label}
              </div>
              <p className="mt-1 text-xs text-muted-foreground">{o.blurb}</p>
            </button>
          );
        })}
      </div>
      <p className="mt-3 text-xs text-muted-foreground">{state.objectives.length}/3 selected.</p>
    </div>
  );
}

function ScreenChannels({ state, toggleIn }: ScreenProps) {
  return (
    <div>
      <h2 className="font-serif text-2xl md:text-3xl font-bold">Which channels do you want live?</h2>
      <p className="mt-2 text-sm text-muted-foreground">Optional. Skip if you want us to recommend the right channel for your bottleneck.</p>
      <div className="mt-6 grid gap-3 sm:grid-cols-2">
        {CHANNEL_OPTIONS.map((o) => (
          <Chip key={o.id} active={state.channels.includes(o.id)} onClick={() => toggleIn?.("channels", o.id)}>
            {o.label}
          </Chip>
        ))}
      </div>
    </div>
  );
}

function ScreenLogistics({ state, set }: ScreenProps) {
  const euSelected = state.objectives.includes("eu-market");
  return (
    <div>
      <h2 className="font-serif text-2xl md:text-3xl font-bold">Timeline & capital</h2>
      <p className="mt-2 text-sm text-muted-foreground">Two answers that re-shape the plan: when, and how you'd rather pay.</p>

      <div className="mt-6">
        <p className="text-xs uppercase tracking-wider text-muted-foreground mb-2">Timeline</p>
        <div className="grid gap-3 sm:grid-cols-2">
          <Chip active={state.timeline === "standard"} onClick={() => set?.("timeline", "standard")} sub="60–120 days, your own LLC, your own brand.">
            Standard
          </Chip>
          <button
            type="button"
            disabled={euSelected}
            onClick={() => !euSelected && set?.("timeline", "rush-30d")}
            className={cn(
              "text-left rounded-xl border px-4 py-3 transition w-full",
              state.timeline === "rush-30d" && !euSelected ? "border-primary bg-primary/10" : "border-border/40 hover:border-primary/40",
              euSelected && "opacity-40 cursor-not-allowed",
            )}
          >
            <div className="flex items-center gap-2 font-medium">
              {state.timeline === "rush-30d" && !euSelected && <Check className="h-4 w-4 text-primary" />}
              30-day rush
            </div>
            <p className="mt-1 text-xs text-muted-foreground">
              {euSelected ? "EU launches require 60+ days — rush unavailable." : "Live in 30 days — usually via Dignitas seller-of-record while your own LLC bakes."}
            </p>
          </button>
        </div>
      </div>

      <div className="mt-6">
        <p className="text-xs uppercase tracking-wider text-muted-foreground mb-2">Capital</p>
        <div className="grid gap-3 sm:grid-cols-2">
          <Chip active={state.capital === "upfront"} onClick={() => set?.("capital", "upfront")} sub="Flat fees. Your brand, your accounts, no equity to us.">
            Upfront
          </Chip>
          <Chip active={state.capital === "revenue-share"} onClick={() => set?.("capital", "revenue-share")} sub="Lower upfront, Dignitas seller-of-record, % of revenue.">
            Revenue-share
          </Chip>
        </div>
      </div>

      <div className="mt-6">
        <p className="text-xs uppercase tracking-wider text-muted-foreground mb-2">Projected monthly GMV</p>
        <p className="text-xs text-muted-foreground mb-3">
          Required. Forecast only — sets the MoR tier and right-sizes the plan.
        </p>
        <div className="grid gap-3 sm:grid-cols-2">
          {GMV_BUCKETS.map((b) => (
            <Chip
              key={b.value}
              active={state.projectedMonthlyGmv === b.value}
              onClick={() => set?.("projectedMonthlyGmv", b.value)}
            >
              {b.label}
            </Chip>
          ))}
        </div>
      </div>
    </div>
  );
}

function ScreenCapture({ lead, setLead, proposal }: {
  lead: LeadForm;
  setLead: (l: LeadForm) => void;
  proposal: ReturnType<typeof useWizardUrlState>["proposal"];
}) {
  return (
    <div>
      <h2 className="font-serif text-2xl md:text-3xl font-bold">Where do we send the plan?</h2>
      <p className="mt-2 text-sm text-muted-foreground">We've scoped <strong>{proposal.items.length}</strong> items based on your answers — preview unlocks on the next screen.</p>
      <div className="mt-6 grid gap-4">
        <div>
          <Label htmlFor="company">Company</Label>
          <Input id="company" value={lead.company} onChange={(e) => setLead({ ...lead, company: e.target.value })} className="mt-1" />
        </div>
        <div>
          <Label htmlFor="name">Your name</Label>
          <Input id="name" value={lead.name} onChange={(e) => setLead({ ...lead, name: e.target.value })} className="mt-1" />
        </div>
        <div>
          <Label htmlFor="email">Email</Label>
          <Input id="email" type="email" value={lead.email} onChange={(e) => setLead({ ...lead, email: e.target.value })} className="mt-1" />
        </div>
        <div>
          <Label htmlFor="whatsapp">WhatsApp (optional)</Label>
          <Input id="whatsapp" value={lead.whatsapp} onChange={(e) => setLead({ ...lead, whatsapp: e.target.value })} className="mt-1" />
        </div>
      </div>
    </div>
  );
}

function ScreenWorkspace({ proposal, state, lead, onReset }: {
  proposal: ReturnType<typeof useWizardUrlState>["proposal"];
  state: ReturnType<typeof useWizardUrlState>["state"];
  lead: LeadForm;
  onReset: () => void;
}) {
  const result = useMemo(() => {
    return buildProposal({
      serviceSlugs: proposal.items.map((i) => i.slug),
      platformIds: state.channels.filter((c) => PLATFORMS.some((p) => p.id === c)),
      recurringSlugs: [],
    });
  }, [proposal, state.channels]);

  const contactHref = useMemo(() => {
    const slugs = proposal.items.map((i) => i.slug).join(",");
    const params = new URLSearchParams({
      services: slugs,
      company: lead.company,
      name: lead.name,
      email: lead.email,
    });
    if (lead.whatsapp) params.set("whatsapp", lead.whatsapp);
    return `/contact?${params.toString()}`;
  }, [proposal, lead]);

  function shareUrl() {
    if (typeof window === "undefined") return;
    navigator.clipboard?.writeText(window.location.href);
    toast.success("Shareable link copied to clipboard.");
  }

  if (proposal.wedgeFallback) {
    const wedge = proposal.items[0];
    const svc = wedge ? getService(wedge.slug) : undefined;
    return (
      <div>
        <Badge variant="outline" className="mb-3"><Sparkles className="h-3 w-3 mr-1" /> Floor proposal</Badge>
        <h2 className="font-serif text-2xl md:text-3xl font-bold">We don't have a clean match yet.</h2>
        <p className="mt-2 text-sm text-muted-foreground">{wedge?.lockReason}</p>
        {svc && (
          <div className="mt-6 rounded-xl border border-primary/30 bg-primary/5 p-5">
            <p className="font-medium">{svc.title}</p>
            <p className="mt-1 text-sm text-muted-foreground">{svc.summary}</p>
            <p className="mt-3 font-mono text-lg">${svc.price.amount.toLocaleString()}</p>
          </div>
        )}
        <div className="mt-6 flex flex-wrap gap-3">
          <Button asChild><Link to={contactHref}>Book this diagnostic</Link></Button>
          <Button variant="ghost" onClick={onReset}><RefreshCw className="h-4 w-4 mr-1" /> Start over</Button>
        </div>
      </div>
    );
  }

  return (
    <div>
      <div className="flex items-start justify-between gap-4">
        <div>
          <h2 className="font-serif text-2xl md:text-3xl font-bold">Your scoped plan</h2>
          <p className="mt-2 text-sm text-muted-foreground">
            {proposal.items.length} items · ${result.oneTimeTotal.toLocaleString()} one-time
            {result.monthlyTotal > 0 && ` · $${result.monthlyTotal.toLocaleString()}/mo`}
          </p>
        </div>
        <Button variant="ghost" size="sm" onClick={shareUrl}>
          <Share2 className="h-4 w-4 mr-1" /> Share
        </Button>
      </div>

      <ul className="mt-6 divide-y divide-border/30">
        {proposal.items.map((it) => (
          <ProposalRow key={it.slug} item={it} />
        ))}
      </ul>

      {proposal.items.some((i) => i.slug.startsWith("sor-")) && (
        <div className="mt-6 rounded-xl border border-primary/30 bg-primary/5 p-4">
          <p className="text-sm font-medium">Merchant-of-Record revenue model</p>
          <p className="mt-1 text-xs text-muted-foreground">
            Your plan includes Dignitas as seller of record. We take a tiered % of monthly GMV — blended per brand, not per channel.
          </p>
          <table className="mt-3 w-full text-xs">
            <tbody>
              {MOR_TIERS.map((t) => (
                <tr key={t.label} className="border-t border-border/20">
                  <td className="py-2 text-muted-foreground">{t.label}</td>
                  <td className="py-2 text-right font-mono">{t.pct}%</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {proposal.removedByChoiceGroup.length > 0 && (
        <p className="mt-4 text-xs text-muted-foreground">
          We kept the higher tier in {proposal.removedByChoiceGroup.length} bundled choice
          {proposal.removedByChoiceGroup.length === 1 ? "" : "s"} so you're not double-charged.
        </p>
      )}

      <div className="mt-6 rounded-xl border border-border/40 p-4">
        <div className="flex justify-between text-sm">
          <span className="text-muted-foreground">Labor subtotal</span>
          <span className="font-mono">${result.laborSubtotal.toLocaleString()}</span>
        </div>
        {result.combinedDiscountAmt > 0 && (
          <div className="flex justify-between text-sm text-primary">
            <span>Volume discount ({result.combinedDiscountPct}%)</span>
            <span className="font-mono">−${result.combinedDiscountAmt.toLocaleString()}</span>
          </div>
        )}
        {result.passThroughSubtotal > 0 && (
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Pass-through (paid by you direct)</span>
            <span className="font-mono">${result.passThroughSubtotal.toLocaleString()}</span>
          </div>
        )}
        <div className="mt-2 flex justify-between text-base font-medium border-t border-border/30 pt-2">
          <span>One-time total</span>
          <span className="font-mono">${result.oneTimeTotal.toLocaleString()}</span>
        </div>
        {result.monthlyTotal > 0 && (
          <div className="flex justify-between text-sm text-muted-foreground">
            <span>Recurring</span>
            <span className="font-mono">${result.monthlyTotal.toLocaleString()}/mo</span>
          </div>
        )}
      </div>

      <div className="mt-6 flex flex-wrap gap-3">
        <Button asChild><Link to={contactHref}>Send proposal to Dignitas</Link></Button>
        <Button variant="ghost" onClick={onReset}><RefreshCw className="h-4 w-4 mr-1" /> Start over</Button>
      </div>

      {import.meta.env?.DEV && proposal.cycleErrors.length > 0 && (
        <div className="mt-6 rounded-md border border-destructive/40 bg-destructive/10 p-3 text-xs text-destructive">
          <p className="font-mono">Cycle errors (dev only):</p>
          <ul>{proposal.cycleErrors.map((e) => <li key={e}>{e}</li>)}</ul>
        </div>
      )}
    </div>
  );
}

function ProposalRow({ item }: { item: ProposalItem }) {
  const svc = SERVICES.find((s) => s.slug === item.slug);
  if (!svc) return null;
  return (
    <li className="py-3 flex items-start justify-between gap-4">
      <div className="min-w-0">
        <div className="flex items-center gap-2">
          {item.locked && <Lock className="h-3.5 w-3.5 text-muted-foreground" aria-label="Locked" />}
          <p className="font-medium truncate">{svc.title}</p>
        </div>
        <p className="text-xs text-muted-foreground mt-0.5">{svc.summary}</p>
        {item.lockReason && (
          <p className="mt-1 text-xs text-muted-foreground italic">{item.lockReason}</p>
        )}
        {item.substitutedFrom && item.substitutionReason && (
          <p className="mt-1 text-xs text-primary">Swapped from {item.substitutedFrom} · {item.substitutionReason}</p>
        )}
      </div>
      <p className="font-mono text-sm whitespace-nowrap">
        ${svc.price.amount.toLocaleString()}
        {svc.price.type === "monthly" && <span className="text-muted-foreground">/mo</span>}
      </p>
    </li>
  );
}