import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { CHAPTER_PAGES } from "./registry";

export function ChapterPage({ slug }: { slug: string }) {
  const p = CHAPTER_PAGES[slug];
  if (!p) return null;
  return (
    <div className="section-x pb-6">
      <Link to={p.to} className="mx-auto flex max-w-7xl items-center justify-between gap-4 rounded-2xl border border-primary/40 p-5 transition-colors hover:bg-primary/5">
        <span><span className="type-micro block text-primary">See it on dignitas.pk</span><span className="mt-1 block font-serif text-xl">{p.label}</span></span>
        <ArrowRight className="h-5 w-5 shrink-0 text-primary" />
      </Link>
    </div>
  );
}
