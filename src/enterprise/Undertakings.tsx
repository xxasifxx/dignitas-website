import type React from "react";
import { useCallback, useLayoutEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, BarChart3, ClipboardList, Cog, Layers, X } from "lucide-react";
import { Head } from "./Shell";
import { TalkLink, useTalkHref } from "./Direct";
import { useLocale, type Text } from "./locale";
import { IMAGES, type SiteImage } from "./assets";
import type { Intent } from "./routes";
import "./home.css";
import "./undertakings.css";
import CapabilityModal from "./CapabilityModal";
import MakingModal from "./MakingModal";
import ModelsModal from "./ModelsModal";
import SalonModal from "./SalonModal";
import InstrumentsModal from "./InstrumentsModal";
import ProductsModal from "./ProductsModal";
import OperationsModal from "./OperationsModal";
import OriginationModal from "./OriginationModal";
import PrefeasibilityModal from "./PrefeasibilityModal";
import PhotoModal, { PHOTO_CONFIGS } from "./PhotoModals";

/* ---------- Geometry ----------
 * Each panel is described by four x positions, in percent of its band:
 * [top-left, top-right, bottom-right, bottom-left], optionally within a y range.
 * Values are measured from the founder's reference composition. */
type Pts = [number, number, number, number];
const SEAM = 0.16; // half the ivory seam between panels, in percent of band width

function geometry(pts: Pts, rtl: boolean, y?: [number, number]) {
  let [tl, tr, br, bl] = pts;
  if (rtl) [tl, tr, br, bl] = [100 - tr, 100 - tl, 100 - bl, 100 - br];
  const pad = (v: number, side: -1 | 1) => (v <= 0 || v >= 100 ? v : v + side * SEAM);
  tl = pad(tl, 1); bl = pad(bl, 1); tr = pad(tr, -1); br = pad(br, -1);
  const left = Math.min(tl, bl), right = Math.max(tr, br), w = right - left;
  const lx = (v: number) => `${(((v - left) / w) * 100).toFixed(2)}%`;
  const style: React.CSSProperties = {
    left: `${left}%`, width: `${w}%`,
    top: y ? `${y[0]}%` : 0, height: y ? `${y[1] - y[0]}%` : "100%",
    clipPath: `polygon(${lx(tl)} 0, ${lx(tr)} 0, ${lx(br)} 100%, ${lx(bl)} 100%)`,
  };
  return style;
}

type StoryKey = "mfg" | "salon" | "proc" | "photo";

/* ---------- Per-photo modals ----------
 * Every photograph opens its own modal. Add a title and paragraphs here to give a
 * photo its own text; until then the modal shows its band's story. */
export const PHOTO_IDS = [
  "mfg-sewing", "mfg-drawing", "mfg-blazer",
  "salon-hairstyling", "salon-cosmetics", "salon-shears", "salon-tablet",
  "proc-state-house", "proc-document",
  "photo-bridal", "photo-camera", "photo-drone", "photo-lighting", "photo-workstation",
] as const;
export type PhotoId = (typeof PHOTO_IDS)[number];
type PhotoNote = { title?: Text; body?: Text[] };
export const PHOTO_MODALS: Record<PhotoId, PhotoNote> = Object.fromEntries(
  PHOTO_IDS.map((id) => [id, {}]),
) as Record<PhotoId, PhotoNote>;

function Photo({ id, img, pts, y, ar, story, onOpen, className = "", lead }: {
  id: PhotoId; img: SiteImage; pts: Pts; y?: [number, number]; ar: number; story: StoryKey;
  onOpen: (k: StoryKey | null, el: HTMLElement, id?: PhotoId) => void; className?: string; lead?: boolean;
}) {
  const { t, dir } = useLocale();
  const style = { ...geometry(pts, dir === "rtl", y), "--ar": ar } as React.CSSProperties;
  return (
    <button type="button" className={`u-p u-photo-btn ${lead ? "is-lead " : ""}${className}`} style={style}
      data-modal={id} onClick={(e) => onOpen(story, e.currentTarget, id)} aria-label={`${img.subject}. ${t(L.open)}`}>
      <img src={img.src} alt="" style={{ objectPosition: img.focus }} loading="lazy" />
    </button>
  );
}

