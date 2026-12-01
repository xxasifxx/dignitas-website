import type React from "react";
import { TalkLink } from "./Direct";
import { useLayoutEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, BarChart3, Code2, Coins, Layers, Network, Settings, X } from "lucide-react";
import { useLocale, type Text } from "./locale";
import { IMAGES } from "./assets";
import { aspect, pos } from "./modalLayers";
import "./capability.css";

const T = {
  crumb: { en: "Commercial origination — Pre-feasibility", ur: "تجارتی آغاز — ابتدائی جائزہ" },
  title: { en: ["One contract.", "Three different", "businesses."], ur: ["ایک معاہدہ۔", "تین مختلف", "کاروبار۔"] },
  dek: {
    en: "The same buyer requirement can be pursued through very different commercial structures, each with distinct investment needs, operating economics and return potential.",
    ur: "خریدار کی ایک ہی ضرورت بہت مختلف تجارتی ڈھانچوں سے پوری کی جا سکتی ہے، ہر ایک کی سرمایہ کاری، عملی معاشیات اور منافع کا امکان الگ ہے۔",
  },
  econH: { en: "Economic Perspective", ur: "معاشی زاویہ" },
  econP: {
    en: "The same commercial opportunity can create very different economics depending on how the capability is obtained and delivered.",
    ur: "ایک ہی تجارتی موقع مختلف معاشیات پیدا کر سکتا ہے، اس پر منحصر کہ صلاحیت کیسے حاصل اور فراہم کی جاتی ہے۔",
  },
  note: { en: "Indicative relative comparison, to be tested in pre-feasibility.", ur: "اندازاً تقابل، جس کی جانچ ابتدائی جائزے میں ہو گی۔" },
  close: { en: "Close", ur: "بند کریں" },
  action: { en: "Request a pre-feasibility review", ur: "ابتدائی جائزے کی درخواست" },
};

const ROUTES: { icon: typeof Code2; h: Text; col: Text; p: Text; img: keyof typeof IMAGES }[] = [
  { icon: Code2, h: { en: "Bespoke Software Development", ur: "خصوصی سافٹ ویئر کی تیاری" }, col: { en: "Bespoke development", ur: "خصوصی تیاری" }, p: { en: "A dedicated build for the buyer's requirements.", ur: "خریدار کی ضروریات کے لیے الگ تیاری۔" }, img: "pfBespoke" },
  { icon: Layers, h: { en: "Established Enterprise Product", ur: "قائم شدہ ادارہ جاتی پروڈکٹ" }, col: { en: "Established product", ur: "قائم شدہ پروڈکٹ" }, p: { en: "A proven platform adapted to the buyer's needs.", ur: "آزمودہ پلیٹ فارم جو خریدار کی ضرورت کے مطابق ڈھالا جائے۔" }, img: "pfProduct" },
  { icon: Network, h: { en: "Commercial Partnership / Acquired Capability", ur: "تجارتی شراکت / حاصل کردہ صلاحیت" }, col: { en: "Partnership / acquisition", ur: "شراکت / حصول" }, p: { en: "Participation through an existing, qualified capability.", ur: "موجودہ اور اہل صلاحیت کے ذریعے شرکت۔" }, img: "pfPartner" },
];
const LEVEL: Text[] = [{ en: "Lower", ur: "کم" }, { en: "Moderate", ur: "درمیانہ" }, { en: "Higher", ur: "زیادہ" }];
const ROWS: { icon: typeof Coins; h: Text; v: number[] }[] = [
  { icon: Coins, h: { en: "Investment requirement", ur: "سرمایہ کاری کی ضرورت" }, v: [72, 32, 26] },
  { icon: Settings, h: { en: "Operating cost", ur: "عملی لاگت" }, v: [40, 42, 48] },
  { icon: BarChart3, h: { en: "Potential return", ur: "ممکنہ منافع" }, v: [50, 76, 92] },
];

export default function PrefeasibilityModal({ onClose }: { onClose: () => void }) {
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
  const level = (v: number) => t(LEVEL[v < 40 ? 0 : v < 65 ? 1 : 2]);
  const I = (k: keyof typeof IMAGES, c: string) => <img className={`sm-img ${c}`} style={pos("pf", k)} src={IMAGES[k].src} alt={IMAGES[k].subject} />;
  return (
    <div ref={box} className="cap sm og pf" role="dialog" aria-modal="true" aria-labelledby="pf-title" onKeyDown={onKey}>
      <div className="sm-stage og-stage pf-stage" style={aspect("pf")}>
        {I("pfHouse", "pf-house")}
        {I("pfDossier", "pf-dossier")}
        <img className="sm-img fs-dk" style={pos("pf", "pfBespoke")} src={IMAGES.pfBespoke.src} alt="" aria-hidden="true" />
        <img className="sm-img fs-dk" style={pos("pf", "pfProduct")} src={IMAGES.pfProduct.src} alt="" aria-hidden="true" />
        <img className="sm-img fs-dk" style={pos("pf", "pfPartner")} src={IMAGES.pfPartner.src} alt="" aria-hidden="true" />
        <div className="sm-top">
          <p className="sm-crumb"><span className="sm-brand">Dignitas</span><span>{t(T.crumb)}</span></p>
          <button ref={closeBtn} type="button" className="sm-close" onClick={onClose} aria-label={t(T.close)}><X aria-hidden="true" /></button>
        </div>
        <div className="sm-intro og-intro pf-intro">
          <h2 id="pf-title">{lines.map((l) => <span key={l}>{l}</span>)}</h2>
          <p className="og-dek">{t(T.dek)}</p>
        </div>
        <ul className="pf-routes">
          {ROUTES.map(({ icon: Icon, h, p, img }) => (
            <li key={h.en}>
              <img src={IMAGES[img].src} alt={IMAGES[img].subject} className="fs-mb" loading="lazy" />
              <div><Icon aria-hidden="true" /><h3>{t(h)}</h3><p>{t(p)}</p></div>
            </li>
          ))}
        </ul>
        <section className="pf-econ">
          <div className="pf-econ-intro">
            <h3>{t(T.econH)}</h3>
            <p>{t(T.econP)}</p>
            <TalkLink className="sm-action" intent="requirement" topic={{ en: "a pre-feasibility study", ur: "ابتدائی فزیبلٹی جائزے" }}>{t(T.action)} <ArrowRight aria-hidden="true" className="flip-rtl" /></TalkLink>
          </div>
          <table className="pf-table">
            <thead><tr><td /><>{ROUTES.map((r) => <th key={r.col.en} scope="col">{t(r.col)}</th>)}</></tr></thead>
            <tbody>
              {ROWS.map(({ icon: Icon, h, v }) => (
                <tr key={h.en}>
                  <th scope="row"><Icon aria-hidden="true" />{t(h)}</th>
                  {v.map((n, i) => (
                    <td key={i} data-model={t(ROUTES[i].col)}>
                      <span className="pf-bar" role="img" aria-label={level(n)}><span style={{ width: `${n}%` }} /></span>
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
            <caption>{t(T.note)}</caption>
          </table>
        </section>
      </div>
    </div>
  );
}
