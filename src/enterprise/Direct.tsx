import { Link } from "react-router-dom";
import { Mail, MessageCircle, Phone } from "lucide-react";
import { CONTACT, type Intent } from "./routes";
import { useLocale, type Locale, type Text } from "./locale";
import "./direct.css";

/** Who is writing: someone who needs something done, or someone with something to offer. */
export type TalkKind = "need" | "offer";

const OPENERS: Record<TalkKind, Text> = {
  need: { en: "Hello Dignitas. I need help with something and would like to talk.", ur: "السلام علیکم۔ مجھے ایک کام کے لیے مدد چاہیے، اس بارے میں بات کرنی ہے۔" },
  offer: { en: "Hello Dignitas. I have something to offer and would like to talk.", ur: "السلام علیکم۔ میرے پاس پیش کرنے کو کچھ ہے، اس بارے میں بات کرنی ہے۔" },
};

/** Plain opening line the visitor can edit before sending. Nothing is sent for them. */
export function talkMessage(locale: Locale, kind: TalkKind = "need", topic?: Text): string {
  if (!topic) return OPENERS[kind][locale];
  return locale === "ur"
    ? `السلام علیکم۔ مجھے ${topic.ur} کے بارے میں بات کرنی ہے۔`
    : `Hello Dignitas. I'd like to talk about ${topic.en}.`;
}
export function whatsappHref(message: string): string {
  return `${CONTACT.whatsapp}?text=${encodeURIComponent(message)}`;
}
export function useTalkHref() {
  const { locale } = useLocale();
  return (kind: TalkKind = "need", topic?: Text) => whatsappHref(talkMessage(locale, kind, topic));
}

/** Customer conversations go straight to WhatsApp. Professional and institutional interests keep their own brief. */
export const DIRECT_INTENTS: readonly Intent[] = ["requirement", "capability", "opportunity"];

export function TalkLink({
  intent, kind, topic, className, children,
}: { intent: Intent | string; kind?: TalkKind; topic?: Text; className?: string; children: React.ReactNode }) {
  const href = useTalkHref();
  if (!(DIRECT_INTENTS as readonly string[]).includes(intent))
    return <Link className={className} to={`/contact?intent=${intent}`}>{children}</Link>;
  return (
    <a className={className} href={href(kind ?? (intent === "capability" ? "offer" : "need"), topic)} target="_blank" rel="noreferrer" data-direct="whatsapp">
      {children}
    </a>
  );
}

const D = {
  wa: { en: "Message us on WhatsApp", ur: "واٹس ایپ پر پیغام بھیجیں" },
  email: { en: "Email", ur: "ای میل" },
  call: { en: "Call", ur: "فون" },
  free: {
    en: "Starting a conversation is free. If the job needs investigation first, we propose a paid study. Substantive work begins only after scope and fee are agreed.",
    ur: "بات شروع کرنے کی کوئی فیس نہیں۔ اگر کام کے لیے پہلے جانچ ضروری ہو تو ہم معاوضے پر جائزہ تجویز کرتے ہیں۔ اصل کام دائرہ کار اور فیس طے ہونے کے بعد ہی شروع ہوتا ہے۔",
  },
};

/** WhatsApp first, then email and phone. Each opens the visitor's own app; nothing is submitted here. */
export function DirectContact({ kind = "need", note = true }: { kind?: TalkKind; note?: boolean }) {
  const { t } = useLocale();
  const href = useTalkHref();
  return (
    <div className="direct-block">
      <div className="direct">
        <a className="home-btn is-gold" href={href(kind)} target="_blank" rel="noreferrer" data-direct="whatsapp">
          <MessageCircle aria-hidden="true" /> {t(D.wa)}
        </a>
        <a className="direct-alt" href={`mailto:${CONTACT.email}`}>
          <Mail aria-hidden="true" /> <span className="sr-only">{t(D.email)}: </span><span dir="ltr">{CONTACT.email}</span>
        </a>
        <a className="direct-alt" href={CONTACT.tel}>
          <Phone aria-hidden="true" /> <span className="sr-only">{t(D.call)}: </span><span dir="ltr">{CONTACT.phone}</span>
        </a>
      </div>
      {note && <p className="direct-note">{t(D.free)}</p>}
    </div>
  );
}
