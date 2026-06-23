import { Link } from "react-router-dom";
import { SITUATION_LANDINGS } from "@/data/situations";
import { WHATSAPP_HREF, WHATSAPP_NUMBER } from "@/data/ctas";

export function SiteFooter() {
  // Pull bundle labels from the source of truth so the footer can't
  // drift again when bundles are renamed or reordered.
  const bundleLinks = SITUATION_LANDINGS.map((s) => ({
    to: `/bundles/${s.slug}`,
    label: s.h1.split(/[—–.]/)[0].trim(),
  }));

  return (
    <footer className="border-t border-border/30 bg-background/60">
      <div className="mx-auto max-w-7xl px-4 md:px-6 py-12 grid gap-10 md:grid-cols-12">
        {/* Brand + blurb */}
        <div className="md:col-span-4">
          <p className="font-serif text-lg font-semibold">Just In Time Tech Services</p>
          <p className="mt-2 text-sm text-muted-foreground max-w-md">
            Infrastructure-as-a-Service for Sialkot's export manufacturers. 0% equity, flat fees, 100% brand sovereignty.
          </p>
          <div className="mt-5 space-y-1.5 text-xs text-muted-foreground">
            <p>
              <span className="text-foreground/70">Just In Time Tech Services</span> &middot; Sialkot, Pakistan
            </p>
            <p>
              <span className="text-foreground/70">Just In Time Trading Company LLC</span> &middot; Wyoming, USA
            </p>
            <p className="pt-1">Operator of the Dignitas&trade; trademark.</p>
          </div>
        </div>

        {/* Explore */}
        <div className="md:col-span-3">
          <p className="text-xs uppercase tracking-[0.18em] text-muted-foreground mb-3">Explore</p>
          <ul className="space-y-2 text-sm">
            <li><Link to="/find-your-fit" className="hover:text-primary">Open the wizard</Link></li>
            <li><Link to="/services" className="hover:text-primary">All services</Link></li>
            <li><Link to="/bundles" className="hover:text-primary">All packages</Link></li>
            <li><Link to="/store" className="hover:text-primary">Dignitas showcase</Link></li>
            <li><Link to="/custom" className="hover:text-primary">Made to order</Link></li>
            <li><Link to="/pakistan" className="hover:text-primary">Sialkot storefront</Link></li>
          </ul>
        </div>

        {/* Company */}
        <div className="md:col-span-2">
          <p className="text-xs uppercase tracking-[0.18em] text-muted-foreground mb-3">Company</p>
          <ul className="space-y-2 text-sm">
            <li><Link to="/about" className="hover:text-primary">About</Link></li>
            <li><Link to="/contact" className="hover:text-primary">Contact</Link></li>
            <li>
              <a href={WHATSAPP_HREF} className="hover:text-primary" target="_blank" rel="noreferrer">
                WhatsApp
              </a>
            </li>
          </ul>
        </div>

        {/* Legal & entities */}
        <div className="md:col-span-3">
          <p className="text-xs uppercase tracking-[0.18em] text-muted-foreground mb-3">Reach us</p>
          <ul className="space-y-2 text-sm">
            <li className="text-foreground/80">{WHATSAPP_NUMBER}</li>
            <li><a href="mailto:hello@dignitas.pk" className="hover:text-primary">hello@dignitas.pk</a></li>
          </ul>
          <p className="mt-4 text-xs uppercase tracking-[0.18em] text-muted-foreground mb-2">Legal</p>
          <ul className="space-y-2 text-xs text-muted-foreground">
            <li>Dignitas&trade; is a registered trademark of Just In Time Trading Company LLC.</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-border/20 py-4 text-center text-xs text-muted-foreground">
        &copy; {new Date().getFullYear()} Just In Time Tech Services. All rights reserved.
      </div>
    </footer>
  );
}
