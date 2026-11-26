import { createClient } from "https://esm.sh/@supabase/supabase-js@2";
import { createOpenAI } from "npm:@ai-sdk/openai";
import { NoObjectGeneratedError, Output, streamText } from "npm:ai";
import { z } from "npm:zod";
import { createLovableAiGatewayRunIdFetch, getLovableAiGatewayRunId, getLovableAiGatewayResponseHeaders } from "../_shared/run-id.ts";

const cors = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type, x-lovable-aig-run-id",
};
const ROLES: Record<string, string> = {
  capital: "a capital partner (industrial family, diaspora or institutional investor) weighing whether to back the institution",
  manufacturer: "a Pakistani manufacturer deciding whether to supply or co-develop products through Dignitas",
  buyer: "a procurement buyer abroad deciding whether Dignitas can be trusted to deliver",
};

const schema = z.object({
  summary: z.string(),
  steps: z.array(z.object({ slug: z.string(), why: z.string(), connects: z.string() })),
});

const json = (body: unknown, status = 200, extra?: Headers) =>
  new Response(JSON.stringify(body), { status, headers: getLovableAiGatewayResponseHeaders(undefined, { ...cors, "Content-Type": "application/json", ...(extra ? Object.fromEntries(extra) : {}) }) });

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response(null, { headers: cors });
  if (req.method !== "POST") return json({ error: "Method not allowed" }, 405);

  let body: { role?: string; question?: string; email?: string; name?: string; chapters?: { slug: string; title: string; summary: string; section: string }[] };
  try { body = await req.json(); } catch { return json({ error: "Invalid request" }, 400); }
  const role = ROLES[body.role ?? ""];
  const question = String(body.question ?? "").trim().slice(0, 600);
  const chapters = (body.chapters ?? []).slice(0, 40).map((c) => ({ slug: String(c.slug).slice(0, 60), title: String(c.title).slice(0, 120), summary: String(c.summary).slice(0, 200), section: String(c.section).slice(0, 40) }));
  if (!role || !question || chapters.length === 0) return json({ error: "Choose a role and say what you want to understand." }, 400);
  const email = String(body.email ?? "").trim().toLowerCase().slice(0, 255);
  const name = String(body.name ?? "").trim().slice(0, 120) || null;
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return json({ error: "Enter a valid email so we can send your path." }, 400);

  const apiKey = Deno.env.get("LOVABLE_API_KEY");
  if (!apiKey) return json({ error: "AI is not configured." }, 500);

  const runIdFetch = createLovableAiGatewayRunIdFetch(getLovableAiGatewayRunId(req));
  const provider = createOpenAI({
    baseURL: "https://ai.gateway.lovable.dev/v1",
    apiKey,
    headers: { "Lovable-API-Key": apiKey, "X-Lovable-AIG-SDK": "vercel-ai-sdk" },
    fetch: runIdFetch.fetch,
  });

  const catalog = chapters.map((c) => `- ${c.slug} [${c.section}] ${c.title}: ${c.summary}`).join("\n");
  const instructions = `You guide readers through the Dignitas venture prospectus. Dignitas is an institution in formation in Sialkot, Pakistan that develops products and enterprises for global markets through a merit-based, evidence-first decision process. The prospectus makes proposals, not claims: never promise returns, contracts, shares or results.

Pick 3 to 5 chapters from the catalog, in the order the reader should read them, for this reader. Use only slugs from the catalog. For each: "why" is one sentence on why this reader should read it; "connects" is one sentence on how it leads into the next chapter in the path (for the last step, how it answers their question). "summary" is two sentences max on the shape of the path. Write plainly, short declarative sentences, no slogans.

Catalog:
${catalog}`;

  const result = streamText({
    model: provider.responses("openai/gpt-6-astra"),
    system: instructions,
    messages: [{ role: "user", content: `I am ${role}. What I want to understand: ${question}` }],
    output: Output.object({ schema }),
    abortSignal: req.signal,
    providerOptions: { openai: { store: false, forceReasoning: true, reasoningEffort: "low", reasoningSummary: "auto", include: ["reasoning.encrypted_content"] } },
  } as Parameters<typeof streamText>[0]);

  try {
    // Drain the stream so failures surface, then read the typed object.
    for await (const _ of result.fullStream) { /* consume */ }
    const out = (await (result as unknown as { output: Promise<z.infer<typeof schema>> }).output);
    const valid = new Set(chapters.map((c) => c.slug));
    const seen = new Set<string>();
    const steps = out.steps.filter((s) => valid.has(s.slug) && !seen.has(s.slug) && seen.add(s.slug)).slice(0, 5);
    if (steps.length === 0) return json({ error: "No path could be suggested. Try rephrasing what you want to understand." }, 422);
    const h = new Headers(); const id = runIdFetch.getRunId(); if (id) h.set("X-Lovable-AIG-Run-ID", id);
    const db = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!);
    const { error: dbErr } = await db.from("prospectus_leads").insert({ email, name, role: body.role, question, path_slugs: steps.map((s) => s.slug) });
    if (dbErr) console.error("prospectus_leads insert failed", dbErr.message);
    return json({ summary: out.summary, steps }, 200, h);
  } catch (e) {
    if (NoObjectGeneratedError.isInstance(e)) return json({ error: "The suggestion came back incomplete. Please try again." }, 502);
    const status = (e as { statusCode?: number })?.statusCode ?? 500;
    const msg = status === 429 ? "Too many requests right now. Please wait a moment." : status === 402 ? "AI credits have run out for this workspace." : status === 403 ? "AI access is blocked for this workspace." : "The suggestion failed. Please try again.";
    console.error("prospectus-path", status, (e as Error)?.message);
    return json({ error: msg }, [402, 403, 429].includes(status) ? status : 500);
  }
});
