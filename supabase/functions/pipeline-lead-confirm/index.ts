// Confirmation for the "bring me customers" intake wizard.
// Best-effort by design: the lead row is already written before this runs, so a
// missing provider key must never surface as a user-facing failure.
//
// Two channels:
//   email    — Resend, if RESEND_API_KEY is configured.
//   whatsapp — we cannot send unsolicited WhatsApp messages from the server, so
//              we return a prefilled wa.me deep link the buyer taps to open a
//              thread that already contains their score, gaps and prerequisites.

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

const WHATSAPP_NUMBER = "923091617191";

interface Payload {
  email?: string;
  companyName?: string;
  contactName?: string;
  phone?: string;
  stepLabel?: string;
  score?: number;
  tier?: string;
  verdict?: string;
  gaps?: string[];
  markets?: string[];
  category?: string;
}

const isEmail = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
const clean = (v: unknown, max: number) => String(v ?? "").trim().slice(0, max);
const esc = (v: string) =>
  v.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/** The same make-good prerequisites the buyer sees on the form. */
const PREREQS = [
  "We only start counting conversations once product photography a Western buyer would accept exists.",
  "A linesheet with real MOQs, prices and lead times has to exist before the first send.",
  "Someone on your side answers buyer replies within one working day — we cannot install that for you.",
  "If we miss the agreed minimum in a 90-day cycle, we keep working the cycle at no further fee until the minimum is met.",
  "We never promise purchase orders, revenue or a specific named buyer — only qualified conversations.",
];

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response(null, { headers: corsHeaders });

  try {
    const body = (await req.json()) as Payload;
    const email = clean(body.email, 255);
    const companyName = clean(body.companyName, 120);
    const contactName = clean(body.contactName, 120);
    const stepLabel = clean(body.stepLabel, 80) || "Application received";
    const score = Number.isFinite(body.score) ? Math.max(0, Math.min(100, Number(body.score))) : null;
    const tier = clean(body.tier, 40);
    const verdict = clean(body.verdict, 600);
    const gaps = Array.isArray(body.gaps) ? body.gaps.slice(0, 10).map((g) => clean(g, 200)) : [];

    if (!isEmail(email) || !companyName) {
      return new Response(JSON.stringify({ error: "Invalid payload" }), {
        status: 400,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const summaryLines = [
      `Hi — this is ${contactName || "we"} from ${companyName}.`,
      score !== null ? `Our pipeline readiness came out at ${score}/100 (${tier}).` : "",
      gaps.length ? `Gaps to install first: ${gaps.join("; ")}.` : "",
      "Can we book the ICP call?",
    ].filter(Boolean);
    const whatsappLink = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(summaryLines.join(" "))}`;

    const apiKey = Deno.env.get("RESEND_API_KEY");
    if (!apiKey) {
      console.log("RESEND_API_KEY not configured — returning WhatsApp link only");
      return new Response(
        JSON.stringify({ emailSent: false, reason: "email_not_configured", whatsappLink }),
        { headers: { ...corsHeaders, "Content-Type": "application/json" } },
      );
    }

    const html = `
      <div style="font-family:Georgia,serif;max-width:600px;margin:0 auto;color:#1c1c1c">
        <h1 style="font-size:22px">${esc(stepLabel)}</h1>
        <p>${contactName ? `Hi ${esc(contactName)},` : "Hello,"}</p>
        <p>We have your pipeline application for <strong>${esc(companyName)}</strong>.</p>
        ${score !== null ? `<p style="font-size:18px"><strong>Readiness: ${score}/100</strong>${tier ? ` — ${esc(tier)}` : ""}</p>` : ""}
        ${verdict ? `<p>${esc(verdict)}</p>` : ""}
        ${
          gaps.length
            ? `<h2 style="font-size:16px">What we install before the first send</h2>
               <ul>${gaps.map((g) => `<li>${esc(g)}</li>`).join("")}</ul>`
            : ""
        }
        <h2 style="font-size:16px">The make-good terms, unchanged from the form</h2>
        <ul>${PREREQS.map((p) => `<li>${esc(p)}</li>`).join("")}</ul>
        <p><a href="${whatsappLink}">Continue on WhatsApp</a> if you'd rather not wait for a reply.</p>
        <p style="color:#666;font-size:13px">— Dignitas</p>
      </div>`;

    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: "Dignitas <onboarding@resend.dev>",
        to: [email],
        subject: `${companyName} — ${stepLabel.toLowerCase()}`,
        html,
      }),
    });

    if (!res.ok) {
      console.error("Resend error", res.status, await res.text());
      return new Response(JSON.stringify({ emailSent: false, whatsappLink }), {
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    return new Response(JSON.stringify({ emailSent: true, whatsappLink }), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  } catch (err) {
    console.error("pipeline-lead-confirm failed", err);
    return new Response(JSON.stringify({ emailSent: false }), {
      status: 200,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});
