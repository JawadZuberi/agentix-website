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
  const ld={"@context":"https://schema.org","@type":"Article",headline:g.title,description:g.summary,
    mainEntityOfPage:site.url+"/insights/"+g.slug,author:{"@type":"Organization",name:site.name,url:site.url}};
  return <article className="container-x explore ex-reading">
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(ld).replace(/</g,"\\u003c")}}/>
    <Intro path="/insights" label="Insights" item={g}/>
    {g.sections.map(([heading,...paragraphs])=><section className="ex-section" key={heading}>
      <h2>{heading}</h2>{paragraphs.map(p=><p key={p}>{p}</p>)}
    </section>)}
    <section className="ex-note"><h2>Try it with your team</h2><p>{g.exercise}</p>
      <div className="ex-links">{g.calculator && <Link href={"/services/"+g.calculator+"#roi"}>Open calculator →</Link>}
        <Link href={"/products/"+product.slug}>{product.title} demo →</Link>
        <Link href={"/industries/"+industry.slug}>{industry.title} example →</Link>
      </div>
    </section>
  </article>;
}
