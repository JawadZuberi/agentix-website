"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense, useState } from "react";
import { industries } from "@/lib/catalog";
import { project, readQuery, recommendation } from "@/lib/journey";

export function update(values:Record<string,string>) {
  const url=new URL(location.href);
  for(const [key,value] of Object.entries(values)){
    if(value) url.searchParams.set(key,value);
    else url.searchParams.delete(key);
  }
  window.history.replaceState(null,"",url);
}

type Props={href:string; children:React.ReactNode; className?:string};
function ActiveLink({href,...props}:Props){
  const params=readQuery(useSearchParams());
  const url=new URL(href,"https://example.org");
  const service=url.searchParams.get("service") ?? url.pathname.split("/")[2];
  const state=project(service,{...params,...readQuery(url.searchParams)});
  if(url.pathname==="/contact" || url.pathname.startsWith("/services/")){
    if(url.pathname!=="/contact") state.query.delete("service");
    url.search=state.query.toString();
  }else{
    const industry=industries.find(i=>i.slug===url.searchParams.get("industry") || url.pathname==="/industries/"+i.slug);
    if(industry){
      const valid=project(industry.service,{...params,industry:industry.slug});
      for(const key of ["branch","decision","pick","goal","volume"]){
        const value=valid.query.get(key);
        if(value) url.searchParams.set(key,value);
      }
    }
  }
  return <Link {...props} href={url.pathname+url.search+url.hash}/>;
}
export function JourneyLink(props:Props){
  return <Suspense fallback={<Link {...props}/>}><ActiveLink {...props}/></Suspense>;
}

function Form({title}:{title:string}){
  const params=readQuery(useSearchParams());
  const [goal,setGoal]=useState(typeof params.goal==="string"?params.goal:"");
  const [volume,setVolume]=useState(typeof params.volume==="string"?params.volume:"");
  const advice=recommendation(goal,volume);
  function select(goal:string,volume:string){
    setGoal(goal);setVolume(volume);
    update(recommendation(goal,volume)?{goal,volume}:{goal:"",volume:""});
  }
  return <section className="lab assessment">
    <span className="ex-index">Pilot assessment</span>
    <h2>Where should your team start?</h2>
    <div className="assessment-fields">
      <label>What matters most?
        <select value={goal} onChange={e=>select(e.target.value,volume)}>
          <option value="">Choose a priority</option><option value="speed">Faster turnaround</option>
          <option value="accuracy">Fewer errors</option><option value="visibility">Clearer ownership</option>
        </select>
      </label>
      <label>Requests per month
        <select value={volume} onChange={e=>select(goal,e.target.value)}>
          <option value="">Choose volume</option><option value="small">Under 100</option>
          <option value="medium">100–1,000</option><option value="large">Over 1,000</option>
        </select>
      </label>
    </div>
    <div aria-live="polite">{advice && <><strong>{title} pilot</strong><p>{advice}</p>
      <p>We’ll include this suggestion in your editable consultation brief.</p>
      <button onClick={()=>select("","")}>Clear assessment</button></>}</div>
  </section>;
}

export function Assessment({title}:{title:string}){
  return <Suspense fallback={null}><Form title={title}/></Suspense>;
}

export function Architecture({systems,details}:{systems:string[];details:string[]}){
  const [active,set]=useState(0);
  return <>
    <div className="lab-flow arch">{systems.map((system,index)=>
      <button key={system} aria-pressed={active===index} onClick={()=>set(index)}>
        <b>{["01 · Source","02 · Agent","03 · Handoff"][index]}</b>{system}
      </button>)}</div>
    <p aria-live="polite">{details[active]}</p>
  </>;
}
