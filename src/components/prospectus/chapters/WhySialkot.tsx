import { motion } from "framer-motion";
import { useState } from "react";
import { ChapterHead } from "../Chapters";
import { Closing, Panel } from "../shared";

const RUNGS = [
  { name: "Contract manufacturing", does: "Produce to someone else's specification at competitive scale.", keeps: "Production margin", pct: 18 },
  { name: "Original product development", does: "Design, engineer and refine products we own.", keeps: "Design and intellectual property", pct: 42 },
  { name: "Brand ownership & distribution", does: "Build customer-facing brands in target markets.", keeps: "Commercial margin and customer relationships", pct: 70 },
  { name: "Technology & enterprise", does: "Create systems and platforms that scale across industries.", keeps: "Recurring earnings and enterprise value", pct: 100 },
];

/** 12 — climbing from making for others to owning. */
export function ChapterBeyondExport() {
  const [r, setR] = useState(0);
  return (
    <section className="section-x section-y">
      <div className="mx-auto max-w-7xl">
        <ChapterHead n="12" title="Beyond the" gold="Export Economy." lead="From manufacturing for the world's businesses to building businesses for the world." />
        <p className="type-micro mt-12">Climb the ladder. Watch what stays in Pakistan.</p>
        <div className="mt-6 grid gap-8 lg:grid-cols-[1fr_20rem]">
          <ol className="flex flex-col-reverse gap-3">
            {RUNGS.map((x, i) => (
              <li key={x.name}>
                <button type="button" onClick={() => setR(i)} aria-pressed={r === i}
                  style={{ marginLeft: `${i * 6}%` }}
                  className={`w-[calc(100%-18%)] rounded-xl border p-5 text-left transition-colors ${i <= r ? "border-primary/70 bg-primary/10" : "border-border hover:border-primary/40"}`}>
                  <span className="font-serif text-3xl text-primary">{i + 1}</span>
                  <span className="ml-4 font-serif text-xl">{x.name}</span>
                  {i === r && <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mt-2 text-sm text-muted-foreground">{x.does}</motion.p>}
                </button>
              </li>
            ))}
          </ol>
          <Panel className="flex flex-col">
            <p className="type-micro">Value captured</p>
            <div className="mt-6 flex flex-1 items-end gap-4">
              <div className="relative h-64 w-12 overflow-hidden rounded-full border border-border">
                <motion.div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-primary/60 to-primary" animate={{ height: `${RUNGS[r].pct}%` }} transition={{ type: "spring", stiffness: 80, damping: 16 }} />
              </div>
              <div className="pb-2">
                <p className="font-serif text-2xl">{RUNGS[r].keeps}</p>
                <p className="mt-2 text-xs text-muted-foreground">Each rung keeps everything the rungs below it keep.</p>
              </div>
            </div>
          </Panel>
        </div>
        <Closing line="We should not merely aspire to supply the world's leading enterprises. We should aspire to establish some of them." fine="Proposed commercial model and capabilities. Illustrative imagery; no existing relationships or market outcomes claimed." />
      </div>
    </section>
  );
}