function Surface({ pts, className, children }: { pts: Pts; className: string; children?: React.ReactNode }) {
  const { dir } = useLocale();
  return <div className={`u-p u-surface ${className}`} style={geometry(pts, dir === "rtl")}>{children}</div>;
}

/* ---------- Copy ---------- */
const L = {
  open: { en: "Open the story", ur: "کہانی کھولیں" },
  close: { en: "Close story", ur: "کہانی بند کریں" },
  done: { en: "Done so far", ur: "اب تک کیا ہوا" },
  next: { en: "Still to establish", ur: "ابھی طے ہونا ہے" },
};

const C = {
  kicker: { en: "Our Work", ur: "ہمارا کام" },
  title: { en: "Commercial examples", ur: "کاروباری مثالیں" },
  titleEm: { en: "in practice.", ur: "عمل میں۔" },
  talk: { en: "Talk to us about yours", ur: "اپنے کام پر ہم سے بات کریں" },
  can: { en: "You can commission:", ur: "آپ کروا سکتے ہیں:" },
  dek: {
    en: "Work performed and worked examples from manufacturing, salons, procurement and photography, each marked for what it is. Message us from any of them.",
    ur: "مینوفیکچرنگ، سیلون، خریداری اور فوٹوگرافی سے مکمل شدہ کام اور عملی مثالیں، ہر ایک اپنی حیثیت کے ساتھ۔ کسی بھی مثال سے ہمیں پیغام بھیجیں۔",
  },
  steps: [
    { icon: ClipboardList, t: { en: "Requirements & compliance", ur: "ضروریات اور تعمیل" } },
    { icon: Cog, t: { en: "Capability assembly", ur: "صلاحیت کی تشکیل" } },
    { icon: Layers, t: { en: "Costing & competitiveness", ur: "لاگت اور مسابقت" } },
    { icon: BarChart3, t: { en: "Path to a bid", ur: "بولی تک راستہ" } },
  ],
};

