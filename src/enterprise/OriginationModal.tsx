import type React from "react";
import { TalkLink } from "./Direct";
import { useLayoutEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, FileSearch, Layers, BarChart3, Network, X } from "lucide-react";
import { useLocale, type Text } from "./locale";
import { IMAGES } from "./assets";
import { aspect, pos } from "./modalLayers";
import "./capability.css";

const T = {
  crumb: { en: "Commercial origination", ur: "تجارتی آغاز" },
  title: { en: ["The market is", "already speaking."], ur: ["منڈی پہلے ہی", "بول رہی ہے۔"] },
  dek: {
    en: "A real requirement, a defined problem, an existing spend and a detailed set of expectations.",
    ur: "ایک حقیقی ضرورت، ایک واضح مسئلہ، موجودہ خرچ اور توقعات کی تفصیلی فہرست۔",
  },
  body: {
    en: "This State House solicitation for electronic bill-management and audit verification did more than invite proposals. It revealed a complete commercial landscape: operations, data, controls and the capabilities the buyer values.",
    ur: "الیکٹرانک بل مینجمنٹ اور آڈٹ تصدیق کے لیے اسٹیٹ ہاؤس کی اس درخواست نے صرف تجاویز طلب نہیں کیں۔ اس نے پورا تجارتی منظرنامہ دکھایا: آپریشنز، ڈیٹا، کنٹرولز اور وہ صلاحیتیں جن کی خریدار قدر کرتا ہے۔",
  },
  close: { en: "Close", ur: "بند کریں" },
  action: { en: "Find new commercial opportunities", ur: "نئے تجارتی مواقع تلاش کریں" },
};

const LAYERS: { k: Text; p: Text; img: keyof typeof IMAGES }[] = [
  { k: { en: "Utility operations", ur: "یوٹیلیٹی آپریشنز" }, p: { en: "Consumption, billing and charge validation across multiple utilities.", ur: "کئی یوٹیلیٹیز میں کھپت، بلنگ اور چارجز کی تصدیق۔" }, img: "orgMeters" },
  { k: { en: "Financial management", ur: "مالی انتظام" }, p: { en: "Invoice processing, exception handling and payment controls.", ur: "بلوں کی کارروائی، استثنا کا انتظام اور ادائیگی کے کنٹرول۔" }, img: "orgInvoice" },
  { k: { en: "Enterprise systems", ur: "ادارہ جاتی نظام" }, p: { en: "Integration, reporting and a verifiable audit trail.", ur: "انضمام، رپورٹنگ اور قابلِ تصدیق آڈٹ ریکارڈ۔" }, img: "orgDash" },
  { k: { en: "Productive capability", ur: "پیداواری صلاحیت" }, p: { en: "Software, process, people and governance to deliver at scale.", ur: "بڑے پیمانے پر فراہمی کے لیے سافٹ ویئر، طریقہ کار، لوگ اور نظم۔" }, img: "orgRacks" },
];
const STEPS: { icon: typeof Layers; k: Text; p: Text }[] = [
  { icon: FileSearch, k: { en: "Interpret the requirement", ur: "ضرورت کی تشریح" }, p: { en: "Understand what is really being asked.", ur: "سمجھیں کہ اصل میں کیا مانگا جا رہا ہے۔" } },
  { icon: Layers, k: { en: "Map the opportunity", ur: "موقع کا نقشہ" }, p: { en: "Identify the work, resources and systems involved.", ur: "کام، وسائل اور متعلقہ نظاموں کی نشاندہی۔" } },
  { icon: BarChart3, k: { en: "Assess the commercial fit", ur: "تجارتی موزونیت کا جائزہ" }, p: { en: "Evaluate capability, investment and return.", ur: "صلاحیت، سرمایہ کاری اور منافع کا جائزہ۔" } },
  { icon: Network, k: { en: "Design a viable response", ur: "قابلِ عمل جواب کی تیاری" }, p: { en: "Shape a proposition that can compete.", ur: "ایسی تجویز جو مقابلہ کر سکے۔" } },
];

export default function OriginationModal({ onClose }: { onClose: () => void }) {
  const { t, locale } = useLocale();
  const box = useRef<HTMLDivElement>(null);
  const closeBtn = useRef<HTMLButtonElement>(null);
  useLayoutEffect(() => {
    closeBtn.current?.focus({ preventScroll: true });
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = ""; };
  }, []);
  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === "Escape") { e.preventDefault(); onClose(); }
    if (e.key === "Tab" && box.current) {
      const f = box.current.querySelectorAll<HTMLElement>("a[href], button");
      const first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  };
  const lines = T.title[locale === "ur" ? "ur" : "en"];
  const I = (k: keyof typeof IMAGES, c: string) => <img className={`sm-img ${c}`} style={pos("org", k)} src={IMAGES[k].src} alt={IMAGES[k].subject} />;
  return (
    <div ref={box} className="cap sm og" role="dialog" aria-modal="true" aria-labelledby="og-title" onKeyDown={onKey}>
      <div className="sm-stage og-stage" style={aspect("org")}>
        {I("orgHouse", "og-house")}
        {I("orgDossier", "og-dossier")}
        {I("orgPen", "og-pen")}
        <img className="sm-img fs-dk" style={pos("org", "orgMeters")} src={IMAGES.orgMeters.src} alt="" aria-hidden="true" />
        <img className="sm-img fs-dk" style={pos("org", "orgInvoice")} src={IMAGES.orgInvoice.src} alt="" aria-hidden="true" />
        <img className="sm-img fs-dk" style={pos("org", "orgDash")} src={IMAGES.orgDash.src} alt="" aria-hidden="true" />
        <img className="sm-img fs-dk" style={pos("org", "orgRacks")} src={IMAGES.orgRacks.src} alt="" aria-hidden="true" />
        <div className="sm-top">
          <p className="sm-crumb"><span className="sm-brand">Dignitas</span><span>{t(T.crumb)}</span></p>
          <button ref={closeBtn} type="button" className="sm-close" onClick={onClose} aria-label={t(T.close)}><X aria-hidden="true" /></button>
        </div>
        <div className="sm-intro og-intro">
          <h2 id="og-title">{lines.map((l) => <span key={l}>{l}</span>)}</h2>
          <p className="og-dek">{t(T.dek)}</p>
          <p className="og-body">{t(T.body)}</p>
        </div>
        <ul className="og-layers">
          {LAYERS.map((l) => (
            <li key={l.k.en}>
              <img src={IMAGES[l.img].src} alt={IMAGES[l.img].subject} className="fs-mb" loading="lazy" />
              <div><h3 className="sm-k">{t(l.k)}</h3><p>{t(l.p)}</p></div>
            </li>
          ))}
        </ul>
        <div className="og-bar">
          <ol>
            {STEPS.map(({ icon: Icon, k, p }) => <li key={k.en}><Icon aria-hidden="true" /><h3>{t(k)}</h3><p>{t(p)}</p></li>)}
          </ol>
          <TalkLink className="og-cta" intent="requirement" topic={{ en: "pursuing a procurement opportunity", ur: "سرکاری خریداری کے ایک موقع" }}>{t(T.action)} <ArrowRight aria-hidden="true" className="flip-rtl" /></TalkLink>
        </div>
      </div>
    </div>
  );
}
