import Link from "next/link";
import { Logo } from "@/components/ui/Logo";
import { nav, site } from "@/lib/site";

export function Footer() {
  return (
    <footer className="border-t border-line bg-gradient-to-br from-white via-violet-50/50 to-orange-50/60">
      <div className="container-x py-10 text-sm text-muted">
        <div className="flex flex-wrap items-start justify-between gap-8">
          <Logo />
          <nav aria-label="Footer" className="grid grid-cols-2 gap-x-8 gap-y-4">
            {nav.map(({href,label}) => <Link key={href} href={href}>{label}</Link>)}
            <Link href="/#agents">Product demos</Link>
            <Link href="/#projects">Examples</Link>
          </nav>
          <address className="grid gap-2 not-italic">
            <a href={`mailto:${site.email}`}>{site.email}</a>
            <a href={`tel:${site.phone.replace(/\s/g, "")}`}>{site.phone}</a>
            <span>{site.location}</span>
          </address>
        </div>
        <div className="mt-8 flex flex-wrap justify-between gap-4 border-t border-line pt-5">
          <p>© {new Date().getFullYear()} {site.name}</p>
          <div className="flex flex-wrap gap-4">
            {Object.entries(site.social).filter(([,url]) => Boolean(url)).map(([key,url]) =>
              <a key={key} href={url} className="capitalize" rel="noreferrer" target="_blank">{key}</a>)}
            <a href="#main">Back to top ↑</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
