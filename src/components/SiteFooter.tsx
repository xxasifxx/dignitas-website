import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { WHATSAPP_HREF, WHATSAPP_NUMBER } from "@/data/ctas";

const GROUPS = [
  {
    title: "Enter",
    links: [["Find", "/find"], ["Provide", "/provide"], ["Operate", "/operate"], ["Build with Dignitas", "/build-with-dignitas"]],
  },
  {
    title: "Network",
    links: [["How it works", "/how-it-works"], ["Network windows", "/network"], ["Export", "/export"], ["Shared infrastructure", "/infrastructure"]],
  },
  {
    title: "Institution",
    links: [["About", "/about"], ["Pakistan", "/pakistan"], ["Get customers", "/get-customers"], ["Contact", "/contact"]],
  },
] as const;

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-card">
      <div className="section-x mx-auto max-w-7xl py-14 md:py-20">
        <div className="grid gap-12 lg:grid-cols-[1.3fr_2fr]">
          <div>
            <p className="font-serif text-3xl">Dignitas&trade;</p>
            <p className="mt-4 max-w-sm text-sm text-muted-foreground">
              A multidisciplinary enterprise in formation. Agreed terms, verified delivery, and a record that lasts.
            </p>
            <Link to="/network" className="link-quiet mt-6">Explore the network <ArrowUpRight className="h-4 w-4" /></Link>
          </div>
          <div className="grid gap-10 sm:grid-cols-4">
            {GROUPS.map((group) => (
              <div key={group.title}>
                <p className="type-micro mb-4 text-primary">{group.title}</p>
                <ul className="space-y-2.5 text-sm">
                  {group.links.map(([label, href]) => <li key={href}><Link to={href} className="text-foreground/75 hover:text-primary">{label}</Link></li>)}
                </ul>
              </div>
            ))}
            <div>
              <p className="type-micro mb-4 text-primary">Our sites</p>
              <ul className="space-y-2.5 text-sm">
                {["dignitas-events.com", "photo-studio.online"].map((d) => <li key={d}><a href={`https://${d}`} target="_blank" rel="noopener" className="text-foreground/75 hover:text-primary">{d}</a></li>)}
              </ul>
            </div>
          </div>
        </div>
        <div className="mt-14 grid gap-5 border-t border-border pt-6 text-xs text-muted-foreground md:grid-cols-2">
          <div><a href="mailto:hello@dignitas.pk" className="hover:text-primary">hello@dignitas.pk</a><span className="mx-2">·</span><a href={WHATSAPP_HREF} target="_blank" rel="noreferrer" className="hover:text-primary">{WHATSAPP_NUMBER}</a></div>
          <p className="md:text-right">&copy; {new Date().getFullYear()} Dignitas&trade;. Sialkot, Pakistan · Wyoming, USA.</p>
        </div>
        <p className="mt-3 max-w-3xl text-[10px] text-muted-foreground/70">Contracts and invoices are issued by Just In Time Trading Company LLC and Just In Time Tech Services where applicable. The legal role is stated for each transaction.</p>
      </div>
    </footer>
  );
}