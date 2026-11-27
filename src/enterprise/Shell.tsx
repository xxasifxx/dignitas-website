import { useEffect, useRef, useState } from "react";
import { Link, NavLink, Outlet, useLocation } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import logo from "@/assets/dignitas-logo.png";
import { CONTACT } from "./routes";
import { LocaleProvider, LocaleSwitch, useLocale } from "./locale";
import { BriefStoreProvider } from "./Workspace";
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
  return (
    <LocaleProvider>
      <BriefStoreProvider>
        <ShellFrame />
      </BriefStoreProvider>
    </LocaleProvider>
  );
}
const N = {
  buy: { en: "Buy", ur: "خریداری" },
  build: { en: "Build", ur: "پیشکش" },
  establish: { en: "Establish", ur: "تشکیل" },
  prospectus: { en: "Prospectus", ur: "پراسپیکٹس" },
  enterprise: { en: "Enterprise", ur: "ادارہ" },
  formation: { en: "Enterprise in formation", ur: "زیرِ تشکیل ادارہ" },
  skip: { en: "Skip to content", ur: "مواد پر جائیں" },
  tagline: { en: "Founder-led. Being formed to operate independently.", ur: "بانی کی قیادت میں۔ خود مختار ادارے کے طور پر تشکیل جاری۔" },
  legal: { en: "Current engagements use existing contracting entities. The contracting party and obligations are confirmed for each engagement.", ur: "موجودہ کام موجودہ معاہداتی اداروں کے ذریعے ہوتے ہیں۔ ہر کام کے لیے فریق اور ذمہ داریاں الگ سے طے ہوتی ہیں۔" },
  read: { en: "Read & engage", ur: "پڑھیں اور رابطہ کریں" },
  programmes: { en: "Formation priorities", ur: "تشکیل کی ترجیحات" },
  participate: { en: "Participate", ur: "شرکت" },
  founding: { en: "Founding conversation", ur: "تشکیل پر گفتگو" },
  contact: { en: "Contact", ur: "رابطہ" },
  begin: { en: "Begin an enquiry", ur: "استفسار شروع کریں" },
  prepare: { en: "Prepare an enquiry", ur: "استفسار تیار کریں" },
  preview: { en: "Website review preview · No enquiries stored here", ur: "جائزہ ورژن · یہاں کوئی استفسار محفوظ نہیں ہوتا" },
  undertakings: { en: "Undertakings", ur: "منصوبے" },
  open: { en: "Open navigation", ur: "فہرست کھولیں" },
  close: { en: "Close navigation", ur: "فہرست بند کریں" },
};
function ShellFrame() {
  const { t, locale } = useLocale();
  const [open, setOpen] = useState(false);
  const { pathname, hash, key } = useLocation();
  const lastPath = useRef(pathname);
  useEffect(() => {
    setOpen(false);
    if (hash) {
      requestAnimationFrame(() =>
        document.getElementById(hash.slice(1))?.scrollIntoView(),
      );
    } else if (lastPath.current !== pathname) {
      window.scrollTo(0, 0);
    }
    lastPath.current = pathname;
  }, [pathname, hash, key]);
  const nav = [
    [t(N.undertakings), "/undertakings"],
    [t(N.buy), "/?intent=requirement#desk"],
    [t(N.build), "/?intent=opportunity#desk"],
    [t(N.establish), "/?intent=professional#desk"],
    [t(N.prospectus), "/prospectus"],
    [t(N.enterprise), "/enterprise"],
  ] as const;
  return (
    <div className="enterprise-site" lang={locale} dir={locale === "ur" ? "rtl" : "ltr"}>
      <a className="skip-link" href="#main">
        {t(N.skip)}
      </a>
      <header className="site-header">
        <div className="wrap header-inner">
          <Link to="/" className="brand" aria-label="Dignitas home">
            <img src={logo} alt="" />
            <span>
              Dignitas<small>{t(N.formation)}</small>
            </span>
          </Link>
          <Button
            variant="ghost"
            size="icon"
            className="menu-toggle"
            aria-label={open ? t(N.close) : t(N.open)}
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
              to.startsWith("/?") ? (
                <Link key={to} to={to}>
                  {label}
                </Link>
              ) : (
                <NavLink key={to} to={to}>
                  {label}
                </NavLink>
              )
            ))}
            <LocaleSwitch />
            <Link to="/contact" className="header-enquiry">{t(N.begin)}</Link>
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
            <p>{t(N.tagline)}</p>
            <p className="footer-legal">
              {t(N.legal)}
            </p>
          </div>
          <div>
            <p className="kicker">{t(N.read)}</p>
            <Link to="/prospectus">{t(N.prospectus)}</Link>
            <Link to="/programmes">{t(N.programmes)}</Link>
            <Link to="/participate">{t(N.participate)}</Link>
            <Link to="/founding">{t(N.founding)}</Link>
          </div>
          <div>
            <p className="kicker">{t(N.contact)}</p>
            <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
            <a href={CONTACT.whatsapp} target="_blank" rel="noreferrer" dir="ltr">
              {CONTACT.phone}
            </a>
            <Link to="/contact">{t(N.prepare)}</Link>
          </div>
        </div>
        <div className="wrap footer-bottom">
          <span>© 2026 Dignitas</span>
          <span>{t(N.preview)}</span>
        </div>
      </footer>
    </div>
  );
}
