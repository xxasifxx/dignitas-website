import { Link, NavLink } from "react-router-dom";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import dignitasLogo from "@/assets/dignitas-logo.png";

const NAV = [
  { to: "/find-your-fit", label: "Find your fit" },
  { to: "/services", label: "Services" },
  { to: "/bundles", label: "Bundles" },
  { to: "/pathways/foundation", label: "Foundation" },
  { to: "/pathways/sovereign", label: "Sovereign" },
  { to: "/pathways/dignitas", label: "Dignitas" },
  { to: "/store", label: "Dignitas" },
  { to: "/about", label: "About" },
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  return (
    <nav className="fixed top-0 z-50 w-full border-b border-border/40 bg-background/85 backdrop-blur-xl">
      <div className="mx-auto flex h-16 md:h-20 max-w-7xl items-center justify-between px-4 md:px-6">
        <Link to="/" className="flex items-center gap-3" onClick={() => setOpen(false)}>
          <img src={dignitasLogo} alt="Just In Time Tech Services" className="h-9 md:h-11" />
          <span className="hidden sm:flex flex-col leading-tight">
            <span className="text-[10px] uppercase tracking-[0.18em] text-muted-foreground">Just In Time</span>
            <span className="text-xs font-medium text-foreground">Tech Services</span>
          </span>
        </Link>

        <div className="hidden lg:flex items-center gap-1">
          {NAV.map((n) => (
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
          <Link
            to="/inquire"
            className="ml-2 rounded-md bg-gold-gradient px-4 py-2 text-sm font-medium text-primary-foreground hover:opacity-90 transition-opacity"
          >
            Inquire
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
                  `rounded-md px-3 py-2.5 text-sm transition-colors ${
                    isActive ? "text-primary bg-primary/10" : "text-foreground hover:bg-secondary/40"
                  }`
                }
              >
                {n.label}
              </NavLink>
            ))}
            <Link
              to="/inquire"
              onClick={() => setOpen(false)}
              className="mt-2 rounded-md bg-gold-gradient px-4 py-2.5 text-sm font-medium text-primary-foreground text-center"
            >
              Inquire
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
