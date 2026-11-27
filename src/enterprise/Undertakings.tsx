import type React from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Head } from "./Shell";
import { useLocale, type Text } from "./locale";
import { IMAGES, type SiteImage } from "./assets";
import type { Intent } from "./routes";
import "./undertakings.css";

/** A photographic region. Until its source photograph is supplied, the slot names the subject it awaits. */
function Frame({ img, awaiting, className, ar }: { img?: SiteImage; awaiting: string; className: string; ar?: number }) {
  return (
    <figure className={`u-frame ${className}`} style={ar ? ({ "--ar": ar } as React.CSSProperties) : undefined}>
      {img ? (
        <img src={img.src} alt={img.subject} style={{ objectPosition: img.focus }} loading="lazy" />
      ) : (
        <div className="u-slot" role="img" aria-label={awaiting}>
          <span>{awaiting}</span>
        </div>
      )}
    </figure>
  );
}

function Cta({ intent, label }: { intent: Intent; label: Text }) {
  const { t } = useLocale();
  return (
    <Link className="u-cta" to={`/contact?intent=${intent}`}>
      {t(label)} <ArrowRight aria-hidden="true" />
    </Link>
  );
}

const C = {
  kicker: { en: "Our undertakings", ur: "ہمارے منصوبے" },
  title: { en: "Commercial possibilities", ur: "تجارتی امکانات" },
  titleEm: { en: "in practice.", ur: "عمل میں۔" },
  dek: {
    en: "Selected undertakings that show how market needs, industrial capability and commercial expertise can come together across industries.",
    ur: "منتخب منصوبے جو دکھاتے ہیں کہ منڈی کی ضرورت، صنعتی صلاحیت اور تجارتی مہارت مختلف صنعتوں میں کیسے یکجا ہو سکتی ہیں۔",
  },
  m: {
    k: { en: "Featured undertaking", ur: "نمایاں منصوبہ" },
    h: { en: "What else could", ur: "ایک کارخانہ" },
    em: { en: "a factory make?", ur: "اور کیا بنا سکتا ہے؟" },
    p: {
      en: "A proposed pre-feasibility mandate. It starts from existing capability and asks which new product lines are worth making: market demand, investment and the commercial case come first.",
      ur: "ایک مجوزہ ابتدائی فزیبلٹی۔ موجودہ صلاحیت سے آغاز کر کے یہ دیکھا جاتا ہے کہ کون سی نئی مصنوعات بنانے کے لائق ہیں۔",
    },
    cta: { en: "Discuss a capability assessment", ur: "صلاحیت کے جائزے پر بات کریں" },
  },
  s: {
    k: { en: "Commercial development", ur: "تجارتی ترقی" },
    h: { en: "Beyond the", ur: "ملاقات سے" },
    em: { en: "appointment.", ur: "آگے۔" },
    p: {
      en: "The salon relationship. Customer acquisition, the website and business analysis were done. Booking systems, operating economics, professional instruments and proprietary products are the next questions.",
      ur: "سیلون کا تعلق۔ گاہک حاصل کرنا، ویب سائٹ اور کاروباری تجزیہ ہو چکا۔ بکنگ نظام، آپریٹنگ معاشیات، پیشہ ورانہ اوزار اور اپنی مصنوعات اگلے سوال ہیں۔",
    },
    cta: { en: "Discuss your salon business", ur: "اپنے سیلون کے کاروبار پر بات کریں" },
  },
  p: {
    k: { en: "Commercial origination", ur: "تجارتی آغاز" },
    h: { en: "When the buyer", ur: "جب خریدار" },
    em: { en: "comes first.", ur: "پہلے آئے۔" },
    p: {
      en: "The New Jersey electronic bill-management procurement: an existing public requirement around which productive capability could be assembled. Its requirement analysis identified 23 bill-audit checks.",
      ur: "نیو جرسی کی الیکٹرانک بل مینجمنٹ خریداری: ایک موجودہ سرکاری ضرورت جس کے گرد پیداواری صلاحیت جمع کی جا سکتی تھی۔ ضرورت کے تجزیے میں بل آڈٹ کی 23 جانچیں سامنے آئیں۔",
    },
    cta: { en: "Find new commercial opportunities", ur: "نئے تجارتی مواقع تلاش کریں" },
    steps: [
      { en: "Requirements & compliance", ur: "ضروریات اور تعمیل" },
      { en: "Capability assembly", ur: "صلاحیت کی تشکیل" },
      { en: "Costing & competitiveness", ur: "لاگت اور مسابقت" },
      { en: "Path to a bid", ur: "بولی تک راستہ" },
    ],
  },
  ph: {
    k: { en: "Operating development", ur: "عملی ترقی" },
    h: { en: "An industry", ur: "اسٹوڈیو سے" },
    em: { en: "beyond its studios.", ur: "آگے ایک صنعت۔" },
    p: {
      en: "Photography, independent professionals, shared resources, post-production and managed commissions.",
      ur: "فوٹوگرافی، آزاد پیشہ ور، مشترکہ وسائل، پوسٹ پروڈکشن اور منظم کمیشن۔",
    },
    cta: { en: "Commission your production", ur: "اپنی پروڈکشن کا کمیشن دیں" },
  },
} satisfies Record<string, unknown>;

