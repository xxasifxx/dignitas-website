import type React from "react";
import { TalkLink } from "./Direct";
import { useLayoutEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Boxes, RefreshCw, ShieldCheck, Truck, Users, Wallet, X } from "lucide-react";
import { useLocale, type Text } from "./locale";
import { IMAGES } from "./assets";
import { aspect, pos } from "./modalLayers";
import "./capability.css";

const T = {
  crumbA: { en: "Featured Undertaking", ur: "نمایاں منصوبہ" },
  crumbB: { en: "Manufacturing", ur: "مینوفیکچرنگ" },
  kicker: { en: "Featured undertaking", ur: "نمایاں منصوبہ" },
  title: { en: ["The Same Product.", "A Different Business."], ur: ["ایک ہی مصنوع۔", "ایک مختلف کاروبار۔"] },
  dek: { en: "How a single garment creates different commercial responsibilities, risks and returns.", ur: "ایک ہی لباس مختلف تجارتی ذمہ داریاں، خطرات اور منافع کیسے پیدا کرتا ہے۔" },
  body: {
    en: "The factory may already be able to make this jacket. The real decision is not whether it can be produced, but which commercial model makes sense for this opportunity, given the required investment, operational discipline and return.",
    ur: "کارخانہ شاید یہ جیکٹ پہلے ہی بنا سکتا ہے۔ اصل فیصلہ یہ نہیں کہ یہ بن سکتی ہے یا نہیں، بلکہ یہ کہ درکار سرمایہ، عملی نظم اور منافع کو دیکھتے ہوئے کون سا تجارتی ماڈل اس موقع کے لیے معقول ہے۔",
  },
  quote: {
    en: "The product may be the same, but the business is not. The undertaking is to choose the model that fits the capability, the market and the desired return.",
    ur: "مصنوع ایک ہو سکتی ہے، مگر کاروبار ایک نہیں۔ منصوبہ یہ ہے کہ وہ ماڈل چنا جائے جو صلاحیت، منڈی اور مطلوبہ منافع سے مطابقت رکھے۔",
  },
  close: { en: "Close", ur: "بند کریں" },
  action: { en: "Compare models for your product", ur: "اپنی مصنوع کے لیے ماڈلز کا موازنہ کریں" },
  table: { en: "Responsibilities under each commercial model", ur: "ہر تجارتی ماڈل کے تحت ذمہ داریاں" },
};

const MODELS: { img: keyof typeof IMAGES; h: Text; p: Text }[] = [
  { img: "bizContract", h: { en: "Contract manufacturing", ur: "کنٹریکٹ مینوفیکچرنگ" }, p: { en: "Produce to specification for an identified buyer.", ur: "معلوم خریدار کے لیے تفصیلات کے مطابق تیاری۔" } },
  { img: "bizWholesale", h: { en: "Wholesale showroom", ur: "ہول سیل شوروم" }, p: { en: "Supply finished goods to multiple business buyers.", ur: "متعدد کاروباری خریداروں کو تیار مال کی فراہمی۔" } },
  { img: "bizRetail", h: { en: "Specialist retail", ur: "خصوصی ریٹیل" }, p: { en: "Sell through selected retail partners or own outlet.", ur: "منتخب ریٹیل شراکت داروں یا اپنی دکان کے ذریعے فروخت۔" } },
  { img: "bizBrand", h: { en: "Branded consumer", ur: "برانڈڈ صارف" }, p: { en: "Build and sell a proprietary brand to end customers.", ur: "اپنا برانڈ بنا کر براہِ راست صارفین کو فروخت۔" } },
];

