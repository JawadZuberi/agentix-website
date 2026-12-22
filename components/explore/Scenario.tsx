"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { cases, readQuery } from "@/lib/journey";
import { update } from "./Journey";
import { Workspace } from "./Workspace";

type Props={slug:string;title:string};
function CaseReview({slug,title}:Props){
  const params=readQuery(useSearchParams());
  const choice=params.branch==="1"?1:0;
  const options=cases[slug];
  const [,evidence,action]=options[choice];
  const decision=params.decision==="queue"?"Proposal added to the sample review queue. No external action taken.":
    params.decision==="hold"?"On hold for a second review. The sample record stays unchanged.":"";
  function choose(index:number){update({branch:String(index),decision:""})}
  return <section className="lab" aria-label={title+" simulation"}>
    <span className="ex-index">Simulation · Sample data only</span>
    <h2>{title} case review</h2>
    <div className="lab-options">{options.map(([label],index)=>
      <button key={label} aria-pressed={choice===index} onClick={()=>choose(index)}>{label}</button>)}</div>
    <Workspace key={slug+choice} slug={slug} alternate={choice===1}/>
    <div aria-live="polite">
      <div className="lab-flow">
        <div><b>01 · Evidence</b><p>{evidence}</p></div>
        <div><b>02 · Agent proposal</b><p>{action}</p></div>
        <div><b>03 · Your decision</b><p>{decision || "Review the evidence before choosing the next step."}</p></div>
      </div>
    </div>
    <div className="lab-options">
      <button onClick={()=>update({branch:String(choice),decision:"queue"})}>Queue proposal</button>
      <button onClick={()=>update({branch:String(choice),decision:"hold"})}>Hold for review</button>
      {decision && <button onClick={()=>update({decision:""})}>Reset</button>}
    </div>
  </section>;
}
export function Scenario(props:Props){
  return <Suspense fallback={<p>Loading case…</p>}><CaseReview {...props}/></Suspense>;
}
