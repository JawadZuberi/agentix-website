"use client";
import {useState} from "react";

const services = [
 ["AI automation","ai-automation","Route incoming leads, assign owners and surface overdue follow-ups."],
 ["AI agents","ai-agent-development","Check conversations against approved guidance and draft the next action for review."],
 ["Websites","website-development","Guide visitors from a service page to a consultation request."],
 ["Custom software","software-development","Bring approvals, deadlines and handoffs into one shared workspace."],
 ["Mobile apps","mobile-app-development","Give field teams a way to capture notes and update jobs on the move."],
 ["SaaS platforms","saas-development","Build customer workspaces with separate permissions, onboarding and billing."],
 ["CRM & dashboards","crm-dashboard-development","See which deals need attention and who owns each next step."],
 ["API integrations","api-integration","Connect orders to fulfillment and flag failed transfers for review."],
 ["Digital marketing","digital-marketing","Trace campaign enquiries through qualification and sales."],
 ["Ecommerce","ecommerce-development","Connect the storefront, order tracking and customer support."]
];
const sectors=[
 ["Publishing","Proof approval","An author requests a matte cover.","Check the approved print specification and flag the mismatch before printing.",1],
 ["Real estate","Viewing request","A buyer asks about two different listings.","Match both listings and prepare viewing options for the assigned agent.",6],
 ["Healthcare","Appointment change","A patient needs a different appointment time.","Route the request to scheduling staff for confirmation.",0],
 ["Ecommerce","Order exception","An item becomes unavailable after checkout.","Prepare replacement options for the support team.",9],
 ["Finance","Reconciliation","A payment arrives without a matching invoice.","Send the unmatched entry to a reviewer with the relevant references.",6],
 ["Education","Course enquiry","An applicant asks about a course deadline.","Retrieve the current intake details and draft a reply for admissions.",1],
 ["Legal","Client intake","A prospective client submits a request.","Organize the intake details for a staff conflict check.",3],
 ["Startups","New workspace","A trial user invites their team.","Guide the team through permissions and the first workspace setup.",5],
 ["Local businesses","Field service","A customer asks to reschedule a visit.","Send updated availability to the dispatcher for confirmation.",4],
 ["Enterprise teams","System handoff","A purchase request gets approval.","Sync the approved request with procurement and log the result.",7]
];

export default function Showcase({standalone}){
 const [service,choose]=useState(0);
 const [industry,change]=useState(0);
 const [label,slug,description]=services[service];
 const [,event,input,action,related]=sectors[industry];
 return <>
  <section id="services" className="ag-show">
   <div><small>06　/　Services</small><h3>What would you like <em>to build?</em></h3>
   <div className="ag-options">{services.map(([name],i)=><button key={name} aria-pressed={service===i} onClick={()=>choose(i)}>{name}</button>)}</div></div>
   <div className="ag-detail" aria-live="polite">
    <svg viewBox="0 0 520 180" aria-hidden="true">
     <defs><linearGradient id="ag-spectrum"><stop stopColor="#2539ba"/><stop offset=".53" stopColor="#93228c"/><stop offset="1" stopColor="#f0692f"/></linearGradient></defs>
     <g key={slug} fill="none" stroke="url(#ag-spectrum)" strokeWidth="1.5">
      {Array.from({length:34},(_,i)=><path key={i} d={`M0 ${62+i*1.8} C130 ${-105+i*8+service*9} 145 ${320-i*10} 265 90 S400 ${-130+i*11-service*6} 520 ${123-i*2}`}/>)}
     </g>
    </svg>
    <h4>{label}</h4><p>{description}</p>
    <a className="ax-primary" href={standalone?"mailto:info@agentixsolution.com?subject="+encodeURIComponent(label):"/services/"+slug}>{standalone?"Discuss this service":"View service"} →</a>
   </div>
  </section>
  <section id="industries" className="ag-show">
   <div><small>07　/　Industries</small><h3>One request.<br/><em>What happens next?</em></h3>
   <label>Choose your industry<select value={industry} onChange={e=>change(+e.target.value)}>{sectors.map(([name],i)=><option value={i} key={name}>{name}</option>)}</select></label></div>
   <div className="ag-detail" aria-live="polite"><small>Example · {sectors[industry][0]}</small><h4>{event}</h4><p>{input}</p><hr/><small>Suggested workflow</small><p>{action}</p>
   <a href="#services" onClick={()=>choose(related)}>Explore {services[related][0]} ↑</a></div>
  </section>
 </>;
}
