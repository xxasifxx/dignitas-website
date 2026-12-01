import { useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Mail } from "lucide-react";
import { Head } from "./Shell";
import { CONTACT } from "./routes";
import { TalkLink } from "./Direct";
import { SCHOOL_ESSAY as E } from "./essays";
import { useLocale, type Text } from "./locale";
import "./direct.css";

const N = {
  kicker: { en: "Newsletter", ur: "نیوز لیٹر" },
  h1b: { en: "A publication on productive enterprise.", ur: "پیداواری کاروبار پر ایک اشاعت۔" },
  dek: {
    en: "Essays and studies on how useful things get made, financed and governed. Written to be argued with, and published when ready.",
    ur: "اس بارے میں مضامین اور مطالعے کہ مفید چیزیں کیسے بنتی ہیں، ان پر سرمایہ کیسے لگتا ہے اور انہیں کیسے چلایا جاتا ہے۔ اس لیے لکھے گئے کہ ان پر بحث ہو، اور تیار ہونے پر شائع ہوں گے۔",
  },
  status: { en: "No issue has been published yet", ur: "ابھی کوئی شمارہ شائع نہیں ہوا" },
  tag: { en: "Editorial preview", ur: "ادارتی پیش منظر" },
  subject: { en: "Departments", ur: "شعبے" },
  kind: { en: "Kind", ur: "نوعیت" },
  kindV: { en: "Essay. A general argument, not a study of any school.", ur: "مضمون۔ ایک عمومی دلیل، کسی اسکول کا مطالعہ نہیں۔" },
  state: { en: "Status", ur: "صورتِ حال" },
  stateV: { en: "Draft under review. Not a published issue.", ur: "زیرِ نظرِ ثانی مسودہ۔ شائع شدہ شمارہ نہیں۔" },
  read: { en: "Read the draft", ur: "مسودہ پڑھیں" },
  contents: { en: "In this draft", ur: "اس مسودے میں" },
  back: { en: "Newsletter", ur: "نیوز لیٹر" },
  aboutH: { en: "About this draft", ur: "اس مسودے کے بارے میں" },
  about: {
    en: "This is an editorial draft, shown for review before publication. It is a general argument. It describes no particular school, reports no study or result, and contains no figures. It may change.",
    ur: "یہ ایک ادارتی مسودہ ہے، جو اشاعت سے پہلے نظرِ ثانی کے لیے دکھایا گیا ہے۔ یہ ایک عمومی دلیل ہے۔ اس میں کسی خاص اسکول کا ذکر نہیں، کسی مطالعے یا نتیجے کی رپورٹ نہیں، اور کوئی اعداد و شمار نہیں۔ اس میں تبدیلی ہو سکتی ہے۔",
  },
  study: { en: "Have this examined for a particular school", ur: "کسی خاص اسکول کے لیے اس کی جانچ کروائیں" },
  studyNote: { en: "That is a commissioned study, with its own scope and fee.", ur: "یہ معاوضے پر ہونے والا مطالعہ ہے، جس کا اپنا دائرہ کار اور فیس ہوتی ہے۔" },
  studyTopic: { en: "a study of improving an existing school", ur: "ایک موجودہ اسکول کی بہتری کے مطالعے" },
  covers: { en: "Departments", ur: "شعبے" },
  coversNote: { en: "Research and argument, not a list of services or a record of client work.", ur: "تحقیق اور دلیل؛ خدمات کی فہرست یا گاہکوں کے کام کا ریکارڈ نہیں۔" },
  subjects: [
    [{ en: "Enterprise", ur: "کاروبار" }, { en: "How particular businesses work, and what would change their economics.", ur: "خاص کاروبار کیسے چلتے ہیں، اور ان کی معاشیات کس چیز سے بدلے گی۔" }],
    [{ en: "Capital", ur: "سرمایہ" }, { en: "Where money could be put to productive use, and on what terms it comes back.", ur: "پیسہ کہاں پیداواری کام میں لگ سکتا ہے، اور کن شرائط پر واپس آتا ہے۔" }],
    [{ en: "Technology", ur: "ٹیکنالوجی" }, { en: "What new tools make practical, and for whom.", ur: "نئے اوزار کیا ممکن بناتے ہیں، اور کس کے لیے۔" }],
    [{ en: "Institutions", ur: "ادارے" }, { en: "Schools, standards and the arrangements that let people rely on one another.", ur: "اسکول، معیارات اور وہ انتظامات جن کی بدولت لوگ ایک دوسرے پر بھروسا کر سکتے ہیں۔" }],
  ] as [Text, Text][],
  regKicker: { en: "First issue", ur: "پہلا شمارہ" },
  regTitle: { en: "Register interest by email", ur: "ای میل سے دلچسپی درج کریں" },
  regExplain: {
    en: "This opens your own email app with a short message to us, which you send yourself. It is not an automatic subscription and there is no mailing list yet. Sending it tells us you would like to hear when the first issue is ready.",
    ur: "اس سے آپ کی اپنی ای میل ایپ میں ہمارے نام ایک مختصر پیغام کھلتا ہے، جسے آپ خود بھیجتے ہیں۔ یہ خودکار سبسکرپشن نہیں اور ابھی کوئی میلنگ لسٹ موجود نہیں۔ اسے بھیجنے سے ہمیں معلوم ہوتا ہے کہ آپ پہلے شمارے کی اطلاع چاہتے ہیں۔",
  },
  regCta: { en: "Open an email to register interest", ur: "دلچسپی درج کرنے کے لیے ای میل کھولیں" },
  mailSubject: { en: "Newsletter interest", ur: "نیوز لیٹر میں دلچسپی" },
  mailBody: { en: "Please let me know when the first issue of the Dignitas newsletter is published.", ur: "براہِ کرم Dignitas نیوز لیٹر کا پہلا شمارہ شائع ہونے پر مجھے اطلاع دیں۔" },
};

