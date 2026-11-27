import { z } from "zod";
import { INTENTS, CONTACT, type Intent } from "./routes";

/** Fields each purpose collects. The form and every export read this one map. */
export type DetailField = "market" | "timing" | "budget" | "evidence" | "terms" | "background";
export const INTENT_FIELDS: Record<Intent, { field: DetailField; required: boolean }[]> = {
  requirement: [
    { field: "market", required: false },
    { field: "timing", required: false },
    { field: "budget", required: false },
  ],
  opportunity: [
    { field: "market", required: false },
    { field: "timing", required: false },
    { field: "terms", required: true },
    { field: "evidence", required: false },
  ],
  capability: [
    { field: "market", required: false },
    { field: "timing", required: false },
    { field: "evidence", required: true },
    { field: "terms", required: false },
  ],
  professional: [{ field: "background", required: true }],
  leadership: [{ field: "background", required: true }],
  founding: [{ field: "background", required: true }],
};
export const fieldsFor = (i: Intent) => INTENT_FIELDS[i].map((f) => f.field);

/** Error messages are keys; the interface translates them. */
export const briefSchema = z
  .object({
    intent: z.enum(INTENTS),
    name: z.string().trim().min(1, "err.name").max(100, "err.long"),
    email: z.string().trim().email("err.email").max(255, "err.long"),
    organisation: z.string().trim().max(160, "err.long"),
    summary: z.string().trim().min(20, "err.summary").max(3000, "err.long"),
    timing: z.string().trim().max(200, "err.long"),
    budget: z.string().trim().max(200, "err.long"),
    evidence: z.string().trim().max(2000, "err.long"),
    terms: z.string().trim().max(1000, "err.long"),
    background: z.string().trim().max(2000, "err.long"),
    market: z.string().trim().max(200, "err.long").default(""),
    /** Stable context key, set only when the visitor explicitly chose it. */
    context: z.string().trim().max(120).default(""),
    locale: z.enum(["en", "ur"]).default("en"),
    consent: z.literal(true, { errorMap: () => ({ message: "err.consent" }) }),
  })
  .superRefine((v, ctx) => {
    for (const { field, required } of INTENT_FIELDS[v.intent])
      if (required && !v[field])
        ctx.addIssue({ code: z.ZodIssueCode.custom, path: [field], message: `err.${field}` });
  });
export type Brief = z.infer<typeof briefSchema>;
export type Draft = Omit<Brief, "consent"> & { consent: boolean };
export function emptyDraft(intent: Intent, context = ""): Draft {
  return {
    intent,
    name: "",
    email: "",
    organisation: "",
    summary: "",
    timing: "",
    budget: "",
    evidence: "",
    terms: "",
    background: "",
    market: "",
    context,
    locale: "en",
    consent: false,
  };
}

type L = { en: string; ur: string };
export const INTENT_TEXT: Record<Intent, L> = {
  requirement: { en: "Commission work", ur: "کام کا آرڈر" },
  opportunity: { en: "Propose an opportunity", ur: "موقع تجویز کریں" },
  capability: { en: "Offer a capability", ur: "صلاحیت پیش کریں" },
  professional: { en: "Professional interest", ur: "پیشہ ورانہ دلچسپی" },
  leadership: { en: "Leadership interest", ur: "قیادت میں دلچسپی" },
  founding: { en: "Private founding conversation", ur: "تشکیل پر نجی گفتگو" },
};
export const FIELD_TEXT: Record<DetailField | "name" | "email" | "organisation" | "summary" | "context", L> = {
  name: { en: "Name", ur: "نام" },
  email: { en: "Email", ur: "ای میل" },
  organisation: { en: "Organisation", ur: "ادارہ" },
  summary: { en: "Purpose and desired outcome", ur: "مقصد اور مطلوبہ نتیجہ" },
  market: { en: "Market / location", ur: "منڈی / مقام" },
  timing: { en: "Timing", ur: "وقت" },
  budget: { en: "Budget", ur: "بجٹ" },
  evidence: { en: "Experience / non-confidential evidence", ur: "تجربہ / غیر خفیہ ثبوت" },
  terms: { en: "Terms or arrangement sought", ur: "مطلوبہ شرائط یا انتظام" },
  background: { en: "Relevant background", ur: "متعلقہ پس منظر" },
  context: { en: "Context chosen", ur: "منتخب سیاق" },
};
export const CONSENT_TEXT: L = {
  en: "I agree to share this brief and my contact details with Dignitas for this enquiry only, if I choose to send it.",
  ur: "اگر میں بھیجنے کا فیصلہ کروں تو میں یہ خلاصہ اور رابطے کی تفصیل صرف اس استفسار کے لیے Dignitas کو دینے پر رضامند ہوں۔",
};
export const CONSENT_VERSION = "consent/2026-11-27";

