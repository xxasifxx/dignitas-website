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
          <p className="font-serif text-lg font-semibold">Dignitas&trade;</p>
          <p className="mt-2 text-sm text-muted-foreground max-w-md">
            We install the infrastructure Pakistani manufacturers need to sell in the West — and put real Western buyers in
            front of them. Flat fees by default, 100% brand ownership stays with you.
          </p>
          <p className="mt-5 text-xs text-muted-foreground max-w-md">
            Dignitas operates from Sialkot, Pakistan and Wyoming, USA.
          </p>
        </div>

        {/* Explore */}
        <div className="md:col-span-3">
          <p className="text-xs uppercase tracking-[0.18em] text-muted-foreground mb-3">Explore</p>
          <ul className="space-y-2 text-sm">
            <li><Link to="/solutions" className="hover:text-primary">Practices</Link></li>
            <li><Link to="/get-customers" className="hover:text-primary">Get customers</Link></li>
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
          <p className="mt-4 text-xs uppercase tracking-[0.18em] text-muted-foreground mb-2">No pipeline yet?</p>
          <p className="text-xs text-muted-foreground">
            <Link to="/get-customers" className="text-primary hover:underline underline-offset-4">
              Qualified buyer conversations, guaranteed in writing
            </Link>
          </p>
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
        <span className="text-foreground/70">&copy; {new Date().getFullYear()} Dignitas&trade;. All rights reserved.</span>
        <span className="block mt-1 text-[10px] text-muted-foreground/70">
          Legal entities: Just In Time Trading Company LLC (Wyoming, USA) and Just In Time Tech Services (Sialkot,
          Pakistan). Contracts and invoices are issued in those names.
        </span>
      </div>
    </footer>
  );
}