function useMailto() {
  const { t } = useLocale();
  return `mailto:${CONTACT.email}?subject=${encodeURIComponent(t(N.mailSubject))}&body=${encodeURIComponent(t(N.mailBody))}`;
}

function Rail({ children }: { children?: React.ReactNode }) {
  const { t } = useLocale();
  return (
    <div className="nl-rail">
      <p className="nl-tag">{t(N.tag)}</p>
      <dl>
        <div><dt>{t(N.subject)}</dt><dd>{t(E.departments)}</dd></div>
        <div><dt>{t(N.kind)}</dt><dd>{t(N.kindV)}</dd></div>
        <div><dt>{t(N.state)}</dt><dd>{t(N.stateV)}</dd></div>
      </dl>
      {children}
    </div>
  );
}

export default function Newsletter() {
  const { t } = useLocale();
  const mailto = useMailto();
  return (
    <div className="nl">
      <Head
        title="A publication on productive enterprise"
        description="Dignitas — a publication on productive enterprise: essays and studies on enterprise, capital, technology and institutions. No issue has been published yet."
      />
      <header className="feature nl-mast">
        <div className="wrap nl-mast-grid">
          <div>
            <p className="kicker">{t(N.kicker)}</p>
            <h1><span dir="ltr">Dignitas</span> <em>{t(N.h1b)}</em></h1>
          </div>
          <div>
            <p className="nl-dek">{t(N.dek)}</p>
            <p className="nl-status">{t(N.status)}</p>
          </div>
        </div>
      </header>

      <article className="wrap nl-feature section-space" aria-labelledby="nl-feature-title">
        <Rail />
        <div>
          <h2 id="nl-feature-title"><Link to={E.path}>{t(E.title)}</Link></h2>
          <p className="nl-feature-dek">{t(E.dek)}</p>
          <div className="nl-cols is-single">
            <p>{t(E.standfirst)}</p>
          </div>
          <Link className="text-link nl-read" to={E.path}>{t(N.read)} <ArrowRight aria-hidden="true" className="flip-rtl" /></Link>
        </div>
      </article>

      <section className="wrap nl-subjects" aria-labelledby="nl-covers">
        <div className="nl-subjects-head">
          <h2 id="nl-covers">{t(N.covers)}</h2>
          <p className="margin-note">{t(N.coversNote)}</p>
        </div>
        <ol>
          {N.subjects.map(([h, p], i) => (
            <li key={h.en}>
              <span aria-hidden="true">{`0${i + 1}`}</span>
              <h3>{t(h)}</h3>
              <p>{t(p)}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="feature nl-register" aria-labelledby="nl-register-title">
        <div className="wrap nl-register-grid">
          <div>
            <p className="kicker">{t(N.regKicker)}</p>
            <h2 id="nl-register-title">{t(N.regTitle)}</h2>
          </div>
          <div>
            <p className="nl-explain">{t(N.regExplain)}</p>
            <a className="home-btn is-gold" href={mailto} data-direct="email"><Mail aria-hidden="true" /> {t(N.regCta)}</a>
          </div>
        </div>
      </section>
    </div>
  );
}

/** Unpublished editorial draft: readable and shareable for review, kept out of search indexes and the sitemap. */
export function NewsletterDraft() {
  const { t } = useLocale();
  const mailto = useMailto();
  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (id) document.getElementById(id)?.scrollIntoView?.();
  }, []);
  return (
    <div className="nl nl-essay">
      <Head
        noindex
        title={`${E.title.en} (editorial draft)`}
        description="An editorial draft from Dignitas on financing improvements in an existing school rather than building a new one. A general argument under review, not a published issue or a study."
      />
      <header className="feature nl-mast nl-essay-mast">
        <div className="wrap">
          <p className="kicker"><Link to="/newsletter">{t(N.back)}</Link> <span aria-hidden="true">/</span> {t(E.departments)}</p>
          <p className="nl-flag">{t(N.tag)} — {t(N.stateV)}</p>
          <h1>{t(E.title)}</h1>
          <p className="nl-essay-dek">{t(E.dek)}</p>
        </div>
      </header>

      <div className="wrap nl-feature nl-essay-body">
        <Rail>
          <nav className="nl-toc" aria-label={t(N.contents)}>
            <p>{t(N.contents)}</p>
            <ol>
              {E.sections.map((s) => <li key={s.id}><a href={`#${s.id}`}>{t(s.h)}</a></li>)}
            </ol>
          </nav>
        </Rail>
        <article className="nl-prose" aria-labelledby="nl-essay-standfirst">
          <p id="nl-essay-standfirst" className="nl-standfirst">{t(E.standfirst)}</p>
          {E.sections.map((s, i) => (
            <section key={s.id} id={s.id} aria-labelledby={`${s.id}-h`}>
              <h2 id={`${s.id}-h`}>{t(s.h)}</h2>
              {s.p.map((p) => <p key={p.en}>{t(p)}</p>)}
              {i === 1 && <blockquote className="nl-pull">{t(E.pull)}</blockquote>}
            </section>
          ))}
          <footer className="nl-essay-foot">
            <h2>{t(N.aboutH)}</h2>
            <p>{t(N.about)}</p>
            <div className="nl-essay-actions">
              <div>
                <TalkLink className="direct-alt" intent="requirement" topic={N.studyTopic}>{t(N.study)}</TalkLink>
                <p>{t(N.studyNote)}</p>
              </div>
              <div>
                <a className="direct-alt" href={mailto} data-direct="email"><Mail aria-hidden="true" /> {t(N.regCta)}</a>
                <p>{t(N.regExplain)}</p>
              </div>
            </div>
          </footer>
        </article>
      </div>
    </div>
  );
}
