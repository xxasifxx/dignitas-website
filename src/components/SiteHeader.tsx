import { Link, NavLink } from "react-router-dom";
import { useState } from "react";
import { Menu, X, ChevronDown, MessageCircle } from "lucide-react";
import dignitasLogo from "@/assets/dignitas-logo.png";
import { WHATSAPP_HREF, WHATSAPP_NUMBER } from "@/data/ctas";

// Top-level nav is deliberately short: Practices / Get customers / Work /
// About / Contact. The SKU catalog (/services) and the paid-traffic offer
// landings (/offers) stay live but are reached from page bodies and the
// footer, not the header.
const NAV = [
  { to: "/solutions", label: "Practices" },
  { to: "/get-customers", label: "Get customers" },
  { to: "/about", label: "About" },
];

// "Work" dropdown — groups the three portfolio surfaces (showcase,
// made-to-order, regional storefront) so they're discoverable from nav
// instead of buried in the footer.
const WORK_GROUP = [
  { to: "/store", label: "Dignitas showcase", hint: "Our own US-side brand portfolio" },
  { to: "/custom", label: "Made to order", hint: "Brief us on a custom run" },
  { to: "/pakistan", label: "Sialkot storefront", hint: "Local pickup, First Owner program" },
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  return (
    <nav className="fixed top-0 z-50 w-full border-b border-border/40 bg-background/85 backdrop-blur-xl">
      <div className="mx-auto flex h-16 md:h-20 max-w-7xl items-center justify-between px-4 md:px-6">
        <Link to="/" className="flex items-center gap-3" onClick={() => setOpen(false)}>
          <img src={dignitasLogo} alt="Dignitas" className="h-9 md:h-11" />
          <span className="hidden sm:flex flex-col leading-tight">
            <span className="text-sm font-serif font-semibold tracking-wide text-foreground">Dignitas&trade;</span>
            <span className="text-[10px] uppercase tracking-[0.18em] text-muted-foreground">Export infrastructure · Sialkot &rarr; US / EU</span>
          </span>
        </Link>

        <div className="hidden lg:flex items-center gap-1">
          {NAV.slice(0, 2).map((n) => (
            <NavLink
              key={n.to}
              to={n.to}
              className={({ isActive }) =>
                `rounded-md px-3 py-2 text-sm transition-colors ${
                  isActive ? "text-primary" : "text-muted-foreground hover:text-foreground"
                }`
              }
            >
              {n.label}
            </NavLink>
          ))}

          {/* Work dropdown — pure-CSS group-hover, no JS state needed.
              Keeps the trigger keyboard-focusable via focus-within. */}
          <div className="relative group">
            <button
              type="button"
              className="inline-flex items-center gap-1 rounded-md px-3 py-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              Work <ChevronDown className="h-3 w-3" />
            </button>
            <div className="invisible opacity-0 translate-y-1 group-hover:visible group-hover:opacity-100 group-hover:translate-y-0 group-focus-within:visible group-focus-within:opacity-100 group-focus-within:translate-y-0 transition-all absolute right-0 top-full pt-2 w-72">
              <div className="rounded-lg border border-border/50 bg-background/95 backdrop-blur-xl shadow-[0_10px_40px_-10px_rgba(0,0,0,0.5)] p-2">
                {WORK_GROUP.map((w) => (
                  <NavLink
                    key={w.to}
                    to={w.to}
                    className={({ isActive }) =>
                      `block rounded-md px-3 py-2 ${
                        isActive ? "bg-primary/10 text-primary" : "text-foreground/85 hover:bg-secondary/40"
                      }`
                    }
                  >
                    <p className="text-sm font-medium">{w.label}</p>
                    <p className="text-xs text-muted-foreground mt-0.5">{w.hint}</p>
                  </NavLink>
                ))}
              </div>
            </div>
          </div>

          <NavLink
            to="/about"
            className={({ isActive }) =>
              `rounded-md px-3 py-2 text-sm transition-colors ${
                isActive ? "text-primary" : "text-muted-foreground hover:text-foreground"
              }`
            }
          >
            About
          </NavLink>

          <Link
            to="/contact"
            className="ml-2 rounded-md bg-gold-gradient px-4 py-2 text-sm font-medium text-primary-foreground hover:opacity-90 transition-opacity"
          >
            Contact
          </Link>
        </div>

        <button
          className="lg:hidden p-2 text-foreground"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div className="lg:hidden border-t border-border/40 bg-background/95 backdrop-blur-xl">
          <div className="px-4 py-3 flex flex-col gap-1">
            {NAV.map((n) => (
              <NavLink
                key={n.to}
                to={n.to}
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  `rounded-md px-3 py-2.5 text-sm border-l-2 transition-colors ${
                    isActive
                      ? "text-primary border-primary bg-primary/5 font-medium"
                      : "text-foreground border-transparent hover:bg-secondary/40"
                  }`
                }
              >
                {n.label}
              </NavLink>
            ))}

            <p className="mt-3 mb-1 px-3 text-[10px] uppercase tracking-[0.18em] text-muted-foreground">Work</p>
            {WORK_GROUP.map((w) => (
              <NavLink
                key={w.to}
                to={w.to}
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  `rounded-md px-3 py-2.5 text-sm border-l-2 transition-colors ${
                    isActive
                      ? "text-primary border-primary bg-primary/5 font-medium"
                      : "text-foreground/85 border-transparent hover:bg-secondary/40"
                  }`
                }
              >
                {w.label}
              </NavLink>
            ))}

            <Link
              to="/contact"
              onClick={() => setOpen(false)}
              className="mt-2 rounded-md bg-gold-gradient px-4 py-2.5 text-sm font-medium text-primary-foreground text-center"
            >
              Contact
            </Link>
            <a
              href={WHATSAPP_HREF}
              target="_blank"
              rel="noreferrer"
              onClick={() => setOpen(false)}
              className="mt-1 inline-flex items-center justify-center gap-2 rounded-md border border-border/50 px-4 py-2.5 text-sm font-medium hover:border-primary/40"
            >
              <MessageCircle className="h-4 w-4 text-emerald-400" /> WhatsApp {WHATSAPP_NUMBER}
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}