interface Story {
  kicker: Text; h: Text; em: Text; p: Text; link: Text;
  /** What this example is, and what a visitor can commission from it. */
  standing: Text; offer: Text;
  argument: Text[]; done: Text; next: Text; intent: Intent; action: Text; topic: Text;
  images: SiteImage[];
}
const STORIES: Record<StoryKey, Story> = {
  mfg: {
    standing: { en: "Worked example. No factory is engaged.", ur: "عملی مثال۔ کوئی کارخانہ شامل نہیں۔" }, offer: { en: "a capability assessment of your own factory or workshop.", ur: "اپنے کارخانے یا ورکشاپ کی صلاحیت کا جائزہ۔" },
    kicker: { en: "Worked example", ur: "عملی مثال" },
    h: { en: "What else could", ur: "ایک کارخانہ" }, em: { en: "a factory make?", ur: "اور کیا بنا سکتا ہے؟" },
    p: { en: "What a factory makes now, what else it could make, and whether expanding would pay.", ur: "کارخانہ ابھی کیا بناتا ہے، اور کیا بنا سکتا ہے، اور کیا توسیع فائدہ مند ہوگی۔" },
    link: { en: "Read the full study", ur: "مکمل مطالعہ پڑھیں" },
    argument: [
      { en: "A garment factory that already cuts and sews to export standard has more options than the orders it receives. It could add a product line, serve a new market, or keep doing what it does well.", ur: "جو کارخانہ پہلے ہی برآمدی معیار پر کٹائی اور سلائی کرتا ہے، اس کے پاس ملنے والے آرڈرز سے زیادہ راستے ہیں۔ وہ نئی مصنوعات شامل کر سکتا ہے، نئی منڈی تک جا سکتا ہے، یا جو اچھا کرتا ہے وہی جاری رکھ سکتا ہے۔" },
      { en: "The study starts from what the factory can make now. It asks which new lines are worth making, what they would cost to establish, and whether they beat continuing as a capable OEM.", ur: "مطالعہ اس سے شروع ہوتا ہے جو کارخانہ ابھی بنا سکتا ہے۔ یہ پوچھتا ہے کہ کون سی نئی مصنوعات بنانے کے لائق ہیں، ان پر کتنی لاگت آئے گی، اور کیا یہ ایک قابل OEM کے طور پر کام جاری رکھنے سے بہتر ہیں۔" },
    ],
    done: { en: "A proposed pre-feasibility mandate. No factory is engaged.", ur: "ایک مجوزہ ابتدائی فزیبلٹی۔ کوئی کارخانہ شامل نہیں۔" },
    next: { en: "Existing capability, market demand, investment required and the commercial case.", ur: "موجودہ صلاحیت، منڈی کی مانگ، درکار سرمایہ اور تجارتی جواز۔" },
    intent: "capability", topic: { en: "what my factory or workshop could make", ur: "اپنے کارخانے یا ورکشاپ کی پیداواری صلاحیت" }, action: { en: "Discuss a capability assessment", ur: "صلاحیت کے جائزے پر بات کریں" },
    images: [IMAGES.u_manufacturingSewing, IMAGES.u_manufacturingJacketDrawing, IMAGES.u_manufacturingFinishedBlazer],
  },
  salon: {
    standing: { en: "Performed: client acquisition, website and analysis for one salon.", ur: "مکمل: ایک سیلون کے لیے گاہکوں کا حصول، ویب سائٹ اور تجزیہ۔" }, offer: { en: "the same for your business. The extensions are possibilities.", ur: "یہی کام اپنے کاروبار کے لیے۔ آگے کی باتیں امکانات ہیں۔" },
    kicker: { en: "Work performed", ur: "مکمل شدہ کام" },
    h: { en: "Beyond the", ur: "ملاقات سے" }, em: { en: "appointment.", ur: "آگے۔" },
    p: { en: "Client acquisition and a website for one salon. Systems, instruments and products could follow.", ur: "ایک سیلون کے لیے گاہکوں کا حصول اور ویب سائٹ۔ نظام، اوزار اور مصنوعات آگے آ سکتے ہیں۔" },
    link: { en: "Explore the opportunity", ur: "موقع دیکھیں" },
    argument: [
      { en: "The founder ran customer acquisition for a salon, built its website and analysed the business. That work is done.", ur: "بانی نے ایک سیلون کے لیے گاہک حاصل کیے، اس کی ویب سائٹ بنائی اور کاروبار کا تجزیہ کیا۔ یہ کام ہو چکا ہے۔" },
      { en: "What could follow is separate. Booking and operating systems, purchasing, professional instruments or a product line led by practitioners would each stand on its own economics.", ur: "آگے جو ہو سکتا ہے وہ الگ ہے۔ بکنگ اور انتظامی نظام، خریداری، پیشہ ورانہ اوزار یا ماہرین کی اپنی مصنوعات، ہر ایک اپنی معاشیات پر کھڑا ہوگا۔" },
    ],
    done: { en: "Customer acquisition, the website and business analysis.", ur: "گاہکوں کا حصول، ویب سائٹ اور کاروباری تجزیہ۔" },
    next: { en: "Booking systems, operating economics, instruments and proprietary products.", ur: "بکنگ نظام، آپریٹنگ معاشیات، اوزار اور اپنی مصنوعات۔" },
    intent: "requirement", topic: { en: "my salon business", ur: "اپنے سیلون کے کاروبار" }, action: { en: "Discuss your salon business", ur: "اپنے سیلون کے کاروبار پر بات کریں" },
    images: [IMAGES.u_salonHairstyling, IMAGES.u_salonCosmetics, IMAGES.u_salonShears, IMAGES.u_salonSchedulingTablet],
  },
  proc: {
    standing: { en: "Performed: requirement analysis. No bid has been made.", ur: "مکمل: ضرورت کا تجزیہ۔ کوئی بولی نہیں دی گئی۔" }, offer: { en: "an assessment of an opportunity you want to pursue.", ur: "جس موقع کے پیچھے آپ جانا چاہیں اس کا جائزہ۔" },
    kicker: { en: "Analysis performed", ur: "تجزیہ مکمل" },
    h: { en: "When the buyer", ur: "جب خریدار" }, em: { en: "comes first.", ur: "پہلے آئے۔" },
    p: { en: "A New Jersey public requirement for electronic bill management, and what it would take to meet it.", ur: "نیو جرسی کی الیکٹرانک بل مینجمنٹ کی سرکاری ضرورت، اور اسے پورا کرنے کے لیے کیا درکار ہے۔" },
    link: { en: "Read the case", ur: "کیس پڑھیں" },
    argument: [
      { en: "Sometimes the requirement exists before the supplier. A public buyer publishes what it needs, and the work is to assemble the capability to meet it.", ur: "کبھی ضرورت فراہم کنندہ سے پہلے موجود ہوتی ہے۔ سرکاری خریدار اپنی ضرورت شائع کرتا ہے، اور کام اسے پورا کرنے کی صلاحیت جمع کرنا ہے۔" },
      { en: "The New Jersey electronic bill-management procurement is the precedent. Its requirement analysis identified 23 bill-audit checks. Capability, cost and competitiveness follow from that analysis.", ur: "نیو جرسی کی الیکٹرانک بل مینجمنٹ خریداری اس کی مثال ہے۔ ضرورت کے تجزیے میں بل آڈٹ کی 23 جانچیں سامنے آئیں۔ صلاحیت، لاگت اور مسابقت اسی تجزیے سے طے ہوتی ہیں۔" },
    ],
    done: { en: "Requirement analysis of the procurement, including 23 bill-audit checks.", ur: "خریداری کی ضرورت کا تجزیہ، بشمول بل آڈٹ کی 23 جانچیں۔" },
    next: { en: "Capability assembly, costing and a path to a bid.", ur: "صلاحیت کی تشکیل، لاگت اور بولی تک راستہ۔" },
    intent: "opportunity", topic: { en: "pursuing a commercial opportunity", ur: "ایک تجارتی موقع" }, action: { en: "Find new commercial opportunities", ur: "نئے تجارتی مواقع تلاش کریں" },
    images: [IMAGES.u_procurementStateHouse, IMAGES.u_procurementWorkingDocument],
  },
  photo: {
    standing: { en: "The founder's own photography and post-production. The wider undertaking is proposed.", ur: "بانی کی اپنی فوٹوگرافی اور پوسٹ پروڈکشن۔ وسیع تر منصوبہ ایک تجویز ہے۔" }, offer: { en: "a shoot, post-production or a managed production.", ur: "شوٹ، پوسٹ پروڈکشن یا منظم پروڈکشن۔" },
    kicker: { en: "The founder's field", ur: "بانی کا شعبہ" },
    h: { en: "An industry", ur: "اسٹوڈیو سے" }, em: { en: "beyond its studios.", ur: "آگے ایک صنعت۔" },
    p: { en: "Photography, independent professionals, shared resources, post-production and managed commissions.", ur: "فوٹوگرافی، آزاد پیشہ ور، مشترکہ وسائل، پوسٹ پروڈکشن اور منظم کمیشن۔" },
    link: { en: "Explore the undertaking", ur: "منصوبہ دیکھیں" },
    argument: [
      { en: "Photography is where the founder's own work began, in shooting and post-production.", ur: "فوٹوگرافی وہ جگہ ہے جہاں بانی کا اپنا کام شروع ہوا، عکاسی اور پوسٹ پروڈکشن میں۔" },
      { en: "The undertaking being developed is wider than one studio: independent professionals, resources they can share, post-production capacity, and commissions managed to an agreed result.", ur: "زیرِ ترقی منصوبہ ایک اسٹوڈیو سے وسیع ہے: آزاد پیشہ ور، مشترکہ وسائل، پوسٹ پروڈکشن کی گنجائش، اور طے شدہ نتیجے تک منظم کمیشن۔" },
    ],
    done: { en: "Founder-led photography and post-production work.", ur: "بانی کی قیادت میں فوٹوگرافی اور پوسٹ پروڈکشن کا کام۔" },
    next: { en: "Shared resources, post-production capacity and managed commissions.", ur: "مشترکہ وسائل، پوسٹ پروڈکشن کی گنجائش اور منظم کمیشن۔" },
    intent: "requirement", topic: { en: "photography or production work", ur: "فوٹوگرافی یا پروڈکشن کے کام" }, action: { en: "Commission your production", ur: "اپنی پروڈکشن کا کمیشن دیں" },
    images: [IMAGES.u_photographyBridalPortrait, IMAGES.u_photographyCinemaCamera, IMAGES.u_photographyDrone, IMAGES.u_photographyLighting, IMAGES.u_photographyEditingWorkstation],
  },
};

