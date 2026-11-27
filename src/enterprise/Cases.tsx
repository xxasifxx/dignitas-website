import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { IMAGES, ILLUSTRATION_NOTE, type SiteImage } from "./assets";
import { useLocale, type Text } from "./locale";

/* (a) Creative production — scope and acceptance on one contact sheet */
const CR = {
  h: { en: "Commission the outcome, not merely the crew.", ur: "صرف عملہ نہیں، نتیجے کا آرڈر دیں۔" },
  p: { en: "A brief names the frames that matter and how each is accepted. Hiring people for a day is a different purchase from agreeing a finished set of images.", ur: "بریف بتاتا ہے کہ کون سی تصاویر اہم ہیں اور ہر ایک کیسے قبول ہوگی۔ ایک دن کے لیے لوگ رکھنا، تیار تصاویر کے طے شدہ مجموعے پر اتفاق سے مختلف خریداری ہے۔" },
  sheet: { en: "Illustrative contact sheet · one generated image cropped six ways. Real work is shown only with permission.", ur: "مثالی کانٹیکٹ شیٹ · ایک ہی تیار کردہ تصویر کے چھ حصے۔ حقیقی کام صرف اجازت سے دکھایا جاتا ہے۔" },
  acc: { en: "Accepted against brief", ur: "بریف کے مطابق قبول" },
  retake: { en: "In scope · retake requested", ur: "دائرے میں · دوبارہ درکار" },
  out: { en: "Outside the brief", ur: "بریف سے باہر" },
  direct: { en: "Direct: you contract the photographer and accept the work yourself.", ur: "براہِ راست: آپ فوٹوگرافر سے معاہدہ کرتے ہیں اور کام خود قبول کرتے ہیں۔" },
  managed: { en: "Managed: Dignitas contracts for the agreed set and answers for acceptance. Neither arrangement guarantees a supplier's performance.", ur: "منظم: Dignitas طے شدہ مجموعے کا معاہدہ کرتا ہے اور قبولیت کا جواب دہ ہے۔ کوئی بھی انتظام کسی سپلائر کی کارکردگی کی ضمانت نہیں۔" },
};
const FRAMES: [string, keyof typeof CR][] = [
  ["50% 50%", "acc"], ["20% 40%", "acc"], ["80% 30%", "retake"], ["35% 75%", "acc"], ["65% 65%", "out"], ["50% 20%", "acc"],
];
export function CreativeCase() {
  const { t } = useLocale();
  const im = IMAGES.studio;
  return (
    <section className="case case-creative" aria-label={t(CR.h)}>
      <h4>{t(CR.h)}</h4>
      <p>{t(CR.p)}</p>
      <figure className="contact-sheet">
        <ol>
          {FRAMES.map(([pos, mark], i) => (
            <li key={i} className={`frame is-${mark}`}>
              <img src={im.src} alt="" style={{ objectPosition: pos }} loading="lazy" />
              <span className="frame-no" dir="ltr">{String(i + 1).padStart(2, "0")}A</span>
              <span className="frame-mark">{t(CR[mark])}</span>
            </li>
          ))}
        </ol>
        <figcaption>{t(CR.sheet)}</figcaption>
      </figure>
      <dl className="case-modes">
        <div><dt>1</dt><dd>{t(CR.direct)}</dd></div>
        <div><dt>2</dt><dd>{t(CR.managed)}</dd></div>
      </dl>
    </section>
  );
}

