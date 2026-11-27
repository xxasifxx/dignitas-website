import type React from "react";
import { useLayoutEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Check, ClipboardList, Cog, Layers, Users, BadgeCheck, X } from "lucide-react";
import { useLocale, type Text } from "./locale";
import { IMAGES } from "./assets";
import "./capability.css";

const T = {
  crumbA: { en: "Our undertakings", ur: "ہمارے منصوبے" },
  crumbB: { en: "Manufacturing", ur: "مینوفیکچرنگ" },
  kicker: { en: "Featured undertaking", ur: "نمایاں منصوبہ" },
  title: { en: ["Understanding", "Productive", "Capability"], ur: ["پیداواری", "صلاحیت کی", "سمجھ"] },
  dek: { en: "A practical assessment of what an existing operation can really deliver.", ur: "اس بات کا عملی جائزہ کہ ایک موجودہ کارخانہ حقیقت میں کیا فراہم کر سکتا ہے۔" },
  body: {
    en: "Before proposing new products, markets or investment, we examine the productive resources already in place — their condition, capability and commercial limits.",
    ur: "نئی مصنوعات، منڈیوں یا سرمایہ کاری کی تجویز سے پہلے ہم پہلے سے موجود پیداواری وسائل کو دیکھتے ہیں: ان کی حالت، صلاحیت اور تجارتی حدود۔",
  },
  evidence: { en: ["Evidence", "Before", "Intervention"], ur: ["مداخلت سے", "پہلے", "ثبوت"] },
  close: { en: "Close", ur: "بند کریں" },
  action: { en: "Discuss a capability assessment", ur: "صلاحیت کے جائزے پر بات کریں" },
};

const PILLARS: { icon: typeof Cog; h: Text; p: Text; img: keyof typeof IMAGES }[] = [
  { icon: Cog, img: "capNeedle", h: { en: "Machinery", ur: "مشینری" }, p: { en: "Type, condition and configuration of production equipment.", ur: "پیداواری آلات کی قسم، حالت اور ترتیب۔" } },
  { icon: Users, img: "capCutting", h: { en: "Skilled labor", ur: "ہنرمند افرادی قوت" }, p: { en: "Workforce experience, role coverage and team stability.", ur: "کارکنوں کا تجربہ، کرداروں کی تکمیل اور ٹیم کا استحکام۔" } },
  { icon: Layers, img: "capFolded", h: { en: "Production capacity", ur: "پیداواری گنجائش" }, p: { en: "Realistic output range, lead times and flexibility across styles or sizes.", ur: "حقیقی پیداوار، تیاری کا وقت اور مختلف انداز یا سائز میں لچک۔" } },
  { icon: BadgeCheck, img: "capSeam", h: { en: "Quality systems", ur: "معیار کا نظام" }, p: { en: "In-process controls, finishing standards and defect management.", ur: "دورانِ عمل جانچ، فنشنگ کے معیار اور نقائص کا انتظام۔" } },
  { icon: ClipboardList, img: "capSwatches", h: { en: "Materials & compatibility", ur: "مواد اور مطابقت" }, p: { en: "Fabrics, trims and processes already in use, and what else they can accommodate.", ur: "زیرِ استعمال کپڑے، لوازمات اور طریقے، اور وہ مزید کیا سنبھال سکتے ہیں۔" } },
];

const CHECKS: Text[] = [
  { en: "Equipment list and condition", ur: "آلات کی فہرست اور حالت" },
  { en: "Current product range and processes", ur: "موجودہ مصنوعات اور طریقے" },
  { en: "Workforce skills and structure", ur: "کارکنوں کی مہارت اور ڈھانچہ" },
  { en: "Recent production records and typical lead times", ur: "حالیہ پیداواری ریکارڈ اور عام تیاری کا وقت" },
  { en: "Quality control procedures and rejection rates", ur: "معیار کی جانچ کے طریقے اور مسترد شرح" },
  { en: "Material sourcing and supplier reliability", ur: "مواد کی فراہمی اور سپلائر کی ساکھ" },
  { en: "Cost structure and unit economics", ur: "لاگت کا ڈھانچہ اور فی یونٹ معاشیات" },
];

export default function CapabilityModal({ onClose }: { onClose: () => void }) {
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
  const lines = (x: { en: string[]; ur: string[] }) => x[locale === "ur" ? "ur" : "en"];
  return (
    <div ref={box} className="cap" role="dialog" aria-modal="true" aria-labelledby="cap-title" onKeyDown={onKey}>
      <div className="cap-sheet">
      <section className="cap-hero">
        <img className="cap-hero-img" src={IMAGES.capHero.src} alt={IMAGES.capHero.subject} />
        <div className="cap-top">
          <p className="cap-crumb"><span className="cap-brand">Dignitas</span>{t(T.crumbA)} <i>/</i> {t(T.crumbB)}</p>
          <button ref={closeBtn} type="button" className="cap-close" onClick={onClose} aria-label={t(T.close)}><X aria-hidden="true" /></button>
        </div>
        <div className="cap-intro">
          <p className="u-kicker">{t(T.kicker)}</p>
          <h2 id="cap-title">{lines(T.title).map((l) => <span key={l}>{l}</span>)}</h2>
          <p className="cap-dek">{t(T.dek)}</p>
          <p className="cap-body">{t(T.body)}</p>
        </div>
      </section>

      <aside className="cap-evidence">
        <h3>{lines(T.evidence).map((l) => <span key={l}>{l}</span>)}</h3>
        <ul>{CHECKS.map((c) => <li key={c.en}><Check aria-hidden="true" />{t(c)}</li>)}</ul>
        <Link className="home-btn is-gold" to="/contact?intent=capability">{t(T.action)} <ArrowRight aria-hidden="true" className="flip-rtl" /></Link>
      </aside>

      <ol className="cap-pillars">
        {PILLARS.map(({ icon: Icon, h, p, img }) => (
          <li key={h.en}>
            <div className="cap-pillar-text">
              <Icon aria-hidden="true" strokeWidth={1.2} />
              <div><h4>{t(h)}</h4><p>{t(p)}</p></div>
            </div>
            <img src={IMAGES[img].src} alt={IMAGES[img].subject} loading="lazy" />
          </li>
        ))}
      </ol>
      </div>
    </div>
  );
}
