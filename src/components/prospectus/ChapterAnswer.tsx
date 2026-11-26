import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { ANSWERS, type Role } from "./answers";

const LABEL: Record<Role, string> = { capital: "capital partner", manufacturer: "manufacturer", buyer: "procurement buyer" };

/** The direct answer for this reader, what exists today, and the next real step. */
export function ChapterAnswer({ slug, role, stillProposed }: { slug: string; role: Role; stillProposed: string }) {
  const a = ANSWERS[slug];
  if (!a) return null;
  const r = a.roles[role];
  return (
    <div className="section-x pb-8">
      <div className="mx-auto grid max-w-7xl gap-6 rounded-2xl border border-primary/40 bg-card p-6 md:grid-cols-[1.4fr_1fr]">
        <div>
          <p className="type-micro text-primary">Answer for a {LABEL[role]}</p>
          <p className="mt-2 font-serif text-2xl">{r.answer}</p>
          <Link to={r.to} className="btn-primary mt-5">{r.cta} <ArrowRight className="h-4 w-4" /></Link>
        </div>
        <div className="space-y-4 text-sm md:border-l md:border-border md:pl-6">
          <div><p className="type-micro">Real today</p><p className="mt-1">{a.today}</p></div>
          <div><p className="type-micro">Still proposed</p><p className="mt-1 text-muted-foreground">{stillProposed}</p></div>
        </div>
      </div>
    </div>
  );
}
