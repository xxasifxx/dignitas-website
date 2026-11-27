import { useEffect, useRef, useState } from "react";
import { ArrowLeftRight, X } from "lucide-react";
import { IMAGES, ILLUSTRATION_NOTE, type SiteImage } from "./assets";
import { useFlip } from "./flip";
import { useLocale, type Text } from "./locale";
import { Desk, type Seek } from "./Desk";

/* ---------- Business in both directions ---------- */
export type Direction = "outward" | "inward";
const TR = {
  kicker: { en: "Trade atlas", ur: "تجارتی اٹلس" },
  title: { en: "Business in both directions.", ur: "دونوں سمتوں میں کاروبار۔" },
  reverse: { en: "Reverse the direction", ur: "سمت الٹیں" },
  outward: {
    head: { en: "Pakistan → international markets", ur: "پاکستان ← بین الاقوامی منڈیاں" },
    lead: { en: "Sialkot's productive resources meet a buyer's actual requirement.", ur: "سیالکوٹ کے پیداواری وسائل خریدار کی اصل ضرورت سے ملتے ہیں۔" },
    steps: [
      { en: "Buyer requirement — what, for whom, at what standard and volume.", ur: "خریدار کی ضرورت — کیا، کس کے لیے، کس معیار اور مقدار میں۔" },
      { en: "Supplier qualification and specification — a producer that can meet it, and a document both sides can quote against.", ur: "سپلائر کی جانچ اور تفصیلات — ایسا پیداکنندہ جو اسے پورا کر سکے، اور ایسی دستاویز جس پر دونوں قیمت دے سکیں۔" },
      { en: "Contract and delivery — parties, acceptance and payment terms agreed before production.", ur: "معاہدہ اور فراہمی — پیداوار سے پہلے فریق، قبولیت اور ادائیگی کی شرائط طے۔" },
    ],
  },
  inward: {
    head: { en: "International → Pakistan", ur: "بین الاقوامی ← پاکستان" },
    lead: { en: "Equipment, knowledge and capital flow in only where the work needs them.", ur: "آلات، علم اور سرمایہ صرف وہاں آتے ہیں جہاں کام کو ان کی ضرورت ہو۔" },
    steps: [
      { en: "Equipment — judged against utilisation and landed cost, not catalogue appeal.", ur: "آلات — استعمال اور درآمدی لاگت کے لحاظ سے، کیٹلاگ کی کشش سے نہیں۔" },
      { en: "Technical knowledge — methods, standards and training the producer does not yet hold.", ur: "تکنیکی علم — طریقے، معیار اور تربیت جو پیداکنندہ کے پاس ابھی نہیں۔" },
      { en: "Inputs and software — adopted where they meet applicable requirements and earn their cost.", ur: "خام مال اور سافٹ ویئر — جہاں وہ متعلقہ تقاضے پورے کریں اور اپنی لاگت وصول کریں۔" },
    ],
  },
  sialkot: { en: "Sialkot · productive resources", ur: "سیالکوٹ · پیداواری وسائل" },
  abroad: { en: "Overseas · demand, knowledge, capital", ur: "بیرونِ ملک · طلب، علم، سرمایہ" },
};
export function Trade() {
  const { t } = useLocale();
  const [dir, setDir] = useState<Direction>("outward");
  const { root, capture } = useFlip(dir);
  const flip = () => {
    capture();
    setDir((d) => (d === "outward" ? "inward" : "outward"));
  };
  const copy = TR[dir];
  const plates: [string, SiteImage, Text][] = [
    ["home", IMAGES.dryport, TR.sialkot],
    ["abroad", IMAGES.port, TR.abroad],
  ];
  const ordered = dir === "outward" ? plates : [...plates].reverse();
  return (
    <section className="trade" aria-labelledby="trade-title" data-direction={dir}>
      <div className="wrap">
        <div className="trade-head">
          <p className="kicker">{t(TR.kicker)}</p>
          <h2 id="trade-title">{t(TR.title)}</h2>
          <button type="button" className="trade-reverse" onClick={flip} aria-describedby="trade-direction">
            <ArrowLeftRight aria-hidden="true" /> {t(TR.reverse)}
          </button>
        </div>
        <div className="trade-diptych" ref={root as React.RefObject<HTMLDivElement>}>
          {ordered.map(([k, im, cap], i) => (
            <figure key={k} data-flip={k} className={i === 0 ? "plate plate-lead" : "plate plate-second"}>
              <img src={im.src} alt={im.subject} style={{ objectPosition: im.focus }} loading="lazy" />
              <figcaption>{t(cap)}</figcaption>
            </figure>
          ))}
          <div className="trade-copy" data-flip="copy" aria-live="polite">
            <h3 id="trade-direction">{t(copy.head)}</h3>
            <p className="lead-copy">{t(copy.lead)}</p>
            <ol>
              {copy.steps.map((s, i) => (
                <li key={i}>{t(s)}</li>
              ))}
            </ol>
            <p className="provenance">{t(ILLUSTRATION_NOTE)}</p>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- Five industry folios ---------- */
export interface Folio {
  id: string;
  image: SiteImage;
  title: Text;
  dek: Text;
  outward: Text;
  inward: Text;
  evidence: Text;
  seeks: Seek[];
}
export const FOLIOS: Folio[] = [
  {
    id: "creative",
    image: IMAGES.camera,
    title: { en: "Creative production", ur: "تخلیقی پروڈکشن" },
    dek: { en: "The first activity — photography and post-production.", ur: "پہلی سرگرمی — فوٹوگرافی اور پوسٹ پروڈکشن۔" },
    outward: { en: "Photography and post-production for overseas clients, priced against what they would pay locally.", ur: "بیرونِ ملک گاہکوں کے لیے فوٹوگرافی اور پوسٹ پروڈکشن، ان کی مقامی قیمت کے مقابلے میں۔" },
    inward: { en: "Cameras, lighting, software and grading standards brought in where utilisation justifies them.", ur: "کیمرے، روشنی، سافٹ ویئر اور معیار وہاں لائے جاتے ہیں جہاں استعمال انہیں جائز ثابت کرے۔" },
    evidence: { en: "Portfolio, usage rights, acceptance against the brief.", ur: "پورٹ فولیو، استعمال کے حقوق، بریف کے مطابق قبولیت۔" },
    seeks: ["buy", "build"],
  },
  {
    id: "textiles",
    image: IMAGES.knit,
    title: { en: "Textiles and sportswear", ur: "ٹیکسٹائل اور اسپورٹس ویئر" },
    dek: { en: "From a buyer's sentence to a sheet a mill can quote.", ur: "خریدار کے ایک جملے سے ایسی شیٹ تک جس پر مل قیمت دے سکے۔" },
    outward: { en: "A buyer requirement turned into a specification that a qualified knitting or stitching unit can price and meet.", ur: "خریدار کی ضرورت کو ایسی تفصیل میں بدلنا جسے کوئی اہل بنائی یا سلائی یونٹ قیمت دے اور پورا کرے۔" },
    inward: { en: "Machinery, yarns, trims and pattern software judged against order volume and landed cost.", ur: "مشینری، دھاگے، لوازمات اور پیٹرن سافٹ ویئر، آرڈر کی مقدار اور درآمدی لاگت کے لحاظ سے۔" },
    evidence: { en: "Sampling, tolerances, a costed bill of materials.", ur: "نمونے، رواداری کی حدیں، لاگت کے ساتھ مواد کی فہرست۔" },
    seeks: ["buy", "build"],
  },
  {
    id: "medical",
    image: IMAGES.belt5,
    title: { en: "Medical support", ur: "طبی معاونت" },
    dek: { en: "A support belt shows why intended use comes before tooling.", ur: "سپورٹ بیلٹ بتاتی ہے کہ مقصدِ استعمال اوزار سے پہلے کیوں آتا ہے۔" },
    outward: { en: "Support products made for a stated intended use, through a qualified factory and the destination market's classification route.", ur: "واضح مقصدِ استعمال کے لیے معاون مصنوعات، اہل فیکٹری اور منزل کی منڈی کے درجہ بندی کے طریقے کے ذریعے۔" },
    inward: { en: "Test methods, materials and regulatory knowledge sourced where the factory lacks them.", ur: "جانچ کے طریقے، مواد اور ضابطہ جاتی علم وہاں سے جہاں فیکٹری کے پاس نہ ہوں۔" },
    evidence: { en: "Intended use, classification, applicable regulation, a qualified factory.", ur: "مقصدِ استعمال، درجہ بندی، متعلقہ ضابطے، اہل فیکٹری۔" },
    seeks: ["buy", "build"],
  },
  {
    id: "specialist",
    image: IMAGES.shears,
    title: { en: "Specialist goods", ur: "مخصوص اشیا" },
    dek: { en: "Small batches where proof comes before stock.", ur: "چھوٹی کھیپیں جہاں ثبوت ذخیرے سے پہلے آتا ہے۔" },
    outward: { en: "Instruments, leather and steel goods where demand, safety and logistics are tested before inventory is made.", ur: "آلات، چمڑے اور اسٹیل کی اشیا جہاں ذخیرہ بنانے سے پہلے طلب، حفاظت اور ترسیل جانچی جائے۔" },
    inward: { en: "Tooling, steel grades and finishing methods chosen for the order in hand.", ur: "اوزار، اسٹیل کے درجے اور فنشنگ کے طریقے موجودہ آرڈر کے مطابق۔" },
    evidence: { en: "Demand, safety, logistics, commercial impact.", ur: "طلب، حفاظت، ترسیل، تجارتی اثر۔" },
    seeks: ["buy", "build"],
  },
  {
    id: "systems",
    image: IMAGES.software,
    title: { en: "Commerce and systems", ur: "تجارت اور نظام" },
    dek: { en: "Software that has to earn its place in the operation.", ur: "ایسا سافٹ ویئر جو کام میں اپنی جگہ خود کمائے۔" },
    outward: { en: "Catalogues, order systems and integrations for producers selling abroad.", ur: "بیرونِ ملک فروخت کرنے والے پیداکنندگان کے لیے کیٹلاگ، آرڈر سسٹم اور انضمام۔" },
    inward: { en: "Platforms adopted where they integrate securely with what exists and add measurable value.", ur: "پلیٹ فارم وہاں اپنائے جاتے ہیں جہاں وہ موجودہ نظام سے محفوظ طور پر جڑیں اور قابلِ پیمائش فائدہ دیں۔" },
    evidence: { en: "Integration, security, measurable value.", ur: "انضمام، سلامتی، قابلِ پیمائش فائدہ۔" },
    seeks: ["buy", "build"],
  },
];
const FL = {
  kicker: { en: "Five folios · Illustrative pathways", ur: "پانچ فولیو · مثالی راستے" },
  title: { en: "Where the work could begin.", ur: "کام کہاں سے شروع ہو سکتا ہے۔" },
  dek: { en: "These are pathways we can evaluate, not departments in operation. No supplier named here is verified.", ur: "یہ وہ راستے ہیں جن کا ہم جائزہ لے سکتے ہیں، کام کرتے شعبے نہیں۔ یہاں کوئی سپلائر مصدقہ نہیں۔" },
  open: { en: "Open folio", ur: "فولیو کھولیں" },
  close: { en: "Close folio", ur: "فولیو بند کریں" },
  out: { en: "Outward", ur: "باہر کی طرف" },
  in: { en: "Inward", ur: "اندر کی طرف" },
  evidence: { en: "Evidence before commitment", ur: "وعدے سے پہلے ثبوت" },
  brief: { en: "Start a brief in this context", ur: "اسی سیاق میں خلاصہ شروع کریں" },
  belt: { en: "Case sequence · lumbar support belt (conceptual, not a verified capability)", ur: "مرحلہ وار مثال · کمر کی سپورٹ بیلٹ (تصوراتی، مصدقہ صلاحیت نہیں)" },
};
const BELT: [SiteImage, Text][] = [
  [IMAGES.belt1, { en: "Specification", ur: "تفصیلات" }],
  [IMAGES.belt2, { en: "Materials", ur: "مواد" }],
  [IMAGES.belt3, { en: "Sample", ur: "نمونہ" }],
  [IMAGES.belt4, { en: "Production", ur: "پیداوار" }],
  [IMAGES.belt5, { en: "Finished product", ur: "تیار مصنوعات" }],
];
export function Folios() {
  const { t } = useLocale();
  const [active, setActive] = useState<string | null>(null);
  const [seek, setSeek] = useState<Seek>("buy");
  const { root, capture } = useFlip(active);
  const lastTrigger = useRef<string | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const select = (id: string | null) => {
    capture();
    if (id) lastTrigger.current = id;
    setActive(id);
  };
  useEffect(() => {
    if (active) closeRef.current?.focus({ preventScroll: true });
    else if (lastTrigger.current)
      document.getElementById(`folio-${lastTrigger.current}`)?.focus({ preventScroll: true });
  }, [active]);
  const f = FOLIOS.find((x) => x.id === active);
  return (
    <section className="folios" aria-labelledby="folios-title">
      <div className="wrap">
        <div className="folios-head">
          <p className="kicker">{t(FL.kicker)}</p>
          <h2 id="folios-title">{t(FL.title)}</h2>
          <p>{t(FL.dek)}</p>
        </div>
        <div
          ref={root as React.RefObject<HTMLDivElement>}
          className={f ? "folio-grid has-focus" : "folio-grid"}
          onKeyDown={(e) => e.key === "Escape" && f && select(null)}
        >
          {FOLIOS.map((x, i) => (
            <figure key={x.id} data-flip={x.id} className={`folio folio-${i + 1}${x.id === active ? " is-focus" : ""}`}>
              <button
                type="button"
                id={`folio-${x.id}`}
                className="folio-hit"
                aria-expanded={x.id === active}
                aria-controls="folio-panel"
                onClick={() => select(x.id === active ? null : x.id)}
              >
                <img src={x.image.src} alt="" style={{ objectPosition: x.image.focus }} loading="lazy" />
                <span className="folio-caption">
                  <span className="folio-no">0{i + 1}</span>
                  <span className="folio-name">{t(x.title)}</span>
                  <span className="folio-dek">{t(x.dek)}</span>
                  <span className="sr-only">{t(FL.open)}</span>
                </span>
              </button>
            </figure>
          ))}
          {f && (
            <article id="folio-panel" className="folio-panel" data-flip="panel" aria-labelledby="folio-panel-title">
              <button ref={closeRef} type="button" className="folio-close" onClick={() => select(null)} aria-label={t(FL.close)}>
                <X aria-hidden="true" />
              </button>
              <p className="kicker">{t(FL.kicker)}</p>
              <h3 id="folio-panel-title">{t(f.title)}</h3>
              <dl className="folio-directions">
                <div><dt>{t(FL.out)}</dt><dd>{t(f.outward)}</dd></div>
                <div><dt>{t(FL.in)}</dt><dd>{t(f.inward)}</dd></div>
                <div><dt>{t(FL.evidence)}</dt><dd>{t(f.evidence)}</dd></div>
              </dl>
              {f.id === "medical" && (
                <figure className="belt-sequence">
                  <ol>
                    {BELT.map(([im, label], i) => (
                      <li key={i}>
                        <img src={im.src} alt={im.subject} loading="lazy" />
                        <span>{t(label)}</span>
                      </li>
                    ))}
                  </ol>
                  <figcaption>{t(FL.belt)}</figcaption>
                </figure>
              )}
              <p className="provenance">{t(ILLUSTRATION_NOTE)}</p>
              <Desk id={`desk-${f.id}`} seek={seek} onSeek={setSeek} only={f.seeks} sector={f.title.en} title={t(FL.brief)} />
            </article>
          )}
        </div>
      </div>
    </section>
  );
}