/** Plain-text brief. Only the visitor's purpose-relevant fields are included. */
export function composeBrief(input: unknown): string {
  const b = briefSchema.parse(input);
  const l = b.locale;
  const ur = l === "ur";
  const lines = [
    ur ? "DIGNITAS — نجی استفسار کا خلاصہ" : "DIGNITAS — PRIVATE ENQUIRY BRIEF",
    `${ur ? "مقصد" : "Purpose"}: ${INTENT_TEXT[b.intent][l]}`,
    ur ? "اسی آلے پر تیار کیا گیا۔ Dignitas کو نہ بھیجا گیا نہ محفوظ ہوا۔" : "Prepared locally. Not submitted or stored by Dignitas.",
    "",
    `${FIELD_TEXT.name[l]}: ${b.name}`,
    `${FIELD_TEXT.email[l]}: ${b.email}`,
  ];
  if (b.organisation) lines.push(`${FIELD_TEXT.organisation[l]}: ${b.organisation}`);
  if (b.context) lines.push(`${FIELD_TEXT.context[l]}: ${b.context}`);
  lines.push(`${ur ? "پسندیدہ زبان" : "Preferred language"}: ${ur ? "اردو" : "English"}`);
  lines.push("", FIELD_TEXT.summary[l], b.summary);
  for (const { field } of INTENT_FIELDS[b.intent]) {
    const value = b[field];
    if (field === "budget") {
      lines.push(`${FIELD_TEXT.budget[l]}: ${value || (ur ? "نامعلوم / بات چیت سے طے" : "Unknown / to be discussed")}`);
    } else if (field === "timing") {
      lines.push(`${FIELD_TEXT.timing[l]}: ${value || (ur ? "بات چیت سے طے" : "To be discussed")}`);
    } else if (value) {
      if (field === "market") lines.push(`${FIELD_TEXT.market[l]}: ${value}`);
      else lines.push("", FIELD_TEXT[field][l], value);
    }
  }
  lines.push("", `${ur ? "رضامندی" : "Consent"}: ${CONSENT_TEXT[l]}`);
  return lines.join("\n");
}

/** Optional interoperable file. Not a database record, receipt or verified status. */
export function exportBriefJson(input: unknown, meta: { acceptedAt?: string; preparedAt: string }) {
  const b = briefSchema.parse(input);
  const details: Partial<Record<DetailField, string>> = {};
  for (const f of fieldsFor(b.intent)) if (b[f]) details[f] = b[f];
  return {
    schema: "dignitas.brief/1",
    state: "prepared",
    intent: b.intent,
    locale: b.locale,
    contact: { name: b.name, email: b.email, ...(b.organisation ? { organisation: b.organisation } : {}) },
    purpose: b.summary,
    details,
    ...(b.context ? { context: { key: b.context } } : {}),
    consent: {
      purpose: "this-enquiry-only",
      accepted: true,
      textVersion: CONSENT_VERSION,
      ...(meta.acceptedAt ? { acceptedAt: meta.acceptedAt } : {}),
    },
    preparedAt: meta.preparedAt,
  };
}
export function handoffLinks(input: unknown) {
  const brief = composeBrief(input);
  return {
    email: `mailto:${CONTACT.email}?subject=${encodeURIComponent("Dignitas private enquiry")}&body=${encodeURIComponent(brief)}`,
    whatsapp: `${CONTACT.whatsapp}?text=${encodeURIComponent(brief)}`,
  };
}
