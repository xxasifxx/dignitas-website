import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type, x-admin-password",
};

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const adminPassword = Deno.env.get("ADMIN_PASSWORD");
    const providedPassword = req.headers.get("x-admin-password");

    if (!adminPassword || providedPassword !== adminPassword) {
      return new Response(JSON.stringify({ error: "Unauthorized" }), {
        status: 401,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const supabase = createClient(
      Deno.env.get("SUPABASE_URL")!,
      Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!
    );

    const url = new URL(req.url);
    const table = url.searchParams.get("table");

    if (table === "manufacturer_leads") {
      const { data, error } = await supabase
        .from("manufacturer_leads")
        .select("*")
        .order("created_at", { ascending: false })
        .limit(500);
      if (error) throw error;
      return new Response(JSON.stringify({ data }), {
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    if (table === "page_events") {
      const { data, error } = await supabase
        .from("page_events")
        .select("*")
        .order("created_at", { ascending: false })
        .limit(1000);
      if (error) throw error;
      return new Response(JSON.stringify({ data }), {
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    if (table === "stats") {
      const [leadsRes, eventsRes, templatesRes, unitsRes] = await Promise.all([
        supabase.from("manufacturer_leads").select("*").order("created_at", { ascending: false }).limit(500),
        supabase.from("page_events").select("*").order("created_at", { ascending: false }).limit(2000),
        supabase.from("product_templates").select("*").order("created_at", { ascending: false }),
        supabase.from("product_units").select("*, product_templates(name, brand)").order("created_at", { ascending: false }),
      ]);
      if (leadsRes.error) throw leadsRes.error;
      if (eventsRes.error) throw eventsRes.error;
      if (templatesRes.error) throw templatesRes.error;
      if (unitsRes.error) throw unitsRes.error;
      return new Response(
        JSON.stringify({
          leads: leadsRes.data,
          events: eventsRes.data,
          templates: templatesRes.data,
          units: unitsRes.data,
        }),
        { headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    // Product Templates CRUD
    if (table === "product_templates") {
      if (req.method === "GET") {
        const { data, error } = await supabase.from("product_templates").select("*").order("created_at", { ascending: false });
        if (error) throw error;
        return new Response(JSON.stringify({ data }), {
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        });
      }

      if (req.method === "POST") {
        const body = await req.json();
        const { data, error } = await supabase.from("product_templates").upsert(body).select();
        if (error) throw error;
        return new Response(JSON.stringify({ data }), {
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        });
      }

      if (req.method === "DELETE") {
        const templateId = url.searchParams.get("id");
        if (!templateId) throw new Error("Missing template id");
        const { error } = await supabase.from("product_templates").delete().eq("id", templateId);
        if (error) throw error;
        return new Response(JSON.stringify({ success: true }), {
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        });
      }
    }

    // Product Units CRUD
    if (table === "product_units") {
      if (req.method === "GET") {
        const { data, error } = await supabase.from("product_units").select("*, product_templates(name, brand)").order("created_at", { ascending: false });
        if (error) throw error;
        return new Response(JSON.stringify({ data }), {
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        });
      }

      if (req.method === "POST") {
        const body = await req.json();
        const { data, error } = await supabase.from("product_units").insert(body).select();
        if (error) throw error;
        return new Response(JSON.stringify({ data }), {
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        });
      }

      if (req.method === "DELETE") {
        const unitId = url.searchParams.get("id");
        if (!unitId) throw new Error("Missing unit id");
        const { error } = await supabase.from("product_units").delete().eq("id", unitId);
        if (error) throw error;
        return new Response(JSON.stringify({ success: true }), {
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        });
      }
    }

    return new Response(JSON.stringify({ error: "Invalid table parameter" }), {
      status: 400,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  } catch (err) {
    return new Response(JSON.stringify({ error: err.message }), {
      status: 500,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});
