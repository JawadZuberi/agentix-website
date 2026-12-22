import { Scenario } from "@/components/explore/Scenario";
import { pilots } from "@/lib/pilots";
import { ROI } from "@/components/services/ROI";
import { notFound } from "next/navigation";
import { products, industries } from "@/lib/catalog";
import { Intro, Discuss, meta } from "@/components/explore/Hub";
import Link from "next/link";
import Sales from "@/components/studio/Sales";
import Chat from "@/components/studio/Chat";
import Voice from "@/components/studio/Voice";
import Workflow from "@/components/studio/Workflow";
import Dashboard from "@/components/studio/Dashboard";

const previews = {"sales-qa": Sales, "customer-support": Chat, "voice-agent": Voice, "lead-automation": Workflow, "operations-dashboard": Dashboard};
type Props = {params: Promise<{slug:string}>};
export const generateStaticParams = () => products.map(({slug})=>({slug}));
async function getProduct({params}:Props){
  const {slug}=await params;
  return products.find(item=>item.slug===slug) ?? notFound();
}
export async function generateMetadata(props:Props){
  const p=await getProduct(props);
  return meta("/products/"+p.slug,p.title+" demo",p.summary);
}
export default async function Product(props:Props & {searchParams:Promise<{industry?:string}>}){
  const p=await getProduct(props);
  const query=await props.searchParams;
  const related=industries.filter(i=>i.product===p.slug);
  const industry=related.find(i=>i.slug===query.industry);
  const pilot=pilots[p.slug];
  const Demo=previews[p.slug as keyof typeof previews];
  return <div className="container-x explore">
    <Intro path="/products" label="AI Products" item={industry ? {...p,summary:industry.summary} : p}/>
    <nav className="lab-switch" aria-label="Choose a demo">
      <Link href={"/products/"+p.slug} aria-current={!industry?"page":undefined}>Product demo</Link>
      {related.map(i=><Link key={i.slug} href={"/products/"+p.slug+"?industry="+i.slug} aria-current={industry===i?"page":undefined}>{i.title}</Link>)}
    </nav>
    {industry ? <Scenario key={industry.slug} slug={industry.slug} title={industry.title}/> : <section className="ex-preview" aria-label={p.title+" simulation"}>
      <p><strong>Simulation · Sample data only.</strong> {p.task}</p>
      <Demo/>
    </section>}
    <Discuss product={p.slug} service={industry?.service ?? p.service} industry={industry?.slug}/>
    <div className="ex-cards">
      <div className="ex-note"><h2>Manual process</h2><p>{pilot.manual}</p></div>
      <div className="ex-note"><h2>With the agent</h2><p>{pilot.assisted}</p></div>
    </div>
    <section className="ex-section">
      <h2>How the systems connect</h2>
      <p>Example integration plan. We check access, available APIs and data permissions with your team before connecting any systems.</p>
      <div className="lab-flow">{pilot.systems.map((system,n)=><div key={system}>
        <b>{["Source","Agent","Handoff"][n]}</b>{system}
      </div>)}</div>
      <p>{industry ? industry.steps[2] : p.boundary}</p>
      <div className="ex-links">{related.map(i=><Link key={i.slug} href={"/industries/"+i.slug}>{i.title} workflow →</Link>)}</div>
    </section>
    <section className="ex-section">
      <h2>A proposed three-week pilot</h2>
      <ol>
        <li><span>01</span><p>Week one · Agree on access, review anonymized samples and time the manual work.</p></li>
        <li><span>02</span><p>Week two · Connect a test copy of the source, compare proposals with staff decisions and check missing records.</p></li>
        <li><span>03</span><p>Week three · Run alongside your team, inspect exceptions and decide whether to expand. Timing depends on access and approval.</p></li>
      </ol>
      {industry && <p><strong>Pilot measures</strong> · {industry.metric}</p>}
    </section>
    <ROI unit={pilot.unit} volume={pilot.volume} minutes={pilot.minutes}/>
    <Discuss product={p.slug} service={industry?.service ?? p.service} industry={industry?.slug}/>
  </div>;
}
