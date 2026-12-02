import { createContext, useContext, useId, useState } from "react";
import { Link } from "react-router-dom";
import { MessageCircle } from "lucide-react";
import { whatsappHref } from "@/enterprise/Direct";
import type { Block, BlockOf, ImageRef, LandingAsset, LandingPage } from "./schema";
import { formatRecovery, monthlyNet, recoveryMonths, usd, type ScenarioInputs } from "./scenario";
import "./landing.css";

/** One commercial action and one neutral greeting on every landing; the visitor edits and sends it themselves. */
export const CTA_LABEL = "Start a conversation";
export const CTA_GREETING = "Hello Dignitas. I'd like to start a conversation.";

export type LandingContext = {
  assets: Record<string, LandingAsset>;
  /** Maps a path relative to tools/landing-compiler to a served URL. */
  fileUrl: (path: string) => string | undefined;
  /** Where sibling landings are mounted, e.g. "/preview". */
  basePath: string;
};
const Ctx = createContext<LandingContext>({ assets: {}, fileUrl: () => undefined, basePath: "" });

function Img({ image, className }: { image: ImageRef; className?: string }) {
  const { assets, fileUrl } = useContext(Ctx);
  const a = image && assets[image.assetId];
  if (!image || !a) return null;
  const files = a.files.flatMap((f) => { const url = fileUrl(f.path); return url ? [{ ...f, url }] : []; });
  if (!files.length) return null;
  return (
    <img
      className={className}
      src={files[files.length - 1].url}
      srcSet={files.length > 1 ? files.map((f) => `${f.url} ${f.width}w`).join(", ") : undefined}
      sizes={image.eager ? "100vw" : "(max-width: 760px) 88vw, 42vw"}
      width={a.width} height={a.height} alt={a.alt}
      style={{ objectPosition: `${{ left: "20%", right: "75%", center: "50%" }[a.focal]} center` }}
      loading={image.eager ? "eager" : "lazy"} decoding="async"
      {...(image.eager ? { fetchpriority: "high" } : {})}
    />
  );
}
function Talk({ className = "lp-cta" }: { className?: string }) {
  return (
    <a className={className} href={whatsappHref(CTA_GREETING)} target="_blank" rel="noreferrer" data-direct="whatsapp">
      <MessageCircle aria-hidden="true" /> {CTA_LABEL}
    </a>
  );
}
const Heading = ({ eyebrow, title }: { eyebrow: string; title: string }) => (
  <header className="lp-head"><p className="lp-eyebrow">{eyebrow}</p><h2>{title}</h2></header>
);
const nn = (i: number) => String(i + 1).padStart(2, "0");

