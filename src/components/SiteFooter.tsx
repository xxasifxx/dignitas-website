import { Link } from "react-router-dom";
import { OFFERS, OFFER_AUDIENCE_LABELS, type OfferAudience } from "@/data/offers";
import { WHATSAPP_HREF, WHATSAPP_NUMBER } from "@/data/ctas";

export function SiteFooter() {
  // Group flat-rate offers by audience for the footer columns. Offers are
  // primarily a paid-traffic destination, so they're discoverable from the
  // footer rather than the header nav.
  const audiences: OfferAudience[] = ["factory", "foreign-buyer", "pk-brand", "eu-bound", "diaspora", "returning"];
  const offersByAudience = audiences
    .map((aud) => ({
      aud,
      label: OFFER_AUDIENCE_LABELS[aud],
      items: OFFERS.filter((o) => o.audience === aud),
    }))
    .filter((g) => g.items.length > 0);

  return (
    <footer className="border-t border-border/30 bg-background/60">
      <div className="mx-auto max-w-7xl px-4 md:px-6 py-12 grid gap-10 md:grid-cols-12">
        {/* Brand + blurb */}
        <div className="md:col-span-4">
          <p className="font-serif text-lg font-semibold">Just In Time Tech Services</p>
          <p className="mt-2 text-sm text-muted-foreground max-w-md">
            Infrastructure-as-a-Service for Sialkot's export manufacturers. Flat fees by default, optional equity ventures, 100% brand sovereignty.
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
            <li><Link to="/solutions" className="hover:text-primary">Practices</Link></li>
            <li><Link to="/services" className="hover:text-primary">Services catalog</Link></li>
            <li><Link to="/offers" className="hover:text-primary">Flat-rate offers</Link></li>
            <li><Link to="/ventures" className="hover:text-primary">Equity ventures</Link></li>
            <li><Link to="/store" className="hover:text-primary">Dignitas showcase</Link></li>
            <li><Link to="/custom" className="hover:text-primary">Made to order</Link></li>
            <li><Link to="/manufacturers/apply" className="hover:text-primary">NFC product passports</Link></li>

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

      {/* Offers index — paid-traffic landing pages grouped by audience. */}
      <div className="border-t border-border/20">
        <div className="mx-auto max-w-7xl px-4 md:px-6 py-10 grid gap-8 md:grid-cols-4">
          {offersByAudience.map((g) => (
            <div key={g.aud}>
              <p className="text-[11px] uppercase tracking-[0.18em] text-muted-foreground mb-3">{g.label}</p>
              <ul className="space-y-1.5 text-xs">
                {g.items.map((o) => (
                  <li key={o.slug}>
                    <Link to={`/offers/${o.slug}`} className="text-foreground/75 hover:text-primary">
                      ${o.flatPrice} · {o.heroHeadline.replace(/\s—.*$/, "").replace(/\.$/, "")}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <div className="border-t border-border/20 py-4 text-center text-xs text-muted-foreground">
        &copy; {new Date().getFullYear()} Just In Time Tech Services. All rights reserved.
      </div>
    </footer>
  );
}
