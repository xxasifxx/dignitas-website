import type React from "react";
import { TalkLink } from "./Direct";
import { useLayoutEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, BarChart3, CalendarDays, Gem, Scissors, ShoppingBag, TrendingUp, User, Users, X } from "lucide-react";
import { useLocale, type Text } from "./locale";
import { IMAGES } from "./assets";
import { aspect, pos } from "./modalLayers";
import "./capability.css";

const T = {
  crumb: { en: "Undertaking", ur: "منصوبہ" },
  crumbSub: { en: "Salon operations & commercial development", ur: "سیلون آپریشنز اور تجارتی ترقی" },
  title: { en: ["Beyond the", "Appointment."], ur: ["اپوائنٹمنٹ سے", "آگے۔"] },
  dek: {
    en: "A salon is more than a service space. It is a recurring relationship, an operational system and a platform for products, people and long-term value.",
    ur: "سیلون صرف خدمت کی جگہ نہیں۔ یہ ایک مسلسل تعلق، ایک عملی نظام اور مصنوعات، لوگوں اور طویل مدتی قدر کا پلیٹ فارم ہے۔",
  },
  tabs: { en: "Operations / People / Clients / Economics", ur: "آپریشنز / لوگ / گاہک / معاشیات" },
  sysH: { en: "The Operating System", ur: "عملی نظام" },
  sysP: {
    en: "A coordinated system that turns appointments into predictable revenue, higher client value and a foundation for product and service growth.",
    ur: "ایک مربوط نظام جو اپوائنٹمنٹس کو قابلِ پیش گوئی آمدن، گاہک کی بڑھتی قدر اور مصنوعات و خدمات کی ترقی کی بنیاد میں بدلتا ہے۔",
  },
  howH: { en: "How it works", ur: "یہ کیسے کام کرتا ہے" },
  peopleH: { en: "People & Capacity", ur: "لوگ اور گنجائش" },
  econH: { en: "Operational Economics", ur: "عملی معاشیات" },
  journeyH: { en: "The Client Journey", ur: "گاہک کا سفر" },
  close: { en: "Close", ur: "بند کریں" },
  action: { en: "Discuss a salon undertaking", ur: "سیلون منصوبے پر بات کریں" },
};

const NAV: { icon: typeof CalendarDays; l: Text }[] = [
  { icon: CalendarDays, l: { en: "Appointments & client flow", ur: "اپوائنٹمنٹس اور گاہکوں کی آمد" } },
  { icon: Users, l: { en: "Staffing & capacity", ur: "عملہ اور گنجائش" } },
  { icon: Gem, l: { en: "Products & retail", ur: "مصنوعات اور فروخت" } },
  { icon: BarChart3, l: { en: "Operational economics", ur: "عملی معاشیات" } },
  { icon: TrendingUp, l: { en: "Growth & expansion", ur: "ترقی اور توسیع" } },
];
const HOW: { icon: typeof CalendarDays; h: Text; p: Text }[] = [
  { icon: CalendarDays, h: { en: "Book", ur: "بکنگ" }, p: { en: "Online, phone or in-salon", ur: "آن لائن، فون یا سیلون میں" } },
  { icon: User, h: { en: "Plan", ur: "منصوبہ" }, p: { en: "Service, time and stylist", ur: "خدمت، وقت اور اسٹائلسٹ" } },
  { icon: Scissors, h: { en: "Deliver", ur: "فراہمی" }, p: { en: "Service with quality control", ur: "معیار کی نگرانی کے ساتھ خدمت" } },
  { icon: ShoppingBag, h: { en: "Extend", ur: "توسیع" }, p: { en: "Retail, membership and rebooking", ur: "فروخت، رکنیت اور دوبارہ بکنگ" } },
];
const PEOPLE: Text[] = [
  { en: "Senior stylists", ur: "سینئر اسٹائلسٹ" }, { en: "Stylists and colourists", ur: "اسٹائلسٹ اور کلرسٹ" },
  { en: "Skin and treatment", ur: "جلد اور علاج" }, { en: "Assistants and preparation", ur: "معاونین اور تیاری" },
];
const PEOPLE_NOTE: Text = { en: "Team size and daily capacity depend on hours and service mix.", ur: "عملے کی تعداد اور روزانہ گنجائش اوقات اور خدمات کے امتزاج پر منحصر ہے۔" };
const ECON: { h: Text; p: Text }[] = [
  { h: { en: "Average ticket", ur: "اوسط بل" }, p: { en: "Value of each visit", ur: "ہر آمد کی قدر" } },
  { h: { en: "Gross margin", ur: "مجموعی منافع" }, p: { en: "Services and retail", ur: "خدمات اور فروخت" } },
  { h: { en: "Net return", ur: "خالص منافع" }, p: { en: "Once operations stabilise", ur: "کام مستحکم ہونے کے بعد" } },
];
const JOURNEY: { h: Text; p: Text }[] = [
  { h: { en: "Discover", ur: "دریافت" }, p: { en: "Social, referral or campaign", ur: "سوشل میڈیا، حوالہ یا مہم" } },
  { h: { en: "Book", ur: "بکنگ" }, p: { en: "Choose service and stylist", ur: "خدمت اور اسٹائلسٹ کا انتخاب" } },
  { h: { en: "Experience", ur: "تجربہ" }, p: { en: "In-salon care and consultation", ur: "سیلون میں دیکھ بھال اور مشورہ" } },
  { h: { en: "Take home", ur: "گھر کے لیے" }, p: { en: "Retail and personal care", ur: "مصنوعات اور ذاتی نگہداشت" } },
  { h: { en: "Return", ur: "واپسی" }, p: { en: "Rebook, membership and special occasions", ur: "دوبارہ بکنگ، رکنیت اور خاص مواقع" } },
];

