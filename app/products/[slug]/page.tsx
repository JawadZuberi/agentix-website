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
export default async function Product(props:Props){
  const p=await getProduct(props);
  const Demo=previews[p.slug as keyof typeof previews];
  return <div className="container-x explore">
    <Intro path="/products" label="AI Products" item={p}/>
    <section className="ex-preview" aria-label={p.title+" simulation"}>
      <p><strong>Simulation · Sample data only.</strong> {p.task}</p>
      <Demo/>
    </section>
    <div className="ex-cards">
      <div className="ex-note"><h2>Input</h2><p>{p.input}</p></div>
      <div className="ex-note"><h2>Output</h2><p>{p.output}</p></div>
    </div>
    <section className="ex-section">
      <h2>Where your team steps in</h2><p>{p.boundary}</p>
      <div className="ex-links">{industries.filter(i=>i.product===p.slug).map(i=><Link key={i.slug} href={"/industries/"+i.slug}>{i.title} example →</Link>)}</div>
    </section>
    <Discuss product={p.slug} service={p.service}/>
  </div>;
}
