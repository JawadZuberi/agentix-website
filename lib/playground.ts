export const samples = [
  "Customer: We need more leads. I’m frustrated that the last campaign stalled.\nRep: I guarantee 500 leads. I’ll follow up soon.",
  "Rep: What is your main goal?\nCustomer: We want more bookings.\nRep: I understand you want more bookings. I'll send the plan on Friday for your review."
];

export function review(text:string) {
  const lines=text.split(/\r?\n/).map(line=>line.trim()).filter(Boolean);
  const rep=lines.filter(line=>/^(rep|agent|sales)\s*:\s*\S/i.test(line));
  const buyer=lines.filter(line=>/^(customer|client|buyer)\s*:\s*\S/i.test(line));
  if (!rep.length || !buyer.length) return null;
  const promise=rep.find(line=>/\b(guarantee[ds]?|promise[ds]?|risk.free|definitely)\b|100%/i.test(line.replace(/\b(can't|cannot|can’t|never|no|not|don’t|don't)\s+(?:a\s+)?guarantee\b/gi,"")));
  const concern=buyer.find(line=>/\b(upset|unhappy|frustrated|refund|cancel|complaint|chargeback|disappointed|angry|still waiting)\b/i.test(line));
  const question=rep.find(line=>/\b(what|how|which|when|why|could you|can you)\b.*\?/i.test(line));
  const acknowledge=rep.find(line=>/\b(understand|hear you|sorry|thank you|thanks|you need|you want|your goal)\b/i.test(line));
  const follow=rep.find(line=>/\b(send|call|email|share|follow.up|check in|meet)\b/i.test(line) && /\b(today|tonight|tomorrow|monday|tuesday|wednesday|thursday|friday|saturday|sunday|\d{1,2}(:\d\d)?\s*(am|pm))\b/i.test(line));
  const rows=[
    {label:"Discovery",pass:!!question,evidence:question,action:"Ask what outcome matters most to the buyer."},
    {label:"Acknowledgement",pass:!!acknowledge,evidence:acknowledge,action:"Reflect the buyer’s concern in your own words."},
    {label:"Commitment check",pass:!promise,evidence:promise,action:"Verify the flagged phrase against the written offer before repeating it."},
    {label:"Timed follow-up",pass:!!follow,evidence:follow,action:"Name the next action and agree on a day or time."}
  ];
  const points=rows.filter(row=>row.pass).length*25;
  const next=concern?"Assign a person to address the buyer’s concern before continuing the sale.":promise?rows[2].action:rows.find(row=>!row.pass)?.action ?? "Verify the commitments and log the agreed follow-up.";
  return {rows,points,concern,next};
}

export function route(message:string){
  if(/\b(chargeback|dispute|double charge|charged twice|fraud|unauthori[sz]ed)\b/i.test(message))
    return ["Billing review","I’m sorry about the payment concern. Please use our secure support channel to share the order reference. Please leave out card details.","Verify the account and payment history before responding."];
  if(/\b(refund|return|damaged|broken|replacement|cancel)\b/i.test(message))
    return ["Returns specialist","I’m sorry the order didn’t work out. Could you confirm the order reference and what happened so we can check the available options?","Check policy and delivery history. A person must authorize any refund."];
  if(/\b(track(ing)?|late|delivery|shipping|package|parcel|shipped)\b/i.test(message))
    return ["Delivery desk","Could you share your order reference through the support portal? We can check the latest carrier update there.","Verify the latest scan before giving a delivery estimate."];
  return ["General support","Thanks for getting in touch. Could you describe the outcome you need and any steps you’ve already tried?","A person should clarify the request before assigning it."];
}

export const resources = [
  {match:/call|sales|transcript|quality/i,label:"Sales QA",detail:"Try a transcript review and inspect coaching notes.",href:"/products/sales-qa"},
  {match:/support|refund|ticket|help desk/i,label:"Customer support",detail:"See how a support case reaches a specialist.",href:"/products/customer-support"},
  {match:/phone|voice|speech/i,label:"Voice agent",detail:"Follow a spoken request into a draft task.",href:"/products/voice-agent"},
  {match:/workflow|lead|crm|routing/i,label:"Lead automation",detail:"Compare routing for a demo request and a research enquiry.",href:"/products/lead-automation"},
  {match:/price|pricing|cost|budget|roi|payback/i,label:"Cost and payback",detail:"Use a worked example to estimate the monthly volume needed to break even.",href:"/insights/automation-roi-and-payback"},
  {match:/industry|industries|publish|finance|health|education|estate|legal/i,label:"Industry examples",detail:"Compare two sample cases in each of ten industries.",href:"/industries"},
  {match:/book|contact|consult|talk|project/i,label:"Project enquiry",detail:"Tell the team which workflow you’d like to improve.",href:"/contact#enquiry"}
];
