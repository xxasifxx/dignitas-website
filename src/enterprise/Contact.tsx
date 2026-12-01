import { useEffect } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { Head } from "./Shell";
import { parseIntent } from "./routes";
import { useLocale } from "./locale";
import { BriefWorkspace } from "./Workspace";
import { DirectContact } from "./Direct";

const C = {
  kicker: { en: "Talk to us", ur: "ہم سے بات کریں" },
  h1a: { en: "Tell us", ur: "بتائیں" },
  h1b: { en: "what you need.", ur: "آپ کو کیا چاہیے۔" },
  lead: { en: "WhatsApp is the quickest way. Say it in your own words, in English or Urdu. There is no form to fill and no account to create.", ur: "واٹس ایپ سب سے تیز راستہ ہے۔ اپنے الفاظ میں بتائیں، اردو یا انگریزی میں۔ نہ کوئی فارم بھرنا ہے، نہ اکاؤنٹ بنانا ہے۔" },
  optional: { en: "Optional", ur: "اختیاری" },
  briefTitle: { en: "Prefer to write it down?", ur: "لکھ کر بتانا چاہتے ہیں؟" },
  briefLead: { en: "Prepare a brief, check it, then send it yourself by email or WhatsApp. Nothing is stored here.", ur: "خلاصہ تیار کریں، اسے جانچیں، پھر خود ای میل یا واٹس ایپ سے بھیجیں۔ یہاں کچھ محفوظ نہیں ہوتا۔" },
  care: { en: "Do not include credentials, confidential documents or financial account details.", ur: "پاس ورڈ، خفیہ دستاویزات یا مالی کھاتوں کی تفصیل شامل نہ کریں۔" },
  paths: { en: "Professional and institutional interest", ur: "پیشہ ورانہ اور ادارہ جاتی دلچسپی" },
  professional: { en: "Professional interest", ur: "پیشہ ورانہ دلچسپی" },
  leadership: { en: "Leadership interest", ur: "قیادت میں دلچسپی" },
  founding: { en: "Private founding conversation", ur: "تشکیل پر نجی گفتگو" },
};
export default function Contact() {
  const { t } = useLocale();
  const [params, setParams] = useSearchParams();
  const intent = parseIntent(params.get("intent"));
  const explicit = params.has("intent");
  // A link that names a purpose lands on its brief; plain /contact leads with conversation.
  useEffect(() => {
    if (!explicit || window.scrollY > 40) return;
    const id = requestAnimationFrame(() => document.getElementById("write-a-brief")?.scrollIntoView?.());
    return () => cancelAnimationFrame(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return (
    <>
      <Head
        title="Talk to us"
        description="Message Dignitas on WhatsApp, email or phone and say what you need in plain words. A written brief is optional and nothing is stored on this site."
      />
      <section className="feature talk-lead" aria-labelledby="talk-h1">
        <div className="wrap talk-lead-grid">
          <div>
            <p className="kicker">{t(C.kicker)}</p>
            <h1 id="talk-h1">
              {t(C.h1a)}
              <br />
              <em>{t(C.h1b)}</em>
            </h1>
          </div>
          <div>
            <p className="talk-lead-p">{t(C.lead)}</p>
            <DirectContact />
          </div>
        </div>
      </section>
      <section id="write-a-brief" className="wrap contact-layout talk-brief section-space" aria-labelledby="brief-h2">
        <aside>
          <p className="kicker">{t(C.optional)}</p>
          <h2 id="brief-h2">{t(C.briefTitle)}</h2>
          <p>{t(C.briefLead)}</p>
          <p className="field-help">{t(C.care)}</p>
          <div className="talk-brief-paths">
            <p className="kicker">{t(C.paths)}</p>
            <Link className="text-link" to="/contact?intent=professional">{t(C.professional)}</Link>
            <Link className="text-link" to="/contact?intent=leadership">{t(C.leadership)}</Link>
            <Link className="text-link" to="/contact?intent=founding">{t(C.founding)}</Link>
          </div>
        </aside>
        <BriefWorkspace id="contact-brief" intent={intent} headingLevel="h2" onIntent={(i) => setParams({ intent: i }, { replace: true })} />
      </section>
    </>
  );
}