function Copy({ k, id, onOpen }: { k: StoryKey; id: string; onOpen: (k: StoryKey | null, el: HTMLElement, id?: PhotoId) => void }) {
  const { t } = useLocale();
  const s = STORIES[k];
  return (
    <div className="u-copy">
      <p className="u-kicker">{t(s.kicker)}</p>
      <h2 id={id}>{t(s.h)}<br /><em>{t(s.em)}</em></h2>
      <p>{t(s.p)}</p>
      <p className="u-standing">{t(s.standing)} <span>{t(C.can)}</span> {t(s.offer)}</p>
      <button type="button" className="u-cta" onClick={(e) => onOpen(k, e.currentTarget)}>
        {t(s.link)} <ArrowRight aria-hidden="true" className="flip-rtl" />
      </button>
      <TalkLink className="u-cta u-talk" intent={s.intent} topic={s.topic}>
        {t(s.action)} <ArrowRight aria-hidden="true" className="flip-rtl" />
      </TalkLink>
    </div>
  );
}

const reduced = () => typeof window !== "undefined" && !!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

function StoryView({ k, photo, image, from, onClose }: { k: StoryKey | null; photo?: PhotoId; image: SiteImage; from: DOMRect | null; onClose: () => void }) {
  const { t } = useLocale();
  const st = k ? STORIES[k] : null;
  const note = photo ? PHOTO_MODALS[photo] : undefined;
  const fig = useRef<HTMLImageElement>(null);
  const closeBtn = useRef<HTMLButtonElement>(null);
  const box = useRef<HTMLDivElement>(null);
  const closing = useRef(false);
  const flip = (reverse: boolean) => {
    const el = fig.current;
    if (!el || !from || reduced() || typeof el.animate !== "function") return null;
    const to = el.getBoundingClientRect();
    if (!to.width || !to.height) return null;
    const start = `translate(${from.left - to.left}px, ${from.top - to.top}px) scale(${from.width / to.width}, ${from.height / to.height})`;
    const frames = [{ transform: start }, { transform: "none" }];
    return el.animate(reverse ? frames.reverse() : frames, { duration: 520, easing: "cubic-bezier(.2,.7,.1,1)", fill: "both" });
  };
  useLayoutEffect(() => {
    flip(false);
    closeBtn.current?.focus({ preventScroll: true });
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = ""; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  const close = useCallback(() => {
    if (closing.current) return;
    closing.current = true;
    box.current?.classList.add("is-closing");
    const a = flip(true);
    if (a) a.onfinish = onClose; else onClose();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [onClose]);
  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === "Escape") { e.preventDefault(); close(); }
    if (e.key === "Tab" && box.current) {
      const f = box.current.querySelectorAll<HTMLElement>("a[href], button");
      const first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  };
  return (
    <div ref={box} className="story u-story" role="dialog" aria-modal="true" aria-labelledby="u-story-title" onKeyDown={onKey}>
      <div className="story-figure">
        <img ref={fig} src={image.src} alt={image.subject} style={{ objectPosition: image.focus }} />
      </div>
      <article className="story-text">
        <button ref={closeBtn} type="button" className="story-close" onClick={close} aria-label={t(L.close)}>
          <X aria-hidden="true" />
        </button>
        {note?.title ? (
          <>
            <h2 id="u-story-title">{t(note.title)}</h2>
            {note.body?.map((a) => <p key={a.en} className="story-argument">{t(a)}</p>)}
          </>
        ) : st ? (
          <>
            <p className="u-kicker">{t(st.kicker)}</p>
            <h2 id="u-story-title">{t(st.h)} <em>{t(st.em)}</em></h2>
            {st.argument.map((a) => <p key={a.en} className="story-argument">{t(a)}</p>)}
          </>
        ) : (
          <h2 id="u-story-title">{t(C.title)} <em>{t(C.titleEm)}</em></h2>
        )}
        {st && (
          <>
            <ul className="u-strip" aria-hidden="true">
              {st.images.map((im) => <li key={im.src}><img src={im.src} alt="" /></li>)}
            </ul>
            <dl className="story-facts">
              <div><dt>{t(L.done)}</dt><dd>{t(st.done)}</dd></div>
              <div><dt>{t(L.next)}</dt><dd>{t(st.next)}</dd></div>
            </dl>
            <TalkLink className="home-btn is-gold" intent={st.intent} topic={st.topic}>
              {t(st.action)} <ArrowRight aria-hidden="true" className="flip-rtl" />
            </TalkLink>
          </>
        )}
      </article>
    </div>
  );
}

export default function Undertakings() {
  const { t } = useLocale();
  const talk = useTalkHref();
  const [open, setOpen] = useState<{ k: StoryKey | null; photo?: PhotoId; image: SiteImage; from: DOMRect | null; trigger: HTMLElement } | null>(null);
  const onOpen = (k: StoryKey | null, el: HTMLElement, photo?: PhotoId) => {
    const img = el.querySelector("img");
    const src = img?.getAttribute("src");
    const pool = k ? STORIES[k].images : [IMAGES.u_mastheadDressForm];
    const image = pool.find((i) => i.src === src) ?? (k ? pool[0] : IMAGES.u_mastheadDressForm);
    setOpen({ k, photo, image, from: img ? img.getBoundingClientRect() : null, trigger: el });
  };
  const hide = () => {
    const trig = open?.trigger;
    setOpen(null);
    requestAnimationFrame(() => trig?.focus({ preventScroll: true }));
  };
  const P = { onOpen };

  return (
    <div className="und">
      <Head title="Our Work" description="Commercial examples from manufacturing, salons, public procurement and photography: work performed, proposals and worked examples, each labelled for what it is." />

      <header className="u-band u-mast">
        <img className="u-mast-img" src={IMAGES.u_mastheadDressForm.src} alt="" />
        <div className="u-mast-text">
          <p className="u-kicker">{t(C.kicker)}</p>
          <h1>{t(C.title)}<br /><em>{t(C.titleEm)}</em></h1>
          <p className="u-dek">{t(C.dek)}</p>
          <a className="u-cta u-mast-cta" href={talk("need")} target="_blank" rel="noreferrer" data-direct="whatsapp">{t(C.talk)} <ArrowRight aria-hidden="true" className="flip-rtl" /></a>
        </div>
      </header>

      <section className="u-band u-mfg is-ivory" aria-labelledby="u-mfg">
        <Photo {...P} story="mfg" lead id="mfg-sewing" img={IMAGES.u_manufacturingSewing} ar={1.777} pts={[27, 66.7, 63.4, 27]} className="u-fade" />
        <Surface pts={[0, 36, 36, 0]} className="u-text-area is-clear"><Copy k="mfg" id="u-mfg" {...P} /></Surface>
        <Photo {...P} story="mfg" id="mfg-drawing" img={IMAGES.u_manufacturingJacketDrawing} ar={0.746} pts={[66.7, 82.2, 79.2, 63.4]} />
        <Photo {...P} story="mfg" id="mfg-blazer" img={IMAGES.u_manufacturingFinishedBlazer} ar={0.75} pts={[82.2, 100, 100, 79.2]} />
      </section>

      <section className="u-band u-salon" aria-labelledby="u-salon">
        <Photo {...P} story="salon" lead id="salon-hairstyling" img={IMAGES.u_salonHairstyling} ar={3.07} pts={[0, 49.4, 42.7, 0]} />
        <Surface pts={[49.4, 76.5, 70, 42.7]} className="u-text-area is-wine"><Copy k="salon" id="u-salon" {...P} /></Surface>
        <Photo {...P} story="salon" id="salon-cosmetics" img={IMAGES.u_salonCosmetics} ar={0.746} y={[0, 70]} pts={[76.5, 88, 86.5, 73.4]} />
        <Photo {...P} story="salon" id="salon-shears" img={IMAGES.u_salonShears} ar={0.746} y={[0, 70]} pts={[88, 100, 100, 86.5]} />
        <Photo {...P} story="salon" id="salon-tablet" img={IMAGES.u_salonSchedulingTablet} ar={0.75} y={[70, 100]} pts={[73.4, 100, 100, 70]} className="u-tablet" />
      </section>

      <section className="u-band u-proc is-ivory" aria-labelledby="u-proc">
        <Surface pts={[0, 31, 26, 0]} className="u-text-area is-ivory"><Copy k="proc" id="u-proc" {...P} /></Surface>
        <Photo {...P} story="proc" id="proc-state-house" img={IMAGES.u_procurementStateHouse} ar={1.777} pts={[31, 66, 60, 26]} />
        <Photo {...P} story="proc" id="proc-document" img={IMAGES.u_procurementWorkingDocument} ar={0.742} pts={[66, 84, 80.5, 60]} className="u-doc" />
        <Surface pts={[84, 100, 100, 80.5]} className="u-steps-area is-ivory">
          <ol className="u-steps">
            {C.steps.map(({ icon: Icon, t: s }) => (
              <li key={s.en}><Icon aria-hidden="true" strokeWidth={1.3} /><span>{t(s)}</span></li>
            ))}
          </ol>
        </Surface>
      </section>

      <section className="u-band u-photo" aria-labelledby="u-photo">
        <Photo {...P} story="photo" lead id="photo-bridal" img={IMAGES.u_photographyBridalPortrait} ar={1.284} pts={[0, 59.5, 55.5, 0]} className="u-shade" />
        <Surface pts={[0, 34, 34, 0]} className="u-text-area is-clear is-dark"><Copy k="photo" id="u-photo" {...P} /></Surface>
        <Photo {...P} story="photo" id="photo-camera" img={IMAGES.u_photographyCinemaCamera} ar={1.282} pts={[59.5, 87, 84, 55.5]} />
        <Photo {...P} story="photo" id="photo-drone" img={IMAGES.u_photographyDrone} ar={1.198} y={[0, 27]} pts={[87, 100, 100, 86.2]} />
        <Photo {...P} story="photo" id="photo-lighting" img={IMAGES.u_photographyLighting} ar={1.219} y={[27, 58]} pts={[86.2, 100, 100, 85.3]} />
        <Photo {...P} story="photo" id="photo-workstation" img={IMAGES.u_photographyEditingWorkstation} ar={1.198} y={[58, 100]} pts={[85.3, 100, 100, 84]} />
      </section>

      {open?.photo === "mfg-sewing" && <CapabilityModal onClose={hide} />}
      {open?.photo === "mfg-drawing" && <MakingModal onClose={hide} />}
      {open?.photo === "mfg-blazer" && <ModelsModal onClose={hide} />}
      {open?.photo === "salon-hairstyling" && <SalonModal onClose={hide} />}
      {open?.photo === "salon-shears" && <InstrumentsModal onClose={hide} />}
      {open?.photo === "salon-cosmetics" && <ProductsModal onClose={hide} />}
      {open?.photo === "salon-tablet" && <OperationsModal onClose={hide} />}
      {open?.photo === "proc-state-house" && <OriginationModal onClose={hide} />}
      {open?.photo === "proc-document" && <PrefeasibilityModal onClose={hide} />}
      {open?.photo && PHOTO_CONFIGS[open.photo] && <PhotoModal photo={open.photo} onClose={hide} />}
      {open && !["mfg-sewing", "mfg-drawing", "mfg-blazer", "salon-hairstyling", "salon-shears", "salon-cosmetics", "salon-tablet", "proc-state-house", "proc-document"].includes(open.photo ?? "") && !PHOTO_CONFIGS[open.photo ?? ""] && <StoryView k={open.k} photo={open.photo} image={open.image} from={open.from} onClose={hide} />}
    </div>
  );
}
