import { useEffect, useRef, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { ENT_IMAGES } from "./assets";
import "./enterprise.css";

type Detail = { title: string; images: string[]; text: string[]; note?: string };
export const DETAILS: Record<string, Detail> = {
  camera: { title: "The achievement inside the camera", images: ["sensor", "lens", "25", "tracking"], text: ["A camera combines advances in optics, semiconductor manufacturing, mechanical systems and software. Subject recognition, stabilisation and improved image capture can make difficult shots more practical.", "The manufacturer deserves recognition for the capabilities it puts in the operator’s hands. The operator’s judgment still determines what to capture and how.", "A family can preserve candid moments with less disruption. A producer can use the same broad capabilities to show a manufactured product to new buyers. Better tools do not make every production equivalent; they expand the choices."], note: "Conceptual illustrations, not a particular manufacturer’s engineering diagrams or guaranteed performance." },
  process: { title: "From desire to a viable arrangement", images: ["39", "05", "36"], text: ["Start with the practitioner’s actual requirements: intended use, grip, blade geometry, acceptable price, quality and delivery. Establish which requirements matter and which are flexible.", "Search existing products and qualified producers. Compare purchase, adaptation and development. Confirm who owns the design, who accepts the sample, who bears manufacturing risk and what evidence is required.", "Where development justifies study, agree a paid scope. A successful study may lead to a pilot or fuller assessment; neither implies an investment approval. Decline where the economics or qualifications do not support proceeding."], note: "Illustrative instrument scenario, not an awarded manufacturing contract." },
  independence: { title: "Independent. Not isolated.", images: ["20", "29", "24"], text: ["Direct introduction: the customer and independent supplier contract with one another. The supplier keeps its brand and customer relationship.", "Managed engagement: Dignitas accepts a defined commercial mandate and arranges agreed contributions. The supplier may be visibly credited for its work. Contractual responsibilities, not marketing, determine who stands behind delivery.", "Specialist service: a business can independently commission equipment access, finishing, marketing or systems support. Participation does not require transferring ownership or granting exclusive access."] },
  responsibility: { title: "The agreement defines the responsibility", images: ["27", "03", "32"], text: ["An accepted engagement identifies the contracting party, deliverables, price, payment conditions, change authority and acceptance criteria.", "On-site work, custody, verification and settlement follow the agreed scope. A person’s qualification and their actual assigned responsibility are separate.", "Professional judgment must not be overruled by ownership merely because someone has supplied capital. Agreed mandates and legal duties define authority."] },
  programmes: { title: "When a new capability is needed", images: ["37", "36", "02"], text: ["An ordinary commercial inquiry does not require an institutional programme. It may lead to a direct quote, a defined service, a paid study or a decline.", "When Dignitas proposes a new programme, structured requests for information can establish what capabilities and arrangements are viable. Evaluate alternatives, establish feasibility and obtain appropriate authorisation.", "Non-foundational work should be commissioned impartially where applicable. Discovery participation or equity ownership does not automatically entitle a member to an award."] },
  work: { title: "Compensation for the contribution", images: ["29", "31"], text: ["Commercial compensation is agreed for work performed, equipment provided or other contracted resources. It is not automatically a share of every transaction in the institution.", "A provider can work under its own brand, take a direct booking or accept a defined specialist assignment. The economics and responsibility follow the actual agreement."] },
  credits: { title: "Let work today create more opportunity tomorrow", images: ["28", "38", "16"], text: ["The photography dossier proposes one internal credit account. Qualifying settled bookings, production shifts and equipment rentals may earn credits against eligible fees or services.", "A business might direct credits towards marketing, equipment access or training. A wider programme could also support shared capabilities through independently commissioned providers.", "Credits are not cash, equity or voting rights. Issuance, funding, expiry and eligible redemption need defined rules and must not create unfunded obligations."], note: "Proposed extension of the original studio-credit design; no guaranteed earning rate or redemption." },
  equity: { title: "Ownership beyond your own business", images: ["09", "02"], text: ["Dignitas intends to be owned by its members. An independent manufacturer, professional or services company could hold an economic interest without surrendering its existing enterprise.", "Shares represent economic rights under their terms. They are distinct from contractual earnings, internal credits, professional mandates and voting arrangements.", "The intention is broad economic participation with protection of productive capital. Ownership must not create an automatic right to contracts or a company-funded exit."], note: "Formation proposal, not a share subscription or investment solicitation." },
  votes: { title: "Authority and ownership are different", images: ["09", "37"], text: ["The intended constitution separates economic participation from voting power. Founder stewardship and other governing rights must be established lawfully and made accountable.", "Defined consent rights are intended to preserve strategic coherence and productive capital, without replacing statutory approvals or professional judgment.", "Executive jurisdiction, conflict management, accountability, liquidity protection and succession require enforceable arrangements. The proposed rights and public-company structure remain subject to legal validation."] },
  profession: { title: "Earn the authority to undertake more", images: ["38", "26", "32"], text: ["Junior, Associate, Senior, Lead and Master describe different levels of professional responsibility. Technical skill, experience, education, formal assessment and the assignment itself must not be conflated.", "An Associate can independently fulfil an agreed assignment. Senior responsibility adds judgment and mentoring; a Lead coordinates interdependent work. Master recognition is intended to be conferred by qualified Leads upon qualified Leads.", "People can succeed without progressing into management. No Dignitas credential is implied unless actually awarded."] },
};

export const SPREADS = ["possibility", "practice", "participation"] as const;
type Spread = (typeof SPREADS)[number];
const src = (k: string) => ENT_IMAGES[k]?.src;

function Img({ k, alt, eager }: { k: string; alt: string; eager?: boolean }) {
  return <img src={src(k)} alt={alt} loading={eager ? undefined : "lazy"} />;
}

export function EnterpriseSpreads() {
  const { hash } = useLocation();
  const navigate = useNavigate();
  const raw = hash.slice(1);
  const active: Spread = (SPREADS as readonly string[]).includes(raw) ? (raw as Spread) : "possibility";
  const first = useRef(true);
  const [open, setOpen] = useState<string | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (first.current) { first.current = false; return; }
    window.scrollTo({ top: 0 });
    document.getElementById(`${active}-title`)?.focus({ preventScroll: true });
  }, [active]);

  useEffect(() => {
    const d = dialog.current;
    if (!d) return;
    if (open && !d.open) d.showModal?.();
    if (!open && d.open) d.close();
  }, [open]);

  const show = (id: string) => (e: React.MouseEvent<HTMLElement>) => { opener.current = e.currentTarget; setOpen(id); };
  const go = (s: Spread) => (e: React.MouseEvent) => { e.preventDefault(); if (s !== active) navigate({ hash: s }); };
  const SpreadLink = ({ to, className, children }: { to: Spread; className?: string; children: React.ReactNode }) => (
    <a href={`#${to}`} className={className} onClick={go(to)}>{children}</a>
  );
  const d = open ? DETAILS[open] : null;

  return (
    <div className="ent">
      <nav aria-label="Explore Enterprise" className="ent-nav">
        {([["possibility", "01", "Possibility"], ["practice", "02", "How we work"], ["participation", "03", "How we participate"]] as const).map(([id, n, label]) => (
          <a key={id} href={`#${id}`} onClick={go(id)} aria-current={active === id ? "page" : undefined}><span>{n}</span>{label}</a>
        ))}
      </nav>
      <main className="ent-main">
        <section aria-labelledby="possibility-title" className="spread" id="possibility" hidden={active !== "possibility"}>
          <div className="intro"><div><div className="kicker">Enterprise / Possibility</div><h1 id="possibility-title" tabIndex={-1}>Look at what people have made possible.</h1></div><p>Better tools let us do things that were once too difficult or too expensive. Their inventors open doors for people they may never meet.</p></div>
          <div className="achievement">
            <figure className="invention"><Img k="04" eager alt="Technician working on a camera body" /><figcaption><span className="kicker">One achievement</span><h2>A better camera.</h2><p>Engineers put years of knowledge into a tool we can hold in our hands.</p><button type="button" className="linkbtn" onClick={show("camera")}>Discover the engineering <span aria-hidden="true">↗</span></button></figcaption></figure>
            <div className="consequences"><div className="branch-label">More ways to use it</div>
              <figure><Img k="bride" alt="A bride sharing an unposed moment with her family" /><figcaption><h3>Keep a real moment.</h3><p>A filmmaker can capture life with less interruption.</p></figcaption></figure>
              <figure><Img k="24" alt="Photographer and specialist setting up imagery of a metal component" /><figcaption><h3>Show a product to new buyers.</h3><p>Similar imaging tools can make more commercial work practical.</p></figcaption></figure>
            </div>
          </div>
          <div className="insight"><div><span className="kicker">The opportunity</span><h2>What could you do with the achievements of others?</h2></div><div><p>You need not own every tool, employ every specialist or build every capability yourself.</p><SpreadLink to="practice" className="linkbtn">See how an idea becomes an undertaking →</SpreadLink></div></div>
          <div className="reveal"><p><strong>Dignitas is being built to make those connections.</strong> We start with what people want to accomplish and find the right way to bring existing or new capabilities together.</p><SpreadLink to="practice" className="next">How we work →</SpreadLink></div>
          <p className="note">Illustrative scenes. No affiliation, completed commission or guaranteed technical result is implied.</p>
        </section>

        <section aria-labelledby="practice-title" className="spread work" id="practice" hidden={active !== "practice"}>
          <div className="intro"><div><div className="kicker">Enterprise / Commercial practice</div><h1 id="practice-title" tabIndex={-1}>Start with what you want to do.</h1></div><p>We look for the right answer, not the most work to sell. Buy what exists. Bring people together. Create something new only when it makes sense.</p></div>
          <div className="casehead"><h2>Suppose you want a better pair of shears.</h2><button type="button" className="linkbtn" onClick={show("process")}>Explore the decision ↗</button></div>
          <div className="case">
            <figure className="case-photo"><Img k="39" alt="Two specialists examining cutting instruments at a worktable" /><figcaption>Start with the need: a comfortable grip, the right cut and an acceptable price.</figcaption></figure>
            <div className="routes">
              {[["01", "Find the right product.", "If it exists, a direct purchase may be enough.", "Compare products and qualified suppliers against the requirement. No managed contract is necessary if a direct relationship serves the buyer better."], ["02", "Bring the right people together.", "If it needs adapting, agree who designs, makes and tests it.", "A managed contract can define the work, price, responsibilities, samples, acceptance and changes. Each supplier can retain its identity."], ["03", "Develop something new.", "If nothing fits, test whether a new product is worth making.", "Where warranted, commission a paid feasibility study before investing. Check demand, technical requirements, cost and risks. A pilot or a decision to stop may be the right answer."]].map(([n, h, s, p]) => (
                <details key={n}><summary><span className="number">{n}</span><span><strong>{h}</strong><small>{s}</small></span></summary><p>{p}</p></details>
              ))}
              <div className="decision-note">The best answer may already exist.</div>
            </div>
          </div>
          <div className="rules">
            <div><h3>Keep your own name.</h3><p>Independent businesses can work together without giving up their identities.</p><button type="button" className="linkbtn" onClick={show("independence")}>Ways to work together ↗</button></div>
            <div><h3>Know who stands behind it.</h3><p>Agree the outcome, price and responsibility before work starts.</p><button type="button" className="linkbtn" onClick={show("responsibility")}>How responsibility works ↗</button></div>
            <div><h3>Build only what is needed.</h3><p>Buy, commission, share, license or develop. Stop when the case does not hold.</p><button type="button" className="linkbtn" onClick={show("programmes")}>How new programmes begin ↗</button></div>
          </div>
          <div className="reveal"><p>Have something you want to accomplish, or a capability others could use?</p><div className="actions"><Link className="next" to="/contact?intent=requirement">Discuss a requirement ↗</Link><Link className="linkbtn" to="/contact?intent=capability">Offer a capability ↗</Link><SpreadLink to="participation" className="linkbtn">How we participate →</SpreadLink></div></div>
          <p className="note">Illustrative example, not an awarded contract or a claim of existing manufacturing capacity.</p>
        </section>

        <section aria-labelledby="participation-title" className="spread ownership" id="participation" hidden={active !== "participation"}>
          <div className="intro"><div><div className="kicker">Enterprise / Participation</div><h1 id="participation-title" tabIndex={-1}>Your business stays yours.<br />Our enterprise can be yours too.</h1></div><p>We intend Dignitas to be owned by its members. You can benefit from a stronger institution without handing over your own business.</p></div>
          <div className="own-layout">
            <figure className="own-photo"><Img k="09" alt="Independent professionals discussing materials and plans at a shared table" /><figcaption>Different businesses. More possibilities together.</figcaption></figure>
            <div className="rights">
              {[["01", "Do business.", "Earn the pay agreed for your contribution.", "You can sell a product, provide a service or buy something without becoming a shareholder.", "work"], ["02", "Grow your business.", "Proposed credits can help pay for services that make you more capable.", "Eligible activity could fund marketing, training or equipment access. Credits are separate from cash compensation and shares.", "credits"], ["03", "Own a share.", "Share in the long-term value of the institution.", "Member ownership is intended; terms, eligibility and economic rights are not yet settled.", "equity"], ["04", "Have a voice.", "Voting power is separate from the size of your shareholding.", "Governing rights and accountable stewardship must be established in the constitution, subject to law.", "votes"], ["05", "Earn responsibility.", "Proven ability matters, not just ownership.", "Professional authority comes from competence and an agreed mandate, not merely capital.", "profession"]].map(([n, h, s, p, id]) => (
                <details key={n}><summary><span className="n">{n}</span><span><b>{h}</b><small>{s}</small></span><span aria-hidden="true" className="arrow">+</span></summary><p>{p}</p><button type="button" className="linkbtn" onClick={show(id)} aria-label={`Explore: ${h}`}>Explore ↗</button></details>
              ))}
            </div>
          </div>
          <div className="reinvestment">
            <figure><Img k="28" alt="Commercial product photography production" /><figcaption>Reach new customers.</figcaption></figure>
            <figure><Img k="38" alt="Technicians learning together at a workbench" /><figcaption>Develop talent.</figcaption></figure>
            <figure><Img k="02" alt="Technicians installing a machine" /><figcaption>Build productive capacity.</figcaption></figure>
          </div>
          <div className="reinvestment-caption"><p>Work today can help fund what we are able to do tomorrow.</p><button type="button" className="linkbtn" onClick={show("credits")}>Follow the value ↗</button></div>
          <div className="reveal"><div className="endline">We earn our standing by advancing the standing of others.</div><div className="actions"><Link className="next" to="/contact?intent=founding">Discuss founding participation ↗</Link><Link className="linkbtn" to="/contact?intent=professional">Discuss professional participation ↗</Link></div></div>
          <p className="note">Proposed credits, ownership and governance arrangements remain subject to formation, approved terms and applicable law. Not an offer of securities.</p>
        </section>
      </main>

      <dialog ref={dialog} aria-labelledby="ent-detail-title" className="ent-modal"
        onClose={() => { setOpen(null); opener.current?.focus(); }}
        onClick={(e) => { if (e.target === dialog.current) setOpen(null); }}>
        {d && (<>
          <div className="modal-head"><span className="kicker">A closer look</span><button type="button" aria-label="Close investigation" autoFocus onClick={() => setOpen(null)}>×</button></div>
          <div className="modal-body">
            <div><span className="kicker">Enterprise / Investigation</span><h2 id="ent-detail-title">{d.title}</h2>{d.text.map((p) => <p key={p}>{p}</p>)}{d.note && <p className="fine">{d.note}</p>}</div>
            <div>{d.images.map((i) => <img key={i} src={src(i)} alt="Illustrative scene for this investigation" />)}</div>
          </div>
        </>)}
      </dialog>
    </div>
  );
}
