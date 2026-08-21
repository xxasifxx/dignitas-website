// Sends a confirmation email for a brand passport application.
// Best-effort: the application is already stored before this is invoked, so a
// missing API key or provider hiccup must never surface as a user-facing error.

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

interface Payload {
  email?: string;
  brandName?: string;
  contactName?: string;
  brandSlug?: string;
  portalToken?: string;
}

const isEmail = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
const clean = (v: unknown, max: number) => String(v ?? "").trim().slice(0, max);

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response(null, { headers: corsHeaders });

  try {
    const body = (await req.json()) as Payload;
    const email = clean(body.email, 255);
    const brandName = clean(body.brandName, 80);
    const contactName = clean(body.contactName, 80);
    const brandSlug = clean(body.brandSlug, 40).replace(/[^a-z0-9-]/g, "");
    const portalToken = clean(body.portalToken, 100).replace(/[^a-f0-9]/g, "");

    if (!isEmail(email) || !brandName || !brandSlug) {
      return new Response(JSON.stringify({ error: "Invalid payload" }), {
        status: 400,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const apiKey = Deno.env.get("RESEND_API_KEY");
    if (!apiKey) {
      console.log("RESEND_API_KEY not configured — skipping confirmation email");
      return new Response(JSON.stringify({ sent: false, reason: "email_not_configured" }), {
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const pathUrl = `https://dignitas.pk/m/${brandSlug}`;
    const subUrl = `https://${brandSlug}.dignitas.pk`;

    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: "Dignitas <onboarding@resend.dev>",
        to: [email],
        subject: `${brandName} — your product passport address is reserved`,
        html: `
          <div style="font-family:Georgia,serif;max-width:560px;margin:0 auto;color:#1c1c1c">
            <h1 style="font-size:22px">Your passport address is reserved</h1>
            <p>${contactName ? `Hi ${contactName},` : "Hello,"}</p>
            <p>We received the application for <strong>${brandName}</strong>. Your brand's
            product passport address is held for you:</p>
            <p style="font-family:monospace"><a href="${pathUrl}">${pathUrl}</a><br/>
            <a href="${subUrl}">${subUrl}</a></p>
            ${
              portalToken
                ? `<h2 style="font-size:16px">Your portal</h2>
                   <p>Add products, edit their details at any time, and register an NFC tag to mint that unit's
                   landing page:</p>
                   <p style="font-family:monospace"><a href="https://dignitas.pk/m/${brandSlug}/manage?t=${portalToken}">https://dignitas.pk/m/${brandSlug}/manage</a></p>
                   <p>Access code: <strong style="font-family:monospace">${portalToken}</strong> — keep this private.</p>`
                : ""
            }
            <p>Our team reviews your catalogue and comes back within two working days with the NFC tag
            format and the unit registration sheet.</p>
            <p style="color:#666;font-size:13px">— Dignitas</p>
          </div>`,
      }),
    });

    if (!res.ok) {
      console.error("Resend error", res.status, await res.text());
      return new Response(JSON.stringify({ sent: false }), {
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    return new Response(JSON.stringify({ sent: true }), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  } catch (err) {
    console.error("brand-application-confirm failed", err);
    return new Response(JSON.stringify({ sent: false }), {
      status: 200,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});
