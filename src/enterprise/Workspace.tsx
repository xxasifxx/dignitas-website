import { createContext, useContext, useEffect, useReducer, useRef, useState } from "react";
import { Copy, Download, Mail, MessageCircle, ArrowLeft, ArrowRight, FileJson } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  briefSchema, composeBrief, emptyDraft, exportBriefJson, handoffLinks,
  INTENT_FIELDS, INTENT_TEXT, CONSENT_TEXT, type Draft, type DetailField,
} from "./brief";
import { CONTACT, type Intent } from "./routes";
import { useLocale, type Text } from "./locale";

/* ---------- groups: presentation only, not data types ---------- */
export type Group = "buy" | "build" | "establish";
export const GROUPS: Record<Group, Intent[]> = {
  buy: ["requirement"],
  build: ["opportunity", "capability"],
  establish: ["professional", "leadership", "founding"],
};
export const groupOf = (i: Intent): Group =>
  (Object.keys(GROUPS) as Group[]).find((g) => GROUPS[g].includes(i))!;

/* ---------- in-memory store: one draft per scope + intent ---------- */
type Stage = "compose" | "review" | "ready";
interface Snapshot { version: number; text: string; json: string; email: string; whatsapp: string }
interface Entry { draft: Draft; version: number; stage: Stage; snapshot?: Snapshot; acceptedAt?: string }
interface State { entries: Record<string, Entry>; bindings: Record<string, "own" | "general"> }
type Action =
  | { type: "patch"; slot: string; init: Draft; key: keyof Draft; value: string | boolean }
  | { type: "review"; slot: string; snapshot: Snapshot }
  | { type: "stage"; slot: string; stage: Stage }
  | { type: "bind"; scope: string; to: "own" | "general" };
const slotKey = (scope: string, intent: Intent) => `${scope}|${intent}`;
function reducer(s: State, a: Action): State {
  if (a.type === "bind") return { ...s, bindings: { ...s.bindings, [a.scope]: a.to } };
  const cur = s.entries[a.slot];
  if (a.type === "patch") {
    const base = cur ?? { draft: a.init, version: 0, stage: "compose" as Stage };
    const acceptedAt = a.key === "consent" ? (a.value ? new Date().toISOString() : undefined) : base.acceptedAt;
    // Any edit invalidates a prepared review so no stale brief can be handed off.
    return { ...s, entries: { ...s.entries, [a.slot]: { draft: { ...base.draft, [a.key]: a.value }, version: base.version + 1, stage: "compose", acceptedAt } } };
  }
  if (!cur) return s;
  if (a.type === "review") return { ...s, entries: { ...s.entries, [a.slot]: { ...cur, stage: "review", snapshot: a.snapshot } } };
  if (a.stage !== "compose" && cur.snapshot?.version !== cur.version) return s;
  return { ...s, entries: { ...s.entries, [a.slot]: { ...cur, stage: a.stage } } };
}
type Store = [State, React.Dispatch<Action>];
const StoreCtx = createContext<Store | null>(null);
export function BriefStoreProvider({ children }: { children: React.ReactNode }) {
  const store = useReducer(reducer, { entries: {}, bindings: {} });
  return <StoreCtx.Provider value={store}>{children}</StoreCtx.Provider>;
}
function useStore(): Store {
  const shared = useContext(StoreCtx);
  const local = useReducer(reducer, { entries: {}, bindings: {} });
  return shared ?? local;
}
const hasContent = (e?: Entry) => !!e && !!(e.draft.summary || e.draft.name || e.draft.email);

