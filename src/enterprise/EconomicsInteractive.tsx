import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { X } from "lucide-react";
import { IMAGES } from "./assets";

/** Section 03 interactions. All figures are invented and illustrative; English only (Urdu pending). */
export type Arr = { name: string; capital: string; ready: string; title: string; text: string; initial: number; fixed: number; variable: number; trade: string };
export const ARRS: Arr[] = [
  { name: "Commission", capital: "Contract & orders", ready: "Qualified supplier", title: "Buy the accepted result, not the equipment.", text: "Contract an independently qualified inspection provider for accepted lot reports. Avoid establishing a dedicated operation while demand is uncertain; pay for the output and define the remedy if the report is not accepted.", initial: 120, fixed: 0, variable: 12, trade: "The risk is supplier availability, acceptance, turnaround and dependency. Verify the provider’s qualifications and define the delivered report before contracting." },
  { name: "Develop", capital: "Build & train", ready: "Validation", title: "Establish a capability of your own.", text: "Build a qualified inspection function: calibrated equipment, procedures, trained personnel and reporting integration. Commit capital only when the forecast workload and acceptance requirements support it.", initial: 1500, fixed: 900, variable: 3, trade: "Development gives greater design control but requires qualification, training, maintenance and working capital. First-year cost ignores any future residual value." },
  { name: "Share", capital: "Access & setup", ready: "Capacity agreement", title: "Combine demand without duplicating resources.", text: "Reserve access to an existing qualified inspection facility under a capacity agreement, with agreed scheduling, responsibility and acceptance. Separate the right to use the capability from ownership of the asset.", initial: 240, fixed: 480, variable: 5, trade: "The shared facility must be able to accommodate competing schedules; access rights, calibration, liability and confidentiality must be contractually clear." },
  { name: "License", capital: "Rights & integration", ready: "Fit & qualification", title: "Acquire the right to use an established method.", text: "License a proven inspection workflow and integrate it with calibrated instruments and qualified operators. The license alone does not supply or certify the operating capability.", initial: 720, fixed: 600, variable: 4, trade: "Verify the rights, renewal economics, support, data portability and compatibility. The assumed setup and fixed costs include necessary instruments and personnel." },
  { name: "Acquire", capital: "Purchase & integration", ready: "Transfer & diligence", title: "Acquire an existing productive operation.", text: "Purchase an equipped inspection unit and integrate its existing procedures, qualified team and customer-acceptance arrangements. A faster route is possible only if those capabilities actually transfer.", initial: 2500, fixed: 780, variable: 2.5, trade: "Verify assets, liabilities, staff retention, transferability of qualifications and actual productive capacity. Consider the residual asset value and integration costs in a full investment comparison." },
];
/** First-year cash outlay in PKR thousands. */
export const firstYearCost = (a: Arr, lots: number) => a.initial + a.fixed + a.variable * lots;
export function lowestAt(lots: number) {
  const c = ARRS.map((a) => firstYearCost(a, lots));
  const low = Math.min(...c);
  return ARRS.filter((_, i) => Math.abs(c[i] - low) < 1e-8).map((a) => a.name);
}
const money = (n: number) => new Intl.NumberFormat("en-PK", { maximumFractionDigits: 0 }).format(n);
const reveal = (el: HTMLElement | null) => typeof el?.scrollIntoView === "function" &&
  el?.scrollIntoView({ block: "start", behavior: window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches ? "auto" : "smooth" });

