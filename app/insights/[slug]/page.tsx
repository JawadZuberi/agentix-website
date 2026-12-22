import Link from "next/link";
import { notFound } from "next/navigation";
import { guides } from "@/lib/guides";
import { products, industries } from "@/lib/catalog";
import { Intro, meta } from "@/components/explore/Hub";
import { site } from "@/lib/site";

type Props = {params: Promise<{slug:string}>};
export const generateStaticParams = () => guides.map(({slug})=>({slug}));
async function getGuide({params}:Props){
  const {slug}=await params;
  return guides.find(item=>item.slug===slug) ?? notFound();
}
export async function generateMetadata(props:Props){
  const g=await getGuide(props);
  return meta("/insights/"+g.slug,g.title,g.summary,true);
}
export default async function Article(props:Props){
  const g=await getGuide(props);
  const product=products.find(p=>p.slug===g.product) ?? notFound();
  const industry=industries.find(i=>i.slug===g.industry) ?? notFound();
  const flow=g.calculator ? [
    "Estimate monthly time saved after staff checks.",
    "Compare the annual value with setup and running costs.",
    "Find the minimum monthly volume to break even."
  ] : g.slug==="voice-agent-pilot-costs" ? [
    "Count call minutes and staff time per work order.",
    "Subtract usage, support and human review costs.",
    "Compare payback for routine and difficult calls."
  ] : g.slug==="lead-routing-automation" ? [
    "Identify returning buyers and repeated submissions.",
    "Look up the existing owner before applying territory rules.",
    "Assign one follow-up and queue ambiguous matches."
  ] : industry.steps;
  const minutes=Math.max(1,Math.ceil([g.summary,...g.sections.flat(),g.exercise].join(" ").split(/\s+/).length/200));
  const updated="2026-12-22";
  const ld={"@context":"https://schema.org","@type":"Article",dateModified:updated,timeRequired:"PT"+minutes+"M",headline:g.title,description:g.summary,
    mainEntityOfPage:site.url+"/insights/"+g.slug,author:{"@type":"Organization",name:site.name,url:site.url}};
  return <article className="container-x explore ex-reading">
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(ld).replace(/</g,"\\u003c")}}/>
    <Intro path="/insights" label="Insights" item={g}/>
    <p className="ex-index">{g.topic} · {minutes} min read · Updated <time dateTime={updated}>22 Dec 2026</time> · {site.name}</p>
    <div className="lab-flow" aria-label="Example workflow">{flow.map((step,index)=>
      <div key={step}><b>{["01 · Input","02 · Check","03 · Decision"][index]}</b>{step}</div>)}</div>
    {g.sections.map(([heading,...paragraphs])=><section className="ex-section" key={heading}>
      <h2>{heading}</h2>{paragraphs.map(p=><p key={p}>{p}</p>)}
    </section>)}
    <section className="ex-note"><h2>Try it with your team</h2><p>{g.exercise}</p>
      <div className="ex-links">{g.calculator && <Link href={"/services/"+g.calculator+"#roi"}>Open calculator →</Link>}
        {product.slug==="voice-agent" && <Link href="/products/voice-agent#roi">Open voice calculator →</Link>}
        <Link href={"/services/"+industry.service}>Implementation plan →</Link>
        <Link href={"/products/"+product.slug+(industry.product===product.slug?"?industry="+industry.slug:"")}>{product.title} demo →</Link>
        <Link href={"/industries/"+industry.slug}>{industry.title} example →</Link>
      </div>
    </section>
  </article>;
}