export default function Undertakings() {
  const { t } = useLocale();
  return (
    <div className="und">
      <Head title="Undertakings — Dignitas" description="Selected commercial undertakings across manufacturing, salons, public procurement and photography." />

      <header className="u-mast">
        <Frame className="u-mast-img" img={IMAGES.u_mastheadDressForm} ar={3.048} awaiting="" />
        <div className="u-mast-text">
          <p className="u-kicker">{t(C.kicker)}</p>
          <h1>{t(C.title)}<br /><em>{t(C.titleEm)}</em></h1>
          <p className="u-dek">{t(C.dek)}</p>
        </div>
      </header>

      <section className="u-spread u-mfg" aria-labelledby="u-mfg">
        <div className="u-text">
          <p className="u-kicker">{t(C.m.k)}</p>
          <h2 id="u-mfg">{t(C.m.h)}<br /><em>{t(C.m.em)}</em></h2>
          <p>{t(C.m.p)}</p>
          <Cta intent="capability" label={C.m.cta} />
        </div>
        <Frame className="u-a" img={IMAGES.u_manufacturingSewing} ar={1.960} awaiting="" />
        <Frame className="u-b" img={IMAGES.u_manufacturingJacketDrawing} ar={0.746} awaiting="" />
        <Frame className="u-c" img={IMAGES.u_manufacturingFinishedBlazer} ar={0.750} awaiting="" />
      </section>

      <section className="u-spread u-salon" aria-labelledby="u-salon">
        <Frame className="u-a" img={IMAGES.u_salonHairstyling} ar={3.068} awaiting="" />
        <div className="u-text">
          <p className="u-kicker">{t(C.s.k)}</p>
          <h2 id="u-salon">{t(C.s.h)}<br /><em>{t(C.s.em)}</em></h2>
          <p>{t(C.s.p)}</p>
          <Cta intent="requirement" label={C.s.cta} />
        </div>
        <Frame className="u-b" img={IMAGES.u_salonCosmetics} ar={0.746} awaiting="" />
        <Frame className="u-c" img={IMAGES.u_salonShears} ar={0.746} awaiting="" />
        <Frame className="u-d" img={IMAGES.u_salonSchedulingTablet} ar={0.750} awaiting="" />
      </section>

      <section className="u-spread u-proc" aria-labelledby="u-proc">
        <div className="u-text">
          <p className="u-kicker">{t(C.p.k)}</p>
          <h2 id="u-proc">{t(C.p.h)}<br /><em>{t(C.p.em)}</em></h2>
          <p>{t(C.p.p)}</p>
          <Cta intent="opportunity" label={C.p.cta} />
        </div>
        <Frame className="u-a" img={IMAGES.u_procurementStateHouse} ar={2.941} awaiting="" />
        <Frame className="u-b" img={IMAGES.u_procurementWorkingDocument} ar={0.742} awaiting="" />
        <ol className="u-steps">
          {C.p.steps.map((s, i) => (
            <li key={s.en}><span>{String(i + 1).padStart(2, "0")}</span>{t(s)}</li>
          ))}
        </ol>
      </section>

      <section className="u-spread u-photo" aria-labelledby="u-photo">
        <div className="u-text">
          <p className="u-kicker">{t(C.ph.k)}</p>
          <h2 id="u-photo">{t(C.ph.h)}<br /><em>{t(C.ph.em)}</em></h2>
          <p>{t(C.ph.p)}</p>
          <Cta intent="requirement" label={C.ph.cta} />
        </div>
        <Frame className="u-a" img={IMAGES.u_photographyBridalPortrait} ar={1.284} awaiting="" />
        <Frame className="u-b" img={IMAGES.u_photographyCinemaCamera} ar={1.282} awaiting="" />
        <Frame className="u-c" img={IMAGES.u_photographyDrone} ar={1.198} awaiting="" />
        <Frame className="u-d" img={IMAGES.u_photographyLighting} ar={1.219} awaiting="" />
        <Frame className="u-e" img={IMAGES.u_photographyEditingWorkstation} ar={1.198} awaiting="" />
      </section>
    </div>
  );
}
