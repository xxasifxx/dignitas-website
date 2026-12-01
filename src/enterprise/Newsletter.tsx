import { Mail } from "lucide-react";
import { Head } from "./Shell";
import { CONTACT } from "./routes";
import { useLocale, type Text } from "./locale";
import "./direct.css";

const N = {
  kicker: { en: "Newsletter", ur: "نیوز لیٹر" },
  h1a: { en: "Studies in", ur: "پیداواری کاروبار" },
  h1b: { en: "productive business.", ur: "کے مطالعے۔" },
  dek: {
    en: "Business studies, feasibility research, ideas for productive investment, industry insight and education reform. Each piece is published when it is ready.",
    ur: "کاروباری مطالعے، فزیبلٹی تحقیق، پیداواری سرمایہ کاری کے خیالات، صنعتوں پر نظر اور تعلیمی اصلاح۔ ہر تحریر تیار ہونے پر شائع ہوگی۔",
  },
  status: { en: "No issue has been published yet", ur: "ابھی کوئی شمارہ شائع نہیں ہوا" },
  tag: { en: "In development", ur: "زیرِ تیاری" },
  subject: { en: "Subject", ur: "موضوع" },
  subjectV: { en: "Education reform", ur: "تعلیمی اصلاح" },
  kind: { en: "Kind", ur: "نوعیت" },
  kindV: { en: "Case investigation, Gujranwala", ur: "کیس کی تحقیق، گوجرانوالہ" },
  state: { en: "Status", ur: "صورتِ حال" },
  stateV: { en: "Not yet published. No verified results.", ur: "ابھی شائع نہیں ہوا۔ کوئی تصدیق شدہ نتائج نہیں۔" },
  title: { en: "Investing in existing schools rather than starting from scratch", ur: "نیا اسکول بنانے کے بجائے موجودہ اسکولوں میں سرمایہ کاری" },
  body: [
    {
      en: "A school that already has pupils, teachers and a building starts with things a new school must spend years acquiring. This feature examines the economics of financing improvements in such schools, using a case under investigation in Gujranwala.",
      ur: "جس اسکول کے پاس پہلے سے طلبہ، اساتذہ اور عمارت ہے، وہ ان چیزوں سے آغاز کرتا ہے جنہیں حاصل کرنے میں نئے اسکول کو برسوں لگتے ہیں۔ یہ تحریر ایسے اسکولوں میں بہتری کے لیے سرمائے کی معاشیات کا جائزہ لیتی ہے، گوجرانوالہ کے ایک زیرِ تحقیق کیس کی مدد سے۔",
    },
    {
      en: "It also asks how the incentives of owners, teachers, parents and those who provide the money could be aligned so that reform is in each one's interest.",
      ur: "یہ اس سوال کو بھی دیکھتی ہے کہ مالکان، اساتذہ، والدین اور سرمایہ فراہم کرنے والوں کے مفادات کیسے ہم آہنگ ہوں کہ اصلاح ہر ایک کے حق میں ہو۔",
    },
    {
      en: "The investigation is not finished. It reports no verified results and promises no return. It will be published here when it is complete.",
      ur: "تحقیق ابھی مکمل نہیں ہوئی۔ اس میں کوئی تصدیق شدہ نتائج نہیں اور منافع کا کوئی وعدہ نہیں۔ مکمل ہونے پر یہ یہیں شائع ہوگی۔",
    },
  ],
  covers: { en: "What this publication is for", ur: "یہ اشاعت کس لیے ہے" },
  coversNote: { en: "Research and argument, not a list of services or a record of client work.", ur: "تحقیق اور دلیل؛ خدمات کی فہرست یا گاہکوں کے کام کا ریکارڈ نہیں۔" },
  subjects: [
    [{ en: "Business studies", ur: "کاروباری مطالعے" }, { en: "How a particular business works, and what would change its economics.", ur: "کوئی خاص کاروبار کیسے چلتا ہے، اور اس کی معاشیات کس چیز سے بدلے گی۔" }],
    [{ en: "Feasibility research", ur: "فزیبلٹی تحقیق" }, { en: "Whether an idea is worth doing, examined before money is committed.", ur: "کوئی خیال کرنے کے لائق ہے یا نہیں، پیسہ لگانے سے پہلے اس کی جانچ۔" }],
    [{ en: "Productive investment", ur: "پیداواری سرمایہ کاری" }, { en: "Ideas for putting capital into things that make or do something useful.", ur: "سرمائے کو ایسی چیزوں میں لگانے کے خیالات جو کچھ مفید بناتی یا کرتی ہیں۔" }],
    [{ en: "Industry insight", ur: "صنعتوں پر نظر" }, { en: "What is changing in an industry and what it opens up.", ur: "کسی صنعت میں کیا بدل رہا ہے اور اس سے کون سے راستے کھلتے ہیں۔" }],
    [{ en: "Education reform", ur: "تعلیمی اصلاح" }, { en: "How schools and training could serve pupils and the economy better.", ur: "اسکول اور تربیت طلبہ اور معیشت کے لیے کیسے بہتر ہو سکتے ہیں۔" }],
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

export default function Newsletter() {
  const { t } = useLocale();
  const mailto = `mailto:${CONTACT.email}?subject=${encodeURIComponent(t(N.mailSubject))}&body=${encodeURIComponent(t(N.mailBody))}`;
  return (
    <div className="nl">
      <Head
        title="Newsletter"
        description="Business studies, feasibility research, productive investment ideas, industry insight and education reform from Dignitas. No issue has been published yet."
      />
      <header className="feature nl-mast">
        <div className="wrap nl-mast-grid">
          <div>
            <p className="kicker">{t(N.kicker)}</p>
            <h1>{t(N.h1a)} <em>{t(N.h1b)}</em></h1>
          </div>
          <div>
            <p className="nl-dek">{t(N.dek)}</p>
            <p className="nl-status">{t(N.status)}</p>
          </div>
        </div>
      </header>

      <article className="wrap nl-feature section-space" aria-labelledby="nl-feature-title">
        <div className="nl-rail">
          <p className="nl-tag">{t(N.tag)}</p>
          <dl>
            <div><dt>{t(N.subject)}</dt><dd>{t(N.subjectV)}</dd></div>
            <div><dt>{t(N.kind)}</dt><dd>{t(N.kindV)}</dd></div>
            <div><dt>{t(N.state)}</dt><dd>{t(N.stateV)}</dd></div>
          </dl>
        </div>
        <div>
          <h2 id="nl-feature-title">{t(N.title)}</h2>
          <div className="nl-cols">
            {N.body.map((p) => <p key={p.en}>{t(p)}</p>)}
          </div>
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