/* ---------- copy ---------- */
const T = {
  buy: { en: "Buy", ur: "خریداری" },
  build: { en: "Build", ur: "پیشکش" },
  establish: { en: "Establish", ur: "تشکیل" },
  buyLine: { en: "Commission an outcome — a product or service requirement.", ur: "کسی نتیجے کا آرڈر — مصنوعات یا خدمت کی ضرورت۔" },
  buildLine: { en: "Propose an opportunity or offer a productive capability.", ur: "کوئی موقع تجویز کریں یا پیداواری صلاحیت پیش کریں۔" },
  establishLine: { en: "Professional, leadership or founding participation.", ur: "پیشہ ورانہ، قیادت یا تشکیل میں شرکت۔" },
  purpose: { en: "Purpose", ur: "مقصد" },
  local: { en: "This brief stays in this page's memory. Nothing is sent until you send it yourself.", ur: "یہ خلاصہ صرف اس صفحے کی یادداشت میں رہتا ہے۔ جب تک آپ خود نہ بھیجیں، کچھ نہیں بھیجا جاتا۔" },
  summaryLabel: { en: "Purpose and desired outcome", ur: "مقصد اور مطلوبہ نتیجہ" },
  name: { en: "Your name", ur: "آپ کا نام" },
  email: { en: "Email", ur: "ای میل" },
  organisation: { en: "Organisation", ur: "ادارہ / کمپنی" },
  market: { en: "Market or location", ur: "منڈی یا مقام" },
  timing: { en: "Timing", ur: "وقت" },
  budget: { en: "Budget", ur: "بجٹ" },
  evidence: { en: "Relevant experience or evidence", ur: "متعلقہ تجربہ یا ثبوت" },
  terms: { en: "Arrangement or terms sought", ur: "مطلوبہ انتظام یا شرائط" },
  background: { en: "Relevant background and contribution", ur: "متعلقہ پس منظر اور ممکنہ حصہ" },
  optional: { en: "Optional", ur: "اختیاری" },
  review: { en: "Review brief", ur: "خلاصہ دیکھیں" },
  reviewHead: { en: "Check exactly what will be shared.", ur: "دیکھیں کہ بالکل کیا بھیجا جائے گا۔" },
  readyHead: { en: "Ready — not sent. No receipt or reference exists.", ur: "تیار — بھیجا نہیں گیا۔ کوئی رسید یا حوالہ موجود نہیں۔" },
  edit: { en: "Edit brief", ur: "خلاصے میں ترمیم" },
  handoff: { en: "Choose handoff", ur: "بھیجنے کا طریقہ چنیں" },
  copy: { en: "Copy brief", ur: "خلاصہ کاپی کریں" },
  download: { en: "Download brief", ur: "خلاصہ ڈاؤن لوڈ کریں" },
  json: { en: "Download JSON (optional)", ur: "JSON فائل (اختیاری)" },
  mail: { en: "Open email draft", ur: "ای میل مسودہ کھولیں" },
  wa: { en: "Open WhatsApp draft", ur: "واٹس ایپ مسودہ کھولیں" },
  copied: { en: "Copied to your clipboard.", ur: "کلپ بورڈ پر کاپی ہو گیا۔" },
  copyFail: { en: "Copy is unavailable here. Select the text or download it.", ur: "یہاں کاپی ممکن نہیں۔ متن منتخب کریں یا ڈاؤن لوڈ کریں۔" },
  saved: { en: "Saved to your device.", ur: "آپ کے آلے پر محفوظ ہو گیا۔" },
  contextIs: { en: "Context", ur: "سیاق" },
  removeContext: { en: "Remove context", ur: "سیاق ہٹائیں" },
  choiceHead: { en: "You already have a brief in progress for this purpose.", ur: "اس مقصد کے لیے آپ کا ایک خلاصہ پہلے سے زیرِ تحریر ہے۔" },
  keep: { en: "Continue that brief here", ur: "وہی خلاصہ یہاں جاری رکھیں" },
  separate: { en: "Start a separate brief for this context", ur: "اس سیاق کے لیے الگ خلاصہ شروع کریں" },
  addContext: { en: "Add this context to the brief", ur: "یہ سیاق خلاصے میں شامل کریں" },
  studio: { en: "Need photography or post-production now? photo-studio.online is a separate working preview of a directory; listings and availability are not confirmed.", ur: "فوری فوٹوگرافی یا پوسٹ پروڈکشن چاہیے؟ photo-studio.online ایک الگ ڈائریکٹری کا آزمائشی ورژن ہے؛ فہرستیں اور دستیابی مصدقہ نہیں۔" },
} satisfies Record<string, Text>;
const SUMMARY_HELP: Record<Intent, Text> = {
  requirement: { en: "What do you need delivered? Outcome, current situation, scope and constraints.", ur: "آپ کو کیا فراہم چاہیے؟ نتیجہ، موجودہ صورتحال، دائرہ اور پابندیاں۔" },
  opportunity: { en: "What should we consider? The commercial need, who benefits and the next decision.", ur: "ہمیں کس پر غور کرنا چاہیے؟ تجارتی ضرورت، فائدہ کس کو اور اگلا فیصلہ۔" },
  capability: { en: "What capability can you offer? Expertise, resources, capacity and access terms.", ur: "آپ کون سی صلاحیت پیش کر سکتے ہیں؟ مہارت، وسائل، گنجائش اور رسائی کی شرائط۔" },
  professional: { en: "What kind of work interests you, and what responsibility would you take?", ur: "آپ کس قسم کے کام میں دلچسپی رکھتے ہیں اور کون سی ذمہ داری لیں گے؟" },
  leadership: { en: "Which undertaking could you lead, and what authority would it require?", ur: "آپ کس کاروباری منصوبے کی قیادت کر سکتے ہیں اور اس کے لیے کیا اختیار درکار ہوگا؟" },
  founding: { en: "What would you like to discuss privately? Do not include financial account details.", ur: "آپ نجی طور پر کس بارے میں بات کرنا چاہتے ہیں؟ مالی کھاتوں کی تفصیل شامل نہ کریں۔" },
};
const ERR: Record<string, Text> = {
  "err.name": { en: "Enter your name.", ur: "اپنا نام لکھیں۔" },
  "err.email": { en: "Enter a valid email address.", ur: "درست ای میل پتہ لکھیں۔" },
  "err.summary": { en: "Describe your purpose in at least 20 characters.", ur: "اپنا مقصد کم از کم ۲۰ حروف میں بیان کریں۔" },
  "err.consent": { en: "Consent is required before preparing a handoff.", ur: "بھیجنے کی تیاری سے پہلے رضامندی ضروری ہے۔" },
  "err.evidence": { en: "Describe relevant experience or evidence; no confidential material.", ur: "متعلقہ تجربہ یا ثبوت بیان کریں؛ خفیہ مواد نہیں۔" },
  "err.terms": { en: "State the arrangement or next decision you are seeking.", ur: "مطلوبہ انتظام یا اگلا فیصلہ بیان کریں۔" },
  "err.background": { en: "Describe the background relevant to this conversation.", ur: "اس گفتگو سے متعلق پس منظر بیان کریں۔" },
  "err.long": { en: "This entry is too long.", ur: "یہ اندراج بہت طویل ہے۔" },
};