/* (b) Commerce and systems — performed work vs conditional undertakings */
const SY = {
  h: { en: "A business need not become its own technology department.", ur: "کسی کاروبار کو اپنا ٹیکنالوجی شعبہ بننے کی ضرورت نہیں۔" },
  p: { en: "An anonymous example. A salon owner needed customers and a working website. The founder did that work. Anything beyond it is a separate decision with its own economics.", ur: "ایک گمنام مثال۔ ایک سیلون کے مالک کو گاہک اور ایک کارآمد ویب سائٹ چاہیے تھی۔ یہ کام بانی نے کیا۔ اس سے آگے ہر قدم ایک الگ فیصلہ ہے جس کی اپنی معاشیات ہیں۔" },
  done: { en: "Performed · founder's historical work", ur: "انجام دیا گیا · بانی کا سابقہ کام" },
  doneItems: [
    { en: "Digital customer acquisition", ur: "ڈیجیٹل طریقے سے گاہک حاصل کرنا" },
    { en: "Website design and build", ur: "ویب سائٹ کا ڈیزائن اور تیاری" },
  ],
  next: { en: "Conditional · not commenced", ur: "مشروط · شروع نہیں ہوا" },
  nextItems: [
    { en: "Operational systems — only if they remove real work at a justified cost.", ur: "آپریشنل نظام — صرف اگر وہ مناسب لاگت پر حقیقی کام کم کریں۔" },
    { en: "Procurement — only if pooled buying beats the owner's current suppliers.", ur: "خریداری — صرف اگر مشترکہ خریداری مالک کے موجودہ سپلائرز سے بہتر ہو۔" },
    { en: "A practitioner-led product — only if demand and requirements are established first.", ur: "ماہر کی قیادت میں مصنوعات — صرف اگر پہلے طلب اور تقاضے ثابت ہوں۔" },
  ],
  limits: { en: "No client is named. No sales figures or results are claimed.", ur: "کسی گاہک کا نام نہیں۔ فروخت کے اعداد یا نتائج کا کوئی دعویٰ نہیں۔" },
  act: { en: "Define your business requirement", ur: "اپنی کاروباری ضرورت بیان کریں" },
};
export function SystemsCase({ onAct }: { onAct: () => void }) {
  const { t } = useLocale();
  return (
    <section className="case case-systems" aria-label={t(SY.h)}>
      <h4>{t(SY.h)}</h4>
      <p>{t(SY.p)}</p>
      <div className="ledger">
        <div className="ledger-done">
          <p className="kicker">{t(SY.done)}</p>
          <ul>{SY.doneItems.map((x, i) => <li key={i}>{t(x)}</li>)}</ul>
        </div>
        <div className="ledger-next">
          <p className="kicker">{t(SY.next)}</p>
          <ul>{SY.nextItems.map((x, i) => <li key={i}>{t(x)}</li>)}</ul>
        </div>
      </div>
      <p className="provenance">{t(SY.limits)}</p>
      <button type="button" className="text-button" onClick={onAct}>{t(SY.act)}</button>
    </section>
  );
}

/* (c) Medical support — requirement before product */
const MD = {
  h: { en: "Before a product, establish the requirement.", ur: "مصنوعات سے پہلے ضرورت طے کریں۔" },
  none: { en: "Conceptual stages to investigate. No sample, order or manufacturer exists.", ur: "جانچ کے تصوراتی مراحل۔ کوئی نمونہ، آرڈر یا تیار کنندہ موجود نہیں۔" },
};
const STAGES: [SiteImage, Text, Text][] = [
  [IMAGES.belt1, { en: "Intended use and market", ur: "مقصدِ استعمال اور منڈی" }, { en: "Who uses it, for what, and where it will be sold.", ur: "کون، کس مقصد کے لیے استعمال کرے گا اور کہاں فروخت ہوگی۔" }],
  [IMAGES.belt2, { en: "Classification and conformity", ur: "درجہ بندی اور مطابقت" }, { en: "Which rules apply in that market, and what conformity they require.", ur: "اس منڈی میں کون سے ضابطے لاگو ہیں اور کیا مطابقت درکار ہے۔" }],
  [IMAGES.belt3, { en: "Sourcing and samples", ur: "مواد کی تلاش اور نمونے" }, { en: "Exploring materials and samples to evaluate — not yet made.", ur: "جانچ کے لیے مواد اور نمونوں کی تلاش — ابھی تیار نہیں۔" }],
  [IMAGES.belt4, { en: "Qualified factory", ur: "اہل فیکٹری" }, { en: "A producer able to meet the specification and the market's requirements.", ur: "ایسا پیداکنندہ جو تفصیلات اور منڈی کے تقاضے پورے کر سکے۔" }],
  [IMAGES.belt5, { en: "Landed cost and acceptance", ur: "درآمدی لاگت اور قبولیت" }, { en: "Cost delivered to the buyer, and the tests the buyer accepts against.", ur: "خریدار تک پہنچنے کی لاگت اور وہ جانچ جس پر خریدار قبول کرے۔" }],
];
export function MedicalCase() {
  const { t } = useLocale();
  return (
    <section className="case case-medical" aria-label={t(MD.h)}>
      <h4>{t(MD.h)}</h4>
      <ol className="stage-list">
        {STAGES.map(([im, h, p], i) => (
          <li key={i}>
            <img src={im.src} alt={im.subject} loading="lazy" />
            <div><strong>{t(h)}</strong><span>{t(p)}</span></div>
          </li>
        ))}
      </ol>
      <p className="provenance">{t(MD.none)} {t(ILLUSTRATION_NOTE)}</p>
    </section>
  );
}

