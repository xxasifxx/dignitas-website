// Manufacturer portal API.
//
// Access is by unguessable portal token issued when the brand application is
// submitted (and repeated in the confirmation email). The token is scoped to a
// single brand slug — a brand can only ever read or write its own templates and
// NFC units.

import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type, x-portal-token",
};

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { ...corsHeaders, "Content-Type": "application/json" },
  });

const clean = (v: unknown, max: number) => String(v ?? "").trim().slice(0, max);
const slugify = (v: string) => v.toLowerCase().replace(/[^a-z0-9-]/g, "").slice(0, 40);

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response(null, { headers: corsHeaders });

  try {
    const supabase = createClient(
      Deno.env.get("SUPABASE_URL")!,
      Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!,
    );

    const url = new URL(req.url);
    const slug = slugify(url.searchParams.get("slug") ?? "");
    const token = clean(req.headers.get("x-portal-token"), 100);

    if (!slug || token.length < 16) return json({ error: "Unauthorized" }, 401);

    const { data: app, error: appError } = await supabase
      .from("brand_applications")
      .select("id, brand_slug, brand_name, contact_name, email, status, created_at, portal_token")
      .eq("brand_slug", slug)
      .maybeSingle();

    if (appError) throw appError;
    if (!app || app.portal_token !== token) return json({ error: "Unauthorized" }, 401);

    const brand = {
      brand_slug: app.brand_slug,
      brand_name: app.brand_name,
      contact_name: app.contact_name,
      email: app.email,
      status: app.status,
      created_at: app.created_at,
    };

    // ---- Read the whole portal state -------------------------------------
    if (req.method === "GET") {
      const { data: templates, error: tErr } = await supabase
        .from("product_templates")
        .select("*")
        .eq("brand_slug", slug)
        .order("created_at", { ascending: false });
      if (tErr) throw tErr;

      const ids = (templates ?? []).map((t) => t.id);
      let units: unknown[] = [];
      if (ids.length) {
        const { data: u, error: uErr } = await supabase
          .from("product_units")
          .select("*")
          .in("template_id", ids)
          .order("created_at", { ascending: false });
        if (uErr) throw uErr;
        units = u ?? [];
      }

      return json({ brand, templates: templates ?? [], units });
    }

    const body = req.method === "POST" || req.method === "PATCH" ? await req.json() : {};
    const action = clean((body as { action?: string }).action, 40);

    // ---- Create or update a product template ----------------------------
    if (action === "save_template") {
      const t = (body as { template?: Record<string, unknown> }).template ?? {};
      const id = slugify(clean(t.id, 60)) || `${slug}-${crypto.randomUUID().slice(0, 8)}`;

      // Never let a brand overwrite a template that isn't theirs.
      const { data: existing, error: exErr } = await supabase
        .from("product_templates")
        .select("id, brand_slug")
        .eq("id", id)
        .maybeSingle();
      if (exErr) throw exErr;
      if (existing && existing.brand_slug !== slug) return json({ error: "Slug already taken" }, 409);

      const row = {
        id,
        brand_slug: slug,
        brand: app.brand_name,
        name: clean(t.name, 160),
        category: clean(t.category, 80),
        sku: clean(t.sku, 80),
        origin: clean(t.origin, 80),
        hero_image: clean(t.hero_image, 600),
        brand_story: clean(t.brand_story, 4000),
        espr_durability: Number(t.espr_durability ?? 0) || 0,
        espr_durability_detail: clean(t.espr_durability_detail, 600),
        espr_repairability: Number(t.espr_repairability ?? 0) || 0,
        espr_repairability_detail: clean(t.espr_repairability_detail, 600),
        espr_energy_efficiency: Number(t.espr_energy_efficiency ?? 0) || 0,
        espr_energy_efficiency_detail: clean(t.espr_energy_efficiency_detail, 600),
        espr_recyclability: Number(t.espr_recyclability ?? 0) || 0,
        espr_recyclability_detail: clean(t.espr_recyclability_detail, 600),
      };

      if (!row.name) return json({ error: "Product name is required" }, 400);

      // Non-compensatory bottleneck score: overall = lowest category score.
      const overall = Math.min(
        row.espr_durability,
        row.espr_repairability,
        row.espr_energy_efficiency,
        row.espr_recyclability,
      );

      const { data, error } = await supabase
        .from("product_templates")
        .upsert({ ...row, espr_overall_score: overall })
        .select()
        .single();
      if (error) throw error;
      return json({ template: data });
    }

    // ---- Register an NFC tag -> unique landing page ----------------------
    if (action === "register_unit") {
      const templateId = slugify(clean((body as { template_id?: string }).template_id, 60));
      const tagId = clean((body as { tag_id?: string }).tag_id, 60);
      const serial = clean((body as { serial_number?: string }).serial_number, 60);
      const firstOwner = clean((body as { first_owner?: string }).first_owner, 120);

      if (!templateId || !tagId) return json({ error: "Template and NFC tag id are required" }, 400);

      const { data: tmpl, error: tErr } = await supabase
        .from("product_templates")
        .select("id, brand_slug")
        .eq("id", templateId)
        .maybeSingle();
      if (tErr) throw tErr;
      if (!tmpl || tmpl.brand_slug !== slug) return json({ error: "Unknown product" }, 403);

      const { data, error } = await supabase
        .from("product_units")
        .insert({
          template_id: templateId,
          tag_id: tagId,
          serial_number: serial || tagId,
          origin: clean((body as { origin?: string }).origin, 80) || null,
          first_owner: firstOwner || null,
        })
        .select()
        .single();
      if (error) throw error;
      return json({ unit: data });
    }

    // ---- Update an existing unit ----------------------------------------
    if (action === "update_unit") {
      const unitId = clean((body as { unit_id?: string }).unit_id, 60);
      if (!unitId) return json({ error: "Missing unit id" }, 400);

      const { data: unit, error: uErr } = await supabase
        .from("product_units")
        .select("id, template_id")
        .eq("id", unitId)
        .maybeSingle();
      if (uErr) throw uErr;
      if (!unit) return json({ error: "Unknown unit" }, 404);

      const { data: tmpl } = await supabase
        .from("product_templates")
        .select("brand_slug")
        .eq("id", unit.template_id)
        .maybeSingle();
      if (!tmpl || tmpl.brand_slug !== slug) return json({ error: "Unknown unit" }, 403);

      const patch: Record<string, unknown> = {};
      const b = body as Record<string, unknown>;
      if (typeof b.notes === "string") patch.notes = clean(b.notes, 1000);
      if (typeof b.first_owner === "string") patch.first_owner = clean(b.first_owner, 120) || null;
      if (typeof b.origin === "string") patch.origin = clean(b.origin, 80) || null;
      if (typeof b.verified === "boolean") patch.verified = b.verified;
      if (Object.keys(patch).length === 0) return json({ error: "Nothing to update" }, 400);

      const { data, error } = await supabase
        .from("product_units")
        .update(patch)
        .eq("id", unitId)
        .select()
        .single();
      if (error) throw error;
      return json({ unit: data });
    }

    return json({ error: "Unknown action" }, 400);
  } catch (err) {
    console.error("brand-portal failed", err);
    return json({ error: err instanceof Error ? err.message : "Unexpected error" }, 500);
  }
});
