import { useEffect, useRef, useState } from "react";
import { useSearchParams } from "react-router-dom";
import {
  Copy,
  Download,
  Mail,
  ArrowLeft,
  ArrowRight,
  MessageCircle,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Head } from "./Shell";
import { UrduSummary } from "./UrduSummary";
import { useLocale } from "./locale";
import { INTENTS, intentLabels, parseIntent, CONTACT } from "./routes";
import {
  briefSchema,
  composeBrief,
  emptyDraft,
  handoffLinks,
  type Draft,
} from "./brief";
const prompts = {
  requirement: [
    "What do you need delivered?",
    "Describe the outcome, current situation, scope and any constraints.",
  ],
  capability: [
    "What capability can you offer?",
    "Describe your expertise, resources, available capacity and access arrangements.",
  ],
  opportunity: [
    "What opportunity should we consider?",
    "Describe the commercial need, who benefits and what decision is needed next.",
  ],
  professional: [
    "What kind of work interests you?",
    "Describe your discipline and the responsibility you would like to take.",
  ],
  leadership: [
    "What operating responsibility could you take?",
    "Describe the undertaking you could lead and the authority it would require.",
  ],
  founding: [
    "What would you like to discuss privately?",
    "Describe your possible contribution to formation. Do not include financial account details.",
  ],
};
export default function Contact() {
  const [params, setParams] = useSearchParams();
  const intent = parseIntent(params.get("intent"));
  const [draft, setDraft] = useState<Draft>(() => emptyDraft(intent));
  const [stage, setStage] = useState<"compose" | "review" | "ready">("compose");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [notice, setNotice] = useState("");
  const stageHeading = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    if (stage !== "compose") stageHeading.current?.focus();
  }, [stage]);
  const { locale } = useLocale();
  const data = { ...draft, intent, locale };
  const [label, help] = prompts[intent];
  const patch = (key: keyof Draft, value: string | boolean) =>
    setDraft((d) => ({ ...d, [key]: value }));
  const selectIntent = (value: string) => {
    setParams({ intent: parseIntent(value) });
    setDraft(emptyDraft(parseIntent(value)));
    setErrors({});
    setStage("compose");
    setNotice("");
  };
  const validate = () => {
    const result = briefSchema.safeParse(data);
    if (!result.success) {
      setErrors(
        Object.fromEntries(
          result.error.issues.map((i) => [i.path[0], i.message]),
        ),
      );
      return false;
    }
    setErrors({});
    return true;
  };
  const field = (
    key: Exclude<keyof Draft, "intent" | "consent">,
    title: string,
    required = false,
    multiline = false,
    max = 1000,
    hint?: string,
  ) => (
    <div className="form-field">
      <label htmlFor={key}>
        {title}
        {!required && <span> · Optional</span>}
      </label>
      {hint && (
        <p id={`${key}-help`} className="field-help">
          {hint}
        </p>
      )}
      {multiline ? (
        <textarea
          id={key}
          value={String(data[key])}
          maxLength={max}
          required={required}
          aria-invalid={!!errors[key]}
          aria-describedby={`${hint ? `${key}-help ` : ""}${key}-error`}
          onChange={(e) => patch(key, e.target.value)}
          rows={4}
        />
      ) : (
        <input
          id={key}
          type={key === "email" ? "email" : "text"}
          autoComplete={
            key === "name"
              ? "name"
              : key === "email"
                ? "email"
                : key === "organisation"
                  ? "organization"
                  : "off"
          }
          value={String(data[key])}
          maxLength={max}
          required={required}
          aria-invalid={!!errors[key]}
          aria-describedby={`${hint ? `${key}-help ` : ""}${key}-error`}
          onChange={(e) => patch(key, e.target.value)}
        />
      )}
      <p id={`${key}-error`} className="field-error">
        {errors[key]}
      </p>
    </div>
  );
  const brief = stage !== "compose" ? composeBrief(data) : "";
  const links = stage === "ready" ? handoffLinks(data) : null;
  async function copy() {
    try {
      await navigator.clipboard.writeText(brief);
      setNotice("Brief copied. Nothing has been sent to Dignitas.");
    } catch {
      setNotice(
        "Copy is unavailable here. Select the brief text or download it instead.",
      );
    }
  }
  function download() {
    const blob = new Blob([brief], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `dignitas-${intent}-brief.txt`;
    a.click();
    URL.revokeObjectURL(url);
    setNotice("Brief downloaded to your device. Nothing has been sent.");
  }
  return (
    <>
      <Head
        title="Prepare an enquiry"
        description="Prepare a requirement, capability or private participation brief locally, review it and choose an email or WhatsApp handoff. No enquiries are stored in this preview."
      />
      <UrduSummary page="contact" />
      <div className="wrap contact-layout section-space">
        <aside>
          <p className="kicker">Direct enquiry / Working preview</p>
          <h1>
            Start with
            <br />
            <em>your purpose.</em>
          </h1>
          <p>Prepare a useful brief. You choose when and how to share it.</p>
          <div className="contact-preview">
            <strong>No automatic submission</strong>
            <p>
              Your entries stay in this page’s memory until you leave or reload.
              Dignitas does not store them. Do not include credentials,
              confidential documents or sensitive financial information.
            </p>
          </div>
          <p className="kicker">Prefer a direct conversation?</p>
          <a className="text-link" href={`mailto:${CONTACT.email}`}>
            {CONTACT.email}
          </a>
          <a
            className="text-link"
            href={CONTACT.whatsapp}
            target="_blank"
            rel="noreferrer"
          >
            WhatsApp · {CONTACT.phone}
          </a>
        </aside>
        <div className="brief-workspace">
          <ol className="form-progress" aria-label="Brief preparation steps">
            {["Compose", "Review", "Choose handoff"].map((s, i) => (
              <li
                key={s}
                aria-current={
                  i === (stage === "compose" ? 0 : stage === "review" ? 1 : 2)
                    ? "step"
                    : undefined
                }
              >
                <span>0{i + 1}</span>
                {s}
              </li>
            ))}
          </ol>
          {stage === "compose" ? (
            <form
              noValidate
              onSubmit={(e) => {
                e.preventDefault();
                if (validate()) {
                  setStage("review");
                } else
                  requestAnimationFrame(() =>
                    document
                      .querySelector<HTMLElement>('[aria-invalid="true"]')
                      ?.focus(),
                  );
              }}
            >
              <div className="form-field">
                <label htmlFor="intent">Purpose</label>
                <select
                  id="intent"
                  value={intent}
                  onChange={(e) => selectIntent(e.target.value)}
                >
                  {INTENTS.map((i) => (
                    <option value={i} key={i}>
                      {intentLabels[i]}
                    </option>
                  ))}
                </select>
              </div>
              <h2>{label}</h2>
              <p className="field-help">{help}</p>
              {field(
                "summary",
                "Purpose and desired outcome",
                true,
                true,
                3000,
              )}
              {intent === "requirement" && (
                <div className="form-two">
                  {field(
                    "timing",
                    "Timing",
                    false,
                    false,
                    200,
                    "A date, a range or “to be discussed”.",
                  )}
                  {field(
                    "budget",
                    "Budget",
                    false,
                    false,
                    200,
                    "Unknown is a valid answer.",
                  )}
                </div>
              )}
              {["capability", "opportunity"].includes(intent) && (
                <>
                  {field(
                    "evidence",
                    "Relevant experience or evidence",
                    intent === "capability",
                    true,
                    2000,
                    "Describe non-confidential evidence. No uploads are collected.",
                  )}
                  {field(
                    "terms",
                    "Arrangement or terms sought",
                    intent === "opportunity",
                    true,
                    1000,
                  )}
                </>
              )}
              {["professional", "leadership", "founding"].includes(intent) &&
                field(
                  "background",
                  "Relevant background and contribution",
                  true,
                  true,
                  2000,
                )}
              <div className="form-two">
                {field("name", "Your name", true, false, 100)}
                {field("email", "Email", true, false, 255)}
              </div>
              {field("organisation", "Organisation", false, false, 160)}
              <div className="consent-field">
                <input
                  id="consent"
                  type="checkbox"
                  checked={data.consent}
                  onChange={(e) => patch("consent", e.target.checked)}
                  aria-invalid={!!errors.consent}
                  aria-describedby="consent-error"
                />
                <label htmlFor="consent">
                  I agree to share this brief and my contact details with
                  Dignitas for this enquiry only, if I choose to send it.
                </label>
              </div>
              <p className="field-error" id="consent-error">
                {errors.consent}
              </p>
              <Button size="lg" type="submit">
                Review brief <ArrowRight />
              </Button>
            </form>
          ) : (
            <section
              aria-label={
                stage === "review"
                  ? "Review your brief"
                  : "Brief ready for handoff"
              }
            >
              <h2 ref={stageHeading} tabIndex={-1}>
                {stage === "review"
                  ? "Check before you share."
                  : "Your brief is ready—not submitted."}
              </h2>
              <p>
                {stage === "review"
                  ? "Review the details below. You can return to edit them."
                  : "Copy or download your brief, or open your email app or WhatsApp. You must send the message yourself. No receipt or reference has been issued."}
              </p>
              <pre className="brief-output" tabIndex={0}>
                {brief}
              </pre>
              <div className="brief-controls">
                <Button
                  variant="outline"
                  onClick={() => {
                    setStage("compose");
                    setNotice("");
                  }}
                >
                  <ArrowLeft /> Edit brief
                </Button>
                {stage === "review" ? (
                  <Button onClick={() => setStage("ready")}>
                    Choose handoff <ArrowRight />
                  </Button>
                ) : (
                  <>
                    <Button variant="outline" onClick={copy}>
                      <Copy /> Copy brief
                    </Button>
                    <Button variant="outline" onClick={download}>
                      <Download /> Download brief
                    </Button>
                  </>
                )}
              </div>
              {links && (
                <div className="handoff-actions">
                  <Button asChild>
                    <a href={links.email}>
                      <Mail /> Open email draft
                    </a>
                  </Button>
                  <Button asChild variant="outline">
                    <a href={links.whatsapp} target="_blank" rel="noreferrer">
                      <MessageCircle /> Open WhatsApp draft
                    </a>
                  </Button>
                </div>
              )}
              <p role="status" className="completion-note">
                {notice}
              </p>
              {stage === "ready" && (
                <p className="preview-note">
                  After you send, a private conversation can clarify scope,
                  feasibility or contribution. This preview cannot confirm
                  delivery or track review.
                </p>
              )}
            </section>
          )}
        </div>
      </div>
    </>
  );
}
