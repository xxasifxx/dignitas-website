import { useEffect, useState } from "react";
import { Link, NavLink, Outlet, useLocation } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import logo from "@/assets/dignitas-logo.png";
import { CONTACT } from "./routes";
export function Head({
  title,
  description,
  noindex = false,
}: {
  title: string;
  description: string;
  noindex?: boolean;
}) {
  const { pathname } = useLocation();
  return (
    <Helmet>
      <title>{title} — Dignitas</title>
      <meta name="description" content={description} />
      <link
        rel="canonical"
        href={`https://dignitas.pk${pathname === "/" ? "/" : pathname}`}
      />
      <meta property="og:title" content={`${title} — Dignitas`} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={`https://dignitas.pk${pathname}`} />
      <meta property="og:type" content="website" />
      <meta
        name="robots"
        content={noindex ? "noindex, follow" : "index, follow"}
      />
    </Helmet>
  );
}
export function Action({
  to,
  children,
  quiet = false,
}: {
  to: string;
  children: React.ReactNode;
  quiet?: boolean;
}) {
  return (
    <Button
      asChild
      variant={quiet ? "outline" : "default"}
      size="lg"
      className="action"
    >
      <Link to={to}>
        {children}
        <ArrowUpRight aria-hidden="true" />
      </Link>
    </Button>
  );
}
export default function Shell() {
  const [open, setOpen] = useState(false);
  const { pathname, hash, search } = useLocation();
  useEffect(() => {
    setOpen(false);
    if (hash) {
      requestAnimationFrame(() =>
        document.getElementById(hash.slice(1))?.scrollIntoView(),
      );
    } else {
      window.scrollTo(0, 0);
    }
  }, [pathname, hash, search]);
  const nav = [
    ["Enterprise", "/enterprise"],
    ["Programmes", "/programmes"],
    ["Commission work", "/contact?intent=requirement"],
    ["Participate", "/participate"],
  ] as const;
  return (
    <div className="enterprise-site">
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <header className="site-header">
        <div className="wrap header-inner">
          <Link to="/" className="brand" aria-label="Dignitas home">
            <img src={logo} alt="" />
            <span>
              Dignitas<small>Enterprise in formation</small>
            </span>
          </Link>
          <Button
            variant="ghost"
            size="icon"
            className="menu-toggle"
            aria-label={open ? "Close navigation" : "Open navigation"}
            aria-expanded={open}
            aria-controls="primary-nav"
            onClick={() => setOpen(!open)}
          >
            {open ? <X /> : <Menu />}
          </Button>
          <nav
            id="primary-nav"
            className={open ? "primary-nav is-open" : "primary-nav"}
            aria-label="Primary"
          >
            {nav.map(([label, to]) => (
              <NavLink key={label} to={to}>
                {label}
              </NavLink>
            ))}
          </nav>
        </div>
      </header>
      <main id="main" tabIndex={-1}>
        <Outlet />
      </main>
      <footer className="site-footer">
        <div className="wrap footer-grid">
          <div>
            <p className="footer-name">Dignitas</p>
            <p>Founder-led. Being formed to operate independently.</p>
            <p className="footer-legal">
              Current engagements use existing contracting entities. The
              contracting party and obligations are confirmed for each
              engagement.
            </p>
          </div>
          <div>
            <p className="kicker">Read & engage</p>
            <Link to="/prospectus">Enterprise prospectus</Link>
            <Link to="/contact?intent=requirement">Discuss a requirement</Link>
            <Link to="/contact?intent=founding">
              Private founding conversation
            </Link>
          </div>
          <div>
            <p className="kicker">Contact</p>
            <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
            <a href={CONTACT.whatsapp} target="_blank" rel="noreferrer">
              {CONTACT.phone}
            </a>
            <Link to="/contact">Prepare an enquiry</Link>
          </div>
        </div>
        <div className="wrap footer-bottom">
          <span>© 2026 Dignitas</span>
          <span>Website review preview · No enquiries stored here</span>
        </div>
      </footer>
    </div>
  );
}