/* (d) W04 — ways to obtain post-production capacity */
const PP = {
  kicker: { en: "W04 · International post-production · Tentative", ur: "W04 · بین الاقوامی پوسٹ پروڈکشن · عارضی" },
  h: { en: "A capability is established before it is promised.", ur: "صلاحیت کا وعدہ کرنے سے پہلے اسے قائم کیا جاتا ہے۔" },
  p: { en: "Post-production capacity can be obtained in more than one way. The choice follows tested demand, professional leadership and workflow needs. This is a formation priority, not an approved programme or an open RFI.", ur: "پوسٹ پروڈکشن کی گنجائش ایک سے زیادہ طریقوں سے حاصل ہو سکتی ہے۔ انتخاب آزمودہ طلب، پیشہ ورانہ قیادت اور کام کے بہاؤ کی ضروریات پر منحصر ہے۔ یہ تشکیل کی ترجیح ہے، منظور شدہ پروگرام یا کھلا RFI نہیں۔" },
  cols: [{ en: "Arrangement", ur: "انتظام" }, { en: "What it requires", ur: "کیا درکار ہے" }, { en: "Main risk", ur: "بنیادی خطرہ" }, { en: "Fits when", ur: "کب موزوں" }],
  rows: [
    [{ en: "Contracted", ur: "معاہدے پر" }, { en: "Qualified studios or editors and clear acceptance terms.", ur: "اہل اسٹوڈیو یا ایڈیٹر اور قبولیت کی واضح شرائط۔" }, { en: "Quality and availability depend on others.", ur: "معیار اور دستیابی دوسروں پر منحصر۔" }, { en: "Demand is uncertain or uneven.", ur: "طلب غیر یقینی یا غیر مسلسل ہو۔" }],
    [{ en: "Shared", ur: "مشترکہ" }, { en: "An agreement to use existing facilities or software seats.", ur: "موجودہ سہولیات یا سافٹ ویئر کے استعمال کا معاہدہ۔" }, { en: "Scheduling and data-handling conflicts.", ur: "وقت بندی اور ڈیٹا کے انتظام کے تنازعات۔" }, { en: "Regular work that does not yet fill a facility.", ur: "باقاعدہ کام جو ابھی پوری سہولت نہ بھرے۔" }],
    [{ en: "Owned", ur: "اپنی ملکیت" }, { en: "Capital, leadership, workflow and sustained utilisation.", ur: "سرمایہ، قیادت، طریقۂ کار اور مسلسل استعمال۔" }, { en: "Idle capacity and fixed cost.", ur: "بیکار گنجائش اور مستقل لاگت۔" }, { en: "Tested demand justifies the fixed cost.", ur: "آزمودہ طلب مستقل لاگت کو جائز ثابت کرے۔" }],
  ] as Text[][],
  cta: { en: "Offer a post-production capability", ur: "پوسٹ پروڈکشن کی صلاحیت پیش کریں" },
  note: { en: "No equipment, prices or capacity are stated because none are established.", ur: "کوئی آلات، قیمتیں یا گنجائش درج نہیں کیونکہ ابھی کچھ طے نہیں۔" },
};
export function PostProductionAlternatives() {
  const { t } = useLocale();
  return (
    <section className="case case-w04 wrap section-space" aria-labelledby="w04-title">
      <p className="kicker">{t(PP.kicker)}</p>
      <h2 id="w04-title">{t(PP.h)}</h2>
      <p className="lead-copy narrow">{t(PP.p)}</p>
      <div className="table-scroll">
        <table className="alt-table">
          <thead><tr>{PP.cols.map((c, i) => <th key={i} scope="col">{t(c)}</th>)}</tr></thead>
          <tbody>
            {PP.rows.map((r, i) => (
              <tr key={i}>
                <th scope="row">{t(r[0])}</th>
                {r.slice(1).map((c, j) => <td key={j}>{t(c)}</td>)}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="provenance">{t(PP.note)}</p>
      <Link className="text-link" to="/contact?intent=capability">{t(PP.cta)} <ArrowRight className="flip-rtl" /></Link>
    </section>
  );
}
