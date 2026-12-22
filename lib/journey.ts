import { industries, products } from "./catalog";

type Branch = [string, string, string];
export const cases: Record<string, [Branch, Branch]> = {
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

export type Query = Record<string,string|string[]|undefined>;

export function readQuery(params: Pick<URLSearchParams,"getAll">) {
  const result: Query = {};
  for (const key of ["product","industry","branch","decision","pick","goal","volume"]) {
    const values=params.getAll(key);
    if(values.length===1) result[key]=values[0];
  }
  return result;
}

export function recommendation(goal:unknown,volume:unknown) {
  const priority = goal==="speed" ? "Cut waiting time by routing complete requests first" :
    goal==="accuracy" ? "Reduce errors by checking proposed actions against source records" :
    goal==="visibility" ? "Track ownership and ageing in a shared exception queue" : "";
  const pilot = volume==="small" ? "Review ten recent cases with a process owner before integrating." :
    volume==="medium" ? "Pilot one queue alongside staff and compare results weekly." :
    volume==="large" ? "Test a representative batch in parallel and set a daily exception limit before rollout." : "";
  return priority && pilot ? priority+". "+pilot : "";
}

export function validPick(slug:string,alternate:boolean,value:unknown){
  const allowed:Record<string,string[]>={
    publishing:["offer"],"real-estate":["A12","B07"],healthcare:alternate?["10:30","14:00"]:["prompt"],
    ecommerce:["reply"],finance:["118","127"],education:["draft"],legal:["check"],
    startups:["gap"],"local-businesses":["route"],enterprise:["audit"]
  };
  return typeof value==="string" && allowed[slug]?.includes(value) ? value : "";
}

export function project(service:string, params:Query) {
  const industry=industries.find(i=>i.service===service && i.slug===params.industry);
  const product=products.find(p=>p.slug===(industry?.product ?? params.product) && (industry || p.service===service));
  const query=new URLSearchParams({service});
  if(product) query.set("product",product.slug);
  if(industry) query.set("industry",industry.slug);
  const branch=params.branch==="1" ? 1 : 0;
  const pick=industry ? validPick(industry.slug,branch===1,params.pick) : "";
  if(pick) query.set("pick",pick);
  const blocked=industry?.slug==="finance" && (branch===0 || pick==="118");
  const decision=blocked && params.decision==="queue" ? "" : params.decision==="queue" || params.decision==="hold" ? params.decision : "";
  if(industry && (params.branch==="0" || params.branch==="1" || decision)){
    query.set("branch",String(branch));
    if(decision) query.set("decision",decision);
  }
  const advice=product ? recommendation(params.goal,params.volume) : "";
  if(advice){
    query.set("goal",String(params.goal));
    query.set("volume",String(params.volume));
  }
  return {industry,product,query,branch,decision,advice,pick};
}
