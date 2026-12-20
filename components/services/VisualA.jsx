"use client";

import { useState } from "react";
import "./visual-a.css";

const status = {
  ready: "Sample",
  review: "For review",
  approved: "Approved",
  held: "On hold",
};

function Route({alt, phase}) {
  const [step, setStep] = useState(0);
  const [notify, setNotify] = useState(false);
  const nodes = alt ? [
    ["Enquiry", "London · Pricing request"],
    ["Account", "Dublin · Matching company domain"],
    ["Review", "Existing owner checks buyer identity"]
  ] : [
    ["Enquiry", "Bristol · Demo for 12 stores"],
    ["Region", "United Kingdom · Retail queue open"],
    ["Assign", "UK retail · Demo follow-up"]
  ];
  if (notify) nodes.push(["Notify", phase === "approved" ? "Team alert added to the sample queue." : "Alert the coordinator only after approval."]);
  return <>
    <div className="va-bar"><strong>Routing path</strong><span>{status[phase]}</span></div>
    <label className="va-option"><input type="checkbox" checked={notify} disabled={phase !== "ready"}
      onChange={e=>{setNotify(e.target.checked);setStep(e.target.checked?3:0)}} /> Add a team alert after approval</label>
    <div className="va-path" data-review={phase==="review"} role="group" aria-label="Inspect a routing step">
      {nodes.map(([label],i)=><button type="button" key={label} onClick={()=>setStep(i)} aria-pressed={step===i}>{label}</button>)}
    </div>
    <div className="va-note" aria-live="polite">{nodes[step][1]}</div>
  </>;
}

function Transcript({alt, phase}) {
  const [policy,setPolicy]=useState(false);
  return <>
    <div className="va-bar"><strong>Sales call</strong><span>{status[phase]}</span></div>
    <svg className="va-wave" viewBox="0 0 300 32" aria-hidden="true">
      {Array.from({length:60},(_,i)=>{
        const height = 4 + ((i*19 + i*i*7) % 26);
        return <rect key={i} width="3" rx="1.5" height={height} x={i*5+1} y={(32-height)/2} fill={i>=22 && i<44?"#da592c":"#6752cf"}/>;
      })}
    </svg>
    <blockquote>{alt?<>“We <mark>guarantee a bestseller ranking</mark>.”</>:<>“I’ll email the revised quote <mark>by Thursday at 3 pm</mark>.”</>}</blockquote>
    <button type="button" className="va-toggle" aria-expanded={policy} onClick={()=>setPolicy(!policy)}>{policy?"Hide":"Show"} review criteria</button>
    {policy && <div className="va-note">{alt?"The package covers promotion and reporting only. Ranking guarantees fall outside the offer.":"Check for a clear owner, deliverable and deadline. The account owner can make this commitment."}</div>}
  </>;
}

function Website({alt,phase}) {
  const [draft,setDraft]=useState(false);
  return <>
    <div className="va-chrome"><i aria-hidden="true"/> /contact <span>{status[phase]}</span></div>
    <div className="va-body">
      <strong>{draft?"Draft reply":alt?"Booking confirmations":"Clinic launch"}</strong>
      <div className="va-note" aria-live="polite">{draft?
        (alt?"Could you share the affected booking page URL so support can investigate?":"Which scheduling platform do your clinics use today?"):
        (alt?"Existing website · Email delivery issue · Since this morning":"New website · 3 locations · 2 languages · September")}</div>
      <button type="button" className="va-toggle" onClick={()=>setDraft(!draft)}>{draft?"View enquiry":"Preview a reply"} →</button>
    </div>
  </>;
}

function Expense({alt,phase}) {
  const [show,setShow]=useState(false);
  const amount=alt?235:84;
  return <>
    <div className="va-bar"><strong>Expense claim</strong><span>{status[phase]}</span></div>
    <div className="va-amount"><strong>${amount}</strong> {alt?"Hotel":"Travel"}</div>
    <div className="va-track"><div style={{width: Math.min(100,amount/2.5)+"%", background:alt?"#da592c":"#6851d1"}}/></div>
    <div className="va-caption">${Math.abs(100-amount)} {alt?"over":"below"} the $100 review threshold</div>
    <button type="button" className="va-toggle" aria-expanded={show} onClick={()=>setShow(!show)}>{show?"Hide":"Compare"} receipt details</button>
    {show && <div className="va-note">{alt?"Invoice number matches yesterday’s submission. Compare the two records before payment.":"Receipt total $84 · Claim $84 · Difference $0"}</div>}
  </>;
}

function Phone({alt,phase}) {
  const [photos,setPhotos]=useState(false);
  return <>
    <div className="va-notch"/>
    <div className="va-bar"><strong>Job {alt?219:218}</strong><span>{status[phase]}</span></div>
    <div className="va-line"><b aria-hidden="true">{alt?"↑":"✓"}</b>{alt?"Waiting for sync":"Report ready"}</div>
    <div className="va-note" aria-live="polite">{photos?
      (alt?"2 photos on device · 0 uploaded. Retry after reconnecting.":"2 photos attached · Customer sign-off recorded."):
      (alt?"Repair complete. Dispatch still needs the photos.":"Filter replaced. Technician tested the unit.")}</div>
    <button type="button" className="va-toggle" onClick={()=>setPhotos(!photos)}>{photos?"View field note":"Check attachments"}</button>
  </>;
}

const visuals={
  "ai-automation":Route,
  "ai-agent-development":Transcript,
  "website-development":Website,
  "software-development":Expense,
  "mobile-app-development":Phone
};

export default function VisualA({slug,choice,phase}) {
  const Preview = visuals[slug];
  if (!Preview) return null;
  return <div className="va-card" data-kind={slug}>
    <Preview key={choice} alt={choice===1} phase={phase}/>
  </div>;
}
