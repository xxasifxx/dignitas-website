import { useState, useMemo, useCallback } from "react";
import { motion } from "framer-motion";
import { storefrontApiRequest } from "@/lib/shopify";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Separator } from "@/components/ui/separator";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Textarea } from "@/components/ui/textarea";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import {
  Lock,
  Users,
  BarChart3,
  Eye,
  MousePointerClick,
  ArrowDown,
  TrendingUp,
  RefreshCw,
  Mail,
  Phone,
  Building,
  Calendar,
  Package,
  ExternalLink,
  Trash2,
  Layers,
  Tag,
  Plus,
  Copy,
  ChevronDown,
} from "lucide-react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
  Legend,
} from "recharts";
import { ProspectusLeadsTab } from "@/components/admin/ProspectusLeadsTab";
import dignitasLogo from "@/assets/dignitas-logo.png";
import {
  buildDigest,
  gapAnalysis,
  periodSummary,
  qualityByCategory,
  qualityByMarket,
  stageCounts,
  stageConversion,
  wizardFunnel,
  STAGE_OPTIONS,
  type IntakeStepRow,
  type PipelineLeadRow,
} from "@/lib/pipelineReport";

interface Lead {
  id: string;
  name: string;
  company: string;
  email: string;
  category: string | null;
  phone: string | null;
  message: string | null;
  created_at: string;
}

interface PageEvent {
  id: string;
  event_type: string;
  page: string;
  metadata: Record<string, unknown> | null;
  session_id: string;
  created_at: string;
}

interface AdminTemplate {
  id: string;
  name: string;
  brand: string;
  category: string;
  sku: string;
  espr_overall_score: number;
  shopify_product_id: string | null;
  created_at: string;
}

interface AdminUnit {
  id: string;
  template_id: string;
  tag_id: string;
  serial_number: string;
  manufactured_date: string;
  origin: string | null;
  verified: boolean;
  notes: string | null;
  created_at: string;
  product_templates?: { name: string; brand: string } | null;
}

interface ShopifyProductNode {
  id: string;
  title: string;
  description: string;
  handle: string;
  vendor: string;
  productType: string;
  images: { edges: Array<{ node: { url: string } }> };
  variants: { edges: Array<{ node: { id: string; title: string; sku?: string } }> };
}

const SHOPIFY_PRODUCTS_WITH_VENDOR_QUERY = `
  query GetProducts($first: Int!) {
    products(first: $first) {
      edges {
        node {
          id
          title
          description
          handle
          vendor
          productType
          images(first: 1) { edges { node { url } } }
          variants(first: 1) { edges { node { id title sku } } }
        }
      }
    }
  }
`;

const CHART_COLORS = [
  "hsl(43, 54%, 51%)",
  "hsl(43, 60%, 65%)",
  "hsl(43, 50%, 38%)",
  "hsl(0, 0%, 45%)",
  "hsl(0, 0%, 60%)",
  "hsl(0, 0%, 30%)",
];

