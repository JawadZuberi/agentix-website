import { plans } from "./planner";

type Selection = Pick<URLSearchParams,"getAll">;

function one(params:Selection,key:string){
  const values=params.getAll(key);
  return values.length===1 ? values[0] : "";
}

export function readPlan(params:Selection) {
  const plan=plans.find(p=>p.id===one(params,"plan")) ?? plans[0];
  const bits=one(params,"checks");
  const count=one(params,"connections");
  const checks=/^[01]{5}$/.test(bits) ? bits : "00000";
  const connections=/^[0-5]$/.test(count) ? count : "1";
  const query=new URLSearchParams({service:plan.service,plan:plan.id,checks,connections});
  return {plan,checks,connections,href:"/contact?"+query+"#enquiry"};
}

export const tools=[
  {id:"sales",label:"Sales QA",service:"ai-agent-development",brief:"I’d like to discuss the Sales QA playground and how to review sales transcripts against our approved offers."},
  {id:"support",label:"Support",service:"ai-agent-development",brief:"I’d like to discuss the Support playground and how to route tickets and review draft responses."},
  {id:"voice",label:"Voice",service:"crm-dashboard-development",brief:"I’d like to discuss the Voice playground and how to turn a call into a task for staff review."},
  {id:"workflow",label:"Workflow",service:"ai-automation",brief:"I’d like to discuss the Workflow playground and how to route requests with human approval."},
  {id:"guide",label:"Site guide",service:"ai-agent-development",brief:"I’d like to discuss the Site guide playground and how to guide visitors to relevant pages."}
];

export function readTool(params:Selection) {
  const tool=tools.find(t=>t.id===one(params,"tool")) ?? tools[0];
  const query=new URLSearchParams({service:tool.service,tool:tool.id});
  const visit=tool.id==="voice" && one(params,"call")==="visit";
  if(tool.id==="voice") query.set("call",visit?"visit":"quote");
  return {tool,visit,href:"/contact?"+query+"#enquiry"};
}

export function toolBrief(params:Record<string,string|string[]|undefined>,service?:string){
  const tool=tools.find(t=>t.id===params.tool && t.service===service);
  if(!tool) return "";
  const sample=tool.id==="voice" && (params.call==="visit" || params.call==="quote")
    ? "\nSample call · "+(params.call==="visit"?"Visit change":"Quote request") : "";
  return tool.brief+sample;
}

// Persist only predefined choices. Never pass rates, transcripts or typed questions.
export function setSelection(values:Record<string,string>){
  const url=new URL(window.location.href);
  for(const [key,value] of Object.entries(values)){
    if(value) url.searchParams.set(key,value);
    else url.searchParams.delete(key);
  }
  window.history.replaceState(null,"",url);
}
