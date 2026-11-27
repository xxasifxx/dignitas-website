import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { Link, useLocation, useSearchParams } from "react-router-dom";
import { ArrowRight, X } from "lucide-react";
import { Head } from "./Shell";
import { useLocale } from "./locale";
import { BriefWorkspace, GROUPS, type Group } from "./Workspace";
import { parseIntent } from "./routes";
import { Folios } from "./Atlas";
import { STORIES, POSSIBILITIES, type StoryKey } from "./stories";
import "./home.css";

const H = {
  sub: { en: "Dignitas takes part in commercial undertakings that bring market needs, productive capability and professional skill together in new and more valuable ways.", ur: "Dignitas ایسے تجارتی منصوبوں میں شریک ہوتا ہے جو منڈی کی ضرورت، پیداواری صلاحیت اور پیشہ ورانہ مہارت کو نئے اور زیادہ قیمتی طریقوں سے یکجا کرتے ہیں۔" },
  explore: { en: "Explore possibilities", ur: "امکانات دیکھیں" },
  discuss: { en: "Discuss an opportunity", ur: "موقع پر بات کریں" },
  story: { en: "Read the story", ur: "کہانی پڑھیں" },
  open: { en: "Open story", ur: "کہانی کھولیں" },
  possTitle: { en: "Commercial possibilities", ur: "تجارتی امکانات" },
  possDek: { en: "Work already done, alongside undertakings worth examining.", ur: "مکمل شدہ کام، اور ایسے منصوبے جو جانچ کے لائق ہیں۔" },
  begin: { en: "Begin an enquiry", ur: "استفسار شروع کریں" },
  now: { en: "Where it stands", ur: "موجودہ صورت" },
  needs: { en: "What would have to be true", ur: "کیا درست ہونا ضروری ہے" },
  close: { en: "Close story", ur: "کہانی بند کریں" },
  seekTitle: { en: "What are you seeking?", ur: "آپ کیا چاہتے ہیں؟" },
  seekDek: { en: "Each purpose has its own brief. Nothing is sent until you send it.", ur: "ہر مقصد کا اپنا خلاصہ ہے۔ جب تک آپ نہ بھیجیں، کچھ نہیں جاتا۔" },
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
        <Link className="home-btn is-gold" to={`/contact?intent=${st.intent}`}>
          {t(st.action)} <ArrowRight aria-hidden="true" className="flip-rtl" />
        </Link>
      </article>
    </div>
  );
}

export function Home() {
  const { t } = useLocale();
  const [params, setParams] = useSearchParams();
  const intent = parseIntent(params.get("intent"));
  const group = (Object.keys(GROUPS) as Group[]).find((g) => GROUPS[g].includes(intent))!;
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

  const op = STORIES.opening, rq = STORIES.requirement, cp = STORIES.capability;
  return (
    <>
      <Head
        title="Where opportunity meets capability"
        description="Dignitas brings market needs, productive capability and professional skill together. Commission work, propose an opportunity or offer a capability."
      />
      <div className="home">
        <section className="h-open" data-photo>
          <button type="button" className="h-photo" onClick={show("opening")} aria-label={`${t(H.open)}: ${t(op.title)}`}>
            <img src={op.image.src} alt="" style={{ objectPosition: op.image.focus }} fetchPriority="high" />
          </button>
          <div className="h-open-text">
            <p className="home-kicker">{t(op.kicker)}</p>
            <h1>{t(op.title)}</h1>
            <p className="h-open-sub">{t(H.sub)}</p>
            <div className="h-actions">
              <a className="home-btn is-gold" href="#possibilities">{t(H.explore)} <ArrowRight aria-hidden="true" className="flip-rtl" /></a>
              <Link className="home-btn is-line" to="/contact?intent=opportunity">{t(H.discuss)}</Link>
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
                <button type="button" className="h-more" onClick={show(st.key)}>
                  {t(H.story)} <ArrowRight aria-hidden="true" className="flip-rtl" />
                </button>
              </div>
            </div>
          ))}
        </section>

        <section id="possibilities" className="h-poss" aria-labelledby="poss-title">
          <div className="h-poss-intro">
            <h2 id="poss-title">{t(H.possTitle)}</h2>
            <p>{t(H.possDek)}</p>
            <a className="h-more" href="#desk">{t(H.begin)} <ArrowRight aria-hidden="true" className="flip-rtl" /></a>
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
                </li>
              );
            })}
          </ul>
        </section>

        <section className="h-desk" aria-labelledby="seek-title">
          <div className="wrap seek-grid">
            <div className="seek-intro">
              <h2 id="seek-title">{t(H.seekTitle)}</h2>
              <p>{t(H.seekDek)}</p>
            </div>
            <BriefWorkspace id="desk" intent={intent} onIntent={(i) => setParams({ intent: i }, { replace: true, preventScrollReset: true })} />
          </div>
        </section>
      </div>
      <Folios />
      {open && <StoryView k={open.k} from={open.from} onClose={hide} />}
    </>
  );
}
