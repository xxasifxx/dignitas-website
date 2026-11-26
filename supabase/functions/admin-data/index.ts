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
      const [leadsRes, eventsRes, templatesRes, unitsRes, pipelineRes, stepsRes] = await Promise.all([
        supabase.from("manufacturer_leads").select("*").order("created_at", { ascending: false }).limit(500),
        supabase.from("page_events").select("*").order("created_at", { ascending: false }).limit(2000),
        supabase.from("product_templates").select("*").order("created_at", { ascending: false }),
        supabase.from("product_units").select("*, product_templates(name, brand)").order("created_at", { ascending: false }),
        supabase.from("pipeline_leads").select("*").order("created_at", { ascending: false }).limit(1000),
        supabase.from("intake_step_events").select("*").order("created_at", { ascending: false }).limit(5000),
      ]);
      if (leadsRes.error) throw leadsRes.error;
      if (eventsRes.error) throw eventsRes.error;
      if (templatesRes.error) throw templatesRes.error;
      if (unitsRes.error) throw unitsRes.error;
      if (pipelineRes.error) throw pipelineRes.error;
      if (stepsRes.error) throw stepsRes.error;
      return new Response(
        JSON.stringify({
          leads: leadsRes.data,
          events: eventsRes.data,
          templates: templatesRes.data,
          units: unitsRes.data,
          pipelineLeads: pipelineRes.data,
          intakeSteps: stepsRes.data,
        }),
        { headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    // Pipeline leads — read + CRM stage / owner note updates
    if (table === "pipeline_leads") {
      if (req.method === "GET") {
        const { data, error } = await supabase
          .from("pipeline_leads")
          .select("*")
          .order("created_at", { ascending: false })
          .limit(1000);
        if (error) throw error;
        return new Response(JSON.stringify({ data }), {
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        });
      }

      if (req.method === "PATCH" || req.method === "POST") {
        const body = await req.json();
        const id = String(body.id ?? "");
        if (!id) throw new Error("Missing lead id");
        const patch: Record<string, unknown> = {};
        const allowedStages = ["new", "qualified", "call", "proposal", "running", "lost"];
        if (typeof body.stage === "string") {
          if (!allowedStages.includes(body.stage)) throw new Error("Invalid stage");
          patch.stage = body.stage;
        }
        if (typeof body.owner_note === "string") patch.owner_note = body.owner_note.slice(0, 4000);
        if (Object.keys(patch).length === 0) throw new Error("Nothing to update");
        const { data, error } = await supabase.from("pipeline_leads").update(patch).eq("id", id).select();
        if (error) throw error;
        return new Response(JSON.stringify({ data }), {
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        });
      }
    }

    // Prospectus reading-path leads
    if (table === "prospectus_leads") {
      if (req.method === "GET") {
        const { data, error } = await supabase.from("prospectus_leads").select("*").order("created_at", { ascending: false }).limit(1000);
        if (error) throw error;
        return new Response(JSON.stringify({ data }), { headers: { ...corsHeaders, "Content-Type": "application/json" } });
      }
      if (req.method === "PATCH") {
        const body = await req.json();
        const id = String(body.id ?? "");
        if (!id) throw new Error("Missing lead id");
        const patch: Record<string, unknown> = {};
        if (typeof body.stage === "string") {
          if (!["new", "contacted", "meeting", "engaged", "closed"].includes(body.stage)) throw new Error("Invalid stage");
          patch.stage = body.stage;
        }
        if (typeof body.owner_note === "string") patch.owner_note = body.owner_note.slice(0, 4000);
        const { data, error } = await supabase.from("prospectus_leads").update(patch).eq("id", id).select();
        if (error) throw error;
        return new Response(JSON.stringify({ data }), { headers: { ...corsHeaders, "Content-Type": "application/json" } });
      }
    }

    // Brand passport applications (manufacturer intake)
    if (table === "brand_applications") {
      if (req.method === "GET") {
        const { data, error } = await supabase
          .from("brand_applications")
          .select("*")
          .order("created_at", { ascending: false })
          .limit(500);
        if (error) throw error;
        return new Response(JSON.stringify({ data }), {
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        });
      }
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
