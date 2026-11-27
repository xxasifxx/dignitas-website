import type React from "react";
import { useLayoutEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { Link } from "react-router-dom";
import { ArrowRight, X } from "lucide-react";
import { useLocale, type Text } from "./locale";
import { IMAGES, type SiteImage } from "./assets";
import { CommerceRevision, EngineeringRevision, GovernanceRevision } from "./ProspectusRevisions";

const T = (en: string, ur: string): Text => ({ en, ur });
export type Kind = "machinery" | "products" | "planning" | "systems" | "commerce" | "engineering" | "governance";

/** Strip photo (by image) → modal kind. */
export const STRIP_MODALS: Partial<Record<string, Kind>> = {
  [IMAGES.pr_p1_cnc.src]: "machinery",
  [IMAGES.pr_p1_goods.src]: "products",
  [IMAGES.pr_p1_drafting.src]: "planning",
  [IMAGES.pr_p2_commerce.src]: "commerce",
  [IMAGES.pr_p2_probe.src]: "engineering",
  [IMAGES.pr_p2_governance.src]: "governance",
};

const CROSS: Record<Kind, Text> = {
  machinery: T("Commercial responsibility", "تجارتی ذمہ داری"),
  products: T("Cross-industry competence", "صنعتوں کے پار مہارت"),
  planning: T("The commercial mandate", "تجارتی مینڈیٹ"),
  systems: T("Enterprise systems", "انٹرپرائز نظام"),
  commerce: T("Commercial development & global commerce", "Commercial development & global commerce"),
  engineering: T("Engineering & technical assurance", "Engineering & technical assurance"),
  governance: T("Project governance", "Project governance"),
};

/** Hero photo (by tab) → modal kind. */
export const HERO_MODALS: Partial<Record<string, Kind>> = { capability: "systems" };

const REVISION_KINDS: Kind[] = ["commerce", "engineering", "governance"];
const REVISION_NUMBERS: Partial<Record<Kind, string>> = { commerce: "02", engineering: "03", governance: "04" };

function Shell({ kind, onClose, children }: { kind: Kind; onClose: () => void; children: React.ReactNode }) {
  const { t } = useLocale();
  const box = useRef<HTMLDivElement>(null);
  const closeBtn = useRef<HTMLButtonElement>(null);
  const revision = REVISION_KINDS.includes(kind);
  useLayoutEffect(() => {
    const prev = document.activeElement as HTMLElement | null;
    closeBtn.current?.focus({ preventScroll: true });
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = ""; prev?.focus?.({ preventScroll: true }); };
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
  return createPortal(
    <div className={`pxm-scrim${revision ? " pxm-revision-scrim" : ""}`} onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div ref={box} className={`pxm pxm-${kind}${revision ? " pxr" : ""}`} role="dialog" aria-modal="true" aria-labelledby="pxm-title" onKeyDown={onKey} lang={revision ? "en" : undefined} dir={revision ? "ltr" : undefined}>
        {revision ? (
          <div className="pxr-folio">
            <header className="pxr-head">
              <span>DIGNITAS / FOUNDING CAPABILITY</span>
              <span>02 · {REVISION_NUMBERS[kind]} / {t(CROSS[kind])}</span>
              <button ref={closeBtn} type="button" onClick={onClose} aria-label={`Close ${CROSS[kind].en}`}><X aria-hidden /></button>
            </header>
            {children}
          </div>
        ) : (
          <>
            <header className="pxm-bar">
              <p>{t(T("Prospectus", "پراسپیکٹس"))} / {kind === "systems" ? "02" : "01"} — {t(CROSS[kind])}</p>
              <button ref={closeBtn} type="button" onClick={onClose} aria-label={t(T("Close", "بند کریں"))}><X aria-hidden /></button>
            </header>
            <div className="pxm-body">{children}</div>
          </>
        )}
      </div>
    </div>,
    document.body,
  );
}

function Intro({ kicker, title, paras, img, flip }: { kicker: Text; title: Text; paras: Text[]; img: SiteImage; flip?: boolean }) {
  const { t } = useLocale();
  return (
    <section className={`pxm-intro${flip ? " flip" : ""}`}>
      <div>
        <p className="pxm-k">{t(kicker)}</p>
        <h2 id="pxm-title">{t(title)}</h2>
        {paras.map((p) => <p key={p.en}>{t(p)}</p>)}
      </div>
      <figure><img src={img.src} alt={img.subject} style={{ objectPosition: img.focus }} /></figure>
    </section>
  );
}

function Cta({ to, label, dark }: { to: string; label: Text; dark?: boolean }) {
  const { t } = useLocale();
  return <Link className={`pxm-cta${dark ? " dark" : ""}`} to={to}>{t(label)} <ArrowRight aria-hidden /></Link>;
}

function Machinery() {
  const { t } = useLocale();
  const flow = (parts: Text[]) => (
    <div className="pxm-flow">
      {parts.map((p, i) => i % 2 ? <span key={i} className="pxm-link">{t(p)}</span> : <span key={i} className="pxm-node">{t(p)}</span>)}
    </div>
  );
  return (
    <>
      <Intro
        kicker={T("The role of the enterprise", "ادارے کا کردار")}
        title={T("Who stands behind the result?", "نتیجے کی ذمہ داری کون لیتا ہے؟")}
        paras={[
          T("The customer may need an outcome that depends on several productive capabilities. The commercial question is not simply who can perform the work, but who accepts responsibility for the agreed result.", "گاہک کو ایسا نتیجہ درکار ہو سکتا ہے جو کئی پیداواری صلاحیتوں پر منحصر ہو۔ تجارتی سوال صرف یہ نہیں کہ کام کون کر سکتا ہے، بلکہ یہ کہ طے شدہ نتیجے کی ذمہ داری کون قبول کرتا ہے۔"),
          T("Dignitas need not be a party to every transaction. Its role is established in the agreement.", "ضروری نہیں کہ ڈگنیٹس ہر لین دین کا فریق ہو۔ اس کا کردار معاہدے میں طے ہوتا ہے۔"),
        ]}
        img={IMAGES.pr_p1_cnc}
      />
      <section className="pxm-sec">
        <p className="pxm-k">{t(T("One requirement · two distinct contracts", "ایک ضرورت · دو الگ معاہدے"))}</p>
        <h3 className="pxm-h">{t(T("Illustrative requirement: a batch of machined components", "فرضی ضرورت: مشینی پرزوں کی ایک کھیپ"))}</h3>
        <div className="pxm-two">
          <article className="pxm-card">
            <p className="pxm-k">01 / {t(T("Direct supply", "براہِ راست فراہمی"))}</p>
            <h4>{t(T("The producer contracts with the buyer.", "پیداکار خریدار سے معاہدہ کرتا ہے۔"))}</h4>
            {flow([T("Buyer", "خریدار"), T("↔ Supply contract ↔", "↔ فراہمی کا معاہدہ ↔"), T("Producer", "پیداکار")])}
            <p>{t(T("The producer is responsible for the contracted specification, quality and delivery. Dignitas may introduce the parties or perform separately commissioned work; it does not assume the producer's obligations merely by making an introduction.", "معاہدے کی تفصیل، معیار اور ترسیل کا ذمہ دار پیداکار ہے۔ ڈگنیٹس فریقین کا تعارف کرا سکتا ہے یا الگ سے طے شدہ کام کر سکتا ہے؛ صرف تعارف کرانے سے وہ پیداکار کی ذمہ داریاں نہیں لیتا۔"))}</p>
          </article>
          <article className="pxm-card dark">
            <p className="pxm-k">02 / {t(T("Managed engagement", "منظم معاہدہ"))}</p>
            <h4>{t(T("Dignitas accepts a defined scope.", "ڈگنیٹس ایک طے شدہ دائرہ قبول کرتا ہے۔"))}</h4>
            {flow([T("Buyer", "خریدار"), T("↔", "↔"), T("Dignitas", "ڈگنیٹس"), T("↔", "↔"), T("Producer", "پیداکار")])}
            <p>{t(T("Where the responsible contracting entity accepts a managed scope, it commissions the necessary work and is accountable for the obligations agreed with the buyer. Producer obligations, inspection and acceptance are specified separately.", "جب ذمہ دار معاہدہ کنندہ ادارہ منظم دائرہ قبول کرتا ہے تو وہ ضروری کام کرواتا ہے اور خریدار سے طے شدہ ذمہ داریوں کا جوابدہ ہوتا ہے۔ پیداکار کی ذمہ داریاں، معائنہ اور قبولیت الگ سے طے ہوتی ہیں۔"))}</p>
          </article>
        </div>
        <p className="pxm-note">{t(T("Illustrative only. No supplier, contract or manufacturing capability is established by this example. Contracting party and obligations are confirmed for each engagement.", "صرف مثال۔ اس مثال سے کوئی سپلائر، معاہدہ یا پیداواری صلاحیت ثابت نہیں ہوتی۔ معاہدہ کنندہ فریق اور ذمہ داریاں ہر معاہدے کے لیے الگ طے ہوتی ہیں۔"))}</p>
      </section>
      <footer className="pxm-foot">
        <p>{t(T("Choose the arrangement that suits the undertaking, not one imposed by a model.", "وہ انتظام چنیں جو کام کے مطابق ہو، نہ کہ کسی ماڈل کا مسلط کردہ۔"))}</p>
        <Cta to="/contact?intent=requirement" label={T("Discuss a requirement", "ضرورت پر بات کریں")} />
      </footer>
    </>
  );
}

function Products() {
  const { t } = useLocale();
  const rows: [Text, Text][] = [
    [T("Surgical instruments", "جراحی آلات"), T("Intended use, relevant regulatory pathway, material and performance evidence, qualified manufacturer.", "مقصدِ استعمال، متعلقہ ضابطہ جاتی راستہ، مواد اور کارکردگی کا ثبوت، اہل پیداکار۔")],
    [T("Sports goods", "کھیلوں کا سامان"), T("Product specifications, performance tests, buyer standards and applicable marking or IP requirements.", "مصنوعات کی تفصیلات، کارکردگی کے ٹیسٹ، خریدار کے معیار اور متعلقہ نشان یا دانشورانہ ملکیت کے تقاضے۔")],
    [T("Leather goods", "چمڑے کا سامان"), T("Material and construction specifications, durability, traceability and substantiation of claims.", "مواد اور ساخت کی تفصیلات، پائیداری، سراغ پذیری اور دعووں کا ثبوت۔")],
  ];
  return (
    <>
      <Intro
        flip
        kicker={T("Scope of the enterprise", "ادارے کا دائرہ")}
        title={T("What crosses industry boundaries?", "صنعتوں کی حدیں کیا پار کرتا ہے؟")}
        paras={[
          T("A commercial undertaking can demand competencies that are shared across industries—and others that cannot be transferred. The enterprise must know the difference.", "ایک تجارتی کام ایسی مہارتیں مانگ سکتا ہے جو کئی صنعتوں میں مشترک ہوں، اور کچھ ایسی جو منتقل نہیں ہو سکتیں۔ ادارے کو یہ فرق معلوم ہونا چاہیے۔"),
          T("Commercial systems and delivery disciplines may be reusable. Product expertise, regulatory evidence and supplier qualification remain specific to the undertaking.", "تجارتی نظام اور ترسیل کے طریقے دوبارہ کام آ سکتے ہیں۔ مصنوعات کی مہارت، ضابطہ جاتی ثبوت اور سپلائر کی اہلیت ہر کام کے لیے الگ رہتی ہیں۔"),
        ]}
        img={IMAGES.pr_p1_goods}
      />
      <section className="pxm-sec">
        <p className="pxm-k">{t(T("Illustrative sourcing requirements", "فرضی خریداری کے تقاضے"))}</p>
        <h3 className="pxm-h">{t(T("One commercial discipline. Different acceptance tests.", "ایک تجارتی طریقہ۔ قبولیت کے الگ معیار۔"))}</h3>
        <table className="pxm-table">
          <thead><tr><th scope="col">{t(T("Product family", "مصنوعات کا گروہ"))}</th><th scope="col">{t(T("What must be established separately", "جو الگ سے ثابت کرنا ہوگا"))}</th></tr></thead>
          <tbody>{rows.map(([a, b]) => <tr key={a.en}><th scope="row">{t(a)}</th><td>{t(b)}</td></tr>)}</tbody>
        </table>
        <div className="pxm-two plain">
          <div><h4>{t(T("What can be reused", "کیا دوبارہ کام آ سکتا ہے"))}</h4><p>{t(T("Buyer discovery, specification management, quotation and contract controls, trade documentation workflows, and accountable delivery arrangements.", "خریدار کی تلاش، تفصیلات کا انتظام، قیمت اور معاہدے کے کنٹرول، تجارتی دستاویزات کا طریقہ، اور جوابدہ ترسیل کے انتظامات۔"))}</p></div>
          <div><h4>{t(T("What cannot be presumed", "کیا فرض نہیں کیا جا سکتا"))}</h4><p>{t(T("A supplier's suitability for a different product, transferable certifications, access to another participant's IP or customer relationships, or commercially viable demand.", "کسی دوسری مصنوعات کے لیے سپلائر کی موزونیت، قابلِ منتقلی سرٹیفکیٹ، کسی اور شریک کی دانشورانہ ملکیت یا گاہکوں تک رسائی، یا تجارتی طور پر قابلِ عمل طلب۔"))}</p></div>
        </div>
      </section>
      <footer className="pxm-foot">
        <p>{t(T("Each product family is qualified on its own evidence.", "ہر مصنوعاتی گروہ اپنے ثبوت پر اہل ٹھہرتا ہے۔"))}</p>
        <Cta to="/contact?intent=capability" label={T("Offer a capability", "صلاحیت پیش کریں")} />
      </footer>
    </>
  );
}

function Planning() {
  const { t } = useLocale();
  const list = (items: Text[]) => <ol>{items.map((i) => <li key={i.en}>{t(i)}</li>)}</ol>;
  return (
    <>
      <Intro
        kicker={T("The mandate precedes the work", "مینڈیٹ کام سے پہلے")}
        title={T("What are we engaged to do?", "ہمیں کس کام کے لیے مقرر کیا گیا ہے؟")}
        paras={[
          T("An individual requirement and the establishment of a new programme are different commercial undertakings. They need different decisions, different authority and different commitments.", "ایک انفرادی ضرورت اور نئے پروگرام کا قیام دو الگ تجارتی کام ہیں۔ ان کے لیے الگ فیصلے، الگ اختیار اور الگ وعدے درکار ہیں۔"),
          T("Neither an initial conversation nor participation in discovery constitutes an award or a promise of work.", "نہ ابتدائی گفتگو اور نہ ہی جائزے میں شرکت کوئی ٹھیکہ یا کام کا وعدہ ہے۔"),
        ]}
        img={IMAGES.pr_p1_drafting}
      />
      <section className="pxm-sec">
        <p className="pxm-k">{t(T("Two routes to work", "کام کے دو راستے"))}</p>
        <div className="pxm-two">
          <article className="pxm-card ruled">
            <p className="pxm-k">01 / {t(T("Individual engagement", "انفرادی معاہدہ"))}</p>
            <h4>{t(T("Commission a defined result.", "طے شدہ نتیجے کا آرڈر دیں۔"))}</h4>
            {list([
              T("Clarify the requirement and available capability.", "ضرورت اور دستیاب صلاحیت واضح کریں۔"),
              T("Quote against a defined scope when feasible.", "جہاں ممکن ہو، طے شدہ دائرے پر قیمت دیں۔"),
              T("If uncertainty is material, commission paid pre-feasibility.", "اگر غیر یقینی اہم ہو تو معاوضہ دار ابتدائی جائزہ کروائیں۔"),
              T("Decide whether to stop, pilot or proceed; agree delivery obligations separately.", "روکنے، آزمائش یا آگے بڑھنے کا فیصلہ کریں؛ ترسیل کی ذمہ داریاں الگ طے کریں۔"),
            ])}
            <p>{t(T("Not every ordinary enquiry warrants a feasibility study.", "ہر عام استفسار کے لیے جائزہ مطالعہ ضروری نہیں۔"))}</p>
            <Cta to="/contact?intent=requirement" label={T("Discuss an engagement", "معاہدے پر بات کریں")} />
          </article>
          <article className="pxm-card dark ruled">
            <p className="pxm-k">02 / {t(T("Programme establishment", "پروگرام کا قیام"))}</p>
            <h4>{t(T("Establish a productive arrangement.", "ایک پیداواری انتظام قائم کریں۔"))}</h4>
            {list([
              T("Authorise structured RFI-led discovery.", "منظم RFI پر مبنی جائزے کی منظوری دیں۔"),
              T("Compare viable configurations through feasibility.", "قابلِ عمل صورتوں کا جائزے کے ذریعے موازنہ کریں۔"),
              T("Approve or stop; negotiate foundational arrangements where needed.", "منظور کریں یا روکیں؛ جہاں ضرورت ہو بنیادی انتظامات طے کریں۔"),
              T("Commission non-foundational work on merit through impartial competition as appropriate.", "غیر بنیادی کام حسبِ ضرورت غیر جانبدار مقابلے کے ذریعے میرٹ پر دیں۔"),
            ])}
            <p>{t(T("Discovery is not procurement. No public RFI is implied.", "جائزہ خریداری نہیں۔ کسی عوامی RFI کا اشارہ نہیں۔"))}</p>
            <Cta to="/contact?intent=opportunity" label={T("Discuss programme formation", "پروگرام کی تشکیل پر بات کریں")} />
          </article>
        </div>
      </section>
    </>
  );
}

const PHASES: { date: Text; title: Text; body: Text }[] = [
  {
    date: T("2023 / Professional delivery", "2023 / پیشہ ورانہ فراہمی"),
    title: T("Working within an enterprise", "ایک ادارے کے اندر کام"),
    body: T("Enterprise web application development in a North American industrial environment brought established business requirements, technical implementation and collaborative delivery together in a professional setting.", "شمالی امریکہ کے ایک صنعتی ماحول میں انٹرپرائز ویب ایپلیکیشن کی تیاری نے طے شدہ کاروباری تقاضوں، تکنیکی عمل درآمد اور مشترکہ فراہمی کو ایک پیشہ ورانہ ماحول میں یکجا کیا۔"),
  },
  {
    date: T("2024 / Defining the work", "2024 / کام کی تعریف"),
    title: T("Designing a professional mandate", "پیشہ ورانہ مینڈیٹ کی تشکیل"),
    body: T("An enterprise resource planning proposal separated discovery, architecture, interface design, implementation, training and customisation into coordinated work packages. Defining the undertaking became a discipline in its own right.", "ایک ERP تجویز نے جائزہ، ساخت، انٹرفیس ڈیزائن، عمل درآمد، تربیت اور حسبِ ضرورت تبدیلی کو مربوط کام کے حصوں میں تقسیم کیا۔ منصوبے کی تعریف بذاتِ خود ایک شعبہ بن گئی۔"),
  },
  {
    date: T("2025–26 / Operating architecture", "2025–26 / آپریٹنگ ساخت"),
    title: T("Designing beyond the application", "ایپلیکیشن سے آگے کا ڈیزائن"),
    body: T("Independent development work examined how professional services, transport and workforce systems could coordinate people, assets and obligations. The resulting specifications and prototypes explore different operating models, not simply different user interfaces.", "آزادانہ ترقیاتی کام نے جانچا کہ پیشہ ورانہ خدمات، نقل و حمل اور افرادی قوت کے نظام لوگوں، اثاثوں اور ذمہ داریوں کو کیسے مربوط کر سکتے ہیں۔ حاصل شدہ تفصیلات اور نمونے مختلف آپریٹنگ ماڈلز کا جائزہ لیتے ہیں، محض مختلف انٹرفیس کا نہیں۔"),
  },
];

const FLOWS: { name: Text; q: Text }[] = [
  { name: T("Requirement", "تقاضا"), q: T("What must the customer receive?", "گاہک کو کیا ملنا چاہیے؟") },
  { name: T("Authority", "اختیار"), q: T("Who may decide and commit resources?", "کون فیصلہ کر کے وسائل مختص کر سکتا ہے؟") },
  { name: T("Assignment", "تفویض"), q: T("Which specialist performs the work?", "کون سا ماہر کام انجام دیتا ہے؟") },
  { name: T("Acceptance", "قبولیت"), q: T("What evidence establishes delivery?", "کون سا ثبوت فراہمی کو ثابت کرتا ہے؟") },
];

function Systems() {
  const { t } = useLocale();
  const im = IMAGES.pr_p2_systems;
  return (
    <>
      <section className="pxs-hero">
        <div className="pxs-lead">
          <p className="pxs-k">{t(T("Enterprise systems", "انٹرپرائز نظام"))}</p>
          <h2 id="pxm-title">{t(T("From writing software to defining how a business works.", "سافٹ ویئر لکھنے سے یہ طے کرنے تک کہ کاروبار کیسے چلتا ہے۔"))}</h2>
          <p>{t(T("Professional software delivery takes place within an existing organisation. Establishing a new operating system demands a wider understanding of the work itself: the people performing it, the information they require, and the decisions for which they are responsible.", "پیشہ ورانہ سافٹ ویئر کی فراہمی ایک موجودہ ادارے کے اندر ہوتی ہے۔ نیا آپریٹنگ نظام قائم کرنے کے لیے خود کام کی وسیع تر سمجھ درکار ہے: اسے انجام دینے والے لوگ، انہیں درکار معلومات، اور وہ فیصلے جن کے وہ ذمہ دار ہیں۔"))}</p>
        </div>
        <figure className="pxs-photo">
          <img src={im.src} alt={im.subject} style={{ objectPosition: im.focus }} />
          <figcaption>{t(T("Editorial illustration", "ادارتی تصویر"))}</figcaption>
        </figure>
      </section>
      <section className="pxs-phases" aria-label={t(T("Development of practice", "عمل کا ارتقا"))}>
        {PHASES.map((p) => (
          <article key={p.title.en}>
            <p className="pxs-date">{t(p.date)}</p>
            <h3>{t(p.title)}</h3>
            <p>{t(p.body)}</p>
          </article>
        ))}
      </section>
      <section className="pxs-exhibit">
        <div>
          <p className="pxs-k">{t(T("An operating principle", "ایک آپریٹنگ اصول"))}</p>
          <h3>{t(T("The business comes before the interface.", "کاروبار انٹرفیس سے پہلے آتا ہے۔"))}</h3>
          <p>{t(T("Illustrative sequence for defining a service-delivery system.", "خدمات کی فراہمی کے نظام کی تعریف کا فرضی سلسلہ۔"))}</p>
        </div>
        <ol className="pxs-flows">
          {FLOWS.map((f, i) => (
            <li key={f.name.en}>
              <span className="pxs-date">0{i + 1}</span>
              <b>{t(f.name)}</b>
              <p>{t(f.q)}</p>
            </li>
          ))}
        </ol>
      </section>
      <footer className="pxs-foot">
        <strong>{t(T("Technology should make an enterprise less dependent on the person who conceived it.", "ٹیکنالوجی کو ادارے کا انحصار اس شخص پر کم کرنا چاہیے جس نے اسے سوچا۔"))}</strong>
        <p>{t(T("For Dignitas, the practical objective is to make commercial obligations, professional authority and delivery information usable by the people entrusted with operating the enterprise.", "Dignitas کے لیے عملی مقصد یہ ہے کہ تجارتی ذمہ داریاں، پیشہ ورانہ اختیار اور فراہمی کی معلومات ان لوگوں کے لیے قابلِ استعمال ہوں جنہیں ادارہ چلانے کی ذمہ داری سونپی گئی ہے۔"))}</p>
      </footer>
    </>
  );
}

export function ProspectusModal({ kind, onClose }: { kind: Kind; onClose: () => void }) {
  return (
    <Shell kind={kind} onClose={onClose}>
      {kind === "machinery" ? <Machinery />
        : kind === "products" ? <Products />
        : kind === "systems" ? <Systems />
        : kind === "commerce" ? <CommerceRevision />
        : kind === "engineering" ? <EngineeringRevision />
        : kind === "governance" ? <GovernanceRevision />
        : <Planning />}
    </Shell>
  );
}
