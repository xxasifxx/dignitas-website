import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, Clock, Lock } from "lucide-react";
import { BELT_GATES, useProspectus, type GateId } from "@/stores/prospectusStore";
import { Chip, Closing } from "../shared";

type Role = "capital" | "manufacturer" | "buyer";
const ROLES: { id: Role; label: string; asks: string }[] = [
  { id: "capital", label: "Capital partner", asks: "What have I committed, what has been released, and against what proof?" },
  { id: "manufacturer", label: "Manufacturer", asks: "What do I deliver next, and what gets paid when I do?" },
  { id: "buyer", label: "Procurement buyer", asks: "Where is my money, and what must be true before it moves?" },
];

/** One shared ledger. Each row is a milestone; each role sees its own column. Amounts are illustrative. */
const ROWS: { gate: GateId; milestone: string; proof: string; view: Record<Role, { line: string; amount: number }> }[] = [
  { gate: "discovery", milestone: "Feasibility study", proof: "Buyer interviews and cost sheet",
    view: { capital: { line: "Study funded from development capital", amount: 4000 }, manufacturer: { line: "No cost to you. Capability survey only", amount: 0 }, buyer: { line: "Letter of intent. No money moves", amount: 0 } } },
  { gate: "development", milestone: "Approved prototype", proof: "Signed specification and test report",
    view: { capital: { line: "Prototype tranche released on signed spec", amount: 9000 }, manufacturer: { line: "Paid for samples on approval", amount: 9000 }, buyer: { line: "Sample approved. Specification locked", amount: 0 } } },
  { gate: "merit", milestone: "Workshop awarded", proof: "Blind score sheet, ownership disclosed after",
    view: { capital: { line: "No release. Award is a scoring event", amount: 0 }, manufacturer: { line: "Purchase order issued to you", amount: 0 }, buyer: { line: "Deposit held by Dignitas, not the workshop", amount: 15000 } } },
  { gate: "capital", milestone: "Production financed", proof: "Materials invoices against the order",
    view: { capital: { line: "Transaction finance drawn for materials", amount: 22000 }, manufacturer: { line: "Materials paid directly to your suppliers", amount: 22000 }, buyer: { line: "Your deposit still held. Nothing new moves", amount: 0 } } },
  { gate: "shared", milestone: "Batch passes the shared lab", proof: "Lab report and unit passports issued",
    view: { capital: { line: "$22,000 repaid to you from the buyer balance, with agreed return", amount: 0 }, manufacturer: { line: "Balance released on lab pass", amount: 28000 }, buyer: { line: "You pay the balance. Deposit and balance released on lab pass", amount: 20000 } } },
];

const usd = (n: number) => (n ? `$${n.toLocaleString()}` : "—");

export function ChapterAllocation() {
  const [role, setRole] = useState<Role>("manufacturer");
  const gates = useProspectus((s) => s.gates);
  const passGate = useProspectus((s) => s.passGate);
  const doneIdx = BELT_GATES.findIndex((g) => !gates[g.id]);
  const current = doneIdx === -1 ? ROWS.length : doneIdx;
  const r = ROLES.find((x) => x.id === role)!;
  const settled = ROWS.slice(0, current).reduce((a, x) => a + x.view[role].amount, 0);

  return (
    <section className="section-x py-16 md:py-24">
      <div className="mx-auto max-w-6xl">
        <p className="eyebrow">How it decides · the allocation terminal</p>
        <h2 className="type-h2 mt-4 max-w-3xl">One ledger. Three positions on it.</h2>
        <p className="type-lead mt-4 max-w-2xl">Every party to the lumbar belt reads the same rows. What changes is your column. Money moves only when the proof in that row exists.</p>

        <div className="mt-8 flex flex-wrap gap-2" role="tablist">
          {ROLES.map((x) => <Chip key={x.id} active={role === x.id} onClick={() => setRole(x.id)}>{x.label}</Chip>)}
        </div>
        <p className="mt-4 font-serif text-xl italic text-primary">{r.asks}</p>

        <div className="mt-8 overflow-hidden rounded-2xl border border-border bg-card font-mono text-sm">
          <div className="grid grid-cols-[2rem_1fr] gap-3 border-b border-border px-4 py-3 text-xs uppercase tracking-wider text-muted-foreground md:grid-cols-[2rem_1.1fr_1fr_1.4fr_7rem]">
            <span>#</span><span>Milestone</span><span className="hidden md:block">Proof required</span><span className="hidden md:block">Your position</span><span className="hidden text-right md:block">Amount</span>
          </div>
          {ROWS.map((row, i) => {
            const state = i < current ? "done" : i === current ? "open" : "locked";
            const v = row.view[role];
            return (
              <motion.div key={row.gate} layout className={`grid grid-cols-[2rem_1fr] gap-3 border-b border-border px-4 py-4 last:border-0 md:grid-cols-[2rem_1.1fr_1fr_1.4fr_7rem] ${state === "open" ? "bg-primary/5" : ""} ${state === "locked" ? "opacity-50" : ""}`}>
                <span className="text-primary">{state === "done" ? <Check className="h-4 w-4" /> : state === "open" ? <Clock className="h-4 w-4" /> : <Lock className="h-4 w-4" />}</span>
                <div>
                  <p className="font-sans font-medium">{row.milestone}</p>
                  <p className="mt-1 text-xs text-muted-foreground md:hidden">{row.proof}</p>
                  <AnimatePresence mode="wait"><motion.p key={role} initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="mt-1 font-sans text-sm md:hidden">{v.line} · {usd(v.amount)}</motion.p></AnimatePresence>
                </div>
                <span className="hidden text-xs text-muted-foreground md:block">{row.proof}</span>
                <AnimatePresence mode="wait"><motion.span key={role} initial={{ opacity: 0, x: 6 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0 }} className="hidden font-sans md:block">{v.line}</motion.span></AnimatePresence>
                <span className="hidden text-right md:block">{usd(v.amount)}</span>
                {state === "open" && (
                  <button type="button" onClick={() => passGate(row.gate, "Proof logged in the terminal")} className="btn-quiet col-span-full mt-1 justify-self-start !py-1.5 font-sans md:col-start-2">
                    Log the proof and settle this row
                  </button>
                )}
              </motion.div>
            );
          })}
          <div className="flex items-center justify-between bg-background/40 px-4 py-3">
            <span className="text-xs uppercase tracking-wider text-muted-foreground">{role === "capital" ? "Released by you so far" : role === "manufacturer" ? "Paid to you so far" : "Held or paid from you so far"}</span>
            <span className="text-lg text-primary">{usd(settled)}</span>
          </div>
        </div>
        <p className="mt-3 text-xs text-muted-foreground">Rows settled in earlier chapters show as done. Rows you settle here also tick the belt tracker.</p>

        <Closing line="Nobody is asked to trust another party. Each is asked to check one row." fine="Illustrative. Amounts, returns and rules are examples for the lumbar belt, not offered terms. No live ledger is open to the public yet." />
      </div>
    </section>
  );
}
