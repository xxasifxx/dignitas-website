import { createContext, useContext, useEffect, useRef, useState } from "react";
import { Copy, Download, Mail, MessageCircle, ArrowLeft, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { briefSchema, composeBrief, emptyDraft, handoffLinks, type Draft } from "./brief";
import { CONTACT, type Intent } from "./routes";
import { useLocale, type Text } from "./locale";

export type Seek = "buy" | "build" | "establish";
export const SEEKS: Seek[] = ["buy", "build", "establish"];
type Stage = "compose" | "review" | "ready";
const T = {
  buy: { en: "Buy", ur: "خریدیں" },
  build: { en: "Build", ur: "تعمیر" },
  establish: { en: "Establish", ur: "قیام" },
  buyLine: { en: "Commission an outcome — a product or service requirement.", ur: "کسی نتیجے کا آرڈر دیں — مصنوعات یا خدمت کی ضرورت۔" },
  buildLine: { en: "Propose an opportunity or a productive capability.", ur: "کوئی موقع یا پیداواری صلاحیت تجویز کریں۔" },
  establishLine: { en: "Discuss founding participation, privately.", ur: "ادارے کی تشکیل میں شرکت پر نجی گفتگو۔" },
  summaryBuy: { en: "What do you need delivered?", ur: "آپ کو کیا تیار یا فراہم چاہیے؟" },
  summaryBuild: { en: "What should we consider, and who benefits?", ur: "ہمیں کس چیز پر غور کرنا چاہیے، اور فائدہ کس کو ہے؟" },
  summaryEst: { en: "What would you like to discuss?", ur: "آپ کس بارے میں گفتگو کرنا چاہتے ہیں؟" },
  market: { en: "Market or location", ur: "منڈی یا مقام" },
  timing: { en: "Timing", ur: "وقت" },
  kindOpp: { en: "An opportunity", ur: "ایک موقع" },
  kindCap: { en: "A capability I hold", ur: "میری اپنی صلاحیت" },
  terms: { en: "Arrangement or next decision sought", ur: "مطلوبہ انتظام یا اگلا فیصلہ" },
  evidence: { en: "Non-confidential evidence of the capability", ur: "صلاحیت کا غیر خفیہ ثبوت" },
  background: { en: "Relevant background and possible contribution", ur: "متعلقہ پس منظر اور ممکنہ حصہ" },
  name: { en: "Your name", ur: "آپ کا نام" },
  email: { en: "Email", ur: "ای میل" },
  optional: { en: "Optional", ur: "اختیاری" },
  consent: { en: "I agree to share this brief and my contact details with Dignitas for this enquiry only, if I choose to send it.", ur: "اگر میں بھیجنے کا فیصلہ کروں تو میں یہ خلاصہ اور رابطے کی تفصیل صرف اس استفسار کے لیے Dignitas کو دینے پر رضامند ہوں۔" },
  review: { en: "Review brief", ur: "خلاصہ دیکھیں" },
  edit: { en: "Edit", ur: "ترمیم" },
  handoff: { en: "Choose how to send", ur: "بھیجنے کا طریقہ چنیں" },
  copy: { en: "Copy", ur: "کاپی" },
  download: { en: "Download", ur: "ڈاؤن لوڈ" },
  mail: { en: "Open email draft", ur: "ای میل مسودہ کھولیں" },
  wa: { en: "Open WhatsApp draft", ur: "واٹس ایپ مسودہ کھولیں" },
  local: { en: "Kept on this page only. Nothing is sent until you send it yourself.", ur: "یہ صرف اسی صفحے پر رہتا ہے۔ جب تک آپ خود نہ بھیجیں، کچھ نہیں بھیجا جاتا۔" },
  notSent: { en: "Ready — not sent. No receipt or reference has been issued.", ur: "تیار ہے — بھیجا نہیں گیا۔ کوئی رسید یا حوالہ جاری نہیں ہوا۔" },
  copied: { en: "Copied. Nothing has been sent.", ur: "کاپی ہو گیا۔ کچھ نہیں بھیجا گیا۔" },
  saved: { en: "Downloaded to your device. Nothing has been sent.", ur: "آپ کے آلے پر محفوظ ہو گیا۔ کچھ نہیں بھیجا گیا۔" },
  studio: { en: "Need photography or post-production now? photo-studio.online is a separate working preview of a directory; listings and availability are not confirmed.", ur: "فوری فوٹوگرافی یا پوسٹ پروڈکشن چاہیے؟ photo-studio.online ایک الگ ڈائریکٹری کا آزمائشی ورژن ہے؛ فہرستیں اور دستیابی مصدقہ نہیں۔" },
} satisfies Record<string, Text>;

type Store = {
  drafts: Partial<Record<Intent, Draft>>;
  setDraft: (i: Intent, d: Draft) => void;
};
const DeskCtx = createContext<Store | null>(null);
/** Keeps a separate draft per intent so switching purpose never mixes briefs. */
export function DeskProvider({ children }: { children: React.ReactNode }) {
  const [drafts, setDrafts] = useState<Partial<Record<Intent, Draft>>>({});
  return (
    <DeskCtx.Provider value={{ drafts, setDraft: (i, d) => setDrafts((s) => ({ ...s, [i]: d })) }}>
      {children}
    </DeskCtx.Provider>
  );
}
function useStore(): Store {
  const shared = useContext(DeskCtx);
  const [drafts, setDrafts] = useState<Partial<Record<Intent, Draft>>>({});
  return shared ?? { drafts, setDraft: (i, d) => setDrafts((s) => ({ ...s, [i]: d })) };
}

export function Desk({
  id = "desk",
  seek,
  onSeek,
  only,
  sector = "",
  title,
}: {
  id?: string;
  seek: Seek;
  onSeek: (s: Seek) => void;
  only?: Seek[];
  sector?: string;
  title?: string;
}) {
  const { t, locale } = useLocale();
  const store = useStore();
  const [buildKind, setBuildKind] = useState<"opportunity" | "capability">("opportunity");
  const intent: Intent = seek === "buy" ? "requirement" : seek === "build" ? buildKind : "founding";
  const key = `${intent}`;
  const stored = store.drafts[intent] ?? emptyDraft(intent, sector);
  const draft: Draft = { ...stored, sector: sector || stored.sector, locale };
  const [stage, setStage] = useState<Record<string, Stage>>({});
  const current = stage[key] ?? "compose";
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [notice, setNotice] = useState("");
  const heading = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    if (current !== "compose") heading.current?.focus();
  }, [current]);
  useEffect(() => {
    setErrors({});
    setNotice("");
  }, [intent]);
  const patch = (k: keyof Draft, v: string | boolean) => store.setDraft(intent, { ...draft, [k]: v });
  const setStageFor = (s: Stage) => setStage((m) => ({ ...m, [key]: s }));
  const tabs = only ?? SEEKS;
  const f = (k: Exclude<keyof Draft, "intent" | "consent" | "locale">, label: Text, req = false, multi = false) => {
    const fid = `${id}-${intent}-${k}`;
    return (
      <div className="form-field">
        <label htmlFor={fid}>
          {t(label)}
          {!req && <span> · {t(T.optional)}</span>}
        </label>
        {multi ? (
          <textarea id={fid} rows={3} value={String(draft[k])} aria-invalid={!!errors[k]} aria-describedby={`${fid}-e`} onChange={(e) => patch(k, e.target.value)} maxLength={2000} />
        ) : (
          <input id={fid} type={k === "email" ? "email" : "text"} autoComplete={k === "name" ? "name" : k === "email" ? "email" : "off"} value={String(draft[k])} aria-invalid={!!errors[k]} aria-describedby={`${fid}-e`} onChange={(e) => patch(k, e.target.value)} maxLength={255} />
        )}
        <p id={`${fid}-e`} className="field-error">{errors[k]}</p>
      </div>
    );
  };
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const r = briefSchema.safeParse(draft);
    if (!r.success) {
      setErrors(Object.fromEntries(r.error.issues.map((i) => [String(i.path[0]), i.message])));
      requestAnimationFrame(() => document.querySelector<HTMLElement>(`#${id} [aria-invalid="true"]`)?.focus());
      return;
    }
    setErrors({});
    setStageFor("review");
  };
  const brief = current !== "compose" ? composeBrief(draft) : "";
  const links = current === "ready" ? handoffLinks(draft) : null;
  const lineFor = { buy: T.buyLine, build: T.buildLine, establish: T.establishLine };
  return (
    <div className="desk" id={id}>
      {title && <h3 className="desk-title">{title}</h3>}
      <div role="tablist" aria-label="Purpose" className="desk-tabs">
        {tabs.map((s, i) => (
          <button
            key={s}
            role="tab"
            type="button"
            id={`${id}-tab-${s}`}
            aria-selected={seek === s}
            aria-controls={`${id}-panel`}
            tabIndex={seek === s ? 0 : -1}
            onClick={() => onSeek(s)}
            onKeyDown={(e) => {
              const d = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
              if (!d) return;
              const dir = document.documentElement.dir === "rtl" ? -d : d;
              const next = tabs[(i + dir + tabs.length) % tabs.length];
              onSeek(next);
              requestAnimationFrame(() => document.getElementById(`${id}-tab-${next}`)?.focus());
            }}
          >
            <span className="desk-tab-word">{t(T[s])}</span>
            <span className="desk-tab-line">{t(lineFor[s])}</span>
          </button>
        ))}
      </div>
      <div role="tabpanel" id={`${id}-panel`} aria-labelledby={`${id}-tab-${seek}`} className="desk-panel">
        {current === "compose" ? (
          <form noValidate onSubmit={submit}>
            {seek === "build" && (
              <fieldset className="desk-kind">
                <legend className="sr-only">{t(T.build)}</legend>
                {(["opportunity", "capability"] as const).map((k) => (
                  <label key={k}>
                    <input type="radio" name={`${id}-kind`} checked={buildKind === k} onChange={() => setBuildKind(k)} />
                    {t(k === "opportunity" ? T.kindOpp : T.kindCap)}
                  </label>
                ))}
              </fieldset>
            )}
            {f("summary", seek === "buy" ? T.summaryBuy : seek === "build" ? T.summaryBuild : T.summaryEst, true, true)}
            {seek !== "establish" && (
              <div className="form-two">
                {f("market", T.market)}
                {f("timing", T.timing)}
              </div>
            )}
            {intent === "opportunity" && f("terms", T.terms, true, true)}
            {intent === "capability" && f("evidence", T.evidence, true, true)}
            {seek === "establish" && f("background", T.background, true, true)}
            <div className="form-two">
              {f("name", T.name, true)}
              {f("email", T.email, true)}
            </div>
            <div className="consent-field">
              <input id={`${id}-${intent}-consent`} type="checkbox" checked={draft.consent} aria-invalid={!!errors.consent} onChange={(e) => patch("consent", e.target.checked)} />
              <label htmlFor={`${id}-${intent}-consent`}>{t(T.consent)}</label>
            </div>
            <p className="field-error">{errors.consent}</p>
            <div className="desk-submit">
              <Button type="submit" size="lg">
                {t(T.review)} <ArrowRight className="flip-rtl" />
              </Button>
              <p className="desk-local">{t(T.local)}</p>
            </div>
            {seek === "buy" && (
              <p className="desk-studio">
                <a href="https://photo-studio.online" target="_blank" rel="noreferrer">photo-studio.online</a> — {t(T.studio)}
              </p>
            )}
          </form>
        ) : (
          <section aria-label={t(T.review)}>
            <h4 ref={heading} tabIndex={-1} className="desk-ready">
              {current === "ready" ? t(T.notSent) : t(T.review)}
            </h4>
            <pre className="brief-output" tabIndex={0} dir="ltr">{brief}</pre>
            <div className="brief-controls">
              <Button variant="outline" onClick={() => setStageFor("compose")}>
                <ArrowLeft className="flip-rtl" /> {t(T.edit)}
              </Button>
              {current === "review" ? (
                <Button onClick={() => setStageFor("ready")}>{t(T.handoff)}</Button>
              ) : (
                <>
                  <Button variant="outline" onClick={async () => { try { await navigator.clipboard.writeText(brief); setNotice(t(T.copied)); } catch { setNotice(""); } }}>
                    <Copy /> {t(T.copy)}
                  </Button>
                  <Button variant="outline" onClick={() => { const u = URL.createObjectURL(new Blob([brief], { type: "text/plain;charset=utf-8" })); const a = document.createElement("a"); a.href = u; a.download = `dignitas-${intent}-brief.txt`; a.click(); URL.revokeObjectURL(u); setNotice(t(T.saved)); }}>
                    <Download /> {t(T.download)}
                  </Button>
                </>
              )}
            </div>
            {links && (
              <div className="handoff-actions">
                <Button asChild><a href={links.email}><Mail /> {t(T.mail)}</a></Button>
                <Button asChild variant="outline"><a href={links.whatsapp} target="_blank" rel="noreferrer"><MessageCircle /> {t(T.wa)}</a></Button>
              </div>
            )}
            <p role="status" className="completion-note">{notice}</p>
            <p className="desk-local">{CONTACT.email} · {CONTACT.phone}</p>
          </section>
        )}
      </div>
    </div>
  );
}
