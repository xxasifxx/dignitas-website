import { useSearchParams } from "react-router-dom";
import { Head } from "./Shell";
import { CONTACT, parseIntent } from "./routes";
import { useLocale } from "./locale";
import { BriefWorkspace } from "./Workspace";

const C = {
  kicker: { en: "Direct enquiry", ur: "براہِ راست استفسار" },
  h1a: { en: "Start with", ur: "آغاز" },
  h1b: { en: "your purpose.", ur: "اپنے مقصد سے کریں۔" },
  lead: { en: "Prepare a useful brief, check it, then send it yourself by email or WhatsApp.", ur: "ایک کارآمد خلاصہ تیار کریں، اسے جانچیں، پھر خود ای میل یا واٹس ایپ سے بھیجیں۔" },
  care: { en: "Do not include credentials, confidential documents or financial account details.", ur: "پاس ورڈ، خفیہ دستاویزات یا مالی کھاتوں کی تفصیل شامل نہ کریں۔" },
  direct: { en: "Prefer a direct conversation?", ur: "براہِ راست بات کرنا چاہتے ہیں؟" },
};
export default function Contact() {
  const { t } = useLocale();
  const [params, setParams] = useSearchParams();
  const intent = parseIntent(params.get("intent"));
  return (
    <>
      <Head
        title="Prepare an enquiry"
        description="Prepare a requirement, opportunity, capability, professional, leadership or founding brief locally, review it and choose an email or WhatsApp handoff. Nothing is stored."
      />
      <div className="wrap contact-layout section-space">
        <aside>
          <p className="kicker">{t(C.kicker)}</p>
          <h1>
            {t(C.h1a)}
            <br />
            <em>{t(C.h1b)}</em>
          </h1>
          <p>{t(C.lead)}</p>
          <p className="field-help">{t(C.care)}</p>
          <p className="kicker">{t(C.direct)}</p>
          <a className="text-link" href={`mailto:${CONTACT.email}`} dir="ltr">{CONTACT.email}</a>
          <a className="text-link" href={CONTACT.whatsapp} target="_blank" rel="noreferrer" dir="ltr">WhatsApp · {CONTACT.phone}</a>
        </aside>
        <BriefWorkspace id="contact-brief" intent={intent} headingLevel="h2" onIntent={(i) => setParams({ intent: i }, { replace: true })} />
      </div>
    </>
  );
}
