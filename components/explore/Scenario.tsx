"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { cases, readQuery, validPick } from "@/lib/journey";
import { update } from "./Journey";
import { Workspace } from "./Workspace";

type Props={slug:string;title:string};
function CaseReview({slug,title}:Props){
  const params=readQuery(useSearchParams());
  const choice=params.branch==="1"?1:0;
  const options=cases[slug];
  const [,evidence,action]=options[choice];
  const selected=validPick(slug,choice===1,params.pick);
  const blocked=slug==="finance" && (choice===0 || selected==="118");
  const proposal=blocked && choice===1 ? "Invoice 118 conflicts with the payment reference. Hold for review or inspect invoice 127." :
    slug==="healthcare" && choice===1 && selected ? "Send the proposed "+selected+" slot to the scheduler for approval. No appointment is booked." : action;
  const decision=!blocked && params.decision==="queue"?"Proposal added to the sample review queue. No external action taken.":
    params.decision==="hold"?"On hold for a second review. The sample record stays unchanged.":"";
  function choose(index:number){index!==choice && update({branch:String(index),decision:"",pick:""})}
  return <section className="lab" aria-label={title+" simulation"}>
    <span className="ex-index">Simulation · Sample data only</span>
    <h2>{title} case review</h2>
    <div className="lab-options">{options.map(([label],index)=>
      <button key={label} aria-pressed={choice===index} onClick={()=>choose(index)}>{label}</button>)}</div>
    <Workspace key={slug+choice} slug={slug} alternate={choice===1} selected={selected}/>
    <div aria-live="polite">
      <div className="lab-flow">
        <div><b>01 · Evidence</b><p>{evidence}</p></div>
        <div><b>02 · Agent proposal</b><p>{proposal}</p></div>
        <div><b>03 · Your decision</b><p>{decision || "Review the evidence before choosing the next step."}</p></div>
      </div>
    </div>
    <div className="lab-options">
      <button disabled={blocked} onClick={()=>update({branch:String(choice),decision:"queue"})}>{blocked?"Match required":"Queue proposal"}</button>
      <button onClick={()=>update({branch:String(choice),decision:"hold"})}>Hold for review</button>
      {decision && <button onClick={()=>update({decision:""})}>Reset</button>}
    </div>
  </section>;
}
export function Scenario(props:Props){
  return <Suspense fallback={<p>Loading case…</p>}><CaseReview {...props}/></Suspense>;
}
