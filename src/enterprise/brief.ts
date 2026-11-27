import { z } from "zod";
import { INTENTS, intentLabels, CONTACT, type Intent } from "./routes";
export const briefSchema = z
  .object({
    intent: z.enum(INTENTS),
    name: z.string().trim().min(1, "Enter your name.").max(100),
    email: z.string().trim().email("Enter a valid email address.").max(255),
    organisation: z.string().trim().max(160),
    summary: z
      .string()
      .trim()
      .min(20, "Describe your purpose in at least 20 characters.")
      .max(3000),
    timing: z.string().trim().max(200),
    budget: z.string().trim().max(200),
    evidence: z.string().trim().max(2000),
    terms: z.string().trim().max(1000),
    background: z.string().trim().max(2000),
    market: z.string().trim().max(200).default(""),
    sector: z.string().trim().max(120).default(""),
    locale: z.enum(["en", "ur"]).default("en"),
    consent: z.literal(true, {
      errorMap: () => ({
        message: "Consent is required before preparing a handoff.",
      }),
    }),
  })
  .superRefine((v, ctx) => {
    const required = (
      field: "evidence" | "terms" | "background",
      message: string,
    ) => {
      if (!v[field])
        ctx.addIssue({ code: z.ZodIssueCode.custom, path: [field], message });
    };
    if (v.intent === "capability")
      required(
        "evidence",
        "Describe relevant experience or evidence; no confidential material.",
      );
    if (v.intent === "opportunity")
      required(
        "terms",
        "State the arrangement or next decision you are seeking.",
      );
    if (["professional", "leadership", "founding"].includes(v.intent))
      required(
        "background",
        "Describe the background relevant to this conversation.",
      );
  });
export type Brief = z.infer<typeof briefSchema>;
export type Draft = Omit<Brief, "consent"> & { consent: boolean };
export function emptyDraft(intent: Intent, sector = ""): Draft {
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
    sector,
    locale: "en",
    consent: false,
  };
}
export function composeBrief(input: unknown): string {
  const b = briefSchema.parse(input);
  const lines = [
    "DIGNITAS — PRIVATE ENQUIRY BRIEF",
    `Purpose: ${intentLabels[b.intent]}`,
    "Prepared locally. Not submitted or stored by Dignitas.",
    "",
    `Name: ${b.name}`,
    `Email: ${b.email}`,
  ];
  if (b.organisation) lines.push(`Organisation: ${b.organisation}`);
  if (b.sector) lines.push(`Context: ${b.sector}`);
  if (b.market) lines.push(`Market / location: ${b.market}`);
  lines.push(`Preferred language: ${b.locale === "ur" ? "Urdu" : "English"}`);
  lines.push("", "Purpose and desired outcome", b.summary);
  if (b.intent === "requirement")
    lines.push(
      "",
      `Timing: ${b.timing || "To be discussed"}`,
      `Budget: ${b.budget || "Unknown / to be discussed"}`,
    );
  if (["capability", "opportunity"].includes(b.intent)) {
    if (b.evidence)
      lines.push("", "Experience / non-confidential evidence", b.evidence);
    if (b.terms) lines.push("", "Terms or arrangement sought", b.terms);
  }
  if (["professional", "leadership", "founding"].includes(b.intent))
    lines.push("", "Relevant background", b.background);
  lines.push(
    "",
    "Consent: I agree to share this brief and my contact details with Dignitas for this enquiry only.",
  );
  return lines.join("\n");
}
export function handoffLinks(input: unknown) {
  const brief = composeBrief(input);
  return {
    email: `mailto:${CONTACT.email}?subject=${encodeURIComponent("Dignitas private enquiry")}&body=${encodeURIComponent(brief)}`,
    whatsapp: `${CONTACT.whatsapp}?text=${encodeURIComponent(brief)}`,
  };
}
