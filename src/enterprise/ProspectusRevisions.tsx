import { IMAGES, type SiteImage } from "./assets";

function Art({ image, alt }: { image: SiteImage; alt: string }) {
  return (
    <figure className="pxr-art">
      <img src={image.src} alt={alt} style={{ objectPosition: image.focus }} />
      <figcaption>Editorial illustration</figcaption>
    </figure>
  );
}

type RecordItem = { year: string; title: string; body: string };

function RecordLines({ items, className = "" }: { items: RecordItem[]; className?: string }) {
  return (
    <div className={className}>
      {items.map((item) => (
        <article className="pxr-recordline" key={`${item.year}-${item.title}`}>
          <div className="pxr-year">{item.year}</div>
          <div>
            <h3>{item.title}</h3>
            <p>{item.body}</p>
          </div>
        </article>
      ))}
    </div>
  );
}

function Transfer({ children, provenance }: { children: string; provenance: string }) {
  return (
    <>
      <div className="pxr-transfer">
        <span>Application to Dignitas</span>
        <p>{children}</p>
      </div>
      <p className="pxr-provenance">{provenance}</p>
    </>
  );
}

const COMMERCE_RECORD: RecordItem[] = [
  {
    year: "2016–18",
    title: "Operating productive resources",
    body: "Rideshare operations and early computational-resource activity brought the relationship between equipment, time, operating cost and demand into practical focus.",
  },
  {
    year: "2021–22",
    title: "Equipment and capacity",
    body: "Subsequent computing operations involved hardware acquisition, maintenance, uptime, energy cost and decisions about whether to retain or dispose of equipment.",
  },
  {
    year: "Trading",
    title: "The route to market",
    body: "Online marketplace operations added sourcing, pricing, fulfilment, transaction reconciliation and the responsibility for work delegated to others.",
  },
];

export function CommerceRevision() {
  return (
    <>
      <div className="pxr-tradehero">
        <div>
          <p className="pxr-eyebrow">Commercial development &amp; global commerce</p>
          <h2 id="pxm-title">The economics of <em>putting resources to work.</em></h2>
          <p className="pxr-intro">Operating a productive asset and trading a product pose different commercial problems. Both require a practical understanding of acquisition cost, demand, utilisation, delivery and the obligations that remain after a transaction.</p>
        </div>
        <Art image={IMAGES.pr_p2_commerce_story} alt="Editorial illustration of a parcel-handling operation" />
      </div>
      <div className="pxr-tradebody">
        <section className="pxr-marketnote" aria-label="Commercial experience, selected work">
          <p className="pxr-eyebrow">Commercial experience / Selected work</p>
          <RecordLines items={COMMERCE_RECORD} />
        </section>
        <aside className="pxr-numbers">
          <p className="pxr-eyebrow">The economics of a commercial undertaking</p>
          <div className="pxr-economic">
            <div><strong>Acquire</strong><span>What does it cost to establish productive capacity?</span></div>
            <div><strong>Utilise</strong><span>Can demand support the operating cost and asset commitment?</span></div>
            <div><strong>Realise</strong><span>What value remains after fulfilment, fees and obligations?</span></div>
          </div>
          <p className="pxr-receipts">A business must distinguish the value of its assets, the value of the work they perform and the value it actually retains.</p>
        </aside>
      </div>
      <Transfer provenance="Selected personal commercial experience. The economic exhibit is explanatory, not a statement of historical financial performance.">
        Commercial arrangements should be evaluated across the entire transaction, not merely at the point of sale.
      </Transfer>
    </>
  );
}

const ENGINEERING_RECORD: RecordItem[] = [
  {
    year: "2015–18",
    title: "Engineering foundations",
    body: "Infrastructure reporting and CAD support preceded a degree in Electrical and Computer Engineering Technology at New Jersey Institute of Technology in 2018.",
  },
  {
    year: "2019–20",
    title: "Airborne software assurance",
    body: "Professional aerospace verification included design documentation, process checks, input validation and technical automation within an established engineering environment.",
  },
  {
    year: "2025–26",
    title: "Infrastructure and information systems",
    body: "Highway inspection and quantity reporting informed independent development of construction information systems connecting drawings, measured work, approval records and payment. The systems are development-stage work.",
  },
];

