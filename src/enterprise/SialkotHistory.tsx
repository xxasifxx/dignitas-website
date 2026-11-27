import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { X } from "lucide-react";
import "./sialkot.css";

const SRC = {
  dry: "https://sdpt.org.pk/about/",
  dryScci: "https://scci.com.pk/sialkot-dry-port-trust/",
  city: "https://scci.com.pk/sialkot-city-package/",
  sial: "https://www.sial.com.pk/index.php/about",
};

const MILESTONES = [
  { year: "1984", name: "Sialkot Dry Port Trust", fact: "52", factLabel: ["Founding exporters", "and businesspeople"], text: "Exporters established a private-sector trust to provide shared logistics and customs-clearance services. An industrial city away from the seaports gained a local facility for handling international trade.", mech: "Shared service institution", href: SRC.dry, link: "Dry Port Trust history" },
  { year: "1999", name: "Sialkot City Package", fact: "0.25%", factLabel: ["Voluntary contribution", "against export invoices"], text: "The chamber and local trade bodies organised contributions for improving city roads, under a programme designed around federal and provincial matching grants. The arrangement addressed infrastructure used across the industrial community.", mech: "Collective contribution + public support", href: SRC.city, link: "Chamber programme history" },
  { year: "2007", name: "Sialkot International Airport", fact: "BOO", factLabel: ["Build · Own · Operate"], text: "Following approval in principle in 2001, private promoters formed an airport company to develop the facility. Flights began in November 2007, with public authorities supporting regulatory and essential airport services.", mech: "Privately promoted infrastructure company", href: SRC.sial, link: "Airport company history" },
];

const ext = { target: "_blank", rel: "noopener noreferrer" } as const;

export function SialkotHistoryModal({ onClose, returnTo }: { onClose: () => void; returnTo?: HTMLElement | null }) {
  const close = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const prev = returnTo ?? (document.activeElement as HTMLElement | null);
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    close.current?.focus();
    return () => { document.body.style.overflow = overflow; prev?.focus({ preventScroll: true }); };
  }, [returnTo]);
  return createPortal(
    <div className="sk-scrim" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div role="dialog" aria-modal="true" aria-labelledby="sk-title" className="sk" lang="en" dir="ltr" onKeyDown={(e) => e.key === "Escape" && onClose()}>
        <div className="sk-top">
          <span>Dignitas / With Sialkot · Historical precedent</span>
          <button ref={close} type="button" className="sk-close" aria-label="Close historical precedent" onClick={onClose}><X aria-hidden /></button>
        </div>
        <div className="sk-spread">
          <div className="sk-intro">
            <div>
              <p className="sk-eyebrow">Collective enterprise · 1984–2007</p>
              <h2 id="sk-title">What Sialkot has already built together.</h2>
            </div>
            <p>For Sialkot’s exporters, the ability to compete internationally has depended on more than what happens inside a factory. Local businesses have undertaken projects that strengthen the productive environment they share, using different institutional and financial arrangements.</p>
          </div>
          <div className="sk-chron">
            {MILESTONES.map((m) => (
              <article key={m.year} className="sk-ms">
                <div className="sk-year">{m.year}</div>
                <h3>{m.name}</h3>
                <div className="sk-fact"><b>{m.fact}</b><span>{m.factLabel.map((l, i) => <span key={l}>{i > 0 && <br />}{l}</span>)}</span></div>
                <p>{m.text}</p>
                <div className="sk-mech">{m.mech}</div>
                <a className="sk-src" href={m.href} {...ext}>{m.link} ↗</a>
              </article>
            ))}
          </div>
          <section className="sk-syn">
            <div>
              <p className="sk-eyebrow">The relevance to Dignitas</p>
              <h3>Shared capability need not mean a shared business identity.</h3>
              <p>The precedent is not a particular ownership formula. It is the willingness to establish a separately governed capability where individual investment alone may be inefficient. Today, the question can extend to specialist expertise, commercial systems, verification and market access.</p>
            </div>
            <div className="sk-diag" role="img" aria-label="Conceptual illustration: independent enterprises access a shared capability">
              <div className="sk-owners"><span>Independent enterprise A</span><span>Independent enterprise B</span><span>Independent enterprise C</span></div>
              <i aria-hidden>→</i>
              <div className="sk-common">Common productive capability</div>
              <small>Conceptual exhibit · each enterprise retains its own commercial identity; terms depend on the undertaking.</small>
            </div>
          </section>
          <p className="sk-concl"><strong>The proposition:</strong> identify capabilities worth developing together, establish the appropriate commercial arrangement and govern delivery. Existing enterprises retain their own customers, products and commercial interests. The historical examples demonstrate local precedent, not an endorsement of Dignitas or an agreement to participate.</p>
          <p className="sk-ref">Historical sources: <a href={SRC.dryScci} {...ext}>SCCI: Dry Port Trust</a> · <a href={SRC.city} {...ext}>SCCI: City Package</a> · <a href={SRC.sial} {...ext}>SIAL: About</a>. Dates refer to establishment, programme initiation and start of flights respectively.</p>
        </div>
      </div>
    </div>,
    document.body,
  );
}
