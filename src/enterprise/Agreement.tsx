import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { X } from "lucide-react";
import { IMAGES, ILLUSTRATION_NOTE } from "./assets";
import { reducedMotion } from "./flip";
import { useLocale, type Text } from "./locale";

type Mode = "direct" | "managed";
const C: Record<string, Text> = {
  open: { en: "Open the illustrative agreement", ur: "مثالی معاہدہ کھولیں" },
  close: { en: "Close agreement", ur: "معاہدہ بند کریں" },
  label: { en: "Heads of terms · Illustrative draft", ur: "بنیادی شرائط · مثالی مسودہ" },
  notExecuted: { en: "Not an executed contract. No party, price or obligation is real.", ur: "یہ دستخط شدہ معاہدہ نہیں۔ کوئی فریق، قیمت یا ذمہ داری حقیقی نہیں۔" },
  direct: { en: "Direct discovery", ur: "براہِ راست تعارف" },
  managed: { en: "Managed engagement", ur: "منظم معاہدہ" },
  partiesH: { en: "1. Contracting parties", ur: "۱۔ معاہدے کے فریق" },
  partiesDirect: { en: "The buyer contracts the producer directly. Dignitas makes an introduction and is not a party to this agreement.", ur: "خریدار براہِ راست پیداکنندہ سے معاہدہ کرتا ہے۔ Dignitas صرف تعارف کراتا ہے اور اس معاہدے کا فریق نہیں۔" },
  partiesManaged: { en: "The buyer contracts the Dignitas contracting entity confirmed for this engagement, which contracts the producer separately as prime contractor.", ur: "خریدار اس کام کے لیے مصدقہ Dignitas ادارے سے معاہدہ کرتا ہے، جو مرکزی ٹھیکیدار کے طور پر پیداکنندہ سے الگ معاہدہ کرتا ہے۔" },
  scopeH: { en: "2. Scope", ur: "۲۔ دائرۂ کار" },
  scope: { en: "Deliverables, quantities, specification and exclusions are listed in a schedule. Anything not listed is out of scope until agreed in writing.", ur: "مطلوبہ کام، مقدار، تفصیلات اور استثنا ایک جدول میں درج ہیں۔ جو درج نہیں وہ تحریری اتفاق تک دائرے سے باہر ہے۔" },
  acceptH: { en: "3. Acceptance", ur: "۳۔ قبولیت" },
  accept: { en: "Each deliverable is accepted against stated tests and a review period. Defects are notified in writing and corrected before acceptance.", ur: "ہر کام طے شدہ جانچ اور جائزے کی مدت کے مطابق قبول ہوتا ہے۔ نقائص تحریری طور پر بتائے جاتے ہیں اور قبولیت سے پہلے درست کیے جاتے ہیں۔" },
  payH: { en: "4. Payment milestones", ur: "۴۔ ادائیگی کے مراحل" },
  pay: { en: "Payments follow milestones and amounts agreed in writing between the contracting parties. This draft implies no escrow, guarantee or holding of funds by Dignitas.", ur: "ادائیگیاں فریقین کے درمیان تحریری طور پر طے شدہ مراحل اور رقوم کے مطابق ہوں گی۔ اس مسودے میں Dignitas کی طرف سے کسی ضمانت، ایسکرو یا رقم رکھنے کا مطلب نہیں۔" },
  respH: { en: "5. Responsibility", ur: "۵۔ ذمہ داری" },
  respDirect: { en: "The producer answers to the buyer for delivery. Any introduction fee is disclosed separately.", ur: "فراہمی کا جواب دہ پیداکنندہ خریدار کے سامنے ہے۔ تعارف کی کوئی فیس الگ سے ظاہر کی جاتی ہے۔" },
  respManaged: { en: "Dignitas answers to the buyer for the agreed result and manages the producer under a separate contract.", ur: "طے شدہ نتیجے کا جواب دہ Dignitas خریدار کے سامنے ہے اور الگ معاہدے کے تحت پیداکنندہ کا انتظام کرتا ہے۔" },
  caption: { en: "Who is responsible for the result is written down before work begins.", ur: "کام شروع ہونے سے پہلے لکھا جاتا ہے کہ نتیجے کا ذمہ دار کون ہے۔" },
};

