import { Assessment, JourneyLink } from "@/components/explore/Journey";
import { Scenario } from "@/components/explore/Scenario";
import { notFound } from "next/navigation";
import { industries, products } from "@/lib/catalog";
import { Intro, Discuss, meta } from "@/components/explore/Hub";

type Props = {params: Promise<{slug:string}>};
export const generateStaticParams = () => industries.map(({slug})=>({slug}));
async function getIndustry({params}:Props){
  const {slug}=await params;
  return industries.find(item=>item.slug===slug) ?? notFound();
}
export async function generateMetadata(props:Props){
  const i=await getIndustry(props);
  return meta("/industries/"+i.slug,"AI automation for "+i.title,i.summary);
}
export default async function Industry(props:Props){
  const i=await getIndustry(props);
  const product=products.find(p=>p.slug===i.product) ?? notFound();
  return <div className="container-x explore ex-reading">
    <Intro path="/industries" label="Industries" item={i}/>
    <Scenario slug={i.slug} title={i.title}/>
    <section className="ex-section">
      <h2>How the team could handle it</h2>
      <ol>{i.steps.map((step,n)=><li key={step}><span>0{n+1}</span><p>{step}</p></li>)}</ol>
      <JourneyLink href={"/products/"+product.slug+"?industry="+i.slug}>Explore product · {product.title} →</JourneyLink>
    </section>
    <section className="ex-section"><h2>What to measure in a pilot</h2><p>{i.metric}</p></section>
    <Assessment title={i.title+" · "+product.title}/>
    <Discuss service={i.service} industry={i.slug} product={product.slug}/>
  </div>;
}
