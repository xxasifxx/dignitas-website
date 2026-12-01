import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { Link, useLocation, useSearchParams } from "react-router-dom";
import { ArrowRight, X } from "lucide-react";
import { Head } from "./Shell";
import { DirectContact, TalkLink, useTalkHref } from "./Direct";
import { useLocale } from "./locale";
import { BriefWorkspace, GROUPS, type Group } from "./Workspace";
import { parseIntent } from "./routes";
import { STORIES, POSSIBILITIES, type StoryKey } from "./stories";
import "./home.css";

const H = {
  subA: { en: "Start a business. Develop one you already run. Put your resources to better use.", ur: "نیا کاروبار شروع کریں۔ موجودہ کاروبار کو آگے بڑھائیں۔ اپنے وسائل سے بہتر کام لیں۔" },
  subB: { en: "We help you determine what it takes, find the right people, equipment, suppliers and commercial partners, and coordinate the work.", ur: "ہم یہ طے کرنے میں آپ کی مدد کرتے ہیں کہ اس کے لیے کیا درکار ہے، موزوں لوگ، مشینری، سپلائر اور کاروباری شراکت دار تلاش کرتے ہیں، اور کام کو مربوط کرتے ہیں۔" },
  tell: { en: "Tell us what you want to do", ur: "بتائیں آپ کیا کرنا چاہتے ہیں" },
  how: { en: "See what you can commission", ur: "دیکھیں آپ کون سا کام کروا سکتے ہیں" },
  talkA: { en: "A message", ur: "ایک پیغام" },
  talkB: { en: "is enough.", ur: "کافی ہے۔" },
  talkLead: { en: "Say it in your own words, in English or Urdu. No form and no account. We reply as people, not as a process.", ur: "اپنے الفاظ میں بتائیں، اردو یا انگریزی میں۔ نہ کوئی فارم، نہ اکاؤنٹ۔ جواب آپ کو ایک انسان دیتا ہے، کوئی نظام نہیں۔" },
  optional: { en: "Optional", ur: "اختیاری" },
  story: { en: "Read the story", ur: "کہانی پڑھیں" },
  open: { en: "Open story", ur: "کہانی کھولیں" },
  possTitle: { en: "What you can commission", ur: "آپ کون سا کام کروا سکتے ہیں" },
  possDek: { en: "Four examples. One comes from work we have done; the others are possible engagements, scoped and priced when you ask. Select a photograph for its story, or message us about yours.", ur: "چار مثالیں۔ ایک ہمارے کیے ہوئے کام سے ہے؛ باقی ممکنہ کام ہیں، جن کا دائرہ کار اور فیس آپ کے پوچھنے پر طے ہوتی ہے۔ کہانی کے لیے تصویر منتخب کریں، یا اپنے کام پر ہمیں پیغام بھیجیں۔" },
  startLead: { en: "Start from where you are", ur: "جہاں ہیں وہیں سے شروع کریں" },
  starts: [
    [{ en: "You know the resource you need.", ur: "آپ جانتے ہیں کون سا وسیلہ چاہیے۔" }, { en: "We find it, check it and negotiate for it.", ur: "ہم اسے ڈھونڈتے، پرکھتے اور اس کی شرائط طے کرتے ہیں۔" }],
    [{ en: "You know only the objective.", ur: "آپ صرف مقصد جانتے ہیں۔" }, { en: "We work out what it takes before you spend on it.", ur: "خرچ سے پہلے ہم طے کرتے ہیں کہ اس کے لیے کیا درکار ہے۔" }],
    [{ en: "You have resources to use better.", ur: "آپ کے پاس وسائل ہیں جن سے بہتر کام لینا ہے۔" }, { en: "We examine what they could earn and what that would require.", ur: "ہم دیکھتے ہیں کہ وہ کیا کما سکتے ہیں اور اس کے لیے کیا چاہیے۔" }],
  ],
  now: { en: "Where it stands", ur: "موجودہ صورت" },
  needs: { en: "What would have to be true", ur: "کیا درست ہونا ضروری ہے" },
  close: { en: "Close story", ur: "کہانی بند کریں" },
  seekTitle: { en: "Prefer to write it down?", ur: "لکھ کر بتانا چاہتے ہیں؟" },
  seekDek: { en: "You do not have to. If you would rather set out the details first, prepare a brief here. Nothing is sent until you send it.", ur: "یہ لازمی نہیں۔ اگر آپ پہلے تفصیل لکھنا چاہیں تو یہاں خلاصہ تیار کریں۔ جب تک آپ نہ بھیجیں، کچھ نہیں جاتا۔" },
};

