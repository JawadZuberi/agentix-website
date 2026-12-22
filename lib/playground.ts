export const samples = [
  "Customer: We need more leads. I’m frustrated that the last campaign stalled.\nRep: I guarantee 500 leads. I’ll follow up soon.",
  "Rep: What is your main goal?\nCustomer: We want more bookings.\nRep: I understand you want more bookings. I'll send the plan on Friday for your review."
];

// Keep quotes as entered. Normalize punctuation only for matching.
function clauses(text:string){
  return text.split(/(?<=[.!?;])\s+|\n+|\s+(?=(?:but|however|instead|just track|where|yet i|and (?:I|we|you))\b)/i)
    .map(part=>part.trim()).filter(Boolean)
    .map(quote=>({quote,words:quote.toLowerCase().replace(/[’‘]/g,"'")}));
}

// Check the words immediately before each candidate so one rejected item
// cannot veto a later request in the same sentence.
function affirmed(words:string, pattern:RegExp){
  return Array.from(words.matchAll(pattern)).some(match=>{
    const before=words.slice(Math.max(0,match.index-90),match.index);
    const missing=/\b(?:never received|haven't received|have not received|didn't get|did not get)\s+(?:(?:my|the|a) )?$/.test(before);
    if(missing && /^(?:refund|package|parcel|delivery|replacement|tracking)/.test(match[0])) return true;
    if(match[0]==="refund" && /\bno $/.test(before) && /\bno refund (?:yet|received)\b/.test(words)) return true;
    const denied=/\b(?:no(?: longer)?|never|not|without|cannot|\w+n't|avoid|decline)(?! only\b)(?:[ -]+[\w']+){0,5}\s+$/.test(before);
    const after=words.slice(match.index+match[0].length);
    return !denied && !/^\s+(?:(?:is|are|was)\s+)?(?:not (?:needed|wanted|required|requested|guaranteed)|unnecessary)\b/.test(after);
  });
}

const dayOrTime=/\b(?:today|tonight|tomorrow|monday|tuesday|wednesday|thursday|friday|saturday|sunday|noon|midnight|(?:1[0-2]|0?[1-9])(?::[0-5]\d)?\s*(?:am|pm)|(?:[01]?\d|2[0-3]):[0-5]\d)\b/;
const action=/\b(?:send|call|email|share|follow[ -]up|check in|meet|contact|phone|reach out)\b/;
const ownedAction=/\b(?:i|we)(?:'ll| will| am going to| are going to| agree to| promise to)(?: personally| also| definitely)? (?:send|call|email|share|follow[ -]up|check in|meet|contact|phone|reach out)\b/;

function utterances(lines:string[]){
  return lines.flatMap(line=>{
    const start=line.indexOf(":")+1;
    return clauses(line.slice(start)).map(({quote,words})=>({words,quote:line.slice(0,start)+" "+quote}));
  });
}

export function review(text:string) {
  const lines=text.split(/\r?\n/).map(line=>line.trim()).filter(Boolean);
  const rep=utterances(lines.filter(line=>/^(rep|agent|sales)\s*:\s*\S/i.test(line)));
  const buyer=utterances(lines.filter(line=>/^(customer|client|buyer)\s*:\s*\S/i.test(line)));
  if (!rep.length || !buyer.length) return null;
  const promise=rep.find(({words})=>affirmed(words,/\b(?:guarantee[ds]?|promise[ds]?|risk[ -]free|definitely)\b|100%/g))?.quote;
  const concern=buyer.find(({words})=>affirmed(words,/\b(?:upset|unhappy|frustrated|refund|cancel|complaint|chargeback|disappointed|angry|still waiting)\b/g))?.quote;
  const question=rep.find(({words})=>/\b(what|how|which|when|why|could you|can you)\b.*\?/.test(words))?.quote;
  const acknowledge=rep.find(({words})=>!words.includes("?") && affirmed(words,/\b(?:understand|hear you|sorry|thank you|thanks|you need|you want|your goal)\b/g))?.quote;
  // A date next to an action is insufficient. Require the rep to commit,
  // and let a later refusal override an earlier commitment.
  const candidate=rep.slice().reverse().find(({words})=>action.test(words) &&
    (ownedAction.test(words) || dayOrTime.test(words) || /\b(?:won't|will not|can't|cannot)\b/.test(words)));
  const follow=!!candidate && ownedAction.test(candidate.words) && dayOrTime.test(candidate.words) &&
    !/\?|\b(?:not|never|won't|can't|cannot|if|maybe|unless)\b/.test(candidate.words);
  const rows=[
    {label:"Discovery",pass:!!question,evidence:question,action:"Ask what outcome matters most to the buyer."},
    {label:"Acknowledgement",pass:!!acknowledge,evidence:acknowledge,action:"Reflect the buyer’s concern in your own words."},
    {label:"Commitment check",pass:!promise,evidence:promise,action:"Verify the flagged phrase against the written offer before repeating it."},
    {label:"Timed follow-up",pass:follow,evidence:candidate?.quote,action:"Confirm who will follow up, what they will do and when."}
  ];
  const points=rows.filter(row=>row.pass).length*25;
  const next=concern?"Assign a person to address the buyer’s concern before continuing the sale.":promise?rows[2].action:rows.find(row=>!row.pass)?.action ?? "Verify the commitments and log the agreed follow-up.";
  return {rows,points,concern,next};
}

export function route(message:string){
  const parts=clauses(message);
  const has=(pattern:RegExp)=>parts.some(({words})=>affirmed(words,pattern));
  if(has(/\b(?:chargebacks?|disputes?|double[ -]charg(?:e|ed)|charged twice|fraud|unauthori[sz]ed|duplicate (?:charge|payment))\b/g)
    || parts.some(({words})=>/\b(?:didn't|did not|never) authori[sz]e (?:this |the |that |a )?(?:charge|payment|transaction)\b/.test(words)))
    return ["Billing review","I’m sorry about the payment concern. Please use our secure support channel to share the order reference. Please leave out card details.","Verify the account and payment history before responding."];
  if(has(/\b(?:refunds?|returns?|damaged|broken|replacement|cancel|cancellation)\b/g)
    || parts.some(({words})=>/\b(?:where is|waiting for) (?:my |a |the )?refund\b/.test(words)))
    return ["Returns specialist","I’m sorry the order didn’t work out. Could you confirm the order reference and what happened so we can check the available options?","Check policy and delivery history. A person must authorize any refund."];
  if(has(/\b(?:track(?:ing)?|late|delivery|shipping|package|parcel|shipped)\b/g)
    || parts.some(({words})=>/\b(?:where(?: is|'s) (?:my |the )?order|not delivered|hasn't arrived|never arrived|not shipped|missing (?:order|parcel|package)|no tracking)\b/.test(words)))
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
