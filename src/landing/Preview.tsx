/**
 * Draft landings for private review. This module, the draft manifest and its images are imported only
 * when the site runs in the editing preview; the published build never includes them.
 */
import { Helmet } from "react-helmet-async";
import { Link, Route, Routes, useParams } from "react-router-dom";
import raw from "../../content/landings/draft/landings.v1.json";
import { manifestSchema, type LandingManifest } from "./schema";
import { LandingView, type LandingContext } from "./Blocks";

const manifest: LandingManifest = manifestSchema.parse(raw);
const urls = import.meta.glob<string>(
  ["../../tools/landing-compiler/assets/*.webp", "../../tools/landing-compiler/site/assets/*.webp"],
  { eager: true, query: "?url", import: "default" },
);
const PREFIX = "../../tools/landing-compiler/";
export const BASE = "/preview";
const context: LandingContext = { assets: manifest.assets, fileUrl: (p) => urls[PREFIX + p], basePath: BASE };

function Head({ title }: { title: string }) {
  return <Helmet><title>{`${title} (private draft) — Dignitas`}</title><meta name="robots" content="noindex, nofollow" /></Helmet>;
}
function Flag({ children }: { children?: React.ReactNode }) {
  return <p className="lp-flag"><span>Private draft · illustrative scenarios and imagery · not published</span>{children}</p>;
}
function Index() {
  const subjects = manifest.pages.filter((p) => p.variant === 1);
  return (
    <div className="lp lp-index" lang="en" dir="ltr">
      <Head title="Draft landings" />
      <Flag />
      <div className="lp-wrap">
        <p className="lp-eyebrow">Draft landings / {manifest.pages.length} pages from {subjects.length} subjects</p>
        <h1>Pages generated from the workbook</h1>
        <ul>
          {subjects.map((p) => (
            <li key={p.slug}>
              <Link to={`${BASE}/${p.slug}`}><strong>{p.title}</strong></Link>
              <span>{p.description}</span>
              <span className="lp-index-meta">
                {[p.slug, ...p.alternates].map((s, i) => <Link key={s} to={`${BASE}/${s}`}>Layout {i + 1}</Link>)}
              </span>
            </li>
          ))}
        </ul>
        {manifest.gaps.length > 0 && <p className="lp-note">{manifest.gaps.length} image slots have no matching picture yet and render as text.</p>}
      </div>
    </div>
  );
}
function Page() {
  const { slug } = useParams();
  const page = manifest.pages.find((p) => p.slug === slug);
  if (!page) return <div className="lp lp-index"><div className="lp-wrap"><h1>No such draft</h1><p><Link to={BASE}>All draft landings</Link></p></div></div>;
  return (
    <>
      <Head title={page.title} />
      <div className="lp"><Flag><Link to={BASE}>All drafts</Link>{page.alternates.map((a) => <Link key={a} to={`${BASE}/${a}`}>Alternative layout</Link>)}</Flag></div>
      <LandingView key={page.slug} page={page} context={context} />
    </>
  );
}
export default function LandingPreview() {
  return <Routes><Route index element={<Index />} /><Route path=":slug" element={<Page />} /></Routes>;
}
