import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, CalendarCheck, Landmark, ShieldCheck } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";

export type Rail = "passport" | "events" | "clearing";

/** Links prospectus chapters to what already runs on dignitas.pk. */
export function LiveRails({ rails }: { rails: Rail[] }) {
  const [count, setCount] = useState<number | null>(null);
  const [sample, setSample] = useState<{ id: string; name: string } | null>(null);
  useEffect(() => {
    if (!rails.includes("passport")) return;
    supabase.from("product_templates").select("id, name", { count: "exact" }).limit(1).then(({ data, count }) => {
      setCount(count ?? null);
      if (data?.[0]) setSample({ id: data[0].id as string, name: (data[0] as { name?: string }).name ?? "A passported product" });
    });
  }, [rails]);

  const cards = {
    passport: (
      <div key="passport" className="rounded-2xl border border-border p-5">
        <p className="type-micro flex items-center gap-2 text-primary"><ShieldCheck className="h-3.5 w-3.5" />Passport registry · live</p>
        <p className="mt-3 font-serif text-xl">{count !== null ? `${count} product passports on record` : "Product passports on record"}</p>
        <div className="mt-4 flex flex-wrap gap-2 text-sm">
          {sample && <Link to={`/template/${sample.id}`} className="btn-quiet !py-1.5">Open a real passport</Link>}
          <Link to="/store" className="btn-quiet !py-1.5">Browse the registry</Link>
        </div>
      </div>
    ),
    events: (
      <div key="events" className="rounded-2xl border border-border p-5">
        <p className="type-micro flex items-center gap-2 text-primary"><CalendarCheck className="h-3.5 w-3.5" />Event inlets · live</p>
        <p className="mt-3 font-serif text-xl">Bookings for events and photography</p>
        <div className="mt-4 flex flex-wrap gap-2 text-sm">
          <a href="https://dignitas-events.com" target="_blank" rel="noreferrer" className="btn-quiet !py-1.5">dignitas-events.com <ArrowUpRight className="h-3.5 w-3.5" /></a>
          <a href="https://photo-studio.online" target="_blank" rel="noreferrer" className="btn-quiet !py-1.5">photo-studio.online <ArrowUpRight className="h-3.5 w-3.5" /></a>
        </div>
      </div>
    ),
    clearing: (
      <div key="clearing" className="rounded-2xl border border-border p-5">
        <p className="type-micro flex items-center gap-2 text-primary"><Landmark className="h-3.5 w-3.5" />Clearing rules · published</p>
        <p className="mt-3 font-serif text-xl">How payments are held, released and refunded</p>
        <div className="mt-4 flex flex-wrap gap-2 text-sm">
          <Link to="/how-it-works/commitment-and-recourse" className="btn-quiet !py-1.5">Commitment and recourse</Link>
          <Link to="/how-it-works/trust-standard" className="btn-quiet !py-1.5">Trust standard</Link>
        </div>
      </div>
    ),
  };

  return (
    <section className="section-x py-10">
      <div className="mx-auto max-w-7xl">
        <p className="type-micro">Running on dignitas.pk today</p>
        <div className={`mt-4 grid gap-4 ${["", "", "md:grid-cols-2", "md:grid-cols-3"][rails.length] ?? ""}`}>{rails.map((r) => cards[r])}</div>
      </div>
    </section>
  );
}
