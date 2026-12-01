import { Link, useLocation } from "react-router-dom";
import { ArrowRight, ArrowDown } from "lucide-react";
import { Action, Head } from "./Shell";
import { programmes } from "./content";
import { disposition, intentLabels, type Intent } from "./routes";
import { UrduSummary } from "./UrduSummary";
import { ProspectusTabs } from "./ProspectusTabs";
import { PostProductionAlternatives } from "./Cases";
import { EnterpriseSpreads } from "./EnterpriseSpreads";
import { useLocale } from "./locale";
import { useTalkHref } from "./Direct";
import machinery from "@/assets/prosp-machinist.jpg";
import camera from "@/assets/prosp-camera.jpg";
import cad from "@/assets/prosp-cad.jpg";
import research from "@/assets/prosp-research.jpg";

function Montage({ compact = false }: { compact?: boolean }) {
  return (
    <figure className={compact ? "montage compact" : "montage"}>
      <div className="montage-images">
        <img src={machinery} alt="Conceptual machining scene" />
        <img src={cad} alt="Conceptual product design screen" />
        <img src={camera} alt="Conceptual photographic production equipment" />
      </div>
      <figcaption>
        Conceptual imagery · Industry, product development and creative
        production. Not Dignitas facilities or operational evidence.
      </figcaption>
    </figure>
  );
}
function Entries() {
  const entries: [Intent, string][] = [
    ["requirement", "An outcome you need delivered."],
    ["capability", "Expertise, resources or access you can offer."],
    ["opportunity", "A commercial proposition worth evaluating."],
    ["professional", "Your practice and relevant experience."],
    ["leadership", "Operating responsibility you could take."],
    ["founding", "A private conversation about building the enterprise."],
  ];
  return (
    <div className="intent-list">
      {entries.map(([intent, detail], i) => (
        <Link key={intent} to={`/contact?intent=${intent}`}>
          <span className="entry-number">0{i + 1}</span>
          <div>
            <h3>{intentLabels[intent]}</h3>
            <p>{detail}</p>
          </div>
          <ArrowRight aria-hidden="true" />
        </Link>
      ))}
    </div>
  );
}
function ArrowUpRightIcon() {
  return <ArrowRight aria-hidden="true" />;
}
const EX = {
  kicker: { en: "How We Work", ur: "طریقۂ کار" },
  h1a: { en: "What to expect", ur: "ہم سے بات کریں" },
  h1b: { en: "when you talk to us.", ur: "تو کیا ہوتا ہے۔" },
  lead: {
    en: "You tell us what you want to get done. We help you obtain what the job needs, and coordinate the contracted work where that is warranted. You do not need to learn our method first.",
    ur: "آپ بتاتے ہیں کہ کون سا کام کروانا ہے۔ کام کے لیے جو درکار ہو، ہم اسے حاصل کرنے میں مدد کرتے ہیں، اور ضرورت ہو تو طے شدہ کام کی نگرانی بھی کرتے ہیں۔ آپ کو پہلے ہمارا طریقہ سمجھنے کی ضرورت نہیں۔",
  },
  steps: [
    { h: { en: "Talk to us", ur: "بات کریں" }, p: { en: "Tell us in plain words what you need. WhatsApp, email or a call. Starting the conversation is free.", ur: "سادہ الفاظ میں بتائیں کہ کیا چاہیے۔ واٹس ایپ، ای میل یا فون۔ بات شروع کرنے کی کوئی فیس نہیں۔" } },
    { h: { en: "Agree scope and fee", ur: "دائرہ کار اور فیس طے کریں" }, p: { en: "If the job is clear, we quote it. If it needs investigation first, we propose a paid pre-feasibility study. Diagnosis is not given free, and nothing substantive starts before scope and fee are agreed.", ur: "کام واضح ہو تو ہم قیمت بتاتے ہیں۔ پہلے جانچ ضروری ہو تو معاوضے پر ابتدائی جائزہ تجویز کرتے ہیں۔ تشخیص مفت نہیں ہوتی، اور دائرہ کار اور فیس طے ہونے سے پہلے اصل کام شروع نہیں ہوتا۔" } },
    { h: { en: "We investigate or carry it out", ur: "ہم جانچتے یا کام کرواتے ہیں" }, p: { en: "We identify and qualify what the job needs: people, equipment, technology, premises, suppliers, customers or capital relationships. Where it is warranted, we coordinate the contracted work.", ur: "کام کے لیے جو درکار ہو ہم اس کی نشاندہی کرتے اور اسے پرکھتے ہیں: لوگ، مشینری، ٹیکنالوجی، جگہ، سپلائر، گاہک یا سرمائے کے تعلقات۔ جہاں ضرورت ہو، طے شدہ کام کی نگرانی کرتے ہیں۔" } },
    { h: { en: "You get an outcome", ur: "آپ کو نتیجہ ملتا ہے" }, p: { en: "The agreed result. After a study, a plain recommendation: stop, pilot or proceed in full. We may also decline, and say so.", ur: "طے شدہ نتیجہ۔ جائزے کے بعد صاف مشورہ: روک دیں، آزمائشی طور پر کریں یا مکمل کریں۔ ہم معذرت بھی کر سکتے ہیں، اور صاف بتا دیتے ہیں۔" } },
  ],
  limits: {
    en: "We do not necessarily own the resources we find, and we do not promise financing, availability, customer volume or returns. Both sides qualify each other, and each engagement has its own contract.",
    ur: "ضروری نہیں کہ جو وسائل ہم ڈھونڈیں وہ ہماری ملکیت ہوں، اور ہم سرمائے، دستیابی، گاہکوں کی تعداد یا منافع کا وعدہ نہیں کرتے۔ دونوں فریق ایک دوسرے کو پرکھتے ہیں، اور ہر کام کا اپنا معاہدہ ہوتا ہے۔",
  },
  talk: { en: "Talk to us", ur: "ہم سے بات کریں" },
  work: { en: "See examples of our work", ur: "ہمارے کام کی مثالیں دیکھیں" },
};
const CM = {
  kicker: { en: "The work itself", ur: "اصل کام" },
  h: { en: "What you can", ur: "آپ کون سا کام" },
  em: { en: "commission.", ur: "کروا سکتے ہیں۔" },
  lead: {
    en: "Six kinds of work. An engagement may be one of them or several in sequence. Each ends in something you can hold us to.",
    ur: "کام کی چھ قسمیں۔ کوئی معاہدہ ان میں سے ایک پر مشتمل ہو سکتا ہے یا کئی پر، ترتیب وار۔ ہر ایک کا نتیجہ ایسا ہوتا ہے جس کا آپ ہم سے حساب لے سکیں۔",
  },
  get: { en: "You receive", ur: "آپ کو ملتا ہے" },
  types: [
    { h: { en: "Resource search and qualification", ur: "وسائل کی تلاش اور جانچ" }, p: { en: "We look for the people, equipment, suppliers or premises a job needs, including ones neither of us knows yet.", ur: "کام کے لیے درکار لوگ، مشینری، سپلائر یا جگہ ہم تلاش کرتے ہیں، وہ بھی جنہیں ابھی نہ آپ جانتے ہیں نہ ہم۔" }, d: { en: "Suitable candidates, the documented evidence for each, their costs and their limitations.", ur: "موزوں امیدوار، ہر ایک کا دستاویزی ثبوت، ان کی لاگت اور ان کی حدود۔" } },
    { h: { en: "Commercial investigation", ur: "کاروباری جانچ" }, p: { en: "Before money is committed, we examine whether the thing is worth doing and how else it could be done.", ur: "پیسہ لگانے سے پہلے ہم جانچتے ہیں کہ کام کرنے کے لائق ہے یا نہیں، اور اسے اور کس طرح کیا جا سکتا ہے۔" }, d: { en: "The alternatives, their economics, and a recommended decision, even when that decision is to stop.", ur: "متبادل راستے، ان کا حساب، اور ایک واضح مشورہ، چاہے وہ مشورہ رک جانے کا ہو۔" } },
    { h: { en: "Procurement", ur: "خریداری" }, p: { en: "We negotiate with the chosen sources and coordinate the purchase through to delivery.", ur: "منتخب ذرائع سے ہم شرائط طے کرتے ہیں اور خریداری کو فراہمی تک مربوط کرتے ہیں۔" }, d: { en: "Negotiated arrangements and a coordinated acquisition.", ur: "طے شدہ شرائط اور مربوط خریداری۔" } },
    { h: { en: "Market development", ur: "منڈی کی تیاری" }, p: { en: "Defined outreach and client-acquisition work for what you sell.", ur: "آپ جو بیچتے ہیں اس کے لیے متعین رابطہ کاری اور گاہکوں کے حصول کا کام۔" }, d: { en: "The agreed work, carried out and reported. No number of customers is promised.", ur: "طے شدہ کام، مکمل اور رپورٹ کے ساتھ۔ گاہکوں کی کسی تعداد کا وعدہ نہیں۔" } },
    { h: { en: "Managed execution", ur: "کام کی ذمہ دارانہ تکمیل" }, p: { en: "We take a defined responsibility for getting the job done through the people and suppliers it requires.", ur: "کام کے لیے درکار لوگوں اور سپلائرز کے ذریعے اسے مکمل کروانے کی متعین ذمہ داری ہم لیتے ہیں۔" }, d: { en: "Milestones, and a result accepted against criteria agreed at the start.", ur: "سنگِ میل، اور ایسا نتیجہ جو شروع میں طے شدہ معیار پر قبول کیا جائے۔" } },
    { h: { en: "Venture development", ur: "نئے کاروبار کی تیاری" }, p: { en: "For a new business or line of business: a scoped investigation, then the arrangements needed to carry it out.", ur: "نئے کاروبار یا کاروبار کی نئی شاخ کے لیے: متعین دائرے کی جانچ، پھر اسے عمل میں لانے کے لیے درکار انتظامات۔" }, d: { en: "A scoped investigation and arrangements for execution. Financing is not promised.", ur: "متعین جانچ اور عمل درآمد کے انتظامات۔ سرمائے کا وعدہ نہیں۔" } },
  ],
  note: {
    en: "These are kinds of work, not departments, stock or fixed packages. Deliverables and fees are agreed for each engagement, and we publish no prices. We do not sell from a standing list of suppliers: finding and qualifying resources that are not yet known is work you can commission in its own right.",
    ur: "یہ کام کی قسمیں ہیں؛ شعبے، تیار مال یا مقررہ پیکج نہیں۔ ہر معاہدے میں نتائج اور فیس الگ سے طے ہوتی ہے، اور ہم قیمتیں شائع نہیں کرتے۔ ہم سپلائرز کی کسی تیار فہرست سے نہیں بیچتے: جو وسائل ابھی معلوم نہیں انہیں ڈھونڈنا اور پرکھنا بذاتِ خود ایسا کام ہے جو آپ کروا سکتے ہیں۔",
  },
  ask: { en: "Ask about your case", ur: "اپنے معاملے پر بات کریں" },
  topic: { en: "commissioning work", ur: "کام کروانے" },
};
const BG = {
  kicker: { en: "Background reading", ur: "مزید مطالعہ" },
  h: { en: "The thinking behind the practice", ur: "اس طریقے کے پیچھے سوچ" },
  p: {
    en: "Three essays on why this work is possible, how an idea becomes an undertaking, and how people could take part as Dignitas forms. You do not need them to commission work.",
    ur: "تین مضامین: یہ کام کیوں ممکن ہے، ایک خیال منصوبہ کیسے بنتا ہے، اور Dignitas کی تشکیل میں لوگ کیسے شریک ہو سکتے ہیں۔ کام کروانے کے لیے انہیں پڑھنا ضروری نہیں۔",
  },
  only: { en: "This section is in English only.", ur: "یہ حصہ فی الحال صرف انگریزی میں ہے۔" },
  plans: { en: "Founding Plans", ur: "تشکیلی منصوبے" },
};
function Commission() {
  const { t } = useLocale();
  const talk = useTalkHref();
  return (
    <section className="commission" id="commission" aria-labelledby="commission-title">
      <div className="wrap">
        <div className="commission-head">
          <div>
            <p className="kicker">{t(CM.kicker)}</p>
            <h2 id="commission-title">{t(CM.h)} <em>{t(CM.em)}</em></h2>
          </div>
          <p>{t(CM.lead)}</p>
        </div>
        <dl className="commission-list">
          {CM.types.map((w) => (
            <div key={w.h.en}>
              <dt>{t(w.h)}</dt>
              <dd>{t(w.p)}</dd>
              <dd className="commission-get"><span>{t(CM.get)}</span> {t(w.d)}</dd>
            </div>
          ))}
        </dl>
        <div className="commission-foot">
          <p>{t(CM.note)}</p>
          <a className="direct-alt" href={talk("need", CM.topic)} target="_blank" rel="noreferrer" data-direct="whatsapp">{t(CM.ask)}</a>
        </div>
      </div>
    </section>
  );
}
function Background() {
  const { t } = useLocale();
  return (
    <header className="background-head" id="background">
      <div className="wrap">
        <p className="kicker">{t(BG.kicker)}</p>
        <h2>{t(BG.h)}</h2>
        <p>{t(BG.p)} <span className="background-only">{t(BG.only)}</span> <Link className="text-link" to="/prospectus">{t(BG.plans)}</Link></p>
      </div>
    </header>
  );
}
function Expect() {
  const { t } = useLocale();
  const talk = useTalkHref();
  return (
    <section className="feature expect" aria-labelledby="expect-title">
      <div className="wrap">
        <div className="expect-head">
          <div>
            <p className="kicker">{t(EX.kicker)}</p>
            <h1 id="expect-title">{t(EX.h1a)} <em>{t(EX.h1b)}</em></h1>
          </div>
          <p>{t(EX.lead)}</p>
        </div>
        <ol className="expect-steps">
          {EX.steps.map((s, i) => (
            <li key={s.h.en}>
              <span className="expect-n" aria-hidden="true">{`0${i + 1}`}</span>
              <h2>{t(s.h)}</h2>
              <p>{t(s.p)}</p>
            </li>
          ))}
        </ol>
        <div className="expect-foot">
          <p>{t(EX.limits)}</p>
          <a className="home-btn is-gold" href={talk("need")} target="_blank" rel="noreferrer" data-direct="whatsapp">{t(EX.talk)}</a>
          <Link className="direct-alt" to="/undertakings">{t(EX.work)}</Link>
        </div>
      </div>
    </section>
  );
}
export function Enterprise() {
  return (
    <>
      <Head
        title="How We Work"
        description="What you can commission from Dignitas: resource search and qualification, commercial investigation, procurement, market development, managed execution and venture development, each with an agreed scope and fee."
      />
      <Expect />
      <Commission />
      <Background />
      <EnterpriseSpreads />
    </>
  );
}

