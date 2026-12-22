import { JourneyLink } from "./Journey";
import Link from "next/link";
import type { Metadata } from "next";
import { site } from "@/lib/site";
import "./explore.css";

export function meta(path:string,title:string,description:string,article=false):Metadata {
  return {title,description,alternates:{canonical:path},openGraph:{
    title,description,type:article?"article":"website",url:site.url+path,siteName:site.name
  }};
}

type Entry = {title:string;slug:string;summary:string;topic?:string};
export function Hub({path,label,title,intro,items,action}:{
  path:string;label:string;title:string;intro:string;items:Entry[];action:string
}) {
  return <div className="container-x explore">
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify({
      "@context":"https://schema.org","@type":"ItemList",name:title,
      itemListElement:items.map((item,index)=>({"@type":"ListItem",position:index+1,name:item.title,url:site.url+path+"/"+item.slug}))
    }).replace(/</g,"\\u003c")}}/>
    <header className="ex-heading">
      <span>{label}</span>
      <h1>{title}</h1>
      <p>{intro}</p>
    </header>
    <div className="ex-cards">{items.map((item,i)=>
      <Link key={item.slug} href={path+"/"+item.slug} prefetch={false}>
        <span className="ex-index">{item.topic ?? String(i+1).padStart(2,"0")}</span>
        <h2>{item.title}</h2><p>{item.summary}</p><strong>{action} ↗</strong>
      </Link>)}</div>
  </div>;
}

export function Intro({path,label,item}:{path:string;label:string;item:Entry}) {
  return <header className="ex-heading"><Link href={path}>← {label}</Link>
    <h1>{item.title}</h1><p>{item.summary}</p>
  </header>;
}

export function Discuss({service,product,industry}:{service:string;product?:string;industry?:string}){
  const query=new URLSearchParams({service});
  if(product) query.set("product",product);
  if(industry) query.set("industry",industry);
  return <div className="ex-links">
    <JourneyLink className="ex-button" href={"/contact?"+query.toString()+"#enquiry"}>Discuss your project →</JourneyLink>
    <JourneyLink href={"/services/"+service+"?"+query.toString()+"#implementation"}>See the implementation plan ↗</JourneyLink>
  </div>;
}