const AdminDashboard = () => {
  const [password, setPassword] = useState("");
  const [authenticated, setAuthenticated] = useState(false);
  const [authError, setAuthError] = useState(false);
  const [loading, setLoading] = useState(false);
  const [leads, setLeads] = useState<Lead[]>([]);
  const [events, setEvents] = useState<PageEvent[]>([]);
  const [templates, setTemplates] = useState<AdminTemplate[]>([]);
  const [units, setUnits] = useState<AdminUnit[]>([]);
  const [pipelineLeads, setPipelineLeads] = useState<PipelineLeadRow[]>([]);
  const [intakeSteps, setIntakeSteps] = useState<IntakeStepRow[]>([]);
  const [savingLeadId, setSavingLeadId] = useState<string | null>(null);
  const [reportDays, setReportDays] = useState(30);
  const [productsTab, setProductsTab] = useState<"templates" | "units">("units");

  // New unit form
  const [newUnitTemplateId, setNewUnitTemplateId] = useState("");
  const [newUnitTagId, setNewUnitTagId] = useState("");
  const [newUnitSerial, setNewUnitSerial] = useState("");
  const [creatingUnit, setCreatingUnit] = useState(false);

  // New template form
  const [templateFormOpen, setTemplateFormOpen] = useState(false);
  const [creatingTemplate, setCreatingTemplate] = useState(false);
  const [manualEntry, setManualEntry] = useState(false);
  const [shopifyProducts, setShopifyProducts] = useState<ShopifyProductNode[]>([]);
  const [loadingShopify, setLoadingShopify] = useState(false);
  const [selectedShopifyGid, setSelectedShopifyGid] = useState("");
  const [newTmpl, setNewTmpl] = useState({
    id: "", name: "", brand: "", category: "", sku: "", origin: "",
    hero_image: "", brand_story: "", shopify_product_id: "",
    brand_values: "",
    espr_overall_score: 0, espr_durability: 0, espr_repairability: 0,
    espr_energy_efficiency: 0, espr_recyclability: 0,
    espr_durability_detail: "", espr_repairability_detail: "",
    espr_energy_efficiency_detail: "", espr_recyclability_detail: "",
  });
  const projectId = import.meta.env.VITE_SUPABASE_PROJECT_ID;

  // Fetch Shopify products when authenticated
  const fetchShopifyProducts = useCallback(async () => {
    setLoadingShopify(true);
    try {
      const data = await storefrontApiRequest(SHOPIFY_PRODUCTS_WITH_VENDOR_QUERY, { first: 50 });
      if (data?.data?.products?.edges) {
        setShopifyProducts(data.data.products.edges.map((e: { node: ShopifyProductNode }) => e.node));
      }
    } catch (err) {
      console.error("Failed to fetch Shopify products:", err);
    } finally {
      setLoadingShopify(false);
    }
  }, []);

  // Available = Shopify products not already linked to a template
  const availableShopifyProducts = useMemo(() => {
    const linkedGids = new Set(templates.map((t) => t.shopify_product_id).filter(Boolean));
    return shopifyProducts.filter((p) => !linkedGids.has(p.id));
  }, [shopifyProducts, templates]);

  // When a Shopify product is selected, auto-fill the form
  const handleShopifySelect = (gid: string) => {
    setSelectedShopifyGid(gid);
    const product = shopifyProducts.find((p) => p.id === gid);
    if (!product) return;
    const firstImage = product.images.edges[0]?.node?.url || "";
    const firstVariant = product.variants.edges[0]?.node;
    setNewTmpl((prev) => ({
      ...prev,
      id: product.handle,
      name: product.title,
      brand: product.vendor || "",
      category: product.productType || "",
      sku: firstVariant?.sku || firstVariant?.title || "DEFAULT",
      hero_image: firstImage,
      brand_story: product.description || "",
      shopify_product_id: product.id,
    }));
  };

  const fetchData = async (pwd: string) => {
    setLoading(true);
    try {
      const url = `https://${projectId}.supabase.co/functions/v1/admin-data?table=stats`;
      const res = await fetch(url, {
        headers: { "x-admin-password": pwd },
      });
      if (!res.ok) throw new Error("Unauthorized");
      const data = await res.json();
      setLeads(data.leads || []);
      setEvents(data.events || []);
      setTemplates(data.templates || []);
      setUnits(data.units || []);
      setPipelineLeads(data.pipelineLeads || []);
      setIntakeSteps(data.intakeSteps || []);
      setAuthenticated(true);
      setAuthError(false);
      fetchShopifyProducts();
    } catch {
      setAuthError(true);
    } finally {
      setLoading(false);
    }
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    fetchData(password);
  };

  const refresh = () => { fetchData(password); fetchShopifyProducts(); };

  /** CRM stage / owner note update for a pipeline lead. */
  const updateLead = async (id: string, patch: { stage?: string; owner_note?: string }) => {
    setSavingLeadId(id);
    try {
      const res = await fetch(
        `https://${projectId}.supabase.co/functions/v1/admin-data?table=pipeline_leads`,
        {
          method: "PATCH",
          headers: { "x-admin-password": password, "Content-Type": "application/json" },
          body: JSON.stringify({ id, ...patch }),
        },
      );
      if (!res.ok) throw new Error("Update failed");
      setPipelineLeads((prev) => prev.map((l) => (l.id === id ? { ...l, ...patch } : l)));
    } catch {
      // Surface nothing destructive — a failed patch simply leaves the row alone.
    } finally {
      setSavingLeadId(null);
    }
  };

  const funnel = useMemo(() => wizardFunnel(intakeSteps), [intakeSteps]);
  const stages = useMemo(() => stageCounts(pipelineLeads), [pipelineLeads]);
  const period = useMemo(() => periodSummary(pipelineLeads, reportDays), [pipelineLeads, reportDays]);
  const conversion = useMemo(() => stageConversion(period.rows), [period.rows]);
  const catQuality = useMemo(() => qualityByCategory(period.rows), [period.rows]);
  const marketQuality = useMemo(() => qualityByMarket(period.rows), [period.rows]);
  const gaps = useMemo(() => gapAnalysis(period.rows), [period.rows]);

  const deleteTemplate = async (templateId: string) => {
    if (!confirm("Delete this template and ALL its units?")) return;
    try {
      const url = `https://${projectId}.supabase.co/functions/v1/admin-data?table=product_templates&id=${templateId}`;
      const res = await fetch(url, {
        method: "DELETE",
        headers: { "x-admin-password": password },
      });
      if (!res.ok) throw new Error("Failed");
      setTemplates((prev) => prev.filter((t) => t.id !== templateId));
      setUnits((prev) => prev.filter((u) => u.template_id !== templateId));
    } catch (err) {
      console.error("Delete failed:", err);
    }
  };

  const deleteUnit = async (unitId: string) => {
    if (!confirm("Delete this product unit?")) return;
    try {
      const url = `https://${projectId}.supabase.co/functions/v1/admin-data?table=product_units&id=${unitId}`;
      const res = await fetch(url, {
        method: "DELETE",
        headers: { "x-admin-password": password },
      });
      if (!res.ok) throw new Error("Failed");
      setUnits((prev) => prev.filter((u) => u.id !== unitId));
    } catch (err) {
      console.error("Delete failed:", err);
    }
  };

  const createUnit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newUnitTemplateId || !newUnitTagId || !newUnitSerial) return;
    setCreatingUnit(true);
    try {
      const url = `https://${projectId}.supabase.co/functions/v1/admin-data?table=product_units`;
      const res = await fetch(url, {
        method: "POST",
        headers: {
          "x-admin-password": password,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          template_id: newUnitTemplateId,
          tag_id: newUnitTagId,
          serial_number: newUnitSerial,
        }),
      });
      if (!res.ok) throw new Error("Failed");
      const data = await res.json();
      if (data.data?.[0]) {
        const newUnit = data.data[0];
        const tmpl = templates.find((t) => t.id === newUnit.template_id);
        newUnit.product_templates = tmpl ? { name: tmpl.name, brand: tmpl.brand } : null;
        setUnits((prev) => [newUnit, ...prev]);
      }
      setNewUnitTagId("");
      setNewUnitSerial("");
    } catch (err) {
      console.error("Create failed:", err);
    } finally {
      setCreatingUnit(false);
    }
  };

  const copyUnitUrl = (unitId: string) => {
    const url = `${window.location.origin}/product/${unitId}`;
    navigator.clipboard.writeText(url);
  };

  const createTemplate = async (e: React.FormEvent) => {
    e.preventDefault();
    setCreatingTemplate(true);
    try {
      const body = {
        id: newTmpl.id,
        name: newTmpl.name,
        brand: newTmpl.brand,
        category: newTmpl.category,
        sku: newTmpl.sku,
        origin: newTmpl.origin,
        hero_image: newTmpl.hero_image,
        brand_story: newTmpl.brand_story,
        shopify_product_id: newTmpl.shopify_product_id || null,
        brand_values: newTmpl.brand_values ? newTmpl.brand_values.split(",").map((v) => v.trim()).filter(Boolean) : [],
        materials: [],
        espr_overall_score: newTmpl.espr_overall_score,
        espr_durability: newTmpl.espr_durability,
        espr_repairability: newTmpl.espr_repairability,
        espr_energy_efficiency: newTmpl.espr_energy_efficiency,
        espr_recyclability: newTmpl.espr_recyclability,
        espr_durability_detail: newTmpl.espr_durability_detail,
        espr_repairability_detail: newTmpl.espr_repairability_detail,
        espr_energy_efficiency_detail: newTmpl.espr_energy_efficiency_detail,
        espr_recyclability_detail: newTmpl.espr_recyclability_detail,
      };
      const url = `https://${projectId}.supabase.co/functions/v1/admin-data?table=product_templates`;
      const res = await fetch(url, {
        method: "POST",
        headers: { "x-admin-password": password, "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      if (!res.ok) throw new Error("Failed");
      const data = await res.json();
      if (data.data?.[0]) {
        setTemplates((prev) => [data.data[0], ...prev]);
      }
      setNewTmpl({
        id: "", name: "", brand: "", category: "", sku: "", origin: "",
        hero_image: "", brand_story: "", shopify_product_id: "",
        brand_values: "",
        espr_overall_score: 0, espr_durability: 0, espr_repairability: 0,
        espr_energy_efficiency: 0, espr_recyclability: 0,
        espr_durability_detail: "", espr_repairability_detail: "",
        espr_energy_efficiency_detail: "", espr_recyclability_detail: "",
      });
      setTemplateFormOpen(false);
      setSelectedShopifyGid("");
      setManualEntry(false);
    } catch (err) {
      console.error("Create template failed:", err);
    } finally {
      setCreatingTemplate(false);
    }
  };

  // Computed analytics
  const stats = useMemo(() => {
    const uniqueSessions = new Set(events.map((e) => e.session_id)).size;
    const pageViews = events.filter((e) => e.event_type === "page_view").length;
    const formSubmits = events.filter((e) => e.event_type === "form_submit").length;
    const scrollEvents = events.filter((e) => e.event_type === "scroll_depth");

    const maxScrollBySession: Record<string, number> = {};
    scrollEvents.forEach((e) => {
      const depth = (e.metadata as { depth?: number })?.depth || 0;
      if (!maxScrollBySession[e.session_id] || depth > maxScrollBySession[e.session_id]) {
        maxScrollBySession[e.session_id] = depth;
      }
    });
    const scrollValues = Object.values(maxScrollBySession);
    const avgScroll =
      scrollValues.length > 0
        ? Math.round(scrollValues.reduce((a, b) => a + b, 0) / scrollValues.length)
        : 0;

    const conversionRate =
      uniqueSessions > 0 ? ((formSubmits / uniqueSessions) * 100).toFixed(1) : "0";

    return { uniqueSessions, pageViews, formSubmits, avgScroll, conversionRate };
  }, [events]);

  // Chart data
  const eventsByDay = useMemo(() => {
    const dayMap: Record<string, { views: number; submits: number; sessions: Set<string> }> = {};
    events.forEach((e) => {
      const day = e.created_at.slice(0, 10);
      if (!dayMap[day]) dayMap[day] = { views: 0, submits: 0, sessions: new Set() };
      dayMap[day].sessions.add(e.session_id);
      if (e.event_type === "page_view") dayMap[day].views++;
      if (e.event_type === "form_submit") dayMap[day].submits++;
    });
    return Object.entries(dayMap)
      .sort(([a], [b]) => a.localeCompare(b))
      .slice(-30)
      .map(([date, d]) => ({
        date: date.slice(5),
        "Page Views": d.views,
        Submissions: d.submits,
        Sessions: d.sessions.size,
      }));
  }, [events]);

  const scrollDistribution = useMemo(() => {
    const buckets = { "25%": 0, "50%": 0, "75%": 0, "100%": 0 };
    events
      .filter((e) => e.event_type === "scroll_depth")
      .forEach((e) => {
        const depth = (e.metadata as { depth?: number })?.depth;
        if (depth === 25) buckets["25%"]++;
        else if (depth === 50) buckets["50%"]++;
        else if (depth === 75) buckets["75%"]++;
        else if (depth === 100) buckets["100%"]++;
      });
    return Object.entries(buckets).map(([name, value]) => ({ name, value }));
  }, [events]);

  const sectionViews = useMemo(() => {
    const sections: Record<string, number> = {};
    events
      .filter((e) => e.event_type === "section_view")
      .forEach((e) => {
        const section = (e.metadata as { section?: string })?.section || "Unknown";
        sections[section] = (sections[section] || 0) + 1;
      });
    return Object.entries(sections)
      .map(([name, views]) => ({ name, views }))
      .sort((a, b) => b.views - a.views);
  }, [events]);

  const categoryBreakdown = useMemo(() => {
    const cats: Record<string, number> = {};
    leads.forEach((l) => {
      const cat = l.category || "Uncategorized";
      cats[cat] = (cats[cat] || 0) + 1;
    });
    return Object.entries(cats).map(([name, value]) => ({ name, value }));
  }, [leads]);

  if (!authenticated) {
    return (
      <div className="dark flex min-h-screen items-center justify-center bg-background text-foreground">
        <motion.div
          className="w-full max-w-sm px-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="mb-8 text-center">
            <img src={dignitasLogo} alt="Dignitas" className="mx-auto mb-6 h-12" />
            <h1 className="mb-2 font-serif text-2xl font-bold">Admin Dashboard</h1>
            <p className="text-sm text-muted-foreground">Enter password to continue</p>
          </div>
          <form onSubmit={handleLogin} className="space-y-4">
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                type="password"
                placeholder="Admin password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="pl-10"
                autoFocus
              />
            </div>
            {authError && (
              <p className="text-sm text-destructive">Invalid password. Try again.</p>
            )}
            <Button type="submit" className="w-full bg-gold-gradient" disabled={loading}>
              {loading ? "Verifying…" : "Access Dashboard"}
            </Button>
          </form>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="dark min-h-screen bg-background text-foreground">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-border/40 bg-background/80 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
          <div className="flex items-center gap-3">
            <img src={dignitasLogo} alt="Dignitas" className="h-8" />
            <span className="text-sm font-medium text-muted-foreground">Admin</span>
          </div>
          <Button variant="ghost" size="sm" onClick={refresh} disabled={loading}>
            <RefreshCw className={`h-4 w-4 ${loading ? "animate-spin" : ""}`} />
            Refresh
          </Button>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-6 py-8">
        {/* Summary Cards */}
        <div className="mb-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {[
            { label: "Total Leads", value: leads.length, icon: Users },
            { label: "Unique Sessions", value: stats.uniqueSessions, icon: Eye },
            { label: "Page Views", value: stats.pageViews, icon: MousePointerClick },
            { label: "Product Units", value: units.length, icon: Tag },
            { label: "Conversion Rate", value: `${stats.conversionRate}%`, icon: TrendingUp },
          ].map((s) => (
            <Card key={s.label} className="border-border/50">
              <CardContent className="flex items-center gap-4 p-5">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-primary">
                  <s.icon className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">{s.label}</p>
                  <p className="text-xl font-bold">{s.value}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <Tabs defaultValue="analytics" className="space-y-6">
          <TabsList>
            <TabsTrigger value="analytics">
              <BarChart3 className="mr-2 h-4 w-4" />
              Analytics
            </TabsTrigger>
            <TabsTrigger value="leads">
              <Users className="mr-2 h-4 w-4" />
              Leads ({leads.length})
            </TabsTrigger>
            <TabsTrigger value="pipeline">
              <Users className="mr-2 h-4 w-4" />
              Pipeline ({pipelineLeads.length})
            </TabsTrigger>
            <TabsTrigger value="prospectus">
              <Users className="mr-2 h-4 w-4" />
              Prospectus
            </TabsTrigger>
            <TabsTrigger value="reports">
              <BarChart3 className="mr-2 h-4 w-4" />
              Reports
            </TabsTrigger>
            <TabsTrigger value="products">
              <Package className="mr-2 h-4 w-4" />
              Products
            </TabsTrigger>
          </TabsList>


          <TabsContent value="prospectus"><ProspectusLeadsTab password={password} /></TabsContent>

          {/* Pipeline Tab — "bring me customers" intake, CRM stages */}
          <TabsContent value="pipeline" className="space-y-4">
            <div className="grid gap-4 md:grid-cols-3 lg:grid-cols-6">
              {stages.map((s) => (
                <Card key={s.id}>
                  <CardContent className="p-4">
                    <p className="text-xs text-muted-foreground">{s.label}</p>
                    <p className="mt-1 text-2xl font-semibold">{s.count}</p>
                  </CardContent>
                </Card>
              ))}
            </div>

            {pipelineLeads.length === 0 ? (
              <Card>
                <CardContent className="p-8 text-center text-sm text-muted-foreground">
                  No pipeline applications yet.
                </CardContent>
              </Card>
            ) : (
              pipelineLeads.map((l) => (
                <Card key={l.id}>
                  <CardHeader className="pb-3">
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div>
                        <CardTitle className="text-base">{l.company_name}</CardTitle>
                        <p className="mt-1 text-xs text-muted-foreground">
                          {l.contact_name} · {l.email}
                          {l.phone ? ` · ${l.phone}` : ""}
                          {l.country ? ` · ${l.country}` : ""}
                        </p>
                      </div>
                      <div className="flex items-center gap-2">
                        <Badge variant="secondary">{l.readiness_score}/100</Badge>
                        <Badge>{l.readiness_tier}</Badge>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid gap-2 text-xs text-muted-foreground sm:grid-cols-2">
                      <p>Category: {l.product_category ?? "—"} · Price: {l.price_point ?? "—"}</p>
                      <p>Capacity: {l.monthly_capacity ?? "—"} · Budget: {l.budget_band ?? "—"}</p>
                      <p>Markets: {(l.target_markets ?? []).join(", ") || "—"}</p>
                      <p>Assets in place: {(l.assets ?? []).join(", ") || "none"}</p>
                    </div>
                    {l.notes && <p className="text-sm">{l.notes}</p>}

                    <div className="flex flex-wrap items-center gap-2">
                      {STAGE_OPTIONS.map((s) => (
                        <Button
                          key={s}
                          size="sm"
                          variant={l.stage === s ? "default" : "outline"}
                          disabled={savingLeadId === l.id}
                          onClick={() => updateLead(l.id, { stage: s })}
                        >
                          {s}
                        </Button>
                      ))}
                    </div>

                    <Textarea
                      defaultValue={l.owner_note ?? ""}
                      placeholder="Owner note — what happens next on this account"
                      rows={2}
                      onBlur={(e) => {
                        const v = e.target.value;
                        if (v !== (l.owner_note ?? "")) updateLead(l.id, { owner_note: v });
                      }}
                    />
                    <p className="text-[11px] text-muted-foreground">
                      Applied {new Date(l.created_at).toLocaleString()}
                    </p>
                  </CardContent>
                </Card>
              ))
            )}
          </TabsContent>

          {/* Reports Tab — funnel drop-off, lead quality, blocking gaps */}
          <TabsContent value="reports" className="space-y-6">
            <div className="flex flex-wrap items-center gap-2">
              {[7, 30, 90].map((d) => (
                <Button
                  key={d}
                  size="sm"
                  variant={reportDays === d ? "default" : "outline"}
                  onClick={() => setReportDays(d)}
                >
                  Last {d} days
                </Button>
              ))}
              <Button
                size="sm"
                variant="outline"
                onClick={() => navigator.clipboard?.writeText(buildDigest(pipelineLeads, intakeSteps, reportDays))}
              >
                Copy digest
              </Button>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <Card><CardContent className="p-4"><p className="text-xs text-muted-foreground">Leads</p><p className="mt-1 text-2xl font-semibold">{period.leads}</p></CardContent></Card>
              <Card><CardContent className="p-4"><p className="text-xs text-muted-foreground">Qualified or better</p><p className="mt-1 text-2xl font-semibold">{period.qualified}</p></CardContent></Card>
              <Card><CardContent className="p-4"><p className="text-xs text-muted-foreground">Qualified rate</p><p className="mt-1 text-2xl font-semibold">{period.qualifiedRate}%</p></CardContent></Card>
              <Card><CardContent className="p-4"><p className="text-xs text-muted-foreground">Avg readiness</p><p className="mt-1 text-2xl font-semibold">{period.avgScore}/100</p></CardContent></Card>
            </div>

            <Card>
              <CardHeader><CardTitle className="text-base">Intake wizard drop-off</CardTitle></CardHeader>
              <CardContent className="space-y-3">
                {funnel.length === 0 ? (
                  <p className="text-sm text-muted-foreground">No wizard sessions recorded yet.</p>
                ) : (
                  funnel.map((f) => (
                    <div key={`${f.step}-${f.label}`} className="space-y-1">
                      <div className="flex items-center justify-between text-sm">
                        <span>{f.step}. {f.label}</span>
                        <span className="text-muted-foreground">
                          {f.sessions} sessions · {f.retention}% retained · {f.dropOff}% drop-off
                        </span>
                      </div>
                      <div className="h-2 w-full rounded-full bg-muted">
                        <div className="h-2 rounded-full bg-primary" style={{ width: `${f.retention}%` }} />
                      </div>
                    </div>
                  ))
                )}
              </CardContent>
            </Card>

            <Card>
              <CardHeader><CardTitle className="text-base">CRM stage conversion</CardTitle></CardHeader>
              <CardContent className="space-y-3">
                {period.leads === 0 ? (
                  <p className="text-sm text-muted-foreground">No leads in this window.</p>
                ) : (
                  conversion.map((s) => (
                    <div key={s.id} className="space-y-1">
                      <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
                        <span>{s.label}</span>
                        <span className="text-muted-foreground">
                          {s.reached} leads · {s.shareOfAll}% of all
                          {s.id === "lost" ? "" : ` · ${s.stepConversion}% from previous stage`}
                        </span>
                      </div>
                      <div className="h-2 w-full rounded-full bg-muted">
                        <div
                          className={`h-2 rounded-full ${s.id === "lost" ? "bg-destructive/70" : "bg-primary"}`}
                          style={{ width: `${s.shareOfAll}%` }}
                        />
                      </div>
                    </div>
                  ))
                )}
              </CardContent>
            </Card>



            <div className="grid gap-6 lg:grid-cols-2">
              <Card>
                <CardHeader><CardTitle className="text-base">Lead quality by category</CardTitle></CardHeader>
                <CardContent className="space-y-2">
                  {catQuality.length === 0 && <p className="text-sm text-muted-foreground">No data in window.</p>}
                  {catQuality.map((g) => (
                    <div key={g.key} className="flex items-center justify-between text-sm">
                      <span>{g.label}</span>
                      <span className="text-muted-foreground">{g.leads} leads · avg {g.avgScore} · {g.qualifiedRate}% qualified</span>
                    </div>
                  ))}
                </CardContent>
              </Card>
              <Card>
                <CardHeader><CardTitle className="text-base">Lead quality by target market</CardTitle></CardHeader>
                <CardContent className="space-y-2">
                  {marketQuality.length === 0 && <p className="text-sm text-muted-foreground">No data in window.</p>}
                  {marketQuality.map((g) => (
                    <div key={g.key} className="flex items-center justify-between text-sm">
                      <span>{g.label}</span>
                      <span className="text-muted-foreground">{g.leads} leads · avg {g.avgScore} · {g.qualifiedRate}% qualified</span>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </div>

            <Card>
              <CardHeader><CardTitle className="text-base">Gaps blocking qualified handoff</CardTitle></CardHeader>
              <CardContent className="space-y-2">
                {gaps.length === 0 && <p className="text-sm text-muted-foreground">No missing assets in window.</p>}
                {gaps.map((g) => (
                  <div key={g.key} className="flex flex-wrap items-center justify-between gap-2 text-sm">
                    <span>{g.label}</span>
                    <span className="text-muted-foreground">
                      missing on {g.missing} ({g.missingRate}%) · {g.blocked} of those stalled ({g.blockedRate}%)
                    </span>
                  </div>
                ))}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Analytics Tab */}
          <TabsContent value="analytics" className="space-y-6">

            <Card className="border-border/50">
              <CardHeader>
                <CardTitle className="font-serif text-lg">Traffic Over Time</CardTitle>
              </CardHeader>
              <CardContent>
                {eventsByDay.length > 0 ? (
                  <ResponsiveContainer width="100%" height={300}>
                    <LineChart data={eventsByDay}>
                      <CartesianGrid strokeDasharray="3 3" stroke="hsl(0,0%,18%)" />
                      <XAxis dataKey="date" stroke="hsl(0,0%,45%)" fontSize={12} />
                      <YAxis stroke="hsl(0,0%,45%)" fontSize={12} />
                      <Tooltip contentStyle={{ backgroundColor: "hsl(0,0%,8%)", border: "1px solid hsl(0,0%,18%)", borderRadius: 8, color: "hsl(40,20%,92%)" }} />
                      <Legend />
                      <Line type="monotone" dataKey="Sessions" stroke={CHART_COLORS[0]} strokeWidth={2} dot={false} />
                      <Line type="monotone" dataKey="Page Views" stroke={CHART_COLORS[1]} strokeWidth={2} dot={false} />
                      <Line type="monotone" dataKey="Submissions" stroke={CHART_COLORS[2]} strokeWidth={2} dot={false} />
                    </LineChart>
                  </ResponsiveContainer>
                ) : (
                  <p className="py-12 text-center text-sm text-muted-foreground">No analytics data yet</p>
                )}
              </CardContent>
            </Card>

            <div className="grid gap-6 lg:grid-cols-2">
              <Card className="border-border/50">
                <CardHeader><CardTitle className="font-serif text-lg">Scroll Depth Distribution</CardTitle></CardHeader>
                <CardContent>
                  {scrollDistribution.some((d) => d.value > 0) ? (
                    <ResponsiveContainer width="100%" height={250}>
                      <BarChart data={scrollDistribution}>
                        <CartesianGrid strokeDasharray="3 3" stroke="hsl(0,0%,18%)" />
                        <XAxis dataKey="name" stroke="hsl(0,0%,45%)" fontSize={12} />
                        <YAxis stroke="hsl(0,0%,45%)" fontSize={12} />
                        <Tooltip contentStyle={{ backgroundColor: "hsl(0,0%,8%)", border: "1px solid hsl(0,0%,18%)", borderRadius: 8, color: "hsl(40,20%,92%)" }} />
                        <Bar dataKey="value" fill={CHART_COLORS[0]} radius={[4, 4, 0, 0]} />
                      </BarChart>
                    </ResponsiveContainer>
                  ) : (
                    <p className="py-12 text-center text-sm text-muted-foreground">No scroll data yet</p>
                  )}
                </CardContent>
              </Card>

              <Card className="border-border/50">
                <CardHeader><CardTitle className="font-serif text-lg">Section Engagement</CardTitle></CardHeader>
                <CardContent>
                  {sectionViews.length > 0 ? (
                    <ResponsiveContainer width="100%" height={250}>
                      <BarChart data={sectionViews} layout="vertical">
                        <CartesianGrid strokeDasharray="3 3" stroke="hsl(0,0%,18%)" />
                        <XAxis type="number" stroke="hsl(0,0%,45%)" fontSize={12} />
                        <YAxis dataKey="name" type="category" stroke="hsl(0,0%,45%)" fontSize={12} width={80} />
                        <Tooltip contentStyle={{ backgroundColor: "hsl(0,0%,8%)", border: "1px solid hsl(0,0%,18%)", borderRadius: 8, color: "hsl(40,20%,92%)" }} />
                        <Bar dataKey="views" fill={CHART_COLORS[1]} radius={[0, 4, 4, 0]} />
                      </BarChart>
                    </ResponsiveContainer>
                  ) : (
                    <p className="py-12 text-center text-sm text-muted-foreground">No section data yet</p>
                  )}
                </CardContent>
              </Card>

              <Card className="border-border/50">
                <CardHeader><CardTitle className="font-serif text-lg">Leads by Category</CardTitle></CardHeader>
                <CardContent>
                  {categoryBreakdown.length > 0 ? (
                    <ResponsiveContainer width="100%" height={250}>
                      <PieChart>
                        <Pie data={categoryBreakdown} cx="50%" cy="50%" outerRadius={90} dataKey="value" label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`} labelLine={false} fontSize={11}>
                          {categoryBreakdown.map((_, i) => (
                            <Cell key={i} fill={CHART_COLORS[i % CHART_COLORS.length]} />
                          ))}
                        </Pie>
                        <Tooltip contentStyle={{ backgroundColor: "hsl(0,0%,8%)", border: "1px solid hsl(0,0%,18%)", borderRadius: 8, color: "hsl(40,20%,92%)" }} />
                      </PieChart>
                    </ResponsiveContainer>
                  ) : (
                    <p className="py-12 text-center text-sm text-muted-foreground">No leads yet</p>
                  )}
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Leads Tab */}
          <TabsContent value="leads">
            <Card className="border-border/50">
              <CardHeader>
                <CardTitle className="font-serif text-lg">Manufacturer Leads</CardTitle>
              </CardHeader>
              <CardContent>
                {leads.length > 0 ? (
                  <div className="overflow-x-auto">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Name</TableHead>
                          <TableHead>Company</TableHead>
                          <TableHead>Email</TableHead>
                          <TableHead>Phone</TableHead>
                          <TableHead>Category</TableHead>
                          <TableHead>Message</TableHead>
                          <TableHead>Date</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {leads.map((lead) => (
                          <TableRow key={lead.id}>
                            <TableCell className="font-medium">{lead.name}</TableCell>
                            <TableCell>
                              <div className="flex items-center gap-1">
                                <Building className="h-3 w-3 text-muted-foreground" />
                                {lead.company}
                              </div>
                            </TableCell>
                            <TableCell>
                              <div className="flex items-center gap-1">
                                <Mail className="h-3 w-3 text-muted-foreground" />
                                {lead.email}
                              </div>
                            </TableCell>
                            <TableCell>
                              {lead.phone ? (
                                <div className="flex items-center gap-1">
                                  <Phone className="h-3 w-3 text-muted-foreground" />
                                  {lead.phone}
                                </div>
                              ) : (
                                <span className="text-muted-foreground">—</span>
                              )}
                            </TableCell>
                            <TableCell>
                              {lead.category ? (
                                <Badge variant="outline" className="border-primary/30 text-primary text-xs">
                                  {lead.category}
                                </Badge>
                              ) : (
                                <span className="text-muted-foreground">—</span>
                              )}
                            </TableCell>
                            <TableCell className="max-w-[200px] truncate text-xs text-muted-foreground">
                              {lead.message || "—"}
                            </TableCell>
                            <TableCell>
                              <div className="flex items-center gap-1 text-xs text-muted-foreground">
                                <Calendar className="h-3 w-3" />
                                {new Date(lead.created_at).toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" })}
                              </div>
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </div>
                ) : (
                  <p className="py-12 text-center text-sm text-muted-foreground">No leads yet</p>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Products Tab — Templates + Units */}
          <TabsContent value="products" className="space-y-6">
            <div className="flex gap-2">
              <Button
                variant={productsTab === "units" ? "default" : "outline"}
                size="sm"
                onClick={() => setProductsTab("units")}
              >
                <Tag className="mr-2 h-4 w-4" />
                Product Units ({units.length})
              </Button>
              <Button
                variant={productsTab === "templates" ? "default" : "outline"}
                size="sm"
                onClick={() => setProductsTab("templates")}
              >
                <Layers className="mr-2 h-4 w-4" />
                Templates ({templates.length})
              </Button>
            </div>

            {productsTab === "units" && (
              <>
                {/* Register new unit form */}
                <Card className="border-border/50">
                  <CardHeader>
                    <CardTitle className="font-serif text-lg flex items-center gap-2">
                      <Plus className="h-5 w-5" /> Register New Unit
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <form onSubmit={createUnit} className="flex flex-wrap gap-3 items-end">
                      <div className="flex-1 min-w-[180px]">
                        <label className="mb-1 block text-xs text-muted-foreground">Template</label>
                        <select
                          value={newUnitTemplateId}
                          onChange={(e) => setNewUnitTemplateId(e.target.value)}
                          className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                          required
                        >
                          <option value="">Select template…</option>
                          {templates.map((t) => (
                            <option key={t.id} value={t.id}>{t.name} ({t.brand})</option>
                          ))}
                        </select>
                      </div>
                      <div className="min-w-[150px]">
                        <label className="mb-1 block text-xs text-muted-foreground">NFC Tag ID</label>
                        <Input value={newUnitTagId} onChange={(e) => setNewUnitTagId(e.target.value)} placeholder="NFC-XXXX-XXXX" required />
                      </div>
                      <div className="min-w-[150px]">
                        <label className="mb-1 block text-xs text-muted-foreground">Serial Number</label>
                        <Input value={newUnitSerial} onChange={(e) => setNewUnitSerial(e.target.value)} placeholder="SN-001" required />
                      </div>
                      <Button type="submit" disabled={creatingUnit} className="bg-gold-gradient">
                        {creatingUnit ? "Creating…" : "Register Unit"}
                      </Button>
                    </form>
                  </CardContent>
                </Card>

                <Card className="border-border/50">
                  <CardHeader>
                    <CardTitle className="font-serif text-lg">Product Units</CardTitle>
                  </CardHeader>
                  <CardContent>
                    {units.length > 0 ? (
                      <div className="overflow-x-auto">
                        <Table>
                          <TableHeader>
                            <TableRow>
                              <TableHead>Product</TableHead>
                              <TableHead>Tag ID</TableHead>
                              <TableHead>Serial</TableHead>
                              <TableHead>Date</TableHead>
                              <TableHead>Verified</TableHead>
                              <TableHead>Passport</TableHead>
                              <TableHead></TableHead>
                            </TableRow>
                          </TableHeader>
                          <TableBody>
                            {units.map((u) => (
                              <TableRow key={u.id}>
                                <TableCell className="font-medium">
                                  {u.product_templates?.name || u.template_id}
                                  <span className="block text-xs text-muted-foreground">{u.product_templates?.brand}</span>
                                </TableCell>
                                <TableCell className="font-mono text-xs">{u.tag_id}</TableCell>
                                <TableCell className="font-mono text-xs">{u.serial_number}</TableCell>
                                <TableCell className="text-xs text-muted-foreground">
                                  {new Date(u.manufactured_date).toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" })}
                                </TableCell>
                                <TableCell>
                                  <Badge variant={u.verified ? "default" : "outline"} className={u.verified ? "bg-emerald-900/50 text-emerald-300 border-emerald-700/50" : ""}>
                                    {u.verified ? "Yes" : "No"}
                                  </Badge>
                                </TableCell>
                                <TableCell>
                                  <div className="flex items-center gap-2">
                                    <a href={`/product/${u.id}`} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-xs text-primary hover:underline">
                                      Open <ExternalLink className="h-3 w-3" />
                                    </a>
                                    <button onClick={() => copyUnitUrl(u.id)} className="text-muted-foreground hover:text-primary transition-colors" title="Copy passport URL">
                                      <Copy className="h-3 w-3" />
                                    </button>
                                  </div>
                                </TableCell>
                                <TableCell>
                                  <button onClick={() => deleteUnit(u.id)} className="text-muted-foreground hover:text-destructive transition-colors">
                                    <Trash2 className="h-4 w-4" />
                                  </button>
                                </TableCell>
                              </TableRow>
                            ))}
                          </TableBody>
                        </Table>
                      </div>
                    ) : (
                      <p className="py-12 text-center text-sm text-muted-foreground">No units registered yet</p>
                    )}
                  </CardContent>
                </Card>
              </>
            )}

            {productsTab === "templates" && (
              <>
              <Collapsible open={templateFormOpen} onOpenChange={setTemplateFormOpen}>
                <Card className="border-border/50">
                  <CardHeader>
                    <CollapsibleTrigger asChild>
                      <button className="flex w-full items-center justify-between">
                        <CardTitle className="font-serif text-lg flex items-center gap-2">
                          <Plus className="h-5 w-5" /> Create New Template
                        </CardTitle>
                        <ChevronDown className={`h-4 w-4 transition-transform ${templateFormOpen ? "rotate-180" : ""}`} />
                      </button>
                    </CollapsibleTrigger>
                  </CardHeader>
                  <CollapsibleContent>
                    <CardContent>
                      <form onSubmit={createTemplate} className="space-y-6">
                        {/* Shopify Product Selector */}
                        {!manualEntry ? (
                          <div className="space-y-4">
                            <div>
                              <label className="mb-1 block text-xs text-muted-foreground">Select Shopify Product</label>
                              {loadingShopify ? (
                                <p className="text-sm text-muted-foreground py-2">Loading Shopify products…</p>
                              ) : availableShopifyProducts.length > 0 ? (
                                <select
                                  value={selectedShopifyGid}
                                  onChange={(e) => handleShopifySelect(e.target.value)}
                                  className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                                  required
                                >
                                  <option value="">Choose a product…</option>
                                  {availableShopifyProducts.map((p) => (
                                    <option key={p.id} value={p.id}>{p.title} — {p.vendor}</option>
                                  ))}
                                </select>
                              ) : (
                                <p className="text-sm text-muted-foreground py-2">
                                  {shopifyProducts.length === 0
                                    ? "No Shopify products found. Create products in your Shopify store first."
                                    : "All Shopify products already have templates."}
                                </p>
                              )}
                            </div>
                            {selectedShopifyGid && (
                              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 text-xs">
                                <div><span className="text-muted-foreground">ID:</span> <span className="font-mono">{newTmpl.id}</span></div>
                                <div><span className="text-muted-foreground">Name:</span> {newTmpl.name}</div>
                                <div><span className="text-muted-foreground">Brand:</span> {newTmpl.brand}</div>
                                <div><span className="text-muted-foreground">Category:</span> {newTmpl.category || "—"}</div>
                                <div><span className="text-muted-foreground">SKU:</span> {newTmpl.sku}</div>
                                {newTmpl.hero_image && (
                                  <div className="sm:col-span-2 lg:col-span-3">
                                    <img src={newTmpl.hero_image} alt="Product" className="h-20 rounded-md object-cover" />
                                  </div>
                                )}
                              </div>
                            )}
                            <button type="button" onClick={() => setManualEntry(true)} className="text-xs text-muted-foreground hover:text-primary underline">
                              Enter manually instead
                            </button>
                          </div>
                        ) : (
                          <div className="space-y-4">
                            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                              {[
                                { label: "ID (slug)", key: "id" as const, placeholder: "dignitas-003" },
                                { label: "Name", key: "name" as const, placeholder: "Signature Tote" },
                                { label: "Brand", key: "brand" as const, placeholder: "Dignitas" },
                                { label: "Category", key: "category" as const, placeholder: "Bags" },
                                { label: "SKU", key: "sku" as const, placeholder: "DIG-TOTE-001" },
                                { label: "Hero Image URL", key: "hero_image" as const, placeholder: "https://…" },
                                { label: "Shopify Product ID", key: "shopify_product_id" as const, placeholder: "gid://shopify/Product/…" },
                              ].map((f) => (
                                <div key={f.key}>
                                  <label className="mb-1 block text-xs text-muted-foreground">{f.label}</label>
                                  <Input
                                    value={newTmpl[f.key]}
                                    onChange={(e) => setNewTmpl((prev) => ({ ...prev, [f.key]: e.target.value }))}
                                    placeholder={f.placeholder}
                                    required={!["shopify_product_id"].includes(f.key)}
                                  />
                                </div>
                              ))}
                            </div>
                            <button type="button" onClick={() => setManualEntry(false)} className="text-xs text-muted-foreground hover:text-primary underline">
                              ← Back to Shopify selector
                            </button>
                          </div>
                        )}

                        {/* Compliance-only fields (always shown) */}
                        <Separator />
                        <p className="text-sm font-medium text-muted-foreground">Compliance & ESPR Data</p>

                        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                          <div>
                            <label className="mb-1 block text-xs text-muted-foreground">Origin</label>
                            <Input value={newTmpl.origin} onChange={(e) => setNewTmpl((prev) => ({ ...prev, origin: e.target.value }))} placeholder="Italy" required />
                          </div>
                          <div>
                            <label className="mb-1 block text-xs text-muted-foreground">Brand Values (comma-sep)</label>
                            <Input value={newTmpl.brand_values} onChange={(e) => setNewTmpl((prev) => ({ ...prev, brand_values: e.target.value }))} placeholder="sustainability, craftsmanship" />
                          </div>
                        </div>

                        <div>
                          <label className="mb-1 block text-xs text-muted-foreground">Brand Story</label>
                          <Textarea
                            value={newTmpl.brand_story}
                            onChange={(e) => setNewTmpl((prev) => ({ ...prev, brand_story: e.target.value }))}
                            placeholder="Tell the story behind this product line…"
                            rows={3}
                            required
                          />
                        </div>

                        {/* ESPR Scores */}
                        <div>
                          <p className="mb-2 text-sm font-medium">ESPR Scores (0–100)</p>
                          <div className="grid gap-4 sm:grid-cols-3 lg:grid-cols-5">
                            {([
                              ["Overall", "espr_overall_score"],
                              ["Durability", "espr_durability"],
                              ["Repairability", "espr_repairability"],
                              ["Energy Eff.", "espr_energy_efficiency"],
                              ["Recyclability", "espr_recyclability"],
                            ] as const).map(([label, key]) => (
                              <div key={key}>
                                <label className="mb-1 block text-xs text-muted-foreground">{label}</label>
                                <Input
                                  type="number" min={0} max={100}
                                  value={newTmpl[key]}
                                  onChange={(e) => setNewTmpl((prev) => ({ ...prev, [key]: Number(e.target.value) }))}
                                />
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* ESPR Detail texts */}
                        <div>
                          <p className="mb-2 text-sm font-medium">ESPR Detail Texts (optional)</p>
                          <div className="grid gap-4 sm:grid-cols-2">
                            {([
                              ["Durability Detail", "espr_durability_detail"],
                              ["Repairability Detail", "espr_repairability_detail"],
                              ["Energy Efficiency Detail", "espr_energy_efficiency_detail"],
                              ["Recyclability Detail", "espr_recyclability_detail"],
                            ] as const).map(([label, key]) => (
                              <div key={key}>
                                <label className="mb-1 block text-xs text-muted-foreground">{label}</label>
                                <Input
                                  value={newTmpl[key]}
                                  onChange={(e) => setNewTmpl((prev) => ({ ...prev, [key]: e.target.value }))}
                                  placeholder={`Details about ${label.toLowerCase()}…`}
                                />
                              </div>
                            ))}
                          </div>
                        </div>

                        <Button type="submit" disabled={creatingTemplate || (!manualEntry && !selectedShopifyGid)} className="bg-gold-gradient">
                          {creatingTemplate ? "Creating…" : "Create Template"}
                        </Button>
                      </form>
                    </CardContent>
                  </CollapsibleContent>
                </Card>
              </Collapsible>

              <Card className="border-border/50">
                <CardHeader>
                  <CardTitle className="font-serif text-lg">Product Templates (Lines)</CardTitle>
                </CardHeader>
                <CardContent>
                  {templates.length > 0 ? (
                    <div className="overflow-x-auto">
                      <Table>
                        <TableHeader>
                          <TableRow>
                            <TableHead>ID</TableHead>
                            <TableHead>Product</TableHead>
                            <TableHead>Brand</TableHead>
                            <TableHead>Category</TableHead>
                            <TableHead>ESPR Score</TableHead>
                            <TableHead>Shopify ID</TableHead>
                            <TableHead>Units</TableHead>
                            <TableHead></TableHead>
                          </TableRow>
                        </TableHeader>
                        <TableBody>
                          {templates.map((t) => {
                            const unitCount = units.filter((u) => u.template_id === t.id).length;
                            return (
                              <TableRow key={t.id}>
                                <TableCell className="font-mono text-xs">{t.id}</TableCell>
                                <TableCell className="font-medium">{t.name}</TableCell>
                                <TableCell>{t.brand}</TableCell>
                                <TableCell>
                                  <Badge variant="outline" className="border-primary/30 text-primary text-xs">{t.category}</Badge>
                                </TableCell>
                                <TableCell>
                                  <span className="font-semibold text-primary">{t.espr_overall_score}</span>
                                  <span className="text-muted-foreground">/100</span>
                                </TableCell>
                                <TableCell className="font-mono text-xs text-muted-foreground">
                                  {t.shopify_product_id ? t.shopify_product_id.replace("gid://shopify/Product/", "") : "—"}
                                </TableCell>
                                <TableCell>
                                  <Badge variant="outline">{unitCount} units</Badge>
                                </TableCell>
                                <TableCell>
                                  <button onClick={() => deleteTemplate(t.id)} className="text-muted-foreground hover:text-destructive transition-colors">
                                    <Trash2 className="h-4 w-4" />
                                  </button>
                                </TableCell>
                              </TableRow>
                            );
                          })}
                        </TableBody>
                      </Table>
                    </div>
                  ) : (
                    <p className="py-12 text-center text-sm text-muted-foreground">No templates yet</p>
                  )}
                </CardContent>
              </Card>
              </>
            )}
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
};

export default AdminDashboard;
