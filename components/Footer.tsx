import Link from "next/link";
import { Logo } from "@/components/ui/Logo";
import { nav, site } from "@/lib/site";
import "./agentix/footer.css";

export function Footer() {
  const groups = [
    {title:"Explore", links:nav.filter(item=>item.href!=="/contact")},
    {title:"Get started", links:[
      {href:"/playground",label:"AI playground"},
      {href:"/planner",label:"Project planner"},
      {href:"/#agents",label:"Product demos"},
      {href:"/compare",label:"Compare automation"},
      {href:"/trust",label:"Trust center"},
      {href:"/contact",label:"Free consultation"}
    ]}
  ];
  return (
    <footer className="ag-footer">
      <div className="container-x">
        <div className="ag-foot-grid">
          <div>
            <Logo />
            <p>What would you like your team to spend less time on?</p>
            <Link className="ag-foot-plan" href="/planner">Plan a project →</Link>
          </div>
          {groups.map(({title,links})=><nav key={title} aria-label={"Footer · "+title}>
            <strong>{title}</strong>
            {links.map(({href,label})=><Link key={href} prefetch={false} href={href}>{label}</Link>)}
          </nav>)}
          <address>
            <strong>Contact</strong>
            <a href={`mailto:${site.email}`}>{site.email}</a>
            <a href={`tel:${site.phone.replace(/\s/g,"")}`}>{site.phone}</a>
            <span>{site.location}</span>
          </address>
        </div>
        <div className="ag-foot-meta">
          <span>© {new Date().getFullYear()} {site.name}</span>
          {Object.entries(site.social).filter(([,url]) => Boolean(url)).map(([key,url]) =>
            <a key={key} href={url} className="capitalize" rel="noreferrer" target="_blank">{key}</a>)}
          <a href="#main">Back to top ↑</a>
        </div>
      </div>
    </footer>
  );
}