export default function OperationsModal({ onClose }: { onClose: () => void }) {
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
  const I = (k: keyof typeof IMAGES, c: string) => <img className={`sm-img ${c}`} style={pos("ops", k)} src={IMAGES[k].src} alt={IMAGES[k].subject} />;
  return (
    <div ref={box} className="cap sm om" role="dialog" aria-modal="true" aria-labelledby="om-title" onKeyDown={onKey}>
      <div className="sm-stage om-stage" style={aspect("ops")}>
        {I("opsMirror", "om-mirror")}
        {I("opsDesk", "om-desk")}
        {I("opsTablet", "om-tablet")}
        {I("opsSeal", "om-seal")}
        <div className="sm-top">
          <p className="sm-crumb"><span className="sm-brand">Dignitas</span><span>{t(T.crumbSub)}</span></p>
          <button ref={closeBtn} type="button" className="sm-close" onClick={onClose} aria-label={t(T.close)}><X aria-hidden="true" /></button>
        </div>
        <div className="sm-intro om-intro">
          <h2 id="om-title">{lines.map((l) => <span key={l}>{l}</span>)}</h2>
          <p className="om-dek">{t(T.dek)}</p>
            <TalkLink className="sm-action" intent="requirement" topic={{ en: "salon operations and systems", ur: "سیلون کے انتظام اور نظام" }}>{t(T.action)} <ArrowRight aria-hidden="true" className="flip-rtl" /></TalkLink>
        </div>
        <ul className="om-nav">
          {NAV.map(({ icon: Icon, l }) => <li key={l.en}><Icon aria-hidden="true" />{t(l)}</li>)}
        </ul>
        <section className="om-sys">
          <p className="sm-k">{t(T.tabs)}</p>
          <h3 className="om-h">{t(T.sysH)}</h3>
          <p className="om-p">{t(T.sysP)}</p>
          <h4 className="om-h4">{t(T.howH)}</h4>
          <ol className="om-how">
            {HOW.map(({ icon: Icon, h, p }) => <li key={h.en}><span className="om-ring"><Icon aria-hidden="true" /></span><b>{t(h)}</b><span>{t(p)}</span></li>)}
          </ol>
        </section>
        <section className="om-people">
          <h4 className="om-h4">{t(T.peopleH)}</h4>
          <ul>{PEOPLE.map((r) => <li key={r.en}>{t(r)}</li>)}</ul>
          <p className="om-note">{t(PEOPLE_NOTE)}</p>
        </section>
        <section className="om-econ">
          <h4 className="om-h4">{t(T.econH)}</h4>
          <ul>{ECON.map((e) => <li key={e.h.en}><b>{t(e.h)}</b><span>{t(e.p)}</span></li>)}</ul>
        </section>
        <section className="om-journey">
          <h4 className="om-h4">{t(T.journeyH)}</h4>
          <ol>{JOURNEY.map((j) => <li key={j.h.en}><b>{t(j.h)}</b><span>{t(j.p)}</span></li>)}</ol>
        </section>
      </div>
    </div>
  );
}
