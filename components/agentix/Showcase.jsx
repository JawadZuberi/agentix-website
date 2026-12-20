"use client";
import {useState} from "react";

import { services } from "@/lib/content";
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

export default function Showcase(){

 const [industry,change]=useState(0);

 const [,event,input,action,related]=sectors[industry];
 return <>

  <section id="industries" className="ag-show">
   <div><small>05　/　Industries</small><h3>One request.<br/><em>What happens next?</em></h3>
   <label>Choose your industry<select value={industry} onChange={e=>change(+e.target.value)}>{sectors.map(([name],i)=><option value={i} key={name}>{name}</option>)}</select></label></div>
   <div className="ag-detail" aria-live="polite"><small>Example · {sectors[industry][0]}</small><h4>{event}</h4><p>{input}</p><hr/><small>Suggested workflow</small><p>{action}</p>
   <a href={"/services/"+services[related].slug}>Explore {services[related].title} →</a></div>
  </section>
 </>;
}
