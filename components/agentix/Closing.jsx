"use client";
import {useState} from "react";
import "./closing.css";

const examples = [
 ["Logistics","northwind-ops-agent","A parcel arrives damaged.","Shipment EX-204","The customer sent photos and asked for a replacement.",
 ["Search the inbox for the photos","Copy the shipment ID into three systems","Ask a coordinator to review the claim"],
 ["Match the photos to the shipment","Draft one exception record for all three systems","Wait for the coordinator’s decision"]],
 ["Commerce","vion-commerce-platform","The last item sells twice.","Order EX-318","Two orders arrived before stock levels refreshed.",
 ["Compare both orders in the store","Check stock with the warehouse","Email both buyers individually"],
 ["Flag the inventory conflict","Prepare alternatives from stock records","Let staff confirm each customer update"]],
 ["Support","lumen-support-agent","A customer needs a return.","Ticket EX-509","The buyer is unsure whether an opened item qualifies.",
 ["Look up the original purchase","Search the returns policy","Type a response from scratch"],
 ["Attach the relevant order details","Highlight the opened-item policy","Draft a reply for the support team to check"]],
 ["Sales","nimbus-crm-dashboard","A proposal goes quiet.","Opportunity EX-721","The buyer requested a revised quote but no task was assigned.",
 ["Search the email thread","Check who last spoke to the buyer","Add a reminder to the sales calendar"],
 ["Identify the outstanding request","Suggest the account owner from the CRM","Prepare a follow-up task for approval"]]
];

export function ProjectExamples({preview=false}){
 const [project,setProject]=useState(0);
 const [assisted,setAssisted]=useState(true);
 const [sector,slug,title,ref,description,manual,automated]=examples[project];
 return <section className="end-zone" id="projects">
  <div className="end-wrap">
   <small>06　/　Project examples</small>
   <h2>Same request. <em>Two workflows.</em></h2>
   <div className="end-choices" role="group" aria-label="Example industry">
    {examples.map(([name],i)=><button key={name} aria-pressed={i===project} onClick={()=>setProject(i)}>{name}</button>)}
   </div>
   <div className="end-grid">
    <div className="end-brief" aria-live="polite">
     <small>Example · {ref}</small><h3>{title}</h3><p>{description}</p>
     <a href={preview?"#contact":"/work/"+slug}>{preview?"Discuss a similar project":"View the reference build"} →</a>
    </div>
    <div className="end-board">
     <div className="end-switch" role="group" aria-label="Workflow type">
      <button aria-pressed={!assisted} onClick={()=>setAssisted(false)}>Before</button>
      <button aria-pressed={assisted} onClick={()=>setAssisted(true)}>With AI</button>
     </div>
     <ol aria-live="polite" aria-label={sector+" workflow"}>
      {(assisted?automated:manual).map((step,i)=><li key={step}><span>0{i+1}</span>{step}</li>)}
     </ol>
    </div>
   </div>
  </div>
 </section>
}

function Draft(){
 const [topic,setTopic]=useState("Sales follow-up");
 const [message,setMessage]=useState("");
 const [ready,setReady]=useState(false);
 const url="mailto:info@agentixsolution.com?subject="+encodeURIComponent("Project enquiry · "+topic)+"&body="+encodeURIComponent("Hello Agentix,\n\n"+message.trim());
 return <form className="end-draft" onSubmit={e=>{e.preventDefault();if(message.trim())setReady(true)}}>
  <label>Project focus<select value={topic} onChange={e=>{setTopic(e.target.value);setReady(false)}}>
   {["Sales follow-up","Customer support","Order management","Custom software","Other"].map(item=><option key={item}>{item}</option>)}
  </select></label>
  <label>What takes up your team’s time?<textarea required maxLength={600} rows={4} value={message} placeholder="We copy customer requests from email into our CRM…" onChange={e=>{setMessage(e.target.value);setReady(false)}}/></label>
  {ready?<div role="status"><p>Draft ready for info@agentixsolution.com. Review it in your email app before sending.</p><a className="end-primary" href={url}>Open email draft →</a></div>:
   <><button className="end-primary" disabled={!message.trim()}>Prepare email draft →</button><p>This preview opens your email app. Nothing is sent automatically.</p></>}
 </form>
}

export function Consultation({children}){
 return <section id="contact" className="end-zone">
  <div className="end-wrap end-grid">
   <div><small>07　/　Consultation</small><h2>Request a <em>free consultation.</em></h2>
   <p>Describe one task that slows your team down and the tools you use. Include your time zone and a convenient time to talk. We’ll email you to agree on a call time.</p>
   <a href="mailto:info@agentixsolution.com">info@agentixsolution.com</a></div>
   <div className="end-board">{children || <Draft/>}</div>
  </div>
 </section>
}

export function EndLinks({preview=false}){
 const prefix=preview?"":"/";
 return <div className="end-zone end-base"><div className="end-wrap">
  {preview ? <a className="end-logo" href="#home">Agentix<span> Solution</span></a> : <strong>Explore the homepage</strong>}
  <nav aria-label="Explore Agentix">{[["agents","Agents"],["services","Services"],["projects","Examples"],["contact","Contact"]].map(([id,name])=><a key={id} href={prefix+"#"+id}>{name}</a>)}</nav>
  <a href="#top" onClick={e=>{e.preventDefault();window.scrollTo(0,0);document.querySelector("header a")?.focus({preventScroll:true})}}>Back to top ↑</a>
 </div></div>
}
