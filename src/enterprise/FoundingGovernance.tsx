import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { IMAGES } from "./assets";
import "./founding.css";

export type Contribution = "capital" | "leadership" | "capability";

export const PANELS: Record<Contribution, { k: string; h: string; p: string; a: [string, string][] }> = {
  capital: { k: "01 / Capital with purpose", h: "What is the capital intended to establish?", p: "The value of capital depends on the capabilities and commercial opportunities it makes possible. Commitments should be linked to an approved purpose, a budget and an accountable decision-maker.", a: [["Institutional foundations", "Fund formation, essential infrastructure and the people required to establish an accountable institution."], ["Programme development", "Authorize qualification, feasibility and specialist work against a defined question or deliverable."], ["Productive deployment", "Commit operating or investment resources only after evidence, authority and exposure have been assessed."]] },
  leadership: { k: "02 / Operating leadership", h: "A mandate, not merely a title.", p: "Experienced leaders should be able to develop opportunities that the founder has not conceived, and execute approved work without routing routine decisions through a single person.", a: [["Commercial leadership", "Define target markets, qualify opportunities, secure buyer access and account for commercial performance."], ["Operating leadership", "Mobilise people, suppliers and assets; govern delivery and escalation within agreed authority."], ["Independent assurance", "Review evidence, challenge assumptions and verify results against the applicable acceptance standard."]] },
  capability: { k: "03 / Productive capability", h: "Make existing capability more productive.", p: "A contribution need not be cash or a transfer of ownership. Industrial relationships, specialised knowledge and access to equipment can support an undertaking through a suitable commercial arrangement.", a: [["Qualified expertise", "Provide access to professionals with evidenced competence and availability."], ["Industrial capacity", "Establish specifications, availability, commercial terms and responsibilities for using existing facilities or assets."], ["Market relationships", "Develop qualified commercial introductions and access under agreed terms; do not presume exclusivity or an award."]] },
};

export function ContributionDetail({ id }: { id: Contribution }) {
  const d = PANELS[id];
  return (
    <section className="fg-detail" id="fg-detail" lang="en" dir="ltr" aria-live="polite">
      <p className="fg-kicker">{d.k}</p>
      <h2>{d.h}</h2>
      <p>{d.p}</p>
      <div className="fg-detailgrid">
        {d.a.map(([h, p]) => <div key={h}><h3>{h}</h3><p>{p}</p></div>)}
      </div>
    </section>
  );
}

const MANDATES = [
  ["01 / Ownership", "Govern the institution.", "Shareholders establish ownership and voting arrangements. The board, once constituted, approves strategy, capital commitments, risk boundaries and reserved decisions."],
  ["02 / Executive authority", "Establish the undertakings.", "Executive leadership secures qualified resources, assigns responsibilities and integrates the work within approved mandates. It accounts for the outcomes."],
  ["03 / Professional authority", "Govern the work.", "Qualified specialists exercise discretion within their defined mandates, with explicit acceptance criteria and independent review where required."],
];

export function FoundingGovernanceModal({ onClose, returnTo }: { onClose: () => void; returnTo?: HTMLElement | null }) {
  const close = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const prev = returnTo ?? (document.activeElement as HTMLElement | null);
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    close.current?.focus();
    return () => { document.body.style.overflow = overflow; prev?.focus({ preventScroll: true }); };
  }, [returnTo]);
  const im = IMAGES.pr_p5_document;
  return createPortal(
    <div className="fg-scrim" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div role="dialog" aria-modal="true" aria-labelledby="fg-title" className="fg" lang="en" dir="ltr" onKeyDown={(e) => e.key === "Escape" && onClose()}>
        <div className="fg-bar">
          <span>Dignitas / The founding proposition</span>
          <button ref={close} type="button" onClick={onClose}>Close ×</button>
        </div>
        <div className="fg-spread">
          <div className="fg-lead">
            <div>
              <p className="fg-kicker">The constitution of a productive enterprise</p>
              <h2 id="fg-title">Authority must be established, not assumed.</h2>
              <p>Founding an institution is different from awarding a contract. Those who form the enterprise must agree how it is owned, governed and financed. Those entrusted with its work must have enough authority to deliver it, without being dependent on the founder's personal approval of every decision.</p>
            </div>
            <figure>
              <img src={im.src} alt={im.subject} />
              <figcaption>Editorial illustration / no agreement or signatories represented</figcaption>
            </figure>
          </div>
          <div className="fg-mandates">
            {MANDATES.map(([k, h, p]) => <article key={k}><p className="fg-kicker">{k}</p><h3>{h}</h3><p>{p}</p></article>)}
          </div>
          <div className="fg-twopath">
            <div className="fg-path">
              <p className="fg-kicker">Foundational arrangements</p>
              <h3>Negotiated formation</h3>
              <p>Ownership, strategic commitments and initial leadership require agreement between the people establishing the enterprise.</p>
              <p className="fg-flow">Shared purpose → negotiated terms → documented authority</p>
            </div>
            <div className="fg-path alt">
              <p className="fg-kicker">Non-foundational undertakings</p>
              <h3>Impartial commissioning</h3>
              <p>Establish each programme through a structured request for information; use competitive proposals for eligible work, with requirements, evaluation and conflicts controls defined before selection.</p>
              <p className="fg-flow">RFI → qualified requirements → RFP where appropriate → accountable mandate</p>
            </div>
          </div>
          <p className="fg-closing">Founding participation should not create an automatic entitlement to unrelated contracts. Professional appointments and commercial mandates must stand on their own merits.</p>
          <p className="fg-disc">Proposed principles for formation, not constituted corporate organs or agreed investment terms. Ownership, appointments, delegations and governance instruments remain subject to negotiation and formal approval.</p>
        </div>
      </div>
    </div>,
    document.body,
  );
}
