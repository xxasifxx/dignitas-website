import { useEffect } from "react";
import { Link, useLocation, useSearchParams } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Head } from "./Shell";
import { IMAGES, ILLUSTRATION_NOTE } from "./assets";
import { useLocale } from "./locale";
import { BriefWorkspace, GROUPS, type Group } from "./Workspace";
import { parseIntent } from "./routes";
import { Agreement } from "./Agreement";
import { Trade, Folios } from "./Atlas";

const H = {
  place: { en: "Sialkot · Founder-led · In formation", ur: "سیالکوٹ · بانی کی قیادت میں · زیرِ تشکیل" },
  title1: { en: "Business begins", ur: "کاروبار کا آغاز" },
  title2: { en: "with an undertaking.", ur: "ایک کاروباری منصوبے سے ہوتا ہے۔" },
  sub: {
    en: "Dignitas is a founder-led, cross-industry commercial enterprise being established to originate, qualify, commission, integrate and govern productive undertakings. Photography and post-production are where the work begins — not a claim to operate every capability.",
    ur: "Dignitas بانی کی قیادت میں ایک کثیر صنعتی تجارتی ادارہ ہے جو پیداواری منصوبوں کی شروعات، جانچ، تکمیل، انضمام اور نگرانی کے لیے قائم کیا جا رہا ہے۔ کام کا آغاز فوٹوگرافی اور پوسٹ پروڈکشن سے ہے — یہ ہر صلاحیت چلانے کا دعویٰ نہیں۔",
  },
  seekKicker: { en: "Begin here", ur: "یہاں سے شروع کریں" },
  seekTitle: { en: "What are you seeking?", ur: "آپ کیا چاہتے ہیں؟" },
  seekDek: { en: "Each purpose has its own brief. Switching keeps every draft separate.", ur: "ہر مقصد کا اپنا خلاصہ ہے۔ بدلنے پر ہر مسودہ الگ رہتا ہے۔" },
  agreeKicker: { en: "Responsibility", ur: "ذمہ داری" },
  agreeTitle: { en: "The agreement decides who answers for the result.", ur: "معاہدہ طے کرتا ہے کہ نتیجے کا جواب دہ کون ہے۔" },
  agreeDek: {
    en: "Sometimes Dignitas introduces a buyer to a producer and steps aside. Sometimes it contracts for the result and manages the producer itself. Open the document on the table to read how each arrangement is written.",
    ur: "کبھی Dignitas خریدار کو پیداکنندہ سے ملوا کر الگ ہو جاتا ہے۔ کبھی نتیجے کا معاہدہ خود کرتا ہے اور پیداکنندہ کا انتظام سنبھالتا ہے۔ میز پر رکھی دستاویز کھول کر دیکھیں کہ ہر انتظام کیسے لکھا جاتا ہے۔",
  },
  closeKicker: { en: "Read further", ur: "مزید پڑھیں" },
  closeTitle: { en: "The full argument, with its limits.", ur: "مکمل دلیل، اپنی حدود کے ساتھ۔" },
  closeDek: { en: "The prospectus sets out the economics, the formation work and what remains unproven. Nothing on this site is an offer of shares or a public tender.", ur: "پراسپیکٹس میں معاشیات، تشکیل کا کام اور جو ابھی ثابت نہیں، سب درج ہے۔ اس سائٹ پر کچھ بھی حصص کی پیشکش یا عوامی ٹینڈر نہیں۔" },
  prospectus: { en: "Read the prospectus", ur: "پراسپیکٹس پڑھیں" },
  founding: { en: "Formation and governance", ur: "تشکیل اور نظم و نسق" },
  buy: { en: "Buy — commission an outcome", ur: "خریداری — نتیجے کا آرڈر دیں" },
  build: { en: "Build — propose an opportunity or capability", ur: "پیشکش — موقع یا صلاحیت پیش کریں" },
  establish: { en: "Establish — professional, leadership or founding", ur: "تشکیل — پیشہ ورانہ، قیادت یا بانی شرکت" },
};
export function Home() {
  const { t } = useLocale();
  const [params, setParams] = useSearchParams();
  const intent = parseIntent(params.get("intent"));
  const group = (Object.keys(GROUPS) as Group[]).find((g) => GROUPS[g].includes(intent))!;
  const choose = (g: Group, focus = false) => {
    setParams({ intent: GROUPS[g][0] }, { replace: true, preventScrollReset: true });
    if (focus)
      requestAnimationFrame(() => {
        document.getElementById("desk")?.scrollIntoView({ block: "start" });
        document.getElementById(`desk-tab-${g}`)?.focus({ preventScroll: true });
      });
  };
  const { hash, key } = useLocation();
  useEffect(() => {
    if (hash === "#desk")
      requestAnimationFrame(() =>
        document.getElementById(`desk-tab-${group}`)?.focus({ preventScroll: true }),
      );
    // focus the chosen purpose whenever navigation targets the desk
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);
  const hero = IMAGES.hands;
  return (
    <>
      <Head
        title="Business begins with an undertaking"
        description="Dignitas is a founder-led cross-industry commercial enterprise in formation in Sialkot. Commission an outcome, propose an opportunity or discuss founding participation."
      />
      <section className="opening">
        <div className="opening-text">
          <p className="kicker">{t(H.place)}</p>
          <h1>
            {t(H.title1)} <em>{t(H.title2)}</em>
          </h1>
          <p className="opening-sub">{t(H.sub)}</p>
          <div className="opening-actions">
            {(Object.keys(GROUPS) as Group[]).map((s) => (
              <button key={s} type="button" className="opening-action" onClick={() => choose(s, true)}>
                {t(H[s])} <ArrowRight aria-hidden="true" className="flip-rtl" />
              </button>
            ))}
          </div>
        </div>
        <figure className="opening-figure">
          <img src={hero.src} alt={hero.subject} style={{ objectPosition: hero.focus }} fetchPriority="high" />
          <figcaption>{t(ILLUSTRATION_NOTE)}</figcaption>
        </figure>
      </section>

      <section className="seek-band" aria-labelledby="seek-title">
        <div className="wrap seek-grid">
          <div className="seek-intro">
            <p className="kicker">{t(H.seekKicker)}</p>
            <h2 id="seek-title">{t(H.seekTitle)}</h2>
            <p>{t(H.seekDek)}</p>
          </div>
          <BriefWorkspace id="desk" intent={intent} onIntent={(i) => setParams({ intent: i }, { replace: true, preventScrollReset: true })} />
        </div>
      </section>

      <section className="agreement-section" aria-labelledby="agree-title">
        <div className="wrap agreement-grid">
          <div className="agreement-text">
            <p className="kicker">{t(H.agreeKicker)}</p>
            <h2 id="agree-title">{t(H.agreeTitle)}</h2>
            <p>{t(H.agreeDek)}</p>
          </div>
          <Agreement />
        </div>
      </section>

      <Trade />
      <Folios />

      <section className="wrap closing">
        <div>
          <p className="kicker">{t(H.closeKicker)}</p>
          <h2>{t(H.closeTitle)}</h2>
        </div>
        <div>
          <p>{t(H.closeDek)}</p>
          <Link className="text-link" to="/prospectus">{t(H.prospectus)} <ArrowRight className="flip-rtl" /></Link>
          <Link className="text-link" to="/founding">{t(H.founding)} <ArrowRight className="flip-rtl" /></Link>
        </div>
      </section>
    </>
  );
}
