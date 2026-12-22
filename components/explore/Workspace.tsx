"use client";

import { update } from "./Journey";

export function Workspace({slug,alternate:a,selected}:{slug:string;alternate:boolean;selected:string}){
  const set=(pick:string)=>update({pick,decision:"",branch:a?"1":"0"});
  const pick=(name:string, label:string,disabled=false)=>
    <button key={name} type="button" disabled={disabled} aria-pressed={selected===name}
      onClick={()=>set(selected===name?"":name)}>{label}</button>;
  function view(){
    switch(slug){
      case "publishing": return <>
        <b>Call 042 · Sales review</b>
        <div className="ws-wave" aria-hidden="true">{Array.from({length:52},(_,i)=>
          <i key={i} style={{height:(12+Math.abs(Math.sin(i*7)*Math.cos(i*.3))*85)+"%"}}/>)}</div>
        <blockquote>00:32 · Rep<br/><mark>{a?"We’ll run a launch campaign and send a report.":"We guarantee your book will be a bestseller."}</mark></blockquote>
        {pick("offer","Compare signed offer")}
        {selected && <p>Campaign ✓ · Report ✓ · {a?"Both terms supported":"Ranking guarantee missing"}</p>}
      </>;
      case "real-estate": return <>
        <b>Viewing planner · London time</b>
        <div className="ws-pair">{pick("A12","A12 · 15:30")}{pick("B07",a?"B07 · 16:30":"B07 · 15:30")}</div>
        <div className="ws-track"><i style={{width:"43%"}}/><i style={{width:"28%",background:"#ffaf74"}}/></div>
        <p>{selected==="A12"?"A12 ends at 16:00. Earliest arrival at B07 is 16:20.":selected==="B07"?(a?"B07 starts ten minutes after arrival.":"B07 overlaps A12. Request a later slot."):"Inspect a listing · 30 min viewing + 20 min travel"}</p>
      </>;
      case "healthcare": return <>
        <b>{a?"North Clinic":"Clinic unconfirmed"} · Friday</b>
        <div className="ws-days">{["Mon","Tue","Wed","Thu","Fri"].map(day=><span key={day}>{day}</span>)}</div>
        <div className="ws-pair">{["10:30","14:00"].map(t=>pick(t,t,!a))}</div>
        {!a && pick("prompt","Preview portal request")}
        <p>{a?(selected?selected+" selected for staff review. Reminder pending.":"Choose a proposed slot."):selected?"Which clinic should handle your request?":"Verify the clinic before viewing availability."}</p>
      </>;
      case "ecommerce": return <>
        <b>Order #482 · Damage claim</b>
        <ol className="ws-list"><li>✓ Delivered</li><li>✓ Photos attached</li><li>{a?"No replacement stock":"2 replacements available"}</li></ol>
        {pick("reply","Preview reply")}
        {selected && <p>Thanks for the photos. Our returns specialist will check {a?"refund eligibility":"whether we can reserve a replacement"} and follow up.</p>}
      </>;
      case "finance": return <>
        <b>Incoming payment · $720</b>
        <p>Payer 04 · Reference {a?"127":"missing"}</p>
        <div className="ws-ledger">{["118","127"].map(id=>pick(id,"Invoice "+id+" · $720"))}</div>
        <p>{!selected?"Select an invoice to compare fields.":!a?"Amount matches both invoices. Hold for remittance advice.":selected==="127"?"3 of 3 fields match. Ready for review.":"Reference mismatch. Keep this invoice open."}</p>
      </>;
      case "education": return <>
        <b>Admissions · Design programme</b>
        <div className="ws-pair"><span>Campus<br/><strong>{a?"North":"Missing"}</strong></span><span>Intake<br/><strong>{a?"Autumn":"Missing"}</strong></span></div>
        {pick("draft",a?"Check calendar":"Draft follow-up")}
        {selected && <p>{a?"North · Autumn · 15 May. Verify the calendar edition before sending.":"Which campus and start term are you applying for?"}</p>}
      </>;
      case "legal": return <>
        <b>Restricted intake · Case 018</b>
        <div className="ws-private">Party A · ••••••<br/>Party B · ••••••••</div>
        {pick("check","Inspect match status")}
        <p>{selected?(a?"No exact match. Related-party search pending.":"Possible match. Refer to conflicts reviewer."):"Access limited · Clearance pending"}</p>
      </>;
      case "startups": return <>
        <b>Trial workspace · Activation</b>
        <div className="ws-funnel"><span>Joined · {a?2:3}</span><span>Editors · {a?2:0}</span><span>Projects · 0</span></div>
        {pick("gap","Diagnose drop-off")}
        {selected && <p>{a?"Editors have access. Offer a guided first project.":"Viewers cannot create projects. Ask the owner to check roles."}</p>}
      </>;
      case "local-businesses": return <>
        <b>Dispatch · Tomorrow’s route</b>
        <div className="ws-route"><span>Depot</span><span>Stop 1</span><span>{a?"Zone B":"New stop"}</span></div>
        {pick("route","Check route capacity")}
        <p>{selected?(a?"Outside Zone A. Request a second crew.":"20 min buffer − 12 min detour = 8 min spare."):"Address change requested · Route unchanged"}</p>
      </>;
      default: return <>
        <b>Procurement · PO-72</b>
        <ol className="ws-list"><li>✓ Approval recorded</li><li>✓ Transfer attempted</li><li>Receipt · {a?"Timeout":"R-904"}</li></ol>
        {pick("audit","Inspect retry log")}
        {selected && <p>{a?"Lookup incomplete. Replay blocked until reconciliation.":"Receipt found on retry. Duplicate write suppressed."}</p>}
      </>;
    }
  }
  return <div className={"ws ws-"+slug}>{view()}</div>;
}