const ROWS: { icon: typeof Boxes; h: Text; c: [Text, Text, Text, Text] }[] = [
  { icon: Boxes, h: { en: "Inventory", ur: "انوینٹری" }, c: [
    { en: "Typically buyer-managed", ur: "عموماً خریدار کے ذمے" },
    { en: "Moderate, at distributor or buyer", ur: "درمیانی، تقسیم کار یا خریدار کے پاس" },
    { en: "Higher, styled and size-ranged", ur: "زیادہ، انداز اور سائز کی حد کے ساتھ" },
    { en: "Highest, with full assortment control", ur: "سب سے زیادہ، مکمل انتخاب پر اختیار کے ساتھ" }] },
  { icon: Users, h: { en: "Customer acquisition", ur: "گاہک کا حصول" }, c: [
    { en: "Buyer's responsibility", ur: "خریدار کی ذمہ داری" },
    { en: "B2B sales to retailers and distributors", ur: "ریٹیلرز اور تقسیم کاروں کو کاروباری فروخت" },
    { en: "Retail marketing and local demand", ur: "ریٹیل مارکیٹنگ اور مقامی طلب" },
    { en: "Direct-to-consumer marketing and brand building", ur: "براہِ راست صارف مارکیٹنگ اور برانڈ سازی" }] },
  { icon: Truck, h: { en: "Distribution", ur: "تقسیم" }, c: [
    { en: "To buyer's location as agreed", ur: "طے شدہ طور پر خریدار کے مقام تک" },
    { en: "Multi-buyer, regional or export", ur: "متعدد خریدار، علاقائی یا برآمد" },
    { en: "To owned or partner retail outlets", ur: "اپنی یا شراکتی دکانوں تک" },
    { en: "Omnichannel (online, retail, export)", ur: "ہمہ جہتی (آن لائن، ریٹیل، برآمد)" }] },
  { icon: RefreshCw, h: { en: "Returns", ur: "واپسی" }, c: [
    { en: "As per contract terms", ur: "معاہدے کی شرائط کے مطابق" },
    { en: "Limited, typically on agreed terms", ur: "محدود، عموماً طے شدہ شرائط پر" },
    { en: "Customer returns and exchanges", ur: "گاہک کی واپسی اور تبادلہ" },
    { en: "Full customer returns and service", ur: "مکمل واپسی اور گاہک خدمت" }] },
  { icon: Wallet, h: { en: "Working capital", ur: "ورکنگ کیپیٹل" }, c: [
    { en: "Lowest, short production cycle", ur: "سب سے کم، مختصر پیداواری دور" },
    { en: "Moderate, tied to production and delivery", ur: "درمیانی، پیداوار اور ترسیل سے منسلک" },
    { en: "Higher, due to inventory and operations", ur: "زیادہ، انوینٹری اور آپریشنز کی وجہ سے" },
    { en: "Highest, across inventory, marketing and operations", ur: "سب سے زیادہ، انوینٹری، مارکیٹنگ اور آپریشنز میں" }] },
  { icon: ShieldCheck, h: { en: "Customer ownership", ur: "گاہک کی ملکیت" }, c: [
    { en: "Buyer owns the customer", ur: "گاہک خریدار کا ہے" },
    { en: "Distributor or retailer owns the customer", ur: "گاہک تقسیم کار یا ریٹیلر کا ہے" },
    { en: "Shared, with limited end-customer data", ur: "مشترکہ، آخری گاہک کے محدود ڈیٹا کے ساتھ" },
    { en: "Owned by the brand, with full customer data and lifetime value", ur: "برانڈ کی ملکیت، مکمل ڈیٹا اور طویل مدتی قدر کے ساتھ" }] },
];

export default function ModelsModal({ onClose }: { onClose: () => void }) {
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
  return (
    <div ref={box} className="cap sm st bs" role="dialog" aria-modal="true" aria-labelledby="bs-title" onKeyDown={onKey}>
      <div className="sm-stage" style={aspect("models")}>
        <img className="sm-img bs-hero" style={pos("models", "bizHero")} src={IMAGES.bizHero.src} alt={IMAGES.bizHero.subject} />
        <img className="sm-img bs-strip fs-dk" style={pos("models", "bizContract")} src={IMAGES.bizContract.src} alt={IMAGES.bizContract.subject} />
        <img className="sm-img bs-strip fs-dk" style={pos("models", "bizWholesale")} src={IMAGES.bizWholesale.src} alt={IMAGES.bizWholesale.subject} />
        <img className="sm-img bs-strip fs-dk" style={pos("models", "bizRetail")} src={IMAGES.bizRetail.src} alt={IMAGES.bizRetail.subject} />
        <img className="sm-img bs-strip fs-dk" style={pos("models", "bizBrand")} src={IMAGES.bizBrand.src} alt={IMAGES.bizBrand.subject} />
        <div className="sm-top">
          <p className="sm-crumb"><span className="sm-brand">Dignitas</span><span>{t(T.crumbA)} / {t(T.crumbB)}</span></p>
          <button ref={closeBtn} type="button" className="sm-close" onClick={onClose} aria-label={t(T.close)}><X aria-hidden="true" /></button>
        </div>
        <div className="sm-intro st-intro">
          <p className="st-kicker">{t(T.kicker)}</p>
          <h2 id="bs-title">{lines.map((l) => <span key={l}>{l}</span>)}</h2>
          <p className="st-dek">{t(T.dek)}</p>
          <p className="st-body">{t(T.body)}</p>
        </div>
        <ol className="bs-models">
          {MODELS.map((m) => (
            <li key={m.h.en}>
              <img className="fs-mb" src={IMAGES[m.img].src} alt={IMAGES[m.img].subject} loading="lazy" />
              <div><h3>{t(m.h)}</h3><p>{t(m.p)}</p></div>
            </li>
          ))}
        </ol>
        <div className="bs-table-wrap">
          <table className="bm-table bs-table">
            <caption className="sr-only">{t(T.table)}</caption>
            <thead className="sr-only"><tr><th scope="col">{t(T.table)}</th>{MODELS.map((m) => <th key={m.h.en} scope="col">{t(m.h)}</th>)}</tr></thead>
            <tbody>
              {ROWS.map(({ icon: Icon, h, c }) => (
                <tr key={h.en}>
                  <th scope="row"><Icon aria-hidden="true" strokeWidth={1.3} /><span>{t(h)}</span></th>
                  {c.map((x, i) => <td key={i} data-model={t(MODELS[i].h)}>{t(x)}</td>)}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <blockquote className="bs-quote"><p>{t(T.quote)}</p><TalkLink className="sm-action" intent="capability" topic={{ en: "commercial models for a product", ur: "کسی مصنوع کے تجارتی ماڈلز" }}>{t(T.action)} <ArrowRight aria-hidden="true" className="flip-rtl" /></TalkLink></blockquote>
      </div>
    </div>
  );
}