function Hero({ props: p }: BlockOf<"hero">) {
  return (
    <section className={`lp-hero is-${p.variant}`}>
      {p.image && <div className="lp-hero-media"><Img image={p.image} /></div>}
      <div className="lp-hero-copy">
        <p className="lp-eyebrow">{p.eyebrow}</p>
        <h1>{p.title}</h1>
        <p className="lp-intro">{p.intro}</p>
        {p.variant === "direct" && <Talk />}
        {p.related.length > 0 && <ul className="lp-hero-related">{p.related.map((r) => <li key={r}>{r}</li>)}</ul>}
      </div>
      {p.figure && <p className="lp-figure"><strong>{p.figure.value}</strong><span>{p.figure.label}</span></p>}
    </section>
  );
}
function Quote({ props: p }: BlockOf<"quote">) {
  return <section className="lp-quote"><p>{p.text}</p></section>;
}
function Capability({ props: p }: BlockOf<"capability">) {
  return (
    <section className={`lp-wrap lp-cap is-${p.variant}${p.image ? "" : " no-photo"}`}>
      {p.image && <figure><Img image={p.image} />{p.caption && <figcaption>{p.caption}</figcaption>}</figure>}
      <div>
        <Heading eyebrow={p.eyebrow} title={p.title} />
        <p className="lp-lead">{p.lead}</p>
        <ol>{p.items.map((t, i) => <li key={t}><span aria-hidden="true">{nn(i)}</span>{t}</li>)}</ol>
      </div>
    </section>
  );
}
function Sequence({ props: p, tone }: BlockOf<"sequence">) {
  return (
    <section className={`lp-seq is-${p.variant}${tone === "dark" ? " is-dark" : ""}`}>
      <div className="lp-wrap">
        <Heading eyebrow={p.eyebrow} title={p.title} />
        <ol>
          {p.items.map((it, i) => (
            <li key={it.text} className={it.image ? "has-photo" : "text-step"}>
              <Img image={it.image} />
              <p className="lp-eyebrow">{nn(i)} / {p.itemLabel}</p>
              <h3>{it.text}</h3>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
function Collection({ props: p }: BlockOf<"collection">) {
  const { basePath } = useContext(Ctx);
  if (!p.items.length) return null;
  return (
    <section className={`lp-wrap lp-col is-${p.variant}`}>
      <Heading eyebrow={p.eyebrow} title={p.title} />
      <ul>
        {p.items.map((it) => (
          <li key={it.slug}>
            <Link to={`${basePath}/${it.slug}`}>
              <Img image={it.image} />
              <span className="lp-col-text"><strong>{it.title}</strong><span>{it.text}</span></span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
function Compare({ props: p }: BlockOf<"compare">) {
  return (
    <section className={`lp-wrap lp-cmp is-${p.variant}`}>
      <Heading eyebrow={p.eyebrow} title={p.title} />
      {p.variant === "matrix" ? (
        <table>
          <thead><tr><th scope="col"><span className="sr-only">Decision</span></th>{p.options.map((o) => <th key={o.name} scope="col">{o.name}</th>)}</tr></thead>
          <tbody>{p.criteria.map((c, i) => <tr key={c}><th scope="row">{c}</th>{p.options.map((o) => <td key={o.name} data-label={o.name}>{o.values[i]}</td>)}</tr>)}</tbody>
        </table>
      ) : (
        <div className="lp-cmp-cols">
          {p.options.map((o) => (
            <article key={o.name}>
              <h3>{o.name}</h3>
              <dl>{p.criteria.map((c, i) => <div key={c}><dt>{c}</dt><dd>{o.values[i]}</dd></div>)}</dl>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
function Checks({ props: p }: BlockOf<"checks">) {
  return (
    <section className="lp-wrap lp-chk">
      <Heading eyebrow={p.eyebrow} title={p.title} />
      <ol>{p.items.map((c, i) => <li key={c}><span aria-hidden="true">{nn(i)}</span>{c}</li>)}</ol>
    </section>
  );
}
function Curve({ inputs }: { inputs: ScenarioInputs }) {
  const net = monthlyNet(inputs), pay = recoveryMonths(inputs);
  const months = Math.max(36, pay ? Math.ceil(pay / 12) * 12 : 36);
  const at = (m: number) => -inputs.capex + net * m;
  const lo = Math.min(at(0), at(months), 0), hi = Math.max(at(0), at(months), 0), span = Math.max(1, hi - lo);
  const X = (m: number) => 78 + (630 * m) / months, Y = (v: number) => 225 - (175 * (v - lo)) / span;
  const k = (v: number) => `${Math.round(v / 1000).toLocaleString("en-US")}k`;
  return (
    <svg viewBox="0 0 760 280" role="img" aria-label={`Illustrative cumulative cash position in USD over ${months} months. ${pay === null ? "The outlay is not recovered." : `The outlay is recovered after ${pay.toFixed(1)} months.`}`}>
      <g className="lp-axis">
        <text x="78" y="28">USD</text>
        {[...new Set([lo, 0, hi])].map((v) => <text key={v} x="68" y={Y(v) + 4} textAnchor="end">{k(v)}</text>)}
        {[...new Set([0, months / 2, months])].map((m) => <text key={m} x={X(m)} y="255" textAnchor="middle">{m}m</text>)}
      </g>
      <line className="lp-zero" x1="78" x2="708" y1={Y(0)} y2={Y(0)} />
      <line className="lp-line" x1={X(0)} y1={Y(at(0))} x2={X(months)} y2={Y(at(months))} />
      {pay !== null && pay <= months && <circle className="lp-cross" cx={X(pay)} cy={Y(0)} r="6" />}
    </svg>
  );
}
function Scenario({ props: p }: BlockOf<"scenario">) {
  const id = useId();
  const [v, setV] = useState<ScenarioInputs | null>(p.inputs);
  if (!p.inputs || !v) return <section className="lp-wrap lp-scn"><Heading eyebrow={p.eyebrow} title={p.title} /><p className="lp-lead">{p.note}</p></section>;
  const rows: [keyof ScenarioInputs, string][] = [["capex", "Initial capital (USD)"], ["receipts", "Monthly cash receipts (USD)"], ["cost", "Monthly operating cash costs (USD)"]];
  const outputs = (i: ScenarioInputs) => (
    <dl className="lp-out">
      <div><dt>Monthly net cash</dt><dd>{usd(monthlyNet(i))}</dd></div>
      <div><dt>Simple capital recovery</dt><dd>{formatRecovery(recoveryMonths(i))}</dd></div>
    </dl>
  );
  return (
    <section className={`lp-wrap lp-scn is-${p.variant}`}>
      <Heading eyebrow={p.eyebrow} title={p.title} />
      {p.variant === "curve" && (
        <div className="lp-scn-grid">
          <div>
            <p className="lp-figure"><strong>{formatRecovery(recoveryMonths(v))}</strong><span>Simple capital recovery</span></p>
            <p className="lp-lead">Initial outlay {usd(v.capex)}; monthly net operating cash {usd(monthlyNet(v))}.</p>
          </div>
          <Curve inputs={v} />
        </div>
      )}
      {p.variant === "ledger" && (
        <div className="lp-scn-grid">
          <dl className="lp-in">{rows.map(([key, label]) => <div key={key}><dt>{label}</dt><dd>{usd(v[key])}</dd></div>)}</dl>
          <div>
            {outputs(v)}
            <table className="lp-sens">
              <caption>If monthly receipts differ</caption>
              <tbody>
                {[-0.2, 0, 0.2].map((d) => {
                  const alt = { ...v, receipts: v.receipts * (1 + d) };
                  return <tr key={d}><th scope="row">{d === 0 ? "As assumed" : `${d > 0 ? "+" : "−"}${Math.abs(d * 100)}%`}</th><td>{usd(alt.receipts)}</td><td>{formatRecovery(recoveryMonths(alt))}</td></tr>;
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}
      {p.variant === "tool" && (
        <div className="lp-scn-grid">
          <div className="lp-fields">
            {rows.map(([key, label]) => (
              <label key={key} htmlFor={`${id}-${key}`}>
                {label}
                <input id={`${id}-${key}`} type="number" inputMode="numeric" min={0} step={100} value={v[key]}
                  onChange={(e) => setV({ ...v, [key]: Math.max(0, Number(e.target.value) || 0) })} />
              </label>
            ))}
          </div>
          <div aria-live="polite">{outputs(v)}</div>
        </div>
      )}
      <p className="lp-note">{p.note}</p>
    </section>
  );
}
function Close() {
  return (
    <section className="lp-close">
      <p className="lp-eyebrow">Dignitas / Commercial conversations</p>
      <h2>What would you like to make <em>possible?</em></h2>
      <p>Talking costs nothing. Work is paid, with scope and fee agreed first.</p>
      <Talk />
    </section>
  );
}

/** Exhaustive by block kind: a new page needs data only, never a new branch here. */
export function BlockView({ block }: { block: Block }) {
  switch (block.kind) {
    case "hero": return <Hero {...block} />;
    case "quote": return <Quote {...block} />;
    case "capability": return <Capability {...block} />;
    case "sequence": return <Sequence {...block} />;
    case "collection": return <Collection {...block} />;
    case "compare": return <Compare {...block} />;
    case "checks": return <Checks {...block} />;
    case "scenario": return <Scenario {...block} />;
    case "close": return <Close />;
  }
}
export function LandingView({ page, context }: { page: LandingPage; context: LandingContext }) {
  return (
    <Ctx.Provider value={context}>
      <article className="lp" lang="en" dir="ltr" data-landing={page.slug}>
        {page.blocks.map((b, i) => <div key={`${page.slug}-${i}`} className="lp-block" data-component={b.component}><BlockView block={b} /></div>)}
      </article>
    </Ctx.Provider>
  );
}
