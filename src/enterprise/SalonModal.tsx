import type React from "react";
import { TalkLink } from "./Direct";
import { useLayoutEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, BarChart3, Package, Scissors, X } from "lucide-react";
import { useLocale, type Text } from "./locale";
import { IMAGES } from "./assets";
import { aspect, pos } from "./modalLayers";
import "./capability.css";

const T = {
  kicker: { en: "An undertaking", ur: "ایک منصوبہ" },
  title: { en: ["Beyond the", "appointment."], ur: ["اپائنٹمنٹ", "سے آگے۔"] },
  body: {
    en: "A modern salon is more than a service business. It is a commercial platform for customer acquisition, brand development, professional instruments and proprietary products.",
    ur: "ایک جدید سیلون صرف خدمت کا کاروبار نہیں۔ یہ گاہکوں کے حصول، برانڈ سازی، پیشہ ورانہ آلات اور اپنی مصنوعات کا تجارتی پلیٹ فارم ہے۔",
  },
  opp: { en: "The salon opportunity", ur: "سیلون کا موقع" },
  view: { en: "A commercial view", ur: "ایک تجارتی نظر" },
  scaleK: { en: "From salon to enterprise", ur: "سیلون سے ادارے تک" },
  scaleH: { en: "A platform that can scale.", ur: "ایک پلیٹ فارم جو بڑھ سکتا ہے۔" },
  scaleP: {
    en: "With the right operational foundation, a salon can evolve into a multi-disciplinary business, combining services, products, professional training and export-ready manufacturing partnerships.",
    ur: "درست عملی بنیاد کے ساتھ ایک سیلون کثیر شعبہ کاروبار بن سکتا ہے، جس میں خدمات، مصنوعات، پیشہ ورانہ تربیت اور برآمد کے قابل مینوفیکچرنگ شراکتیں شامل ہوں۔",
  },
  close: { en: "Close", ur: "بند کریں" },
  action: { en: "Discuss your salon business", ur: "اپنے سیلون کے کاروبار پر بات کریں" },
};

const OPP: { icon: typeof Scissors; h: Text; p: Text }[] = [
  { icon: Scissors, h: { en: "Services & Experience", ur: "خدمات اور تجربہ" }, p: { en: "Hair, skin and beauty services with a premium in-salon experience.", ur: "بال، جلد اور خوبصورتی کی خدمات، معیاری سیلون تجربے کے ساتھ۔" } },
  { icon: Package, h: { en: "Products & Brand", ur: "مصنوعات اور برانڈ" }, p: { en: "Professional and retail lines under a proprietary or co-branded label.", ur: "اپنے یا مشترکہ برانڈ کے تحت پیشہ ورانہ اور ریٹیل مصنوعات۔" } },
  { icon: BarChart3, h: { en: "Systems & Growth", ur: "نظام اور ترقی" }, p: { en: "Bookings, client retention, service mix and multi-location potential.", ur: "بکنگ، گاہکوں کی واپسی، خدمات کا امتزاج اور متعدد مقامات کا امکان۔" } },
];
const MEASURES: { h: Text; p: Text }[] = [
  { h: { en: "Repeat clients", ur: "واپس آنے والے گاہک" }, p: { en: "Who returns, and how often.", ur: "کون واپس آتا ہے، اور کتنی بار۔" } },
  { h: { en: "Service basket", ur: "خدمات کی ٹوکری" }, p: { en: "What else each visit includes.", ur: "ہر آمد میں اور کیا شامل ہوتا ہے۔" } },
  { h: { en: "Revenue per client", ur: "فی گاہک آمدنی" }, p: { en: "What a relationship is worth over time.", ur: "وقت کے ساتھ ایک تعلق کی قدر۔" } },
];
const PATHS: Text[] = [
  { en: "Single salon optimisation", ur: "ایک سیلون کی بہتری" },
  { en: "Own-brand product line", ur: "اپنے برانڈ کی مصنوعات" },
  { en: "Professional instruments", ur: "پیشہ ورانہ آلات" },
  { en: "Multi-location expansion", ur: "متعدد مقامات تک توسیع" },
];

export default function SalonModal({ onClose }: { onClose: () => void }) {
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
  const I = (k: keyof typeof IMAGES, c: string) => <img className={`sm-img ${c}`} style={pos("salon", k)} src={IMAGES[k].src} alt={IMAGES[k].subject} />;
  return (
    <div ref={box} className="cap sm" role="dialog" aria-modal="true" aria-labelledby="sm-title" onKeyDown={onKey}>
      <div className="sm-stage" style={aspect("salon")}>
        {I("salPortrait", "sm-portrait")}
        {I("salFlowers", "sm-flowers")}
        {I("salTexture", "sm-texture")}
        {I("salProducts", "sm-products")}
        {I("salCard", "sm-card")}
        <div className="sm-top">
          <p className="sm-crumb"><span className="sm-brand">Dignitas</span><span>{t(T.kicker)}</span></p>
          <button ref={closeBtn} type="button" className="sm-close" onClick={onClose} aria-label={t(T.close)}><X aria-hidden="true" /></button>
        </div>
        <div className="sm-intro">
          <h2 id="sm-title">{lines.map((l) => <span key={l}>{l}</span>)}</h2>
          <p className="sm-body">{t(T.body)}</p>
          <h3 className="sm-k">{t(T.opp)}</h3>
          <ul className="sm-opp">
            {OPP.map(({ icon: Icon, h, p }) => <li key={h.en}><Icon aria-hidden="true" strokeWidth={1.1} /><div><h4>{t(h)}</h4><p>{t(p)}</p></div></li>)}
          </ul>
        </div>
        <aside className="sm-view">
          <h3 className="sm-k">{t(T.view)}</h3>
          <dl>{MEASURES.map((m) => <div key={m.h.en}><dt>{t(m.h)}</dt><dd>{t(m.p)}</dd></div>)}</dl>
        </aside>
        <div className="sm-scale">
          <h3 className="sm-k">{t(T.scaleK)}</h3>
          <p className="sm-scale-h">{t(T.scaleH)}</p>
          <p className="sm-scale-p">{t(T.scaleP)}</p>
          <ul className="sm-paths">{PATHS.map((p) => <li key={p.en}>{t(p)}</li>)}</ul>
          <TalkLink className="sm-action" intent="requirement" topic={{ en: "my salon business", ur: "اپنے سیلون کے کاروبار" }}>{t(T.action)} <ArrowRight aria-hidden="true" className="flip-rtl" /></TalkLink>
        </div>
      </div>
    </div>
  );
}
