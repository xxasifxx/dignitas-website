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
  kicker: { en: "The salon undertaking", ur: "سیلون منصوبہ" },
  title: { en: ["Professional", "Instruments"], ur: ["پیشہ ورانہ", "آلات"] },
  dek: { en: "Design, develop and manufacture cosmetology instruments that meet the real needs of professionals.", ur: "ایسے کاسمیٹولوجی آلات کا ڈیزائن، تیاری اور پیداوار جو پیشہ ور افراد کی اصل ضرورت پوری کریں۔" },
  body: {
    en: "A natural extension of the salon relationship: practitioner insight, product design and Sialkot's established instrument-making industry, combined to develop a distinct line of professional tools.",
    ur: "سیلون کے تعلق کی فطری توسیع: ماہرین کی بصیرت، مصنوعات کا ڈیزائن اور سیالکوٹ کی قائم شدہ آلات سازی کی صنعت، مل کر پیشہ ورانہ اوزاروں کی ایک الگ لائن تیار کرنے کے لیے۔",
  },
  cardH: { en: "From the Salon Floor to the Global Market.", ur: "سیلون سے عالمی منڈی تک۔" },
  cardP: {
    en: "A salon-led instrument line with practitioner credibility, commercial potential and a foundation for an international brand.",
    ur: "سیلون کی قیادت میں آلات کی ایک لائن، جس میں ماہرین کا اعتبار، تجارتی امکان اور بین الاقوامی برانڈ کی بنیاد ہو۔",
  },
  close: { en: "Close", ur: "بند کریں" },
  action: { en: "Discuss an instrument line", ur: "آلات کی لائن پر بات کریں" },
};

const STEPS: { k: Text; h: Text; p: Text; img: keyof typeof IMAGES }[] = [
  { k: { en: "The need", ur: "ضرورت" }, h: { en: "From practice to product.", ur: "عمل سے مصنوع تک۔" }, p: { en: "Understanding how professionals actually work: control, balance, endurance and precision.", ur: "یہ سمجھنا کہ پیشہ ور اصل میں کیسے کام کرتے ہیں: قابو، توازن، برداشت اور درستی۔" }, img: "insStylist" },
  { k: { en: "Develop", ur: "تیاری" }, h: { en: "Engineered for stylists.", ur: "اسٹائلسٹ کے لیے تیار کردہ۔" }, p: { en: "Ergonomics, blade geometry, material selection and finishing, refined through professional feedback.", ur: "ساخت، بلیڈ کی جیومیٹری، مواد کا انتخاب اور فنشنگ، پیشہ ورانہ رائے سے بہتر کی گئی۔" }, img: "insBlade" },
  { k: { en: "Manufacture", ur: "پیداوار" }, h: { en: "Made in Sialkot.", ur: "سیالکوٹ میں تیار۔" }, p: { en: "Drawing on the region's instrument-making expertise, quality standards and export experience.", ur: "علاقے کی آلات سازی کی مہارت، معیار اور برآمدی تجربے سے استفادہ۔" }, img: "insGrind" },
];

export default function InstrumentsModal({ onClose }: { onClose: () => void }) {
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
  const I = (k: keyof typeof IMAGES, c: string) => <img className={`sm-img ${c}`} style={pos("ins", k)} src={IMAGES[k].src} alt={IMAGES[k].subject} />;
  return (
    <div ref={box} className="cap sm im" role="dialog" aria-modal="true" aria-labelledby="im-title" onKeyDown={onKey}>
      <div className="sm-stage im-stage" style={aspect("ins")}>
        {I("insHero", "im-hero")}
        {I("insMaker", "im-maker")}
        {I("insSet", "im-set")}
        {I("insDrawing", "im-drawing")}
        <img className="sm-img fs-dk" style={pos("ins", "insStylist")} src={IMAGES.insStylist.src} alt="" aria-hidden="true" />
        <img className="sm-img fs-dk" style={pos("ins", "insBlade")} src={IMAGES.insBlade.src} alt="" aria-hidden="true" />
        <img className="sm-img fs-dk" style={pos("ins", "insGrind")} src={IMAGES.insGrind.src} alt="" aria-hidden="true" />
        <div className="sm-top">
          <p className="sm-crumb"><span className="sm-brand">Dignitas</span><span>{t(T.crumb)}</span></p>
          <button ref={closeBtn} type="button" className="sm-close" onClick={onClose} aria-label={t(T.close)}><X aria-hidden="true" /></button>
        </div>
        <div className="sm-intro im-intro">
          <h3 className="sm-k im-k">{t(T.kicker)}</h3>
          <h2 id="im-title">{lines.map((l) => <span key={l}>{l}</span>)}</h2>
          <p className="im-dek">{t(T.dek)}</p>
          <p className="im-body">{t(T.body)}</p>
        </div>
        <ol className="im-steps">
          {STEPS.map((s) => (
            <li key={s.k.en}>
              <h3 className="sm-k">{t(s.k)}</h3>
              <h4>{t(s.h)}</h4>
              <p>{t(s.p)}</p>
              <img src={IMAGES[s.img].src} alt={IMAGES[s.img].subject} className="fs-mb" loading="lazy" />
            </li>
          ))}
        </ol>
        <aside className="im-card">
          <p className="im-card-h">{t(T.cardH)}</p>
          <p className="im-card-p">{t(T.cardP)}</p>
          <TalkLink className="sm-action" intent="requirement" topic={{ en: "professional instruments", ur: "پیشہ ورانہ اوزاروں" }}>{t(T.action)} <ArrowRight aria-hidden="true" className="flip-rtl" /></TalkLink>
        </aside>
      </div>
    </div>
  );
}
