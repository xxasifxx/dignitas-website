import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";

const STAGES = [
  { id: "new", label: "New" }, { id: "contacted", label: "Contacted" }, { id: "meeting", label: "Meeting" },
  { id: "engaged", label: "Engaged" }, { id: "closed", label: "Closed" },
];
const ROLE: Record<string, string> = { capital: "Capital partner", manufacturer: "Manufacturer", buyer: "Procurement buyer" };
type Lead = { id: string; created_at: string; email: string; name: string | null; role: string; question: string; path_slugs: string[]; stage: string; owner_note: string | null };

/** Visitors who asked the prospectus for a reading path, as a pipeline. */
export function ProspectusLeadsTab({ password }: { password: string }) {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [roleFilter, setRoleFilter] = useState<string>("all");
  const url = `https://${import.meta.env.VITE_SUPABASE_PROJECT_ID}.supabase.co/functions/v1/admin-data?table=prospectus_leads`;

  useEffect(() => {
    fetch(url, { headers: { "x-admin-password": password } }).then((r) => r.json()).then((d) => setLeads(d.data ?? []));
  }, [password, url]);

  const update = async (id: string, patch: Partial<Lead>) => {
    const res = await fetch(url, { method: "PATCH", headers: { "x-admin-password": password, "Content-Type": "application/json" }, body: JSON.stringify({ id, ...patch }) });
    if (res.ok) setLeads((p) => p.map((l) => (l.id === id ? { ...l, ...patch } : l)));
  };

  const shown = roleFilter === "all" ? leads : leads.filter((l) => l.role === roleFilter);
  return (
    <div className="space-y-4">
      <div className="grid gap-4 md:grid-cols-5">
        {STAGES.map((s) => (
          <Card key={s.id}><CardContent className="p-4"><p className="text-xs text-muted-foreground">{s.label}</p><p className="mt-1 text-2xl font-semibold">{leads.filter((l) => l.stage === s.id).length}</p></CardContent></Card>
        ))}
      </div>
      <div className="flex flex-wrap gap-2 text-sm">
        {["all", "capital", "manufacturer", "buyer"].map((r) => (
          <button key={r} type="button" onClick={() => setRoleFilter(r)} className={`rounded-full border px-3 py-1 ${roleFilter === r ? "border-primary text-primary" : "border-border"}`}>
            {r === "all" ? `All (${leads.length})` : `${ROLE[r]} (${leads.filter((l) => l.role === r).length})`}
          </button>
        ))}
      </div>
      {shown.length === 0 ? (
        <Card><CardContent className="p-8 text-center text-sm text-muted-foreground">No prospectus visitors yet.</CardContent></Card>
      ) : shown.map((l) => (
        <Card key={l.id}>
          <CardHeader className="pb-3">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <CardTitle className="text-base">{l.name || l.email}</CardTitle>
                <p className="mt-1 text-xs text-muted-foreground"><a href={`mailto:${l.email}`} className="underline">{l.email}</a> · {new Date(l.created_at).toLocaleString()}</p>
              </div>
              <div className="flex items-center gap-2">
                <Badge variant="outline">{ROLE[l.role] ?? l.role}</Badge>
                <select value={l.stage} onChange={(e) => update(l.id, { stage: e.target.value })} className="rounded-md border border-border bg-background px-2 py-1 text-sm">
                  {STAGES.map((s) => <option key={s.id} value={s.id}>{s.label}</option>)}
                </select>
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-3 text-sm">
            <p className="italic">“{l.question}”</p>
            <p className="text-xs text-muted-foreground">Suggested path: {l.path_slugs.join(" → ")}</p>
            <Textarea defaultValue={l.owner_note ?? ""} placeholder="Your notes" onBlur={(e) => e.target.value !== (l.owner_note ?? "") && update(l.id, { owner_note: e.target.value })} />
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
