import { useEffect, useRef, useState } from "react";
import { Link, NavLink, Outlet, useLocation } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import logo from "@/assets/dignitas-brand.png.asset.json";
import { CONTACT } from "./routes";
import { LocaleProvider, LocaleSwitch, useLocale } from "./locale";
import { BriefStoreProvider } from "./Workspace";
import { useTalkHref } from "./Direct";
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
  prospectus: { en: "Founding Plans", ur: "تشکیلی منصوبے" },
  enterprise: { en: "How We Work", ur: "طریقۂ کار" },
  newsletter: { en: "Newsletter", ur: "نیوز لیٹر" },
  talk: { en: "Talk to us", ur: "ہم سے بات کریں" },
  whatsapp: { en: "WhatsApp", ur: "واٹس ایپ" },
  institution: { en: "The institution", ur: "ادارہ" },
  formation: { en: "", ur: "" },
  skip: { en: "Skip to content", ur: "مواد پر جائیں" },
  tagline: { en: "Cross-industry commercial consultancy. Founder-led, and being formed to operate independently.", ur: "مختلف صنعتوں کے لیے کاروباری مشاورت۔ بانی کی قیادت میں، خود مختار ادارے کے طور پر تشکیل جاری۔" },
  legal: { en: "Current engagements use existing contracting entities. The contracting party and obligations are confirmed for each engagement.", ur: "موجودہ کام موجودہ معاہداتی اداروں کے ذریعے ہوتے ہیں۔ ہر کام کے لیے فریق اور ذمہ داریاں الگ سے طے ہوتی ہیں۔" },
  read: { en: "Read & engage", ur: "پڑھیں اور رابطہ کریں" },
  programmes: { en: "Formation priorities", ur: "تشکیل کی ترجیحات" },
  participate: { en: "Participate", ur: "شرکت" },
  founding: { en: "Founding conversation", ur: "تشکیل پر گفتگو" },
  contact: { en: "Contact", ur: "رابطہ" },
  prepare: { en: "Write a brief (optional)", ur: "خلاصہ لکھیں (اختیاری)" },
  preview: { en: "Website review preview · No enquiries stored here", ur: "جائزہ ورژن · یہاں کوئی استفسار محفوظ نہیں ہوتا" },
  undertakings: { en: "Our Work", ur: "ہمارا کام" },
  open: { en: "Open navigation", ur: "فہرست کھولیں" },
  close: { en: "Close navigation", ur: "فہرست بند کریں" },
};
function ShellFrame() {
  const { t, locale } = useLocale();
  const talk = useTalkHref();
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
    [t(N.enterprise), "/enterprise"],
    [t(N.newsletter), "/newsletter"],
    [t(N.contact), "/contact"],
  ] as const;
  return (
    <div className="enterprise-site" lang={locale} dir={locale === "ur" ? "rtl" : "ltr"}>
      <a className="skip-link" href="#main">
        {t(N.skip)}
      </a>
      <header className={open ? "site-header is-menu-open" : "site-header"}>
        <div className="wrap header-inner">
          <Link to="/" className="brand" aria-label="Dignitas home">
            <img src={logo.url} alt="" />
            <span>
              DIGNITAS<small>{t(N.formation)}</small>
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
              <NavLink key={to} to={to}>{label}</NavLink>
            ))}
            <LocaleSwitch />
            <a href={talk("need")} target="_blank" rel="noreferrer" className="header-enquiry" data-direct="whatsapp">{t(N.talk)}</a>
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
            <p className="kicker">{t(N.institution)}</p>
            <Link to="/prospectus">{t(N.prospectus)}</Link>
            <Link to="/programmes">{t(N.programmes)}</Link>
            <Link to="/participate">{t(N.participate)}</Link>
            <Link to="/founding">{t(N.founding)}</Link>
          </div>
          <div>
            <p className="kicker">{t(N.talk)}</p>
            <a href={talk("need")} target="_blank" rel="noreferrer" data-direct="whatsapp">{t(N.whatsapp)}</a>
            <a href={CONTACT.tel} dir="ltr">{CONTACT.phone}</a>
            <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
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
