"use client";

import { useState } from "react";

type Branch = [string, string, string];
const cases: Record<string, [Branch, Branch]> = {
  publishing: [
    ["Ranking promised", "The call guarantees a bestseller ranking. The signed offer only covers a campaign.", "Flag the quote for the sales manager. Draft a clarification covering the campaign and reporting."],
    ["Campaign promised", "The rep promised a launch campaign and a report. Both appear in the offer.", "Attach the matching terms to the author’s onboarding checklist for production review."]
  ],
  "real-estate": [
    ["Overlapping slots", "Both listing agents offer 15:30 London time. The properties are 20 minutes apart.", "Request a later second slot. Keep both viewings unconfirmed."],
    ["Separate slots", "A12 is available at 15:30 and B07 at 16:30. Allow 30 minutes per viewing and 20 for travel.", "Draft a two-stop itinerary with ten minutes to spare for the coordinator to confirm."]
  ],
  healthcare: [
    ["Clinic missing", "The request says ‘Move my visit to Friday’. No clinic or appointment reference is supplied.", "Ask the patient to select a clinic through the approved portal. Leave the booking unchanged."],
    ["Booking verified", "Staff verified the appointment at North Clinic. Two Friday openings match the request.", "Prepare 10:30 and 14:00 for the scheduler to offer. Wait for confirmation before scheduling a reminder."]
  ],
  ecommerce: [
    ["Damage documented", "Order 482 arrived damaged. Photos are attached and the warehouse has two replacements.", "Send the damage claim and stock check to returns for replacement approval."],
    ["Item sold out", "The delivery record and photos match order 482. Replacement stock is zero.", "Queue a refund review. Leave the original payment untouched."]
  ],
  finance: [
    ["Reference missing", "A $720 deposit matches invoices 118 and 127 for the same payer.", "Hold the deposit unallocated. Ask the reviewer for remittance details."],
    ["Reference supplied", "The payer, amount and reference 127 all match one open invoice.", "Propose invoice 127 for review. Keep invoice 118 open."]
  ],
  education: [
    ["Intake unknown", "The applicant asks for the design course deadline. Two campuses have different calendars.", "Ask for the campus and start term before drafting a date."],
    ["Intake selected", "The applicant chose North campus, autumn intake. The sample calendar lists 15 May.", "Prepare the 15 May deadline with the calendar reference for admissions to verify."]
  ],
  legal: [
    ["Name match", "One party shares a name with an entry in the restricted index.", "Pause intake and alert the conflicts reviewer without revealing any matter details."],
    ["No exact match", "Neither party has an exact match in the index.", "Queue an alias and related-party check. Clearance remains with authorized staff."]
  ],
  startups: [
    ["Permission blocked", "The workspace has three members, all with viewer access. Project creation is disabled.", "Route a role review to the workspace owner. Skip the standard welcome reminder."],
    ["Setup skipped", "Two editors joined but neither opened the project builder.", "Suggest a starter template to customer success. Check for a first project after the walkthrough."]
  ],
  "local-businesses": [
    ["Inside service area", "The new address adds 12 minutes to a route with a 20-minute buffer.", "Draft a revised work order for dispatch approval. Keep the technician’s original slot."],
    ["Outside service area", "The address falls outside the assigned technician’s zone.", "Ask dispatch for a new crew and availability before changing the visit."]
  ],
  enterprise: [
    ["Receipt found", "The retry carries approval PO-72. Procurement already has receipt R-904 for that reference.", "Suppress the duplicate and attach R-904 to the original request."],
    ["Receipt uncertain", "The destination timed out during lookup. A completed purchase may still exist.", "Pause retries. Assign reconciliation to procurement before allowing a replay."]
  ]
};

export function Scenario({slug, title}:{slug:string;title:string}) {
  const [choice, choose] = useState(0);
  const [decision, decide] = useState("");
  const options = cases[slug];
  const [, evidence, action] = options[choice];
  return <section className="lab" aria-label={title+" simulation"}>
    <span className="ex-index">Simulation · Sample data only</span>
    <h2>{title} case review</h2>
    <div className="lab-options">{options.map(([label],index)=>
      <button key={label} aria-pressed={choice===index} onClick={()=>{choose(index);decide("")}}>{label}</button>)}</div>
    <div aria-live="polite">
      <div className="lab-flow">
        <div><b>01 · Evidence</b><p>{evidence}</p></div>
        <div><b>02 · Agent proposal</b><p>{action}</p></div>
        <div><b>03 · Your decision</b><p>{decision || "Review the evidence before choosing the next step."}</p></div>
      </div>
    </div>
    <div className="lab-options">
      <button onClick={()=>decide("Proposal added to the sample review queue. No external action taken.")}>Queue proposal</button>
      <button onClick={()=>decide("On hold for a second review. The sample record stays unchanged.")}>Hold for review</button>
      {decision && <button onClick={()=>decide("")}>Reset</button>}
    </div>
  </section>;
}