const ASSURANCE = [
  ["Requirement", "Identify the applicable drawing, specification and pay item."],
  ["Measurement", "Record the quantity and the evidence supporting it."],
  ["Verification", "Review the record against the acceptance requirements."],
  ["Approval", "Authorise the approved quantity for the relevant commercial process."],
];

export function EngineeringRevision() {
  return (
    <>
      <div className="pxr-enghero">
        <Art image={IMAGES.pr_p2_engineering_story} alt="Editorial illustration of precision measurement equipment" />
        <div>
          <p className="pxr-eyebrow">Engineering &amp; technical assurance</p>
          <h2 id="pxm-title">The integrity <em>of the result.</em></h2>
          <p className="pxr-intro">Engineering education and professional verification work establish a distinction between producing a result and demonstrating that it meets the requirements. That distinction is especially consequential when technical work authorises a commercial decision.</p>
        </div>
      </div>
      <div className="pxr-engbody">
        <section className="pxr-engrecord" aria-label="Professional foundations and application">
          <p className="pxr-eyebrow">Professional foundations and application</p>
          <RecordLines items={ENGINEERING_RECORD} />
        </section>
        <aside className="pxr-assurance">
          <p className="pxr-eyebrow">Illustrative assurance chain / Construction</p>
          <dl>
            {ASSURANCE.map(([term, description]) => (
              <div key={term}><dt>{term}</dt><dd>{description}</dd></div>
            ))}
          </dl>
          <p className="pxr-small">An explanatory example of the distinction between measured, submitted and approved work; not a claim of completed system deployment.</p>
        </aside>
      </div>
      <Transfer provenance="Professional experience and independent development work are distinct. No independent engineering licence or product certification is asserted.">
        The standard of acceptance belongs to the undertaking and its qualified authorities, not merely to the person performing the work.
      </Transfer>
    </>
  );
}

const GOVERNANCE_RECORD: RecordItem[] = [
  {
    year: "2024",
    title: "Feasibility before commitment",
    body: "Structured business feasibility and professional work-package proposals examined demand, staffing, equipment, technical scope, financial assumptions and risk before committing resources.",
  },
  {
    year: "2025",
    title: "The operating arrangement",
    body: "Independent design work expanded into coordinated professional services, transport and workforce concepts. The focus broadened from individual deliverables to the relationships, operating rules and resources needed to deliver them.",
  },
  {
    year: "2026",
    title: "From development to field learning",
    body: "Commercial experiments, client work and prototype systems informed the choice and development of initial operating opportunities. The work now includes defining roles, qualifying resources and establishing commercial acceptance rules.",
  },
];

export function GovernanceRevision() {
  return (
    <>
      <div className="pxr-govhero">
        <div>
          <p className="pxr-eyebrow">Project governance &amp; strategic development</p>
          <h2 id="pxm-title">From managing projects <em>to establishing undertakings.</em></h2>
          <p className="pxr-intro">Since 2024, independent work has increasingly concerned the definition of commercial undertakings themselves: what is worth developing, how productive resources should be assembled, and how authority and responsibility should be organised.</p>
        </div>
        <Art image={IMAGES.pr_p2_governance_story} alt="Editorial illustration of a project planning desk" />
      </div>
      <div className="pxr-govbody">
        <section className="pxr-govrecord" aria-label="The emergence of independent strategic practice">
          <p className="pxr-eyebrow">The emergence of independent strategic practice</p>
          <RecordLines items={GOVERNANCE_RECORD} />
        </section>
        <aside className="pxr-qualification">
          <p className="pxr-eyebrow">Professional foundation</p>
          <div className="pxr-award">PMP®</div>
          <p className="pxr-date2">Project Management Professional · Awarded 2024</p>
          <p>Formal project-management discipline provides a language for scope, risk, dependencies and accountable delivery across specialist functions.</p>
          <p className="pxr-rule">A viable undertaking requires an organisation capable of carrying it through.</p>
          <p className="pxr-small">Feasibility studies, specifications, prototypes and operating engagements represent different stages of maturity.</p>
        </aside>
      </div>
      <Transfer provenance="Selected independent work, 2024–26. Proposed and development-stage undertakings are not represented as completed businesses.">
        Establish the resources, professional authority and commercial conditions necessary for an undertaking before accepting responsibility for its delivery.
      </Transfer>
    </>
  );
}