const reduced = () =>
  typeof window !== "undefined" && !!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

/** Expanded editorial story. The photograph grows from where it was selected. */
function StoryView({ k, from, onClose }: { k: StoryKey; from: DOMRect | null; onClose: () => void }) {
  const { t } = useLocale();
  const st = STORIES[k];
  const fig = useRef<HTMLImageElement>(null);
  const closeBtn = useRef<HTMLButtonElement>(null);
  const box = useRef<HTMLDivElement>(null);
  const closing = useRef(false);
  const flip = (reverse: boolean) => {
    const el = fig.current;
    if (!el || !from || reduced() || typeof el.animate !== "function") return null;
    const to = el.getBoundingClientRect();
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
    if (a) a.onfinish = onClose;
    else onClose();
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
    <div ref={box} className="story" role="dialog" aria-modal="true" aria-labelledby="story-title" onKeyDown={onKey}>
      <div className="story-figure">
        <img ref={fig} src={st.image.src} alt={st.image.subject} style={{ objectPosition: st.image.focus }} />
      </div>
      <article className="story-text">
        <button ref={closeBtn} type="button" className="story-close" onClick={close} aria-label={t(H.close)}>
          <X aria-hidden="true" />
        </button>
        <p className={st.standing === "performed" ? "home-kicker is-performed" : "home-kicker"}>{t(st.kicker)}</p>
        <h2 id="story-title">{t(st.title)}</h2>
        <p className="story-argument">{t(st.argument)}</p>
        <dl className="story-facts">
          <div><dt>{t(H.now)}</dt><dd>{t(st.now)}</dd></div>
          <div><dt>{t(H.needs)}</dt><dd>{t(st.needs)}</dd></div>
        </dl>
        <TalkLink className="home-btn is-gold" intent={st.intent} topic={st.topic}>
          {t(st.action)} <ArrowRight aria-hidden="true" className="flip-rtl" />
        </TalkLink>
      </article>
    </div>
  );
}

