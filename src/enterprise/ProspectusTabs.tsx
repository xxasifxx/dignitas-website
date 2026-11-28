import { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import {
  ArrowRight, Target, Layers, Settings, BarChart3, LineChart, Database, Wrench,
  ClipboardCheck, Globe, TrendingUp, Coins, RefreshCw, ShieldCheck, Stethoscope,
  Trophy, Briefcase, Shirt, Plane,
  type LucideIcon,
} from "lucide-react";
import { useLocale, type Text } from "./locale";
import { IMAGES, type SiteImage } from "./assets";
import { HERO_MODALS, ProspectusModal, STRIP_MODALS } from "./ProspectusModals";
import { ArrangementTable, ComparisonPanel, DriverPanel, RiskModal, type Driver } from "./EconomicsInteractive";
import "./prospectus.css";
import "./economics.css";
import { SialkotHistoryModal } from "./SialkotHistory";
import { ContributionDetail, FoundingGovernanceModal, type Contribution } from "./FoundingGovernance";

const T = (en: string, ur: string): Text => ({ en, ur });

type Detail = { title: Text; argument: Text; note: Text; caseTitle: Text; example: Text; decision: Text };
type Pillar = { icon: LucideIcon; title: Text; body: Text; detail?: Detail; econ?: Driver | "risk"; history?: true };

const LIFECYCLE: Detail[] = [
  {
    title: T("What is commercially worth doing?", "تجارتی طور پر کیا کرنے کے لائق ہے؟"),
    argument: T("An undertaking may begin with a buyer’s unmet requirement or an underused productive capability. Neither is sufficient on its own: the opportunity must have a plausible customer, a viable price and an advantage over the alternative.", "منصوبہ کسی خریدار کی ادھوری ضرورت یا کم استعمال ہونے والی پیداواری صلاحیت سے شروع ہو سکتا ہے۔ اکیلے کوئی بھی کافی نہیں: موقع کے لیے ممکنہ گاہک، قابلِ عمل قیمت اور متبادل پر برتری ضروری ہے۔"),
    note: T("Where uncertainty is material, the first engagement can be paid pre-feasibility rather than a commitment to deliver.", "جہاں غیر یقینی نمایاں ہو، پہلا کام فراہمی کے وعدے کے بجائے معاوضہ دار ابتدائی جائزہ ہو سکتا ہے۔"),
    caseTitle: T("A requirement or a capability?", "ضرورت یا صلاحیت؟"),
    example: T("A workwear producer may have spare capacity, or an overseas distributor may need a new garment. The question is whether the requirement, achievable price and available production align.", "کسی ورک ویئر بنانے والے کے پاس فالتو گنجائش ہو سکتی ہے، یا کسی بیرونی تقسیم کار کو نیا لباس درکار ہو سکتا ہے۔ سوال یہ ہے کہ ضرورت، ممکنہ قیمت اور دستیاب پیداوار ہم آہنگ ہیں یا نہیں۔"),
    decision: T("Decline, investigate further, or proceed to establish the delivery arrangement.", "انکار، مزید تحقیق، یا فراہمی کا انتظام قائم کرنے کی طرف بڑھنا۔"),
  },
  {
    title: T("What is the best way to make it possible?", "اسے ممکن بنانے کا بہترین طریقہ کیا ہے؟"),
    argument: T("Determine the specification, qualified resources, capital and commercial arrangement needed. Existing capability may be contracted directly; repeated demand may justify developing, sharing, licensing or acquiring it.", "مطلوبہ تفصیلات، اہل وسائل، سرمایہ اور تجارتی انتظام طے کریں۔ موجودہ صلاحیت براہِ راست معاہدے پر لی جا سکتی ہے؛ بار بار کی طلب اسے تیار کرنے، بانٹنے، لائسنس دینے یا حاصل کرنے کا جواز بن سکتی ہے۔"),
    note: T("New programmes begin with RFI-led discovery, then feasibility and authorisation. An ordinary customer enquiry can instead proceed directly to a scoped quotation when capability is available.", "نئے پروگرام RFI پر مبنی دریافت، پھر فزیبلٹی اور منظوری سے شروع ہوتے ہیں۔ عام گاہک کی درخواست، صلاحیت دستیاب ہو تو، سیدھی محدود قیمت نامے تک جا سکتی ہے۔"),
    caseTitle: T("A production arrangement, not necessarily a new factory.", "پیداواری انتظام، ضروری نہیں کہ نئی فیکٹری۔"),
    example: T("Compare qualified garment producers, sample development and testing, and the terms of direct supply or managed delivery. Only establish additional capability when the commercial case supports it.", "اہل لباس سازوں، نمونوں کی تیاری و جانچ، اور براہِ راست فراہمی یا منظم ترسیل کی شرائط کا موازنہ کریں۔ اضافی صلاحیت تب ہی قائم کریں جب تجارتی جواز ہو۔"),
    decision: T("Select an arrangement, commission a limited pilot, or stop.", "انتظام منتخب کرنا، محدود تجرباتی کام دینا، یا رک جانا۔"),
  },
  {
    title: T("Who is accountable for the result?", "نتیجے کا جواب دہ کون ہے؟"),
    argument: T("Set the contracting party, scope, acceptance criteria, decision authority and delivery obligations. Non-foundational work is competitively commissioned where appropriate. Specialists exercise authority within their qualified scope.", "معاہدہ کرنے والا فریق، دائرہ، قبولیت کے معیار، فیصلے کا اختیار اور فراہمی کی ذمہ داریاں طے کریں۔ غیر بنیادی کام مناسب ہو تو مسابقت سے دیا جاتا ہے۔ ماہرین اپنے اہل دائرے میں اختیار رکھتے ہیں۔"),
    note: T("Progress is evidenced by accepted deliverables, not the number of people or resources mobilised.", "پیش رفت کا ثبوت قبول شدہ نتائج ہیں، لگائے گئے لوگوں یا وسائل کی تعداد نہیں۔"),
    caseTitle: T("Deliver to the agreed specification.", "طے شدہ تفصیلات کے مطابق فراہمی۔"),
    example: T("The responsible producer meets agreed garment requirements; sampling, inspections and delivery milestones are assigned according to the contract. A managed engagement is distinct from a direct introduction.", "ذمہ دار پیداکار طے شدہ تقاضے پورے کرتا ہے؛ نمونے، معائنے اور ترسیل کے مراحل معاہدے کے مطابق سونپے جاتے ہیں۔ منظم کام براہِ راست تعارف سے مختلف ہے۔"),
    decision: T("Accept against the contract, require corrective work, or apply the agreed remedies.", "معاہدے کے مطابق قبول کرنا، اصلاحی کام طلب کرنا، یا طے شدہ تدارک لاگو کرنا۔"),
  },
  {
    title: T("What should remain after delivery?", "فراہمی کے بعد کیا باقی رہنا چاہیے؟"),
    argument: T("A completed undertaking may create reusable specifications, qualified relationships, operating procedures or intellectual property. Their future value must be evaluated against the cost of maintaining them and the rights agreed with participants.", "مکمل منصوبہ دوبارہ قابلِ استعمال تفصیلات، اہل تعلقات، طریقۂ کار یا دانشورانہ ملکیت پیدا کر سکتا ہے۔ ان کی آئندہ قدر کو برقرار رکھنے کی لاگت اور شرکاء سے طے شدہ حقوق کے مقابل پرکھنا ہوگا۔"),
    note: T("The enterprise grows by retaining or accessing useful capability where justified—not by claiming ownership of every resource it encounters.", "ادارہ جواز ہونے پر مفید صلاحیت رکھ کر یا اس تک رسائی سے بڑھتا ہے، ہر وسیلے پر ملکیت کا دعویٰ کر کے نہیں۔"),
    caseTitle: T("Make the next undertaking easier to evaluate.", "اگلے منصوبے کا جائزہ آسان بنائیں۔"),
    example: T("A reusable workwear specification, tested acceptance procedure or qualified supplier relationship may reduce the cost of investigating a later order. Reuse is subject to rights, relevance and current qualification.", "قابلِ استعمال تفصیل، آزمودہ قبولیت کا طریقہ یا اہل سپلائر تعلق بعد کے آرڈر کی جانچ کی لاگت کم کر سکتا ہے۔ دوبارہ استعمال حقوق، مطابقت اور موجودہ اہلیت سے مشروط ہے۔"),
    decision: T("Retain, license, share or retire the capability on its own commercial merits.", "صلاحیت کو اس کی اپنی تجارتی خوبی پر رکھنا، لائسنس دینا، بانٹنا یا ختم کرنا۔"),
  },
];
type StageTab = {
  id: string;
  label: Text;
  kicker: Text;
  title: [Text, Text];
  lead: Text;
  hero: SiteImage;
  strip: SiteImage[];
  tagline: Text;
  pillars: Pillar[];
  cta: Text;
};


export const STAGE_TABS: StageTab[] = [
  {
    id: "proposition",
    label: T("Proposition", "تجویز"),
    kicker: T("The enterprise proposition", "ادارے کی تجویز"),
    title: [T("The business of", "کاروبار"), T("building businesses.", "بنانے کا کاروبار۔")],
    lead: T(
      "Dignitas establishes, develops and governs commercial undertakings by bringing together market demand, industrial capability and the expertise needed to deliver real outcomes.",
      "Dignitas منڈی کی طلب، صنعتی صلاحیت اور مطلوبہ مہارت کو یکجا کر کے تجارتی منصوبے قائم کرتا، بڑھاتا اور ان کی نگرانی کرتا ہے۔",
    ),
    hero: IMAGES.pr_p1_hero,
    strip: [IMAGES.pr_p1_cnc, IMAGES.pr_p1_goods, IMAGES.pr_p1_drafting],
    tagline: T("From opportunity to operating capability.", "موقع سے چلتی ہوئی صلاحیت تک۔"),
    pillars: [
      { icon: Target, title: T("Identify", "شناخت"), body: T("Understand market needs and commercial potential.", "منڈی کی ضرورت اور تجارتی امکان کو سمجھنا۔"), detail: LIFECYCLE[0] },
      { icon: Layers, title: T("Establish", "قیام"), body: T("Assemble the right capabilities, partners and resources.", "درست صلاحیتیں، شراکت دار اور وسائل جمع کرنا۔"), detail: LIFECYCLE[1] },
      { icon: Settings, title: T("Execute", "عمل درآمد"), body: T("Govern delivery to the required commercial and quality standards.", "مطلوبہ تجارتی اور معیاری تقاضوں کے مطابق کام کی نگرانی۔"), detail: LIFECYCLE[2] },
      { icon: BarChart3, title: T("Build", "تعمیر"), body: T("Create reusable assets, relationships and value for the next undertaking.", "اگلے منصوبے کے لیے قابلِ استعمال اثاثے اور تعلقات بنانا۔"), detail: LIFECYCLE[3] },
    ],
    cta: T("Explore the founding capability", "بنیادی صلاحیت دیکھیں"),
  },
  {
    id: "capability",
    label: T("Founding Capability", "بنیادی صلاحیت"),
    kicker: T("The founding capability", "بنیادی صلاحیت"),
    title: [T("The ability to bring", "شعبوں کو"), T("disciplines together.", "یکجا کرنے کی صلاحیت۔")],
    lead: T(
      "Commercial, technical and operational work rarely fails for lack of one skill. It fails at the joins. The founding capability is coordinating those disciplines toward one result.",
      "تجارتی، تکنیکی اور عملی کام اکثر کسی ایک مہارت کی کمی سے نہیں بلکہ جوڑوں پر ناکام ہوتا ہے۔ بنیادی صلاحیت ان شعبوں کو ایک نتیجے کی طرف مربوط کرنا ہے۔",
    ),
    hero: IMAGES.pr_p2_hero,
    strip: [IMAGES.pr_p2_commerce, IMAGES.pr_p2_probe, IMAGES.pr_p2_governance],
    tagline: T("One accountable thread through every discipline.", "ہر شعبے میں ایک جواب دہ تسلسل۔"),
    pillars: [
      { icon: LineChart, title: T("Commercial Development", "تجارتی ترقی"), body: T("Market analysis, business case and route to market.", "منڈی کا جائزہ، کاروباری جواز اور فروخت کا راستہ۔") },
      { icon: Database, title: T("Enterprise Systems", "ادارہ جاتی نظام"), body: T("Process, data and technology that hold at scale.", "عمل، ڈیٹا اور ٹیکنالوجی جو وسعت میں قائم رہیں۔") },
      { icon: Wrench, title: T("Technical Execution", "تکنیکی عمل"), body: T("Product engineering, manufacturing and quality.", "مصنوعات کی انجینئرنگ، تیاری اور معیار۔") },
      { icon: ClipboardCheck, title: T("Project Governance", "منصوبے کی نگرانی"), body: T("Structured delivery, controls and risk.", "منظم ترسیل، کنٹرول اور خطرہ۔") },
      { icon: Globe, title: T("Global Commerce", "عالمی تجارت"), body: T("Marketplaces, sourcing and cross-border operations.", "مارکیٹ پلیس، خریداری اور سرحد پار کام۔") },
    ],
    cta: T("Explore the economics", "معاشیات دیکھیں"),
  },
  {
    id: "economics",
    label: T("Economics", "معاشیات"),
    kicker: T("The economics of enterprise", "ادارے کی معاشیات"),
    title: [T("Better arrangements.", "بہتر انتظامات۔"), T("More productive capital.", "زیادہ پیداواری سرمایہ۔")],
    lead: T(
      "Dignitas improves commercial outcomes by finding viable undertakings, choosing the right arrangement for each capability and governing its execution against a measured return.",
      "Dignitas قابلِ عمل منصوبے تلاش کر کے، ہر صلاحیت کے لیے درست انتظام چن کر اور ناپے گئے منافع کے مطابق عمل کی نگرانی کر کے تجارتی نتائج بہتر بناتا ہے۔",
    ),
    hero: IMAGES.pr_p3_hero,
    strip: [IMAGES.pr_p3_port, IMAGES.pr_p3_caliper, IMAGES.pr_p3_warehouse],
    tagline: T("Commercial judgment that compounds value.", "تجارتی فیصلہ جو قدر بڑھاتا جائے۔"),
    pillars: [
      { icon: TrendingUp, econ: "util", title: T("Higher Utilisation", "بہتر استعمال"), body: T("More output from every invested asset.", "ہر لگائے گئے اثاثے سے زیادہ پیداوار۔") },
      { icon: Coins, econ: "increment", title: T("Incremental Return", "اضافی منافع"), body: T("Layer capabilities to widen margin and scale.", "صلاحیتوں کو جوڑ کر منافع اور وسعت بڑھانا۔") },
      { icon: RefreshCw, econ: "reuse", title: T("Reusable Capability", "دوبارہ قابلِ استعمال صلاحیت"), body: T("Build once, adapt across undertakings.", "ایک بار بنائیں، کئی منصوبوں کے مطابق ڈھالیں۔") },
      { icon: ShieldCheck, econ: "risk", title: T("Controlled Risk", "محدود خطرہ"), body: T("Validate, pilot and scale through defined gates.", "طے شدہ مراحل سے جانچ، آزمائش اور وسعت۔") },
    ],
    cta: T("Explore Dignitas with Sialkot", "سیالکوٹ کے ساتھ دیکھیں"),
  },
  {
    id: "sialkot",
    label: T("With Sialkot", "سیالکوٹ کے ساتھ"),
    kicker: T("An enterprise built with Sialkot", "سیالکوٹ کے ساتھ بنتا ادارہ"),
    title: [T("Industrial strength is", "صنعتی طاقت"), T("our starting point.", "ہمارا نقطۂ آغاز ہے۔")],
    lead: T(
      "Sialkot's manufacturing base, skilled trades and long export history are where Dignitas begins. The work is to build further on what the city already does well.",
      "سیالکوٹ کی صنعتی بنیاد، ہنر مند کاریگر اور طویل برآمدی تاریخ Dignitas کا آغاز ہیں۔ کام یہ ہے کہ شہر جو پہلے سے اچھا کرتا ہے اس پر مزید تعمیر ہو۔",
    ),
    hero: IMAGES.pr_p4_hero,
    strip: [IMAGES.pr_p4_surgical, IMAGES.pr_p4_football, IMAGES.pr_p4_leather, IMAGES.pr_p4_sewing],
    tagline: T("Build on what already works.", "جو چل رہا ہے اس پر تعمیر۔"),
    pillars: [
      { icon: Stethoscope, title: T("Surgical Instruments", "جراحی آلات"), body: T("Precision instruments and medical devices.", "باریک آلات اور طبی سامان۔") },
      { icon: Trophy, title: T("Sports Goods", "کھیلوں کا سامان"), body: T("Balls, gloves and equipment made for export.", "برآمد کے لیے گیندیں، دستانے اور سامان۔") },
      { icon: Briefcase, title: T("Leather Goods", "چمڑے کی مصنوعات"), body: T("Apparel, accessories and travel goods.", "ملبوسات، لوازمات اور سفری سامان۔") },
      { icon: Shirt, title: T("Textiles & Apparel", "کپڑا اور ملبوسات"), body: T("Technical and finished garments.", "تکنیکی اور تیار ملبوسات۔") },
      { icon: Plane, history: true, title: T("Trade Infrastructure", "تجارتی ڈھانچہ"), body: T("An international airport and export logistics.", "بین الاقوامی ہوائی اڈہ اور برآمدی ترسیل۔") },
    ],
    cta: T("Build what's next with Sialkot", "سیالکوٹ کے ساتھ اگلا قدم"),
  },
];


export const TAB_IDS = [...STAGE_TABS.map((t) => t.id), "founding"];
const FOUNDING_LABEL = T("Founding Proposition", "بانی تجویز");
const pad = (i: number) => String(i + 1).padStart(2, "0");


const modalOf = (src: string) => STRIP_MODALS[src];

function Stage({ tab, next }: { tab: StageTab; next: () => void }) {
  const { t } = useLocale();
  const [open, setOpen] = useState<number | null>(null);
  const d = open !== null ? tab.pillars[open]?.detail : undefined;
  const [modal, setModal] = useState<ReturnType<typeof modalOf>>();
  const [arr, setArr] = useState<number | null>(null);
  const [lots, setLots] = useState(240);
  const [driver, setDriver] = useState<Driver | null>(null);
  const [risk, setRisk] = useState<HTMLElement | null>(null);
  const [history, setHistory] = useState<HTMLElement | null>(null);
  const pickArr = (i: number) => setArr(arr === i ? null : i);
  return (
    <div className={`pt-stage pt-${tab.id}`}>
      <section className="pt-hero">
        <img src={tab.hero.src} alt="" />
        {HERO_MODALS[tab.id] && (
          <button type="button" className="pt-hero-btn" onClick={() => setModal(HERO_MODALS[tab.id])} aria-haspopup="dialog" aria-label={tab.hero.subject} />
        )}
        <div className="pt-hero-text">
          <p className="pt-kicker">{t(tab.kicker)}</p>
          <h2>
            {t(tab.title[0])}
            <br />
            {t(tab.title[1])}
          </h2>
          <p className="pt-lead">{t(tab.lead)}</p>
          {tab.id === "sialkot" && (
            <button type="button" className="pt-history" aria-haspopup="dialog" onClick={(e) => setHistory(e.currentTarget)}>
              What Sialkot has built together <span aria-hidden>↗</span>
            </button>
          )}
        </div>
        {tab.id === "economics" && <ArrangementTable selected={arr} onSelect={pickArr} />}
      </section>
      <div className={`pt-strip n${tab.strip.length}`}>
        {tab.strip.map((im) => (
          <figure key={im.src}>
            {modalOf(im.src) ? (
              <button type="button" className="pt-strip-btn" onClick={() => setModal(modalOf(im.src))} aria-haspopup="dialog">
                <img src={im.src} alt={im.subject} loading="lazy" style={{ objectPosition: im.focus }} />
              </button>
            ) : (
              <img src={im.src} alt={im.subject} loading="lazy" style={{ objectPosition: im.focus }} />
            )}
          </figure>
        ))}
      </div>
      {arr !== null && <ComparisonPanel selected={arr} lots={lots} setLots={setLots} onClose={() => setArr(null)} />}
      {modal && <ProspectusModal kind={modal} onClose={() => setModal(undefined)} />}
      <section className="pt-band">
        <p className="pt-tagline">{t(tab.tagline)}</p>
        <ul className={`pt-pillars n${tab.pillars.length}`}>
          {tab.pillars.map(({ icon: I, title, body, detail, econ, history: hist }, i) => (
            <li key={title.en} className={detail || econ || hist ? "has-detail" : undefined}>
              {hist ? (
                <button type="button" className="pt-pillar-btn" aria-haspopup="dialog" onClick={(e) => setHistory(e.currentTarget)}>
                  <I aria-hidden />
                  <h3>{t(title)}</h3>
                  <p>{t(body)}</p>
                  <span className="pt-econ-open">Explore the precedent ↗</span>
                </button>
              ) : econ ? (
                <button
                  type="button"
                  className="pt-pillar-btn"
                  {...(econ === "risk" ? { "aria-haspopup": "dialog" as const } : { "aria-expanded": driver === econ, "aria-controls": "econ-drivers" })}
                  onClick={(e) => (econ === "risk" ? setRisk(e.currentTarget) : setDriver(driver === econ ? null : econ))}
                >
                  <I aria-hidden />
                  <h3>{t(title)}</h3>
                  <p>{t(body)}</p>
                  <span className="pt-econ-open">{econ === "risk" ? "Explore the decision process +" : "Examine the economics +"}</span>
                </button>
              ) : detail ? (
                <button type="button" className="pt-pillar-btn" aria-expanded={open === i} aria-controls={`${tab.id}-detail`} onClick={() => setOpen(open === i ? null : i)}>
                  <I aria-hidden />
                  <h3>{t(title)}</h3>
                  <p>{t(body)}</p>
                  <span className="pt-plus" aria-hidden>+</span>
                </button>
              ) : (
                <>
                  <I aria-hidden />
                  <h3>{t(title)}</h3>
                  <p>{t(body)}</p>
                </>
              )}
            </li>
          ))}
        </ul>
        <button type="button" className="pt-cta" onClick={next}>
          <span>{t(tab.cta)}</span>
          <ArrowRight aria-hidden />
        </button>
      </section>
      {driver && <DriverPanel driver={driver} onClose={() => setDriver(null)} />}
      {risk && <RiskModal returnTo={risk} onClose={() => setRisk(null)} />}
      {history && <SialkotHistoryModal returnTo={history} onClose={() => setHistory(null)} />}
      {d && open !== null && (
        <section className="pt-detail" id={`${tab.id}-detail`} aria-labelledby={`${tab.id}-detail-title`}>
          <header>
            <span className="pt-dk">{t(T("Stage", "مرحلہ"))} {open + 1} / {tab.pillars.length} · {t(tab.pillars[open].title)}</span>
            <button type="button" className="pt-dclose" onClick={() => setOpen(null)}>{t(T("Close", "بند کریں"))} ×</button>
          </header>
          <div className="pt-dbody">
            <div>
              <h3 id={`${tab.id}-detail-title`}>{t(d.title)}</h3>
              <p>{t(d.argument)}</p>
              <p>{t(d.note)}</p>
            </div>
            <aside>
              <span className="pt-dk">{t(T("Illustrative undertaking / Industrial workwear", "مثالی منصوبہ / صنعتی ورک ویئر"))}</span>
              <h4>{t(d.caseTitle)}</h4>
              <p>{t(d.example)}</p>
              <div className="pt-decision">
                <strong>{t(T("Decision at this stage", "اس مرحلے کا فیصلہ"))}</strong>
                <span>{t(d.decision)}</span>
              </div>
            </aside>
          </div>
          <nav className="pt-dnav" aria-label={t(T("Lifecycle stages", "مراحل"))}>
            <button type="button" disabled={open === 0} onClick={() => setOpen(open - 1)}>← {open > 0 ? t(tab.pillars[open - 1].title) : ""}</button>
            <button type="button" disabled={open === tab.pillars.length - 1} onClick={() => setOpen(open + 1)}>{open < tab.pillars.length - 1 ? t(tab.pillars[open + 1].title) : ""} →</button>
          </nav>
        </section>
      )}
    </div>
  );
}

function Founding() {
  const { t } = useLocale();
  const im = IMAGES.pr_p5_boardroom;
  const [active, setActive] = useState<Contribution | null>(null);
  const [gov, setGov] = useState<HTMLElement | null>(null);
  const ids: Contribution[] = ["capital", "leadership", "capability"];
  const more = [T("Explore commitment", "عزم دیکھیں"), T("Explore responsibility", "ذمہ داری دیکھیں"), T("Explore contribution", "شراکت دیکھیں")];
  const contributions = [
    [T("Capital with purpose", "مقصد کے ساتھ سرمایہ"), T("Commit resources to defined undertakings, not an undifferentiated pool of ambition.", "وسائل طے شدہ منصوبوں کے لیے، کسی مبہم عزائم کے ذخیرے کے لیے نہیں۔")],
    [T("Operating leadership", "عملی قیادت"), T("Establish decision rights and delegated authority with experienced people.", "تجربہ کار افراد کے ساتھ فیصلے کے حقوق اور تفویض شدہ اختیار۔")],
    [T("Productive capability", "پیداواری صلاحیت"), T("Bring expertise, industrial relationships and access to resources into viable arrangements.", "مہارت، صنعتی تعلقات اور وسائل تک رسائی کو قابلِ عمل انتظامات میں لانا۔")],
  ];
  return (
    <div className="pt-founding">
      <section className="pf-split">
        <div className="pf-copy">
          <p className="pt-kicker dark">05 / {t(T("The founding proposition", "بانی تجویز"))}</p>
          <h2>
            {t(T("Build something that", "ایسا کچھ بنائیں جو"))}
            <br />
            {t(T("can outlast its founder.", "اپنے بانی سے آگے چلے۔"))}
          </h2>
          <p className="pf-lead">
            {t(T("Dignitas is being formed for people who want to establish productive undertakings together, with the authority, resources and independent leadership to deliver them.", "Dignitas ان لوگوں کے لیے بن رہا ہے جو مل کر پیداواری منصوبے قائم کرنا چاہتے ہیں، اختیار، وسائل اور خود مختار قیادت کے ساتھ۔"))}
          </p>
          <p className="pf-note">
            {t(T("Founding arrangements are negotiated. Non-foundational work is commissioned on merit through impartial competitive processes, where appropriate.", "بانی انتظامات باہمی گفت و شنید سے طے ہوتے ہیں۔ غیر بنیادی کام، جہاں موزوں ہو، غیر جانبدار مسابقتی عمل سے میرٹ پر دیا جاتا ہے۔"))}
          </p>
        </div>
        <figure className="pf-photo">
          <img src={im.src} alt={im.subject} />
          <button type="button" className="pf-doc" aria-haspopup="dialog" onClick={(e) => setGov(e.currentTarget)}>
            <small>{t(T("Founding arrangements", "بانی انتظامات"))}</small>
            <span>{t(T("How authority is established", "اختیار کیسے قائم ہوتا ہے"))} ↗</span>
          </button>
          <figcaption>{t(T("Illustration / A founding conversation", "تصویری خاکہ / ایک بانی گفتگو"))}</figcaption>
        </figure>
      </section>
      <section className="pf-band">
        <div>
          <p className="pt-kicker">{t(T("The contributions that matter", "اہم شراکتیں"))}</p>
          <ul>
            {contributions.map(([h, b], i) => (
              <li key={h.en}>
                <button type="button" className="pf-tile" aria-expanded={active === ids[i]} aria-controls="fg-detail" onClick={() => setActive(active === ids[i] ? null : ids[i])}>
                  <h3>{t(h)}</h3>
                  <p>{t(b)}</p>
                  <span className="pf-more">{t(more[i])} {active === ids[i] ? "−" : "+"}</span>
                </button>
              </li>
            ))}
          </ul>
        </div>
        <Link className="pf-card" to="/contact?intent=founding">
          <em>{t(T("A private invitation", "ایک نجی دعوت"))}</em>
          <span>{t(T("Discuss a founding contribution.", "بانی شراکت پر بات کریں۔"))}</span>
          <strong>
            {t(T("Begin a conversation", "گفتگو شروع کریں"))} <ArrowRight aria-hidden />
          </strong>
        </Link>
        {active && <ContributionDetail id={active} />}
        <p className="pf-foot">
          {t(T("An enterprise in formation. Founding terms are negotiated privately; this is not a public offering.", "زیرِ تشکیل ادارہ۔ بانی شرائط نجی طور پر طے ہوتی ہیں؛ یہ عوامی پیشکش نہیں۔"))}
        </p>
      </section>
      {gov && <FoundingGovernanceModal returnTo={gov} onClose={() => setGov(null)} />}
    </div>
  );
}

export function ProspectusTabs() {
  const { t } = useLocale();
  const [params, setParams] = useSearchParams();
  const raw = params.get("tab");
  const active = raw && TAB_IDS.includes(raw) ? raw : TAB_IDS[0];
  const go = (id: string) => {
    setParams((p) => { const n = new URLSearchParams(p); n.set("tab", id); return n; }, { replace: false });
    document.getElementById("prospectus-tabs")?.scrollIntoView?.({ block: "start" });
  };
  const labels = [...STAGE_TABS.map((s) => s.label), FOUNDING_LABEL];
  const idx = TAB_IDS.indexOf(active);
  const onKey = (e: React.KeyboardEvent) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    const d = (e.key === "ArrowRight") !== (document.documentElement.dir === "rtl") ? 1 : -1;
    const n = (idx + d + TAB_IDS.length) % TAB_IDS.length;
    go(TAB_IDS[n]);
    requestAnimationFrame(() => document.getElementById(`pt-tab-${TAB_IDS[n]}`)?.focus());
  };
  return (
    <div className="pt" id="prospectus-tabs">
      <nav className="pt-nav" aria-label={t(T("Prospectus sections", "پراسپیکٹس کے حصے"))}>
        <span className="pt-mark"><em>{t(T("Prospectus", "پراسپیکٹس"))}</em></span>
        <div role="tablist" onKeyDown={onKey}>
          {TAB_IDS.map((id, i) => (
            <button
              key={id}
              id={`pt-tab-${id}`}
              role="tab"
              type="button"
              aria-selected={id === active}
              aria-controls="pt-panel"
              tabIndex={id === active ? 0 : -1}
              onClick={() => go(id)}
            >
              <span>{pad(i)}</span> {t(labels[i])}
            </button>
          ))}
        </div>
      </nav>
      <div id="pt-panel" role="tabpanel" aria-labelledby={`pt-tab-${active}`} key={active} className="pt-panel">
        {idx < STAGE_TABS.length ? (
          <Stage tab={STAGE_TABS[idx]} next={() => go(TAB_IDS[idx + 1])} />
        ) : (
          <Founding />
        )}
      </div>
    </div>
  );
}