export function Agreement() {
  const { t } = useLocale();
  const [open, setOpen] = useState(false);
  const [mode, setMode] = useState<Mode>("managed");
  const doc = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const closeBtn = useRef<HTMLButtonElement>(null);
  const first = useRef<DOMRect | null>(null);
  const opened = useRef(false);
  if (open) opened.current = true;
  const toggle = (next: boolean) => {
    first.current = doc.current?.getBoundingClientRect() ?? null;
    setOpen(next);
  };
  useLayoutEffect(() => {
    const el = doc.current;
    const a = first.current;
    first.current = null;
    if (!el || !a || reducedMotion() || typeof el.animate !== "function") return;
    const b = el.getBoundingClientRect();
    if (!b.width) return;
    el.animate(
      [
        { transformOrigin: "top left", transform: `translate(${a.left - b.left}px, ${a.top - b.top}px) scale(${a.width / b.width}, ${a.height / b.height})` },
        { transformOrigin: "top left", transform: "none" },
      ],
      { duration: 620, easing: "cubic-bezier(.2,.7,.1,1)" },
    );
  }, [open]);
  useEffect(() => {
    if (open) closeBtn.current?.focus();
    else if (opened.current) trigger.current?.focus({ preventScroll: true });
  }, [open]);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") toggle(false);
      if (e.key === "Tab" && doc.current) {
        const items = doc.current.querySelectorAll<HTMLElement>("button, [href], [tabindex='0']");
        const firstEl = items[0];
        const last = items[items.length - 1];
        if (e.shiftKey && document.activeElement === firstEl) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); firstEl.focus(); }
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);
  const im = IMAGES.boardroom;
  return (
    <figure className={open ? "agreement-scene is-open" : "agreement-scene"}>
      <div className="agreement-photo">
        <img src={im.src} alt={im.subject} style={{ objectPosition: im.focus }} loading="lazy" />
      </div>
      {open && <div className="agreement-scrim" onClick={() => toggle(false)} aria-hidden="true" />}
      <div className="agreement-slot">
        <div
          ref={doc}
          className="agreement-doc"
          role={open ? "dialog" : undefined}
          aria-modal={open || undefined}
          aria-labelledby="agreement-title"
        >
          <header>
            <p className="kicker">{t(C.label)}</p>
            <h3 id="agreement-title">Dignitas · {t(mode === "direct" ? C.direct : C.managed)}</h3>
            {open && (
              <button ref={closeBtn} type="button" className="agreement-close" aria-label={t(C.close)} onClick={() => toggle(false)}>
                <X aria-hidden="true" />
              </button>
            )}
          </header>
          {open && (
            <div className="agreement-modes" role="group" aria-label="Arrangement">
              {(["direct", "managed"] as const).map((m) => (
                <button key={m} type="button" aria-pressed={mode === m} onClick={() => setMode(m)}>
                  {t(C[m])}
                </button>
              ))}
            </div>
          )}
          <div className="agreement-clauses" aria-hidden={!open}>
            <h4>{t(C.partiesH)}</h4>
            <p>{t(mode === "direct" ? C.partiesDirect : C.partiesManaged)}</p>
            <h4>{t(C.scopeH)}</h4>
            <p>{t(C.scope)}</p>
            <h4>{t(C.acceptH)}</h4>
            <p>{t(C.accept)}</p>
            <h4>{t(C.payH)}</h4>
            <p>{t(C.pay)}</p>
            <h4>{t(C.respH)}</h4>
            <p>{t(mode === "direct" ? C.respDirect : C.respManaged)}</p>
            <p className="agreement-void">{t(C.notExecuted)}</p>
          </div>
          {!open && (
            <button ref={trigger} type="button" className="agreement-trigger" onClick={() => toggle(true)} aria-haspopup="dialog">
              <span>{t(C.open)}</span>
            </button>
          )}
        </div>
      </div>
      <figcaption>
        <span>{t(C.caption)}</span>
        <span className="provenance">{t(ILLUSTRATION_NOTE)}</span>
      </figcaption>
    </figure>
  );
}