export function Home() {
  const { t } = useLocale();
  const [params, setParams] = useSearchParams();
  const intent = parseIntent(params.get("intent"));
  const group = (Object.keys(GROUPS) as Group[]).find((g) => GROUPS[g].includes(intent)) ?? "buy";
  const { hash, key } = useLocation();
  useEffect(() => {
    if (hash === "#desk")
      requestAnimationFrame(() => document.getElementById(`desk-tab-${group}`)?.focus({ preventScroll: true }));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);

  const [open, setOpen] = useState<{ k: StoryKey; from: DOMRect | null; trigger: HTMLElement | null } | null>(null);
  const show = (k: StoryKey) => (e: React.MouseEvent<HTMLElement>) => {
    const host = e.currentTarget.closest("[data-photo]") as HTMLElement | null;
    const img = host?.querySelector("img") ?? null;
    setOpen({ k, from: img?.getBoundingClientRect() ?? null, trigger: e.currentTarget });
  };
  const hide = useCallback(() => {
    setOpen((o) => { o?.trigger?.focus({ preventScroll: true }); return null; });
  }, []);

  const talk = useTalkHref();
  const op = STORIES.opening, rq = STORIES.requirement, cp = STORIES.capability;
  return (
    <>
      <Head
        title="What would you like to accomplish?"
        description="Dignitas is a cross-industry commercial consultancy. Start a business, develop one you run, or put your resources to better use: we help determine what it takes, find the right people, equipment, suppliers and partners, and coordinate the work."
      />
      <div className="home">
        <section className="h-open" data-photo>
          <button type="button" className="h-photo" onClick={show("opening")} aria-label={`${t(H.open)}: ${t(op.title)}`}>
            <img src={op.image.src} alt="" style={{ objectPosition: op.image.focus }} fetchPriority="high" />
          </button>
          <div className="h-open-text">
            <p className="home-kicker">{t(op.kicker)}</p>
            <h1>{t(op.title)}</h1>
            <p className="h-open-sub"><strong>{t(H.subA)}</strong> {t(H.subB)}</p>
            <div className="h-actions">
              <a className="home-btn is-gold" href={talk("need")} target="_blank" rel="noreferrer" data-direct="whatsapp">{t(H.tell)} <ArrowRight aria-hidden="true" className="flip-rtl" /></a>
              <a className="home-btn is-line" href="#possibilities">{t(H.how)}</a>
            </div>
          </div>
        </section>

        <section className="h-band" aria-label={`${t(rq.kicker)} / ${t(cp.kicker)}`}>
          {[rq, cp].map((st, i) => (
            <div key={st.key} className={i === 0 ? "h-half is-dark" : "h-half is-light"} data-photo>
              <button type="button" className="h-photo" onClick={show(st.key)} aria-label={`${t(H.open)}: ${t(st.title)}`}>
                <img src={st.image.src} alt="" style={{ objectPosition: st.image.focus }} loading="lazy" />
              </button>
              <div className="h-half-text">
                <p className="home-kicker">{t(st.kicker)}</p>
                <h2>{t(st.title)}</h2>
                <p>{t(st.line)}</p>
                <a className="h-more h-go" href={talk(i === 0 ? "need" : "offer")} target="_blank" rel="noreferrer" data-direct="whatsapp">
                  {t(st.action)} <ArrowRight aria-hidden="true" className="flip-rtl" />
                </a>
              </div>
            </div>
          ))}
        </section>

        <section id="possibilities" className="h-poss" aria-labelledby="poss-title">
          <div className="h-poss-intro">
            <h2 id="poss-title">{t(H.possTitle)}</h2>
            <p>{t(H.possDek)}</p>
            <a className="h-more" href={talk("need")} target="_blank" rel="noreferrer" data-direct="whatsapp">{t(H.tell)} <ArrowRight aria-hidden="true" className="flip-rtl" /></a>
          </div>
          <ul className="h-tiles">
            {POSSIBILITIES.map((k) => {
              const st = STORIES[k];
              return (
                <li key={k} className="h-tile" data-photo>
                  <button type="button" className="h-tile-btn" onClick={show(k)}>
                    <span className="h-tile-img"><img src={st.image.src} alt="" style={{ objectPosition: st.image.focus }} loading="lazy" /></span>
                    <span className={st.standing === "performed" ? "h-tile-tag is-performed" : "h-tile-tag"}>{t(st.kicker)}</span>
                    <span className="h-tile-title">{t(st.title)} <ArrowRight aria-hidden="true" className="flip-rtl" /></span>
                    <span className="h-tile-line">{t(st.line)}</span>
                  </button>
                  <a className="h-tile-go" href={talk("need", st.topic)} target="_blank" rel="noreferrer" data-direct="whatsapp">
                    {t(st.action)} <ArrowRight aria-hidden="true" className="flip-rtl" />
                  </a>
                </li>
              );
            })}
          </ul>
          <div className="h-starts">
            <p className="home-kicker">{t(H.startLead)}</p>
            <ul>
              {H.starts.map(([a, b]) => <li key={a.en}><em>{t(a)}</em> {t(b)}</li>)}
            </ul>
          </div>
        </section>

        <section className="h-talk" aria-labelledby="talk-title">
          <div className="wrap h-talk-grid">
            <h2 id="talk-title">{t(H.talkA)} <em>{t(H.talkB)}</em></h2>
            <div>
              <p className="h-talk-lead">{t(H.talkLead)}</p>
              <DirectContact />
            </div>
          </div>
        </section>

        <section className="h-desk is-optional" aria-labelledby="seek-title">
          <div className="wrap seek-grid">
            <div className="seek-intro">
              <p className="kicker">{t(H.optional)}</p>
              <h2 id="seek-title">{t(H.seekTitle)}</h2>
              <p>{t(H.seekDek)}</p>
            </div>
            <BriefWorkspace id="desk" intent={intent} onIntent={(i) => setParams({ intent: i }, { replace: true, preventScrollReset: true })} />
          </div>
        </section>
      </div>
      {open && <StoryView k={open.k} from={open.from} onClose={hide} />}
    </>
  );
}