export function ArrangementTable({ selected, onSelect }: { selected: number | null; onSelect: (i: number) => void }) {
  return (
    <figure className="pt-arr" lang="en" dir="ltr">
      <figcaption><em>The right arrangement for each capability</em></figcaption>
      <table>
        <thead><tr><th scope="col">Arrangement</th><th scope="col">Capital commitment</th><th scope="col">Readiness depends on</th></tr></thead>
        <tbody>
          {ARRS.map((a, i) => (
            <tr key={a.name} className={selected === i ? "is-on" : undefined} onClick={() => onSelect(i)}>
              <th scope="row">
                <button type="button" aria-expanded={selected === i} aria-controls="econ-comparison" onClick={(e) => { e.stopPropagation(); onSelect(i); }}>
                  <span aria-hidden>{selected === i ? "−" : "+"}</span> {a.name}
                </button>
              </th>
              <td>{a.capital}</td>
              <td>{a.ready}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p>Select an arrangement to examine the trade-off. Returns are assessed undertaking by undertaking.</p>
    </figure>
  );
}

export function ComparisonPanel({ selected, lots, setLots, onClose }: { selected: number; lots: number; setLots: (n: number) => void; onClose: () => void }) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => { reveal(ref.current); }, [selected]);
  const a = ARRS[selected];
  const costs = ARRS.map((x) => firstYearCost(x, lots));
  const max = Math.max(...costs);
  const total = costs[selected];
  const tied = lowestAt(lots);
  return (
    <section ref={ref} className="ex-panel" id="econ-comparison" aria-labelledby="econ-arr-title" lang="en" dir="ltr">
      <div className="ex-head">
        <div>
          <p className="ex-eyebrow">A hypothetical manufacturing case / inspection capacity</p>
          <h2 id="econ-arr-title">{a.title}</h2>
        </div>
        <button type="button" className="ex-dismiss" onClick={onClose}>Close −</button>
      </div>
      <p className="ex-lead">{a.text}</p>
      <div className="ex-scenario">
        <div className="ex-ledger">
          <div className="ex-number" data-testid="econ-total">PKR {(total / 1000).toFixed(2)}<small>m</small></div>
          <div className="ex-label">First-year cash outlay · PKR</div>
          <div className="ex-slider">
            <label htmlFor="econ-lots">Accepted inspection lots / year</label>
            <output htmlFor="econ-lots">{lots}</output>
          </div>
          <input id="econ-lots" type="range" min={60} max={600} step={30} value={lots} onChange={(e) => setLots(+e.target.value)} />
          <div className="ex-range"><span>60 lots</span><span>600 lots</span></div>
          <dl className="ex-break">
            <div><dt>Initial commitment</dt><dd>{money(a.initial * 1000)}</dd></div>
            <div><dt>Annual fixed cost</dt><dd>{money(a.fixed * 1000)}</dd></div>
            <div><dt>Variable cost ({money(a.variable * 1000)} × {lots})</dt><dd>{money(a.variable * lots * 1000)}</dd></div>
          </dl>
          <p className="ex-fine">PKR {money((total * 1000) / lots)} first-year cash outlay per accepted lot.</p>
        </div>
        <div className="ex-ledger">
          <div className="ex-charthead"><span>Equivalent annual output</span><span>First-year cash cost</span></div>
          <ul className="ex-bars">
            {ARRS.map((x, j) => (
              <li key={x.name} className={j === selected ? "is-on" : undefined}>
                <b>{x.name}</b>
                <span className="ex-track"><span style={{ width: `${(100 * costs[j]) / max}%` }} /></span>
                <span className="ex-val">{(costs[j] / 1000).toFixed(2)}m</span>
              </li>
            ))}
          </ul>
          <p className="ex-fine">All five are assumed capable of delivering the same accepted inspection records at the selected volume, after qualification. No market quotations or actual Dignitas costs are used.</p>
          <div className="ex-notes">
            <p><strong>{tied.length === 1 ? `${tied[0]} has the lowest modelled first-year cash cost at ${lots} lots.` : `${tied.join(" and ")} tie for the lowest modelled first-year cash cost at ${lots} lots.`}</strong></p>
            <p>{a.trade}</p>
          </div>
        </div>
      </div>
      <p className="ex-fine ex-wide">Illustrative assumptions only. First-year outlay = initial cash commitment + recurring annual fixed cost + variable cost per lot × lots. Excludes financing, taxes, residual value, timing of payments and risk adjustment. Lowest cash outlay is not necessarily the best investment; actual diligence must establish capacity, accuracy, lead time, liability and the full cash-flow profile.</p>
    </section>
  );
}

export type Driver = "util" | "increment" | "reuse";
type Metric = [label: string, value: string, unit: string, note: string];
const DRIVERS: Record<Driver, { title: string; lead: string; metrics: Metric[]; eq: string; fine: string }> = {
  util: {
    title: "Idle capacity is an economic cost.",
    lead: "Consider the same qualified inspection facility, with capacity for 600 lots a year, annual fixed cost of PKR 900,000 and variable cost of PKR 3,000 per lot. Combining compatible workloads may reduce the cost borne by each accepted lot.",
    metrics: [
      ["300 accepted lots / 50% utilisation", "6,000", "PKR / lot", "PKR 900,000 fixed + PKR 900,000 variable = PKR 1.8m operating cost."],
      ["450 accepted lots / 75% utilisation", "5,000", "PKR / lot", "PKR 900,000 fixed + PKR 1.35m variable = PKR 2.25m operating cost."],
      ["Operating cost per accepted lot", "−16.7%", "", "Same fixed cost spread over more qualified output. Total cost rises, but unit cost falls."],
    ],
    eq: "Unit cost = annual fixed operating cost ÷ accepted lots + variable cost per lot",
    fine: "Assumes spare capacity, equivalent inspection requirements, demand that can actually be fulfilled and no additional fixed cost. Excludes initial investment and financing. Higher utilisation is not valuable if additional output compromises quality or cannot be sold.",
  },
  increment: {
    title: "Incremental revenue is not incremental return.",
    lead: "Suppose an inspection provider can add 150 accepted lots a year by introducing a complementary reporting service. The new activity should pay for its own incremental costs before it is counted as an improvement in the business.",
    metrics: [
      ["Additional annual revenue", "1.80m", "PKR", "150 lots × assumed PKR 12,000 fee."],
      ["Additional annual operating costs", "0.90m", "PKR", "150 × PKR 4,000 variable + PKR 300,000 additional fixed operating cost."],
      ["Incremental operating contribution", "0.90m", "PKR", "Before one-time enablement, tax, financing and other cash-flow adjustments."],
    ],
    eq: "Illustrative first-year incremental cash contribution: PKR 900,000 − PKR 600,000 one-time enablement = PKR 300,000.",
    fine: "Assumptions are invented for explanation, not a forecast. No displacement of existing work is assumed. Contribution is not profit, ROI or IRR. A real investment comparison requires the timing of cash flows, working capital, probability of demand and a defined return requirement.",
  },
  reuse: {
    title: "Re-use the common capability; qualify each application.",
    lead: "Three compatible production environments need inspection-reporting workflows. A common architecture may reduce duplicated development, but each environment still needs its own integration, permissions and acceptance testing.",
    metrics: [
      ["Three independent implementations", "2.40m", "PKR", "3 × PKR 800,000 initial development and deployment."],
      ["Shared core and local adaptation", "1.65m", "PKR", "PKR 900,000 shared core + 3 × PKR 250,000 adaptation and acceptance."],
      ["Illustrative avoided initial expenditure", "0.75m", "PKR", "31.25% lower initial outlay, if the shared core is genuinely fit for all three applications."],
    ],
    eq: "Retain common interfaces and controls; preserve the distinct requirements and accountability of each undertaking.",
    fine: "Hypothetical initial costs only. Ongoing maintenance, licensing, security, governance and support are excluded from both alternatives and must be compared over the operating life. Product-specific qualification and customer acceptance cannot be inherited simply because software is reused.",
  },
};

export function DriverPanel({ driver, onClose }: { driver: Driver; onClose: () => void }) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => { reveal(ref.current); }, [driver]);
  const d = DRIVERS[driver];
  return (
    <section ref={ref} className="ex-panel" id="econ-drivers" aria-labelledby="econ-driver-title" lang="en" dir="ltr">
      <div className="ex-head">
        <div>
          <p className="ex-eyebrow">Commercial judgment / illustrative economics</p>
          <h2 id="econ-driver-title">{d.title}</h2>
        </div>
        <button type="button" className="ex-dismiss" onClick={onClose}>Close −</button>
      </div>
      <p className="ex-lead">{d.lead}</p>
      <div className="ex-metrics">
        {d.metrics.map(([label, value, unit, note]) => (
          <div key={label}>
            <div className="ex-label">{label}</div>
            <div className="ex-number">{value} {unit && <small>{unit}</small>}</div>
            <p>{note}</p>
          </div>
        ))}
      </div>
      <p className="ex-eq">{d.eq}</p>
      <p className="ex-fine">{d.fine}</p>
    </section>
  );
}

