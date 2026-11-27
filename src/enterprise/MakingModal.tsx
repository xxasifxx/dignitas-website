import type React from "react";
import { useLayoutEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, BarChart3, Layers, Shirt, Triangle, X } from "lucide-react";
import { useLocale, type Text } from "./locale";
import { IMAGES } from "./assets";
import "./capability.css";

const T = {
  crumb: { en: "Featured undertaking — Manufacturing", ur: "نمایاں منصوبہ — مینوفیکچرنگ" },
  title: { en: ["What Deserves", "to Be Made?"], ur: ["کیا چیز", "بنانے کے لائق ہے؟"] },
  dek: { en: "From productive capability to a commercially credible product.", ur: "پیداواری صلاحیت سے ایک تجارتی طور پر قابلِ اعتماد مصنوع تک۔" },
  body: {
    en: "A factory may be able to manufacture many products, but the better question is which product is worth developing. Dignitas helps evaluate design, material, specification and commercial viability before committing significant resources.",
    ur: "ایک کارخانہ بہت سی چیزیں بنا سکتا ہے، مگر بہتر سوال یہ ہے کہ کون سی مصنوع تیار کرنے کے لائق ہے۔ Dignitas بڑے وسائل لگانے سے پہلے ڈیزائن، مواد، تفصیلات اور تجارتی امکان کا جائزہ لینے میں مدد کرتا ہے۔",
  },
  quote: { en: "The product is a hypothesis. The undertaking is the investigation.", ur: "مصنوع ایک مفروضہ ہے۔ منصوبہ اس کی تحقیق ہے۔" },
  close: { en: "Close", ur: "بند کریں" },
  action: { en: "Discuss a product evaluation", ur: "مصنوع کے جائزے پر بات کریں" },
};

const DETAILS: (keyof typeof IMAGES)[] = ["artFabric", "artSeam", "artZip", "artButton", "artCuff"];
const QUESTIONS: { icon: typeof Layers; h: Text; p: Text }[] = [
  { icon: Layers, h: { en: "Material", ur: "مواد" }, p: { en: "What can existing resources accommodate?", ur: "موجودہ وسائل کیا سنبھال سکتے ہیں؟" } },
  { icon: Shirt, h: { en: "Design", ur: "ڈیزائن" }, p: { en: "What would distinguish the product?", ur: "مصنوع کو کیا چیز ممتاز کرے گی؟" } },
  { icon: Triangle, h: { en: "Specification", ur: "تفصیلات" }, p: { en: "What must it demonstrably achieve?", ur: "اسے ثابت شدہ طور پر کیا حاصل کرنا ہے؟" } },
  { icon: BarChart3, h: { en: "Economics", ur: "معاشیات" }, p: { en: "Can it compete at a viable price?", ur: "کیا یہ قابلِ عمل قیمت پر مقابلہ کر سکتی ہے؟" } },
];

export default function MakingModal({ onClose }: { onClose: () => void }) {
  const { t, locale } = useLocale();
  const box = useRef<HTMLDivElement>(null);
  const closeBtn = useRef<HTMLButtonElement>(null);
  useLayoutEffect(() => {
    closeBtn.current?.focus({ preventScroll: true });
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = ""; };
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
  const lines = T.title[locale === "ur" ? "ur" : "en"];
  return (
    <div ref={box} className="cap mk" role="dialog" aria-modal="true" aria-labelledby="mk-title" onKeyDown={onKey}>
      <section className="cap-hero mk-hero">
        <img className="cap-hero-img" src={IMAGES.artHero.src} alt={IMAGES.artHero.subject} />
        <div className="cap-top">
          <p className="cap-crumb"><span className="cap-brand">Dignitas</span><span className="mk-crumb">{t(T.crumb)}</span></p>
          <button ref={closeBtn} type="button" className="cap-close" onClick={onClose} aria-label={t(T.close)}><X aria-hidden="true" /></button>
        </div>
        <div className="cap-intro">
          <h2 id="mk-title" className="mk-title">{lines.map((l) => <span key={l}>{l}</span>)}</h2>
          <p className="cap-dek">{t(T.dek)}</p>
          <p className="cap-body">{t(T.body)}</p>
        </div>
        <blockquote className="mk-quote"><p>{t(T.quote)}</p></blockquote>
      </section>

      <div className="mk-lower">
        <div className="mk-main">
          <ul className="mk-details">
            {DETAILS.map((k) => <li key={k}><img src={IMAGES[k].src} alt={IMAGES[k].subject} loading="lazy" /></li>)}
          </ul>
          <ol className="mk-questions">
            {QUESTIONS.map(({ icon: Icon, h, p }) => (
              <li key={h.en}><Icon aria-hidden="true" strokeWidth={1.2} /><div><h4>{t(h)}</h4><p>{t(p)}</p></div></li>
            ))}
          </ol>
          <Link className="home-btn is-gold mk-action" to="/contact?intent=capability">{t(T.action)} <ArrowRight aria-hidden="true" className="flip-rtl" /></Link>
        </div>
        <img className="mk-sleeve" src={IMAGES.artSleeve.src} alt={IMAGES.artSleeve.subject} loading="lazy" />
      </div>
    </div>
  );
}
