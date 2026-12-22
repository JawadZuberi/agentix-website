export const pilots: Record<string, {
  unit:string; volume:number; minutes:number; manual:string; assisted:string; systems:string[];
}> = {
  "sales-qa": {
    unit:"Sales calls",volume:400,minutes:6,
    manual:"A manager listens to full recordings and searches the offer for each promise.",
    assisted:"The reviewer opens a flagged quote alongside the relevant offer terms.",
    systems:["Call archive","Offer comparison","CRM coaching queue"]
  },
  "customer-support": {
    unit:"Support tickets",volume:850,minutes:4,
    manual:"Support staff switch between the inbox, delivery history and policy documents.",
    assisted:"Staff review a draft response beside the evidence and any policy exception.",
    systems:["Help desk","Policy and record lookup","Specialist review"]
  },
  "voice-agent": {
    unit:"Inbound calls",volume:300,minutes:5,
    manual:"A representative replays the call to type the request and assign a follow-up.",
    assisted:"The owner checks extracted details in a draft task before confirming anything.",
    systems:["Phone transcript","Request extraction","Scheduling or CRM task"]
  },
  "lead-automation": {
    unit:"Enquiries",volume:600,minutes:3,
    manual:"A coordinator checks incoming forms against existing records and assigns each enquiry.",
    assisted:"The coordinator reviews ambiguous matches while complete requests arrive with a suggested owner.",
    systems:["Intake form","Ownership rules","Assignment queue"]
  },
  "operations-dashboard": {
    unit:"Records reviewed",volume:1200,minutes:2,
    manual:"An analyst reconciles exports row by row before identifying exceptions.",
    assisted:"The analyst checks exceptions alongside their source records before taking action.",
    systems:["Source records","Reconciliation rules","Exception dashboard"]
  }
};

export const timelines:Record<string,string[]> = {
  "sales-qa":["Week 1 · Match anonymized calls to approved offers and agree on scoring criteria.","Week 2 · Compare flagged quotes with manager reviews. Check false alarms before coaching begins."],
  "customer-support":["Week 1 · Map frequent requests and identify exceptions that require a specialist.","Week 2 · Connect a test inbox and verify record permissions.","Week 3 · Compare draft responses with staff replies and inspect escalations."],
  "voice-agent":["Week 1 · Agree on call scripts, consent procedures and when to transfer a call.","Week 2 · Test sample audio with dates, names and interruptions.","Week 3 · Verify task assignments in a test CRM.","Week 4 · Review missed details with supervisors before a limited rollout."],
  "lead-automation":["Week 1 · Trace duplicate submissions and agree on account ownership rules.","Week 2 · Replay test enquiries, verify assignments and compare follow-up times."],
  "operations-dashboard":["Week 1 · Assign an owner and source to each metric.","Week 2 · Reconcile test imports against source totals and identify missing records.","Week 3 · Review discrepancies, refresh timing and sign-off with analysts."]
};

export const assumptions:Record<string,[string,number,number]>={
  publishing:["Author calls",160,8],"real-estate":["Viewing requests",220,5],
  healthcare:["Scheduling requests",500,3],ecommerce:["Return cases",360,4],
  finance:["Incoming payments",900,2],education:["Applications",420,5],
  legal:["Intake records",120,6],startups:["Trial workspaces",700,2],
  "local-businesses":["Dispatch calls",300,5],enterprise:["Purchase requests",1500,2]
};
