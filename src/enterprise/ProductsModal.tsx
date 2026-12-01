import type React from "react";
import { TalkLink } from "./Direct";
import { useLayoutEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, X } from "lucide-react";
import { useLocale, type Text } from "./locale";
import { IMAGES } from "./assets";
import { aspect, pos } from "./modalLayers";
import "./capability.css";

const T = {
  crumb: { en: "Salon undertaking", ur: "سیلون منصوبہ" },
  title: { en: ["From the Salon", "to the Shelf."], ur: ["سیلون سے", "شیلف تک۔"] },
  body: {
    en: "A commercial pathway from professional service to proprietary products, developed, branded and distributed for enduring value.",
    ur: "پیشہ ورانہ خدمت سے اپنی مصنوعات تک ایک تجارتی راستہ، جنہیں دیرپا قدر کے لیے تیار، برانڈ اور تقسیم کیا جائے۔",
  },
  close: { en: "Close", ur: "بند کریں" },
  action: { en: "Discuss a product line", ur: "مصنوعات کی لائن پر بات کریں" },
};

const GROUPS: { cls: string; k: Text; items: Text[] }[] = [
  { cls: "pm-dev", k: { en: "Product development", ur: "مصنوعات کی تیاری" }, items: [
    { en: "Formulation", ur: "فارمولیشن" }, { en: "Design", ur: "ڈیزائن" }, { en: "Testing", ur: "جانچ" }, { en: "Compliance", ur: "ضوابط کی تعمیل" }, { en: "Scale-up", ur: "پیداوار میں توسیع" }] },
  { cls: "pm-brand", k: { en: "Branding & packaging", ur: "برانڈنگ اور پیکجنگ" }, items: [
    { en: "Brand identity", ur: "برانڈ کی شناخت" }, { en: "Packaging design", ur: "پیکجنگ ڈیزائن" }, { en: "Product range", ur: "مصنوعات کی رینج" }, { en: "Positioning", ur: "منڈی میں مقام" }] },
  { cls: "pm-dist", k: { en: "Distribution", ur: "تقسیم" }, items: [
    { en: "In-salon retail", ur: "سیلون میں فروخت" }, { en: "Professional supply", ur: "پیشہ ورانہ فراہمی" }, { en: "Boutique & e-commerce", ur: "بوتیک اور آن لائن فروخت" }, { en: "Export potential", ur: "برآمد کا امکان" }] },
];

export default function ProductsModal({ onClose }: { onClose: () => void }) {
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
  const I = (k: keyof typeof IMAGES, c: string) => <img className={`sm-img ${c}`} style={pos("prod", k)} src={IMAGES[k].src} alt={IMAGES[k].subject} />;
  return (
    <div ref={box} className="cap sm pm" role="dialog" aria-modal="true" aria-labelledby="pm-title" onKeyDown={onKey}>
      <div className="sm-stage pm-stage" style={aspect("prod")}>
        {I("proLine", "pm-line")}
        {I("proIngr", "pm-ingr")}
        {I("proNotes", "pm-notes")}
        {I("proPack", "pm-pack")}
        {I("proCream", "pm-cream")}
        {I("proShelf", "pm-shelf")}
        {I("proSwatch", "pm-swatch")}
        <div className="sm-top">
          <p className="sm-crumb"><span className="sm-brand">Dignitas</span><span>{t(T.crumb)}</span></p>
          <button ref={closeBtn} type="button" className="sm-close" onClick={onClose} aria-label={t(T.close)}><X aria-hidden="true" /></button>
        </div>
        <div className="sm-intro pm-intro">
          <h2 id="pm-title">{lines.map((l) => <span key={l}>{l}</span>)}</h2>
          <p className="pm-body">{t(T.body)}</p>
          <TalkLink className="sm-action" intent="requirement" topic={{ en: "developing salon products", ur: "سیلون مصنوعات کی تیاری" }}>{t(T.action)} <ArrowRight aria-hidden="true" className="flip-rtl" /></TalkLink>
        </div>
        {GROUPS.map((g) => (
          <div key={g.k.en} className={`pm-group ${g.cls}`}>
            <h3 className="sm-k">{t(g.k)}</h3>
            <ul>{g.items.map((i) => <li key={i.en}>{t(i)}</li>)}</ul>
          </div>
        ))}
      </div>
    </div>
  );
}