export interface WorkspaceProps {
  id: string;
  intent: Intent;
  onIntent: (i: Intent) => void;
  /** "general" for Home/Contact; a stable key such as "folio:textiles" for contextual briefs. */
  scope?: string;
  context?: { key: string; label: Text };
  groups?: Group[];
  title?: string;
  headingLevel?: "h2" | "h3";
}
export function BriefWorkspace({ id, intent, onIntent, scope = "general", context, groups, title, headingLevel = "h3" }: WorkspaceProps) {
  const { t, locale } = useLocale();
  const [state, dispatch] = useStore();
  const [notice, setNotice] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const heading = useRef<HTMLHeadingElement>(null);

  const ownSlot = slotKey(scope, intent);
  const generalSlot = slotKey("general", intent);
  const binding = scope === "general" ? "own" : state.bindings[`${scope}|${intent}`];
  const needsChoice = scope !== "general" && !binding && hasContent(state.entries[generalSlot]) && !hasContent(state.entries[ownSlot]);
  const slot = binding === "general" ? generalSlot : ownSlot;
  const entry = state.entries[slot];
  const init = emptyDraft(intent, scope !== "general" && binding !== "general" ? context?.key ?? "" : "");
  const draft = entry?.draft ?? init;
  const stage: Stage = entry?.stage ?? "compose";
  const snap = entry?.snapshot && entry.snapshot.version === entry.version ? entry.snapshot : undefined;
  const shownStage: Stage = stage !== "compose" && snap ? stage : "compose";

  useEffect(() => { setErrors({}); setNotice(""); }, [slot]);
  useEffect(() => { if (shownStage !== "compose") heading.current?.focus(); }, [shownStage]);

  const patch = (key: keyof Draft, value: string | boolean) => {
    setNotice("");
    dispatch({ type: "patch", slot, init, key, value });
  };
  const groupList = groups ?? (Object.keys(GROUPS) as Group[]);
  const activeGroup = groupOf(intent);
  const subIntents = GROUPS[activeGroup];
  const H = headingLevel;

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const input = { ...draft, locale };
    const r = briefSchema.safeParse(input);
    if (!r.success) {
      setErrors(Object.fromEntries(r.error.issues.map((i) => [String(i.path[0]), i.message])));
      requestAnimationFrame(() => document.querySelector<HTMLElement>(`#${id} [aria-invalid="true"]`)?.focus());
      return;
    }
    setErrors({});
    const links = handoffLinks(input);
    const json = JSON.stringify(exportBriefJson(input, { acceptedAt: entry?.acceptedAt, preparedAt: new Date().toISOString() }), null, 2);
    dispatch({ type: "review", slot, snapshot: { version: entry?.version ?? 0, text: composeBrief(input), json, ...links } });
  };
  const save = (body: string, type: string, ext: string) => {
    const u = URL.createObjectURL(new Blob([body], { type }));
    const a = document.createElement("a");
    a.href = u;
    a.download = `dignitas-${intent}-brief.${ext}`;
    a.click();
    URL.revokeObjectURL(u);
    setNotice(t(T.saved));
  };
  const fid = (k: string) => `${id}-${intent}-${k}`;
  const field = (k: "summary" | "name" | "email" | "organisation" | DetailField, required: boolean, multi: boolean, help?: Text) => (
    <div className="form-field" key={k}>
      <label htmlFor={fid(k)}>
        {k === "summary" ? t(T.summaryLabel) : t(T[k])}
        {!required && <span> · {t(T.optional)}</span>}
      </label>
      {help && <p id={`${fid(k)}-h`} className="field-help">{t(help)}</p>}
      {multi ? (
        <textarea id={fid(k)} rows={3} dir="auto" value={String(draft[k])} required={required} aria-invalid={!!errors[k]} aria-describedby={`${help ? `${fid(k)}-h ` : ""}${fid(k)}-e`} onChange={(e) => patch(k, e.target.value)} maxLength={k === "summary" ? 3000 : 2000} />
      ) : (
        <input id={fid(k)} type={k === "email" ? "email" : "text"} dir={k === "email" ? "ltr" : "auto"} autoComplete={k === "name" ? "name" : k === "email" ? "email" : k === "organisation" ? "organization" : "off"} value={String(draft[k])} required={required} aria-invalid={!!errors[k]} aria-describedby={`${fid(k)}-e`} onChange={(e) => patch(k, e.target.value)} maxLength={255} />
      )}
      <p id={`${fid(k)}-e`} className="field-error">{errors[k] ? t(ERR[errors[k]] ?? ERR["err.long"]) : ""}</p>
    </div>
  );
  const details = INTENT_FIELDS[intent];
  const short = details.filter((d) => ["market", "timing", "budget"].includes(d.field));
  const long = details.filter((d) => !["market", "timing", "budget"].includes(d.field));

  return (
    <div className="desk" id={id}>
      {title && <H className="desk-title">{title}</H>}
      <div role="tablist" aria-label={t(T.purpose)} className="desk-tabs">
        {groupList.map((g, i) => (
          <button
            key={g} role="tab" type="button" id={`${id}-tab-${g}`}
            aria-selected={activeGroup === g} aria-controls={`${id}-panel`} tabIndex={activeGroup === g ? 0 : -1}
            onClick={() => activeGroup !== g && onIntent(GROUPS[g][0])}
            onKeyDown={(e) => {
              const d = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
              if (!d) return;
              const step = document.documentElement.dir === "rtl" ? -d : d;
              const next = groupList[(i + step + groupList.length) % groupList.length];
              onIntent(GROUPS[next][0]);
              requestAnimationFrame(() => document.getElementById(`${id}-tab-${next}`)?.focus());
            }}
          >
            <span className="desk-tab-word">{t(T[g])}</span>
            <span className="desk-tab-line">{t(T[`${g}Line` as const])}</span>
          </button>
        ))}
      </div>
      <div role="tabpanel" id={`${id}-panel`} aria-labelledby={`${id}-tab-${activeGroup}`} className="desk-panel">
        <p className="desk-local">{t(T.local)}</p>
        {subIntents.length > 1 && (
          <fieldset className="desk-kind">
            <legend className="sr-only">{t(T.purpose)}</legend>
            {subIntents.map((k) => (
              <label key={k}>
                <input type="radio" name={`${id}-kind`} checked={intent === k} onChange={() => onIntent(k)} />
                {t(INTENT_TEXT[k])}
              </label>
            ))}
          </fieldset>
        )}
        {needsChoice && context ? (
          <div className="context-choice" role="group" aria-labelledby={`${id}-choice`}>
            <p id={`${id}-choice`}><strong>{t(T.choiceHead)}</strong></p>
            <div className="brief-controls">
              <Button variant="outline" onClick={() => dispatch({ type: "bind", scope: `${scope}|${intent}`, to: "general" })}>{t(T.keep)}</Button>
              <Button variant="outline" onClick={() => dispatch({ type: "bind", scope: `${scope}|${intent}`, to: "own" })}>{t(T.separate)}</Button>
            </div>
          </div>
        ) : shownStage === "compose" ? (
          <form noValidate onSubmit={submit}>
            {draft.context ? (
              <p className="desk-context">
                {t(T.contextIs)}: <strong>{context && draft.context === context.key ? t(context.label) : draft.context}</strong>{" "}
                <button type="button" className="text-button" onClick={() => patch("context", "")}>{t(T.removeContext)}</button>
              </p>
            ) : context && binding === "general" ? (
              <p className="desk-context">
                <button type="button" className="text-button" onClick={() => patch("context", context.key)}>{t(T.addContext)}: {t(context.label)}</button>
              </p>
            ) : null}
            {field("summary", true, true, SUMMARY_HELP[intent])}
            {short.length > 0 && <div className="form-two">{short.map((d) => field(d.field, d.required, false))}</div>}
            {long.map((d) => field(d.field, d.required, true))}
            <div className="form-two">
              {field("name", true, false)}
              {field("email", true, false)}
            </div>
            {field("organisation", false, false)}
            <div className="consent-field">
              <input id={fid("consent")} type="checkbox" checked={draft.consent} aria-invalid={!!errors.consent} aria-describedby={fid("consent-e")} onChange={(e) => patch("consent", e.target.checked)} />
              <label htmlFor={fid("consent")}>{t(CONSENT_TEXT)}</label>
            </div>
            <p className="field-error" id={fid("consent-e")}>{errors.consent ? t(ERR[errors.consent]) : ""}</p>
            <Button type="submit" size="lg">{t(T.review)} <ArrowRight className="flip-rtl" /></Button>
            {intent === "requirement" && (
              <p className="desk-studio">
                <a href="https://photo-studio.online" target="_blank" rel="noreferrer" dir="ltr">photo-studio.online</a> — {t(T.studio)}
              </p>
            )}
          </form>
        ) : (
          <section aria-label={t(T.reviewHead)}>
            <h4 ref={heading} tabIndex={-1} className="desk-ready">{shownStage === "ready" ? t(T.readyHead) : t(T.reviewHead)}</h4>
            <pre className="brief-output" tabIndex={0} data-testid="brief-text">{snap!.text}</pre>
            <div className="brief-controls">
              <Button variant="outline" onClick={() => dispatch({ type: "stage", slot, stage: "compose" })}><ArrowLeft className="flip-rtl" /> {t(T.edit)}</Button>
              {shownStage === "review" ? (
                <Button onClick={() => dispatch({ type: "stage", slot, stage: "ready" })}>{t(T.handoff)} <ArrowRight className="flip-rtl" /></Button>
              ) : (
                <>
                  <Button variant="outline" onClick={async () => { try { await navigator.clipboard.writeText(snap!.text); setNotice(t(T.copied)); } catch { setNotice(t(T.copyFail)); } }}><Copy /> {t(T.copy)}</Button>
                  <Button variant="outline" onClick={() => save(snap!.text, "text/plain;charset=utf-8", "txt")}><Download /> {t(T.download)}</Button>
                  <Button variant="ghost" onClick={() => save(snap!.json, "application/json", "json")}><FileJson /> {t(T.json)}</Button>
                </>
              )}
            </div>
            {shownStage === "ready" && (
              <div className="handoff-actions">
                <Button asChild><a href={snap!.email}><Mail /> {t(T.mail)}</a></Button>
                <Button asChild variant="outline"><a href={snap!.whatsapp} target="_blank" rel="noreferrer"><MessageCircle /> {t(T.wa)}</a></Button>
                <p className="desk-local" dir="ltr">{CONTACT.email} · {CONTACT.phone}</p>
              </div>
            )}
            <p role="status" className="completion-note">{notice}</p>
          </section>
        )}
      </div>
    </div>
  );
}
