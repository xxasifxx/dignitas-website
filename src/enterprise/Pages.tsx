import { Link, useLocation } from "react-router-dom";
import { ArrowRight, ArrowDown } from "lucide-react";
import { Action, Head } from "./Shell";
import { chapters, programmes } from "./content";
import { disposition, intentLabels, type Intent } from "./routes";
import machinery from "@/assets/prosp-machinist.jpg";
import camera from "@/assets/prosp-camera.jpg";
import cad from "@/assets/prosp-cad.jpg";
import research from "@/assets/prosp-research.jpg";

function Montage({ compact = false }: { compact?: boolean }) {
  return (
    <figure className={compact ? "montage compact" : "montage"}>
      <div className="montage-images">
        <img src={machinery} alt="Conceptual machining scene" />
        <img src={cad} alt="Conceptual product design screen" />
        <img src={camera} alt="Conceptual photographic production equipment" />
      </div>
      <figcaption>
        Conceptual imagery · Industry, product development and creative
        production. Not Dignitas facilities or operational evidence.
      </figcaption>
    </figure>
  );
}
function Entries() {
  const entries: [Intent, string][] = [
    ["requirement", "An outcome you need delivered."],
    ["capability", "Expertise, resources or access you can offer."],
    ["opportunity", "A commercial proposition worth evaluating."],
    ["professional", "Your practice and relevant experience."],
    ["leadership", "Operating responsibility you could take."],
    ["founding", "A private conversation about building the enterprise."],
  ];
  return (
    <div className="intent-list">
      {entries.map(([intent, detail], i) => (
        <Link key={intent} to={`/contact?intent=${intent}`}>
          <span className="entry-number">0{i + 1}</span>
          <div>
            <h3>{intentLabels[intent]}</h3>
            <p>{detail}</p>
          </div>
          <ArrowRight aria-hidden="true" />
        </Link>
      ))}
    </div>
  );
}
export function Home() {
  return (
    <>
      <Head
        title="Dignitas | Multidisciplinary enterprise in formation"
        description="Founder-led work across engineering, software and commerce. Explore the enterprise prospectus or begin a concrete requirement or private conversation."
      />
      <section className="home-lead feature">
        <div className="wrap">
          <p className="kicker">Sialkot, Pakistan · Founder-led formation</p>
          <div className="home-title-row">
            <h1>
              Dignitas
              <span>
                The business of
                <br />
                <em>building businesses.</em>
              </span>
            </h1>
            <div className="home-intro">
              <p>
                Developing an enterprise that brings the right disciplines
                together—and takes responsibility for the work it accepts.
              </p>
              <p className="formation-note">
                Current work is founder-led. Independent governance and
                operating capability are being formed.
              </p>
              <Action to="/contact?intent=requirement">
                Discuss your requirement
              </Action>
              <Link className="text-link" to="/prospectus">
                Read the prospectus <ArrowUpRightIcon />
              </Link>
            </div>
          </div>
          <Montage />
        </div>
      </section>
      <section className="wrap home-argument section-space">
        <div>
          <p className="kicker">01 / The proposition</p>
          <h2>
            More capability.
            <br />
            Not more complexity.
          </h2>
        </div>
        <div>
          <p className="lead-copy">
            Good specialists exist. The difficult part is deciding what to
            build, how the disciplines fit, and who is responsible for the
            result.
          </p>
          <p>
            Dignitas is being formed to qualify, commission and integrate
            productive work across industries. The commercial test is simple:
            improve on the client’s competent alternatives, including using
            their existing team.
          </p>
          <Link className="text-link" to="/enterprise">
            Understand the enterprise <ArrowRight />
          </Link>
        </div>
      </section>
      <section className="action-band">
        <div className="wrap section-space">
          <div className="section-heading">
            <div>
              <p className="kicker">02 / Start with your purpose</p>
              <h2>What brings you here?</h2>
            </div>
            <p>
              A concrete need. A useful capability. A contribution to formation.
            </p>
          </div>
          <Entries />
          <p className="preview-note">
            Prepare a brief locally, review it, then choose whether to send it
            by email or WhatsApp. This preview does not store enquiries.
          </p>
        </div>
      </section>
      <section className="wrap section-space priority-teaser">
        <div>
          <p className="kicker">03 / The immediate work</p>
          <h2>
            Build the conditions
            <br />
            for dependable delivery.
          </h2>
        </div>
        <div>
          <p>
            December 2026 priorities focus on formation, commercial controls and
            testing productive capabilities—not a catalogue of promised
            projects.
          </p>
          <Action quiet to="/programmes">
            View formation priorities
          </Action>
        </div>
      </section>
    </>
  );
}
function ArrowUpRightIcon() {
  return <ArrowRight aria-hidden="true" />;
}
export function Enterprise() {
  return (
    <>
      <Head
        title="The enterprise"
        description="The purpose, economic test and maturity of Dignitas, a founder-led multidisciplinary enterprise in formation."
      />
      <section className="feature">
        <div className="wrap section-space">
          <p className="kicker">Enterprise / Purpose & maturity</p>
          <h1 className="display">
            An enterprise built around
            <br />
            <em>productive capability.</em>
          </h1>
          <div className="feature-bottom">
            <p className="lead-copy">
              Originate worthwhile work. Acquire or commission what it needs.
              Establish the authority to deliver it independently.
            </p>
            <Action to="/prospectus">Read the full argument</Action>
          </div>
          <Montage compact />
        </div>
      </section>
      <section className="wrap section-space editorial-pair">
        <div>
          <p className="kicker">The founding thesis</p>
          <h2>
            Integration is a discipline
            <br />
            in its own right.
          </h2>
        </div>
        <div>
          <p>
            Dignitas is founder-led commercial activity undergoing institutional
            formation. Engineering verification, enterprise software and
            commercial project experience inform the founder’s approach: define
            the requirement, compare viable alternatives and make responsibility
            explicit.
          </p>
          <p>
            Capabilities can be employed, commissioned, licensed, acquired or
            accessed through agreements. Owning every function is neither
            necessary nor automatically economical. Photography, trade,
            technology and industrial development are applications—not fixed
            divisions.
          </p>
          <p>
            Existing activity continues through existing entities. An
            independent institution, funded programmes and an accredited
            professional roster are not being claimed.
          </p>
        </div>
      </section>
      <section className="comparison-band">
        <div className="wrap section-space">
          <p className="kicker">Commercial judgement</p>
          <h2>When does integration earn its place?</h2>
          <EconomicTable />
        </div>
      </section>
      <section className="wrap section-space editorial-pair">
        <div>
          <p className="kicker">Formation</p>
          <h2>
            The founder cannot be
            <br />
            the operating system.
          </h2>
        </div>
        <div>
          <p>
            Leadership, decision rights and professional accountability must
            allow work to continue without the founder at each interface.
            Founding contributions and terms are discussed privately. This
            website is not a share offer or an invitation to invest.
          </p>
          <Action to="/contact?intent=founding">
            Begin a private conversation
          </Action>
        </div>
      </section>
    </>
  );
}
export function EconomicTable() {
  return (
    <div
      className="table-scroll"
      role="region"
      aria-label="Economic alternatives"
      tabIndex={0}
    >
      <table className="economic-table">
        <caption>Compare the whole arrangement, not just the fee.</caption>
        <thead>
          <tr>
            <th scope="col">Alternative</th>
            <th scope="col">Where it can work well</th>
            <th scope="col">What to evaluate</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <th scope="row">Keep work in-house</th>
            <td>Strong existing people and repeatable demand</td>
            <td>Available capacity, specialist gaps and opportunity cost</td>
          </tr>
          <tr>
            <th scope="row">Contract specialists directly</th>
            <td>Clear scopes with manageable interfaces</td>
            <td>Coordination, acceptance and responsibility for handovers</td>
          </tr>
          <tr>
            <th scope="row">Commission an integrator</th>
            <td>Coupled work needing one accountable scope</td>
            <td>Incremental value, delivery risk, rights and exit options</td>
          </tr>
          <tr>
            <th scope="row">Build or own a capability</th>
            <td>Repeated use can justify sustained investment</td>
            <td>
              Utilisation, capital exposure, operating leadership and
              alternatives
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}
export function FormationDiagram() {
  return (
    <div className="formation-diagram">
      <div>
        <h3>Establishing a programme</h3>
        <ol>
          {[
            [
              "RFI discovery",
              "Learn what exists and what arrangements are possible.",
            ],
            [
              "Feasibility",
              "Compare configurations, economics and acceptance criteria.",
            ],
            ["Authorisation", "Approve a configuration—or stop."],
            [
              "Competitive procurement",
              "RFPs for non-foundational work as appropriate.",
            ],
            ["Contract & delivery", "Execute against agreed responsibilities."],
          ].map(([a, b]) => (
            <li key={a}>
              <strong>{a}</strong>
              <span>{b}</span>
              <ArrowDown aria-hidden="true" />
            </li>
          ))}
        </ol>
        <p className="margin-note">
          RFI scope and circulation require separate approval. No public RFI is
          open here.
        </p>
      </div>
      <div className="inquiry-track">
        <h3>An individual requirement</h3>
        <p>Start with the customer’s actual need.</p>
        <p>Available capability → scoped quotation.</p>
        <p>
          Unresolved problem → paid pre-feasibility → stop, pilot or full
          feasibility.
        </p>
        <p>Decline when the alternative is better.</p>
        <Action to="/contact?intent=requirement">Discuss a requirement</Action>
      </div>
    </div>
  );
}
export function Prospectus() {
  return (
    <>
      <Head
        title="Enterprise prospectus"
        description="An ungated prospectus on Dignitas: commercial economics, founder experience, accountable capability, programme formation, capital and independent leadership."
      />
      <header className="prospectus-lead feature">
        <div className="wrap section-space">
          <p className="kicker">
            Dignitas / Enterprise prospectus / November 2026
          </p>
          <h1 className="display">
            The business of
            <br />
            <em>building businesses.</em>
          </h1>
          <div className="feature-bottom">
            <p className="lead-copy">
              The case for a multidisciplinary enterprise—and the work required
              to make it independent.
            </p>
            <Action to="/contact?intent=requirement">
              Bring a requirement
            </Action>
          </div>
        </div>
      </header>
      <div className="wrap manuscript-layout">
        <aside className="contents">
          <p className="kicker">In this prospectus</p>
          <nav aria-label="Prospectus contents">
            {chapters.map((s, i) => (
              <a key={s.id} href={`#${s.id}`}>
                <span>{String(i + 1).padStart(2, "0")}</span>
                {s.title}
              </a>
            ))}
          </nav>
          <Link className="text-link" to="/contact?intent=founding">
            Private founding conversation <ArrowRight />
          </Link>
        </aside>
        <article className="manuscript">
          {chapters.map((s, i) => (
            <section
              id={s.id}
              className={`article-section article-${s.id}`}
              key={s.id}
            >
              <p className="kicker">
                {String(i + 1).padStart(2, "0")} / {s.note}
              </p>
              <h2>{s.title}</h2>
              {s.paragraphs.map((p, j) => (
                <p key={j}>{p}</p>
              ))}
              {s.id === "economics" && <EconomicTable />}
              {s.id === "casework" && (
                <figure className="article-photo">
                  <img
                    src={camera}
                    alt="Conceptual camera and lighting equipment"
                    loading="lazy"
                  />
                  <figcaption>
                    Conceptual production image. The examples above distinguish
                    historical work from possible arrangements.
                  </figcaption>
                </figure>
              )}
              {s.id === "product" && (
                <figure className="article-photo angled-photo">
                  <img
                    src={cad}
                    alt="Conceptual engineering design screen"
                    loading="lazy"
                  />
                  <figcaption>
                    Conceptual illustration · Design is not evidence of
                    manufactured performance.
                  </figcaption>
                </figure>
              )}
              {s.id === "formation" && <FormationDiagram />}
              {s.id === "responsibility" && (
                <ol className="professional-ladder">
                  {["Junior", "Associate", "Senior", "Lead", "Master"].map(
                    (level) => (
                      <li key={level}>{level}</li>
                    ),
                  )}
                </ol>
              )}
              {s.id === "priorities" && (
                <Link className="text-link" to="/programmes">
                  See the eight formation priorities <ArrowRight />
                </Link>
              )}
              {s.id === "leadership" && (
                <div className="article-actions">
                  <Action to="/contact?intent=founding">
                    Begin a private conversation
                  </Action>
                  <Action quiet to="/contact?intent=capability">
                    Offer a capability
                  </Action>
                </div>
              )}
            </section>
          ))}
        </article>
      </div>
    </>
  );
}
export function Programmes() {
  return (
    <>
      <Head
        title="Formation priorities"
        description="The eight tentative December 2026 work packages. Formation priorities, not funded projects, public RFIs, tenders or job offers."
      />
      <section className="feature">
        <div className="wrap section-space">
          <p className="kicker">
            Programmes / Tentative December 2026 work packages
          </p>
          <h1 className="display">
            First, establish
            <br />
            <em>the capability to act.</em>
          </h1>
          <p className="lead-copy narrow">
            These priorities guide formation and evaluation. They are not funded
            projects, tenders or job offers. No public RFI is open.
          </p>
          <Montage compact />
        </div>
      </section>
      <section className="wrap section-space">
        <div className="programme-list">
          {programmes.map(([code, title, detail]) => (
            <div key={code}>
              <span className="programme-code">{code}</span>
              <h2>{title}</h2>
              <p>{detail}</p>
            </div>
          ))}
        </div>
      </section>
      <section className="comparison-band">
        <div className="wrap section-space">
          <p className="kicker">How a priority becomes a programme</p>
          <h2>
            Discover what is possible
            <br />
            before committing resources.
          </h2>
          <FormationDiagram />
        </div>
      </section>
      <section className="wrap section-space editorial-pair">
        <div>
          <p className="kicker">A separate conversation</p>
          <h2>
            Have a capability
            <br />
            or an opportunity?
          </h2>
        </div>
        <div>
          <p>
            You can prepare a general proposal for a private conversation. It is
            not a response to a public RFI and creates no entitlement to work.
          </p>
          <div className="article-actions">
            <Action to="/contact?intent=capability">Offer a capability</Action>
            <Action quiet to="/contact?intent=opportunity">
              Propose an opportunity
            </Action>
          </div>
        </div>
      </section>
    </>
  );
}
export function Participate() {
  return (
    <>
      <Head
        title="Participate"
        description="Begin a capability, opportunity, professional, leadership or private founding conversation with Dignitas."
      />
      <section className="wrap section-space">
        <p className="kicker">Participation / A concrete contribution</p>
        <h1 className="display">
          Begin with what
          <br />
          <em>you can contribute.</em>
        </h1>
        <p className="lead-copy narrow">
          Expertise, resources, commercial judgement or operating
          responsibility. Choose the conversation that fits your purpose.
        </p>
        <Entries />
        <p className="preview-note">
          These are private enquiry paths, not applications for advertised jobs,
          tenders or shares.
        </p>
      </section>
    </>
  );
}
export function Founding() {
  return (
    <>
      <Head
        title="Founding conversation"
        description="Dignitas is in founder-led formation. Discuss operating leadership and institutional contribution privately; no share offer or investment solicitation."
      />
      <section className="feature">
        <div className="wrap section-space founding-grid">
          <div>
            <p className="kicker">Institutional formation</p>
            <h1 className="display">
              Build an enterprise
              <br />
              <em>that can stand independently.</em>
            </h1>
            <p className="lead-copy">
              Leadership and governance must turn founder-led work into
              accountable operating capability.
            </p>
            <Action to="/contact?intent=founding">
              Private founding conversation
            </Action>
          </div>
          <div lang="ur" dir="rtl" className="urdu-founding">
            <p>ادارے کی تشکیل</p>
            <h2>
              ایک ایسا ادارہ جو بانی کی روزانہ موجودگی کے بغیر کام کر سکے۔
            </h2>
            <p>
              قیادت، ذمہ داری اور ادارے کی تشکیل میں ممکنہ تعاون پر نجی گفتگو
              کیجیے۔ یہ حصص یا سرمایہ کاری کی پیشکش نہیں ہے۔
            </p>
          </div>
        </div>
      </section>
      <section className="wrap section-space editorial-pair">
        <div>
          <p className="kicker">What is being formed</p>
          <h2>
            Authority must match
            <br />
            responsibility.
          </h2>
        </div>
        <div>
          <p>
            Founding agreements, governance, delegated decisions and operating
            leadership are formation work. Precise ownership and governance
            terms are not settled and are discussed privately.
          </p>
          <p>
            Experienced contributors may bring specialist authority, operational
            leadership or resources. A conversation begins by understanding
            their contribution and the arrangements they seek—not by offering a
            predetermined role.
          </p>
          <p>
            This page is not an offer of shares or a request for investment.
            Current founder activity and future institutional arrangements
            remain distinct.
          </p>
          <Link className="text-link" to="/prospectus#leadership">
            Read the founding argument <ArrowRight />
          </Link>
        </div>
      </section>
      <figure className="wrap founding-image">
        <img
          src={research}
          alt="Conceptual research materials and desk"
          loading="lazy"
        />
        <figcaption>
          Conceptual illustration · Not Dignitas premises.
        </figcaption>
      </figure>
    </>
  );
}
export function Unavailable() {
  const { pathname } = useLocation();
  const archived = disposition(pathname).kind === "archived";
  return (
    <>
      <Head
        title={archived ? "Archived page" : "Page not found"}
        description="This page is unavailable. Explore the current enterprise or prepare an enquiry."
        noindex
      />
      <section className="wrap section-space unavailable">
        <p className="kicker">
          {archived ? "Archived public page" : "Page not found"}
        </p>
        <h1 className="display">
          {archived
            ? "This earlier page is no longer available."
            : "We could not find that page."}
        </h1>
        <p>
          The current site presents Dignitas as an enterprise in formation.
          Earlier offers and prototype pages are not current commercial
          commitments.
        </p>
        <div className="article-actions">
          <Action to="/">Go to the current website</Action>
          <Action quiet to="/contact?intent=requirement">
            Discuss a requirement
          </Action>
        </div>
      </section>
    </>
  );
}
