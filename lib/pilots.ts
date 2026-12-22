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
