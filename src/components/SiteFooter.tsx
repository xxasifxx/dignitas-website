import { Link } from "react-router-dom";

export function SiteFooter() {
  return (
    <footer className="border-t border-border/30 bg-background/60">
      <div className="mx-auto max-w-7xl px-4 md:px-6 py-10 grid gap-8 md:grid-cols-4">
        <div className="md:col-span-2">
          <p className="font-serif text-lg font-semibold">Just In Time Tech Services</p>
          <p className="mt-2 text-sm text-muted-foreground max-w-md">
            Infrastructure-as-a-Service for Sialkot's export manufacturers. 0% equity, flat fees, 100% brand sovereignty.
          </p>
          <p className="mt-4 text-xs text-muted-foreground">
            Just In Time Tech Services (Pakistan) &middot; Just In Time Trading Company (USA) &middot; Operator of the Dignitas&trade; trademark.
          </p>
        </div>
        <div>
          <p className="text-xs uppercase tracking-[0.18em] text-muted-foreground mb-3">Catalog</p>
          <ul className="space-y-2 text-sm">
            <li><Link to="/services" className="hover:text-primary">All services</Link></li>
            <li><Link to="/bundles" className="hover:text-primary">Bundles</Link></li>
            <li><Link to="/find-your-fit" className="hover:text-primary">Find your fit (wizard)</Link></li>
            <li><Link to="/bundles/trust-foundation" className="hover:text-primary">Foundation rail</Link></li>
            <li><Link to="/bundles/lean-brand-tester" className="hover:text-primary">Sovereign rail</Link></li>
            <li><Link to="/bundles/dignitas-fast-track" className="hover:text-primary">Fast-Track rail</Link></li>
          </ul>
        </div>
        <div>
          <p className="text-xs uppercase tracking-[0.18em] text-muted-foreground mb-3">Company</p>
          <ul className="space-y-2 text-sm">
            <li><Link to="/about" className="hover:text-primary">About</Link></li>
            <li><Link to="/store" className="hover:text-primary">Dignitas showcase</Link></li>
            <li><Link to="/custom" className="hover:text-primary">Made to Order</Link></li>
            <li><Link to="/find-your-fit" className="hover:text-primary">Find your fit (wizard)</Link></li>
            <li><Link to="/contact" className="hover:text-primary">Contact us</Link></li>
            <li><a href="https://wa.me/923091617191" className="hover:text-primary" target="_blank" rel="noreferrer">WhatsApp +92 309 161 7191</a></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-border/20 py-4 text-center text-xs text-muted-foreground">
        &copy; {new Date().getFullYear()} Just In Time Tech Services. All rights reserved.
      </div>
    </footer>
  );
}