const GATES = [
  ["01 / Stop", "Decline the undertaking.", "No credible path to customer acceptance, qualified capacity or an adequate economic return. Document the reason and avoid further commitment."],
  ["02 / Pilot", "Resolve the uncertainty.", "Commission a bounded test: representative lots, calibrated methods, acceptance by the receiving party, verified time and cost. Agree a limit before authorising expenditure."],
  ["03 / Full", "Authorise further development.", "Where the evidence warrants it, commission full feasibility and a priced implementation plan with responsibilities, dependencies, funding, milestones and acceptance criteria. Full feasibility is not itself approval to invest."],
];

export function RiskModal({ onClose, returnTo }: { onClose: () => void; returnTo?: HTMLElement | null }) {
  const close = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const prev = returnTo ?? (document.activeElement as HTMLElement | null);
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    close.current?.focus();
    return () => { document.body.style.overflow = overflow; prev?.focus({ preventScroll: true }); };
  }, [returnTo]);
  return createPortal(
    <div className="ex-risk-scrim" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div role="dialog" aria-modal="true" aria-labelledby="econ-risk-title" className="ex-risk" lang="en" dir="ltr" onKeyDown={(e) => e.key === "Escape" && onClose()}>
        <button ref={close} type="button" className="ex-risk-close" aria-label="Close controlled risk" onClick={onClose}><X aria-hidden /></button>
        <p className="ex-eyebrow">The economics of enterprise / controlled risk</p>
        <h2 id="econ-risk-title">The right to stop is part of the investment.</h2>
        <p className="ex-intro">The economic case depends on the evidence that can be obtained before committing resources. The objective is not to justify a predetermined arrangement, but to establish whether an undertaking deserves to proceed at all.</p>
        <div className="ex-risk-layout">
          <figure className="ex-risk-img">
            <img src={IMAGES.pr_p3_caliper.src} alt="Illustrative measurement of a machined component" />
            <figcaption>Illustrative quality verification</figcaption>
          </figure>
          <div className="ex-risk-case">
            <p className="ex-eyebrow">Illustrative case / inspection programme</p>
            <h3>Establish the requirement before choosing the asset.</h3>
            <p>A manufacturer needs reliable inspection records accepted by its customers. Before recommending equipment, shared capacity or a specialist supplier, establish the required measurement method, traceability, acceptance standard, demand and available qualified personnel.</p>
            <p><strong>Paid pre-feasibility:</strong> agree the question, evidence, limits of work and the decision deliverable. Where a new programme is being established, use an RFI to establish the capability landscape; commission non-foundational work competitively against defined requirements.</p>
            <p>Estimate the full cash-flow exposure and test the assumptions against alternative arrangements, including doing nothing.</p>
          </div>
        </div>
        <div className="ex-gates">
          {GATES.map(([k, h, p]) => (
            <article key={k}><p className="ex-eyebrow">{k}</p><h3>{h}</h3><p>{p}</p></article>
          ))}
        </div>
        <p className="ex-risk-foot">The decision standard applies to establishment of undertakings; routine enquiries and established services can follow their normal commercial process. No investment return or pilot outcome is guaranteed.</p>
      </div>
    </div>,
    document.body,
  );
}
