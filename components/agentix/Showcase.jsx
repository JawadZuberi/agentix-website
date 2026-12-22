"use client";
import {useState} from "react";

import { services } from "@/lib/content";
const sectors=[
 ["Publishing","Proof approval","An author requests a matte cover.","Check the approved print specification and flag the mismatch before printing.","ai-agent-development"],
 ["Real estate","Viewing request","A buyer asks about two different listings.","Match both listings and prepare viewing options for the assigned agent.","crm-dashboard-development"],
 ["Healthcare","Appointment change","A patient needs a different appointment time.","Route the request to scheduling staff for confirmation.","ai-automation"],
 ["Ecommerce","Order exception","An item becomes unavailable after checkout.","Prepare replacement options for the support team.","ecommerce-development"],
 ["Finance","Reconciliation","A payment arrives without a matching invoice.","Send the unmatched entry to a reviewer with the relevant references.","crm-dashboard-development"],
 ["Education","Course enquiry","An applicant asks about a course deadline.","Retrieve the current intake details and draft a reply for admissions.","ai-agent-development"],
 ["Legal","Client intake","A prospective client submits a request.","Organize the intake details for a staff conflict check.","software-development"],
 ["Startups","New workspace","A trial user invites their team.","Guide the team through permissions and the first workspace setup.","saas-development"],
 ["Local businesses","Field service","A customer asks to reschedule a visit.","Send updated availability to the dispatcher for confirmation.","mobile-app-development"],
 ["Enterprise teams","System handoff","A purchase request gets approval.","Sync the approved request with procurement and log the result.","api-integration"]
];

export default function Showcase() {
  const [industry, change] = useState(0);
  const [name, event, input, action, slug] = sectors[industry];
  const service = services.find(item => item.slug === slug);

  function prepareBrief(e) {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    window.dispatchEvent(new CustomEvent("agentix:brief", {
      detail: `I’d like to explore ${event.toLowerCase()} for our team. Your ${name.toLowerCase()} example is close to what we need.\n\nOur current process: `
    }));
  }

  return (
    <section id="industries" className="ag-show">
      <div>
        <small>01　/　Industries</small>
        <h3>How would it work<br/><em>for your team?</em></h3>
        <label>Choose your industry
          <select value={industry} onChange={e => change(Number(e.target.value))}>
            {sectors.map(([label], i) => <option value={i} key={label}>{label}</option>)}
          </select>
        </label>
      </div>
      <div className="ag-detail" aria-live="polite">
        <small>Example · {name}</small>
        <h4>{event}</h4>
        <p>{input}</p>
        <hr/>
        <small>Suggested workflow</small>
        <p>{action}</p>
        <div className="ag-workflow-links">
          <a href="/industries">All industry guides →</a>
          <a className="ax-primary" href="#contact" onClick={prepareBrief}>Discuss this workflow →</a>
          {service && <a href={`/services/${slug}`}>Explore {service.title} →</a>}
        </div>
      </div>
    </section>
  );
}