export function EconomicTable() {
  return (
    <div
      className="table-scroll"
      role="region"
      aria-label="Economic alternatives"
      tabIndex={0}
    >
      <table className="economic-table">
        <caption>Compare the whole arrangement, not just the fee.</caption>
        <thead>
          <tr>
            <th scope="col">Alternative</th>
            <th scope="col">Where it can work well</th>
            <th scope="col">What to evaluate</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <th scope="row">Keep work in-house</th>
            <td>Strong existing people and repeatable demand</td>
            <td>Available capacity, specialist gaps and opportunity cost</td>
          </tr>
          <tr>
            <th scope="row">Contract specialists directly</th>
            <td>Clear scopes with manageable interfaces</td>
            <td>Coordination, acceptance and responsibility for handovers</td>
          </tr>
          <tr>
            <th scope="row">Commission an integrator</th>
            <td>Coupled work needing one accountable scope</td>
            <td>Incremental value, delivery risk, rights and exit options</td>
          </tr>
          <tr>
            <th scope="row">Build or own a capability</th>
            <td>Repeated use can justify sustained investment</td>
            <td>
              Utilisation, capital exposure, operating leadership and
              alternatives
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}
export function FormationDiagram() {
  return (
    <div className="formation-diagram">
      <div>
        <h3>Establishing a programme</h3>
        <ol>
          {[
            [
              "RFI discovery",
              "Learn what exists and what arrangements are possible.",
            ],
            [
              "Feasibility",
              "Compare configurations, economics and acceptance criteria.",
            ],
            ["Authorisation", "Approve a configuration—or stop."],
            [
              "Competitive procurement",
              "RFPs for non-foundational work as appropriate.",
            ],
            ["Contract & delivery", "Execute against agreed responsibilities."],
          ].map(([a, b]) => (
            <li key={a}>
              <strong>{a}</strong>
              <span>{b}</span>
              <ArrowDown aria-hidden="true" />
            </li>
          ))}
        </ol>
        <p className="margin-note">
          RFI scope and circulation require separate approval. No public RFI is
          open here.
        </p>
      </div>
      <div className="inquiry-track">
        <h3>An individual requirement</h3>
        <p>Start with the customer’s actual need.</p>
        <p>Available capability → scoped quotation.</p>
        <p>
          Unresolved problem → paid pre-feasibility → stop, pilot or full
          feasibility.
        </p>
        <p>Decline when the alternative is better.</p>
        <Action to="/contact?intent=requirement">Discuss a requirement</Action>
      </div>
    </div>
  );
}
export function Prospectus() {
  const { t } = useLocale();
  return (
    <>
      <Head
        title="Founding Plans"
        description="Why Dignitas is being formed, the capabilities it brings together, its commercial economics, Sialkot's industrial base and possible founding contributions."
      />
      <h1 className="sr-only">{t({ en: "Founding Plans", ur: "تشکیلی منصوبے" })}</h1>
      <ProspectusTabs />
      <p className="wrap margin-note">{t({ en: "Images are illustrations, not evidence of Dignitas facilities or completed work.", ur: "تصاویر تمثیلی ہیں، Dignitas کی سہولیات یا مکمل شدہ کام کا ثبوت نہیں۔" })}</p>
    </>
  );
}
export function Programmes() {
  return (
    <>
      <Head
        title="Formation priorities"
        description="The eight tentative December 2026 work packages. Formation priorities, not funded projects, public RFIs, tenders or job offers."
      />
      <UrduSummary page="programmes" />
      <section className="feature">
        <div className="wrap section-space">
          <p className="kicker">
            Programmes / Tentative December 2026 work packages
          </p>
          <h1 className="display">
            First, establish
            <br />
            <em>the capability to act.</em>
          </h1>
          <p className="lead-copy narrow">
            These priorities guide formation and evaluation. They are not funded
            projects, tenders or job offers. No public RFI is open.
          </p>
          <Montage compact />
        </div>
      </section>
      <section className="wrap section-space">
        <div className="programme-list">
          {programmes.map(([code, title, detail]) => (
            <div key={code}>
              <span className="programme-code">{code}</span>
              <h2>{title}</h2>
              <p>{detail}</p>
            </div>
          ))}
        </div>
      </section>
      <PostProductionAlternatives />
      <section className="comparison-band">
        <div className="wrap section-space">
          <p className="kicker">How a priority becomes a programme</p>
          <h2>
            Discover what is possible
            <br />
            before committing resources.
          </h2>
          <FormationDiagram />
        </div>
      </section>
      <section className="wrap section-space editorial-pair">
        <div>
          <p className="kicker">A separate conversation</p>
          <h2>
            Have a capability
            <br />
            or an opportunity?
          </h2>
        </div>
        <div>
          <p>
            You can prepare a general proposal for a private conversation. It is
            not a response to a public RFI and creates no entitlement to work.
          </p>
          <div className="article-actions">
            <Action to="/contact?intent=capability">Offer a capability</Action>
            <Action quiet to="/contact?intent=opportunity">
              Propose an opportunity
            </Action>
          </div>
        </div>
      </section>
    </>
  );
}
export function Participate() {
  return (
    <>
      <Head
        title="Participate"
        description="Begin a capability, opportunity, professional, leadership or private founding conversation with Dignitas."
      />
      <UrduSummary page="participate" />
      <section className="wrap section-space">
        <p className="kicker">Participation / A concrete contribution</p>
        <h1 className="display">
          Begin with what
          <br />
          <em>you can contribute.</em>
        </h1>
        <p className="lead-copy narrow">
          Expertise, resources, commercial judgement or operating
          responsibility. Choose the conversation that fits your purpose.
        </p>
        <Entries />
        <p className="preview-note">
          These are private enquiry paths, not applications for advertised jobs,
          tenders or shares.
        </p>
      </section>
    </>
  );
}
export function Founding() {
  return (
    <>
      <Head
        title="Founding conversation"
        description="Dignitas is in founder-led formation. Discuss operating leadership and institutional contribution privately; no share offer or investment solicitation."
      />
      <section className="feature">
        <div className="wrap section-space founding-grid">
          <div>
            <p className="kicker">Institutional formation</p>
            <h1 className="display">
              Build an enterprise
              <br />
              <em>that can stand independently.</em>
            </h1>
            <p className="lead-copy">
              Leadership and governance must turn founder-led work into
              accountable operating capability.
            </p>
            <Action to="/contact?intent=founding">
              Private founding conversation
            </Action>
          </div>
          <div lang="ur" dir="rtl" className="urdu-founding">
            <p>ادارے کی تشکیل</p>
            <h2>
              ایک ایسا ادارہ جو بانی کی روزانہ موجودگی کے بغیر کام کر سکے۔
            </h2>
            <p>
              قیادت، ذمہ داری اور ادارے کی تشکیل میں ممکنہ تعاون پر نجی گفتگو
              کیجیے۔ یہ حصص یا سرمایہ کاری کی پیشکش نہیں ہے۔
            </p>
          </div>
        </div>
      </section>
      <section className="wrap section-space editorial-pair">
        <div>
          <p className="kicker">What is being formed</p>
          <h2>
            Authority must match
            <br />
            responsibility.
          </h2>
        </div>
        <div>
          <p>
            Founding agreements, governance, delegated decisions and operating
            leadership are formation work. Precise ownership and governance
            terms are not settled and are discussed privately.
          </p>
          <p>
            Experienced contributors may bring specialist authority, operational
            leadership or resources. A conversation begins by understanding
            their contribution and the arrangements they seek—not by offering a
            predetermined role.
          </p>
          <p>
            This page is not an offer of shares or a request for investment.
            Current founder activity and future institutional arrangements
            remain distinct.
          </p>
          <Link className="text-link" to="/prospectus?tab=founding">
            Read the founding argument <ArrowRight />
          </Link>
        </div>
      </section>
      <figure className="wrap founding-image">
        <img
          src={research}
          alt="Conceptual research materials and desk"
          loading="lazy"
        />
        <figcaption>
          Conceptual illustration · Not Dignitas premises.
        </figcaption>
      </figure>
    </>
  );
}
export function Unavailable() {
  const { pathname } = useLocation();
  const archived = disposition(pathname).kind === "archived";
  return (
    <>
      <Head
        title={archived ? "Archived page" : "Page not found"}
        description="This page is unavailable. Explore the current enterprise or prepare an enquiry."
        noindex
      />
      <UrduSummary page="unavailable" />
      <section className="wrap section-space unavailable">
        <p className="kicker">
          {archived ? "Archived public page" : "Page not found"}
        </p>
        <h1 className="display">
          {archived
            ? "This earlier page is no longer available."
            : "We could not find that page."}
        </h1>
        <p>
          The current site presents Dignitas as an enterprise in formation.
          Earlier offers and prototype pages are not current commercial
          commitments.
        </p>
        <div className="article-actions">
          <Action to="/">Go to the current website</Action>
          <Action quiet to="/contact?intent=requirement">
            Discuss a requirement
          </Action>
        </div>
      </section>
    </>
  );
}
