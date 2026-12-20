"use client";

import { useState } from "react";
import "./visual-b.css";

function Subscription({choice,phase}) {
  const [access,setAccess] = useState(Boolean(choice));
  return <>
    <div className="vb-row"><strong>Workspace · Trial</strong><span className="vb-pill">{choice ? "Viewer" : "Owner"}</span></div>
    <div className="vb-row">
      {["Setup","Permissions"].map((label,i) => <button type="button" key={label} aria-pressed={access===Boolean(i)} onClick={()=>setAccess(Boolean(i))}>{label}</button>)}
    </div>
    {access ? <dl className="vb-list">
      <div><dt>Read projects</dt><dd>Allowed</dd></div>
      <div><dt>Manage billing</dt><dd>{choice ? "Restricted" : "Allowed"}</dd></div>
    </dl> : choice ? <div className="vb-note">Ask the workspace owner to review billing access. A viewer can read projects.</div> :
      <><div className="vb-meter" aria-hidden="true"><i/><i/><i/></div>
        <div>2 of 3 steps complete · First project pending</div></>}
    {phase==="approved" && <div className="vb-note">{choice ? "Admin review requested" : "Setup checklist drafted"}</div>}
  </>;
}

function Pipeline({choice,phase}) {
  const [lane,move] = useState(0);
  const labels=["Proposal","Review","Meeting"];
  return <>
    <strong>Pipeline sandbox</strong>
    <div className="vb-board">
      {labels.map((label,i)=><div key={label} onDragOver={e=>e.preventDefault()} onDrop={e=>{
        e.preventDefault();
        if(e.dataTransfer.getData("text/plain")==="agentix-proposal") move(i);
      }}>
        <button type="button" aria-pressed={i===lane} onClick={()=>move(i)}>{label}</button>
        {i===lane && <div className="vb-tile" draggable onDragStart={e=>e.dataTransfer.setData("text/plain","agentix-proposal")}>{choice?"Call":"$8,400"}<br/>⠿</div>}
      </div>)}
    </div>
    <div aria-live="polite">Preview · {labels[lane]} — {["See the original quote","Check next steps","Prepare an agenda"][lane]}</div>
    <div className="vb-note">Drag the card or select a stage to preview it. The agent checks the original record.</div>
    {phase==="approved" && <strong>{choice ? "Meeting linked" : "Reminder queued"}</strong>}
  </>;
}

function Sync({choice,phase}) {
  const [step,inspect]=useState(0);
  const posted=phase==="approved" && !choice;
  const log=[
    choice?"Order 715 · SKU B12-X":"Order 714 · Two units of B12",
    choice?"No exact SKU match. B12-X cannot be mapped to B12 automatically.":"SKU B12 matched. No prior reservation for order 714.",
    choice?"No stock change. Item mapping required.":posted?"18 − 2 = 16 available. Reservation recorded.":"18 available. Reserving two would leave 16."
  ];
  return <>
    <div className="vb-row"><strong>Sync inspector</strong><span className="vb-pill">{phase==="held"?"Paused":posted?"Synced":phase==="ready"?"Incoming":choice?"Unmatched":"Matched"}</span></div>
    <div className="vb-sync">
      {["Order","Match","Stock"].map((label,i)=><button type="button" key={label} aria-pressed={i===step} onClick={()=>inspect(i)}>
        <b>{[choice?"715":"714",choice?"?":"B12",choice?"—":posted?"16":"18"][i]}</b>{label}
      </button>)}
    </div>
    <div className="vb-note" aria-live="polite">{log[step]}</div>
  </>;
}

function Campaign({choice,phase}) {
  const [week,setWeek]=useState(3);
  const leads=[6,11,8,9 + Number(!choice && phase==="approved")];
  return <>
    <div className="vb-row"><strong>Spring search</strong><span className="vb-pill">Sample leads</span></div>
    <div className="vb-chart">
      {leads.map((n,i)=><button type="button" key={i} aria-pressed={week===i} aria-label={`Week ${i+1}, ${n} enquiries`} onClick={()=>setWeek(i)}>
        <i style={{height:n*5}}/>W{i+1}
      </button>)}
    </div>
    <div className="vb-row" aria-live="polite"><b>Week {week+1}</b><strong>{leads[week]} enquiries</strong></div>
    <div className="vb-note">{choice?"No verified source. This request stays outside campaign totals.":phase==="approved"?"One new enquiry counted in week 4.":"Approval would add one enquiry to week 4."}</div>
  </>;
}

function Returns({choice,phase}) {
  const [policy,toggle]=useState(false);
  return <>
    <div className="vb-row"><strong>Return request</strong><span className="vb-pill">Day {choice?35:9}</span></div>
    <div className="vb-return">
      <svg width="46" height="46" aria-hidden="true" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeLinejoin="round" strokeWidth="1.6"><path d="M4 13 24 4 44 13 24 23Z" fill="#e7dcff"/><path d="M4 13V34L24 44V23Z" fill="#fff1e4"/><path d="M24 44 44 34V13L24 23Z"/><path d="M14 9 34 18V26"/></svg>
      <div><strong>{choice?"Damage reported":"Unopened item"}</strong><br/>{choice?"Photo supplied":"Delivery verified"}</div>
    </div>
    <button type="button" aria-expanded={policy} onClick={()=>toggle(!policy)}>{policy?"Hide policy":"Check return policy"}</button>
    {policy && <div className="vb-note">Unopened items qualify within 30 days. A specialist reviews damage claims separately.</div>}
    <div>{phase==="approved"?(choice?"Damage review queued":"Return label requested"):phase==="held"?"On hold":"Awaiting review"} · No refund issued</div>
  </>;
}

const visuals={
  "saas-development":Subscription,
  "crm-dashboard-development":Pipeline,
  "api-integration":Sync,
  "digital-marketing":Campaign,
  "ecommerce-development":Returns
};
export default function VisualB({slug,choice,phase}) {
  const View=visuals[slug];
  return View ? <div className="vb-card"><View key={slug+choice+(phase==="ready")} choice={choice} phase={phase}/></div> : null;
}
