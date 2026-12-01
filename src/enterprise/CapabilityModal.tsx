import type React from "react";
import { TalkLink } from "./Direct";
import { useLayoutEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Check, ClipboardList, Cog, Layers, Users, BadgeCheck, X } from "lucide-react";
import { useLocale, type Text } from "./locale";
import { IMAGES } from "./assets";
import { aspect, pos } from "./modalLayers";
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
  const lines = T.title[locale === "ur" ? "ur" : "en"];
  const ev = T.evidence[locale === "ur" ? "ur" : "en"];
  return (
    <div ref={box} className="cap sm st cs" role="dialog" aria-modal="true" aria-labelledby="cs-title" onKeyDown={onKey}>
      <div className="sm-stage" style={aspect("cap")}>
        <img className="sm-img st-hero" style={pos("cap", "capHero")} src={IMAGES.capHero.src} alt={IMAGES.capHero.subject} />
        <img className="sm-img st-thumb fs-dk" style={pos("cap", "capNeedle")} src={IMAGES.capNeedle.src} alt={IMAGES.capNeedle.subject} />
        <img className="sm-img st-thumb fs-dk" style={pos("cap", "capCutting")} src={IMAGES.capCutting.src} alt={IMAGES.capCutting.subject} />
        <img className="sm-img st-thumb fs-dk" style={pos("cap", "capFolded")} src={IMAGES.capFolded.src} alt={IMAGES.capFolded.subject} />
        <img className="sm-img st-thumb fs-dk" style={pos("cap", "capSeam")} src={IMAGES.capSeam.src} alt={IMAGES.capSeam.subject} />
        <img className="sm-img st-thumb fs-dk" style={pos("cap", "capSwatches")} src={IMAGES.capSwatches.src} alt={IMAGES.capSwatches.subject} />
        <div className="st-band" aria-hidden="true" />
        <div className="sm-top">
          <p className="sm-crumb"><span className="sm-brand">Dignitas</span><span>{t(T.crumbA)} / {t(T.crumbB)}</span></p>
          <button ref={closeBtn} type="button" className="sm-close" onClick={onClose} aria-label={t(T.close)}><X aria-hidden="true" /></button>
        </div>
        <div className="sm-intro st-intro">
          <p className="st-kicker">{t(T.kicker)}</p>
          <h2 id="cs-title">{lines.map((l) => <span key={l}>{l}</span>)}</h2>
          <p className="st-dek">{t(T.dek)}</p>
          <p className="st-body">{t(T.body)}</p>
        </div>
        <ol className="cs-pillars">
          {PILLARS.map(({ icon: Icon, h, p, img }) => (
            <li key={h.en}>
              <div className="cs-ph"><Icon aria-hidden="true" strokeWidth={1.1} /><h3>{t(h)}</h3></div>
              <p>{t(p)}</p>
              <img className="fs-mb" src={IMAGES[img].src} alt={IMAGES[img].subject} loading="lazy" />
            </li>
          ))}
        </ol>
        <aside className="cs-evidence" aria-labelledby="cs-ev">
          <h3 id="cs-ev">{ev.map((l) => <span key={l}>{l}</span>)}</h3>
          <ul>{CHECKS.map((c) => <li key={c.en}><Check aria-hidden="true" /><span>{t(c)}</span></li>)}</ul>
          <TalkLink className="sm-action" intent="capability" topic={{ en: "assessing what a factory can make", ur: "کارخانے کی پیداواری صلاحیت کے جائزے" }}>{t(T.action)} <ArrowRight aria-hidden="true" className="flip-rtl" /></TalkLink>
        </aside>
      </div>
    </div>
  );
}
