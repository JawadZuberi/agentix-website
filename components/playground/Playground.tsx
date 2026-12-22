"use client";

import Link from "next/link";
import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { readTool, setSelection, tools } from "@/lib/toolLinks";
import { resources, review, route, samples } from "@/lib/playground";

function download(name:string,content:string){
  const blob=new Blob(["Agentix · "+name+"\n"+content],{type:"text/plain;charset=utf-8"});
  const a=document.createElement("a");
  a.href=URL.createObjectURL(blob);
  a.download="agentix-"+name.toLowerCase().replace(/ /g,"-")+".txt";
  a.click();
  setTimeout(()=>URL.revokeObjectURL(a.href),1000);
}

type Mode="sales"|"support"|"voice"|"guide";
function Model({mode,text}:{mode:Mode;text:string}){
  const [answer,set]=useState("");
  const [busy,wait]=useState(false);
  const [error,fail]=useState(false);
  if(process.env.NEXT_PUBLIC_AGENTIX_MODEL!=="enabled") return null;
  async function analyze(){
    wait(true);set("");fail(false);
    const controller=new AbortController();
    const timer=setTimeout(()=>controller.abort(),30000);
    try{
      const res=await fetch("/api/analysis",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({mode,text}),signal:controller.signal});
      if(!res.ok) throw Error();
      const data=await res.json();
      if(typeof data.answer!=="string" || !data.answer.trim()) throw Error();
      set(data.answer);
    }catch{fail(true)}finally{clearTimeout(timer);wait(false)}
  }
  return <div className="pg-model">
    <p>Optional AI analysis sends this {mode==="guide"?"question":"text"} to the configured model. Use fictional examples only. Never include personal or confidential details.</p>
    <button disabled={busy || !text.trim()} onClick={analyze}>{busy?"Analyzing…":"Analyze with model"}</button>
    <div role="status">{busy?"Analyzing sample…":error?"Model unavailable. The local tools still work.":answer?"Analysis complete. Review the draft below.":""}</div>
    {answer && <><h3>AI draft · Verify before use</h3><p className="pg-quote">{answer}</p><button onClick={()=>download("Model analysis","AI draft · Verify before use\n"+answer)}>Download AI draft</button></>}
  </div>;
}

function Sales(){
  const [text,set]=useState(samples[0]);
  const result=review(text);
  const follow=result?.rows.find(row=>row.label==="Timed follow-up");
  return <div className="pg-grid">
    <section><h2>Review a conversation</h2>
      <p>Start each line with Rep or Customer followed by a colon. Use invented details only.</p>
      <div className="pg-actions">{samples.map((s,i)=><button key={i} onClick={()=>set(s)}>{i?"Clear next step":"Risky promise"}</button>)}</div>
      <label>Sales transcript<textarea value={text} onChange={e=>set(e.target.value)} maxLength={5000} rows={8}/></label>
      <p>Four rule-based checks, 25 points each. A timed follow-up needs a commitment from the rep and a date or time. Review the quotes before coaching. This score does not rate employees.</p>
      {result && !follow?.pass && <aside className="pg-coach">
        <h3>Practice the next step</h3>
        <p>Compare a refusal with a clear commitment. Your original transcript stays unchanged.</p>
        <details><summary>Compare two endings</summary>
          <p><strong>Review</strong> · “I won’t call tomorrow.” The date is present, but the rep declined the action.</p>
          <p><strong>Pass</strong> · “I’ll call tomorrow at 2 pm.” The rep owns the call and specifies a time.</p>
        </details>
      </aside>}
      <Model key={text} mode="sales" text={text}/>
    </section>
    <section className="pg-out">
      <div role="status">{!result?<p>Add a line from both the rep and the customer to see the review.</p>:<h2><strong>{result.points}/100</strong> Checklist coverage</h2>}</div>
      {result && <>
        <meter aria-label="Checklist points" value={result.points} max={100}/>
        {result.rows.map(row=><div className="pg-note" key={row.label}>
          <h3>{row.label}<small data-pass={row.pass}>{row.pass?"Pass":"Review"}</small></h3>
          {row.evidence && <p className="pg-quote">{row.evidence}</p>}
          {!row.pass && <p>{row.action}</p>}
          {row.pass && !row.evidence && <p>No promise keywords detected.</p>}
        </div>)}
        {result.concern && <p><b>Customer concern</b> · {result.concern}</p>}
        <p><b>Next step</b> · {result.next}</p>
        <button className="pg-primary" onClick={()=>download("Sales review",[
          "Rule-based coaching checklist · "+result.points+"/100 · Review manually.",
          ...result.rows.map(row=>[row.label,row.pass?"Pass":"Review",row.evidence,row.pass?"":row.action].filter(Boolean).join(" · ")),
          result.concern,"Next step · "+result.next
        ].filter(Boolean).join("\n\n"))}>Download review ↓</button>
        <p>Includes matched transcript lines.</p>
      </>}
    </section>
  </div>;
}

function Support(){
  const [text,set]=useState("The package arrived damaged. Can I get a replacement?");
  const [team,draft,check]=route(text);
  const explanation:Record<string,string>={
    "Delivery desk":"Check the shipment status before discussing a remedy.",
    "Returns specialist":"A return or damage request needs a policy check.",
    "Billing review":"Payment issues take priority over shipping or return questions.",
    "General support":"The request needs clarification before it can be assigned."
  };
  return <div className="pg-grid">
    <section><h2>Route a ticket</h2><p>Change the message to see which team would review the reply. Billing disputes take priority over returns and delivery.</p>
      <div className="pg-actions">{["I was charged twice.","My package is late.","The item is broken."].map((v,i)=><button key={v} onClick={()=>set(v)}>{["Billing","Delivery","Returns"][i]}</button>)}</div>
      <label>Fictional customer message<textarea rows={5} value={text} onChange={e=>set(e.target.value)} maxLength={5000}/></label>
      <button onClick={()=>set("I don’t want a refund. Where is my package?")}>Try a declined refund</button>
      <Model key={text} text={text} mode="support"/>
    </section>
    <section className="pg-out" aria-live="polite">{text.trim()?<>
      <span className="pg-label">Suggested owner</span><h2>{team}</h2><p>{explanation[team]}</p><h3>Reply for review</h3><p className="pg-quote">{draft}</p>
      <h3>Before sending</h3><p>{check}</p>
      <button onClick={()=>download("Support draft",[team,draft,check].join("\n\n"))}>Save draft ↓</button>
      <p>Template only. Nothing has been sent.</p>
    </>:<p>Enter a message to generate a draft.</p>}</section>
  </div>;
}

const calls=[
  ["Quote request","Can you send a price for five hundred copies by Friday?","I’ll ask the account owner to verify the quantity and deadline before sending a quote.","Sales · Confirm 500 copies and Friday availability."],
  ["Visit change","Could you move my visit to a different address tomorrow?","Dispatch needs to check the new route. Your current appointment stays in place until they confirm.","Dispatch · Check route capacity before changing the visit."]
];

function Voice({visit}:{visit:boolean}){
  const index=visit?1:0;
  const [status,announce]=useState("");
  const [,caller,reply,task]=calls[index];
  const transcript="Caller: "+caller+"\nAgent: "+reply;
  useEffect(()=>()=>{if("speechSynthesis" in window) window.speechSynthesis.cancel()},[]);
  function stop(){if("speechSynthesis" in window) window.speechSynthesis.cancel();announce("")}
  function play(){
    if(!("speechSynthesis" in window) || !("SpeechSynthesisUtterance" in window)){announce("Audio unavailable. Use the transcript below.");return}
    const engine=window.speechSynthesis;
    const voice=engine.getVoices().find(v=>v.localService && /^en/i.test(v.lang));
    if(!voice){announce("No local English voice available. Read the transcript or try again after voices load.");return}
    const speech=new SpeechSynthesisUtterance(transcript);
    speech.voice=voice;speech.lang=voice.lang;
    speech.onend=()=>announce("Playback complete.");
    speech.onerror=e=>{if(e.error!=="canceled" && e.error!=="interrupted") announce("Audio unavailable. Use the transcript below.")};
    announce("Playing sample…");engine.speak(speech);
  }
  return <div className="pg-grid">
    <section><h2>Listen to a handoff</h2><p>Sample dialogue using an available local browser voice. No microphone or phone connection is needed.</p>
      <label>Sample call<select value={index} onChange={e=>{stop();setSelection({call:e.target.value==="1"?"visit":"quote"})}}>{calls.map(([label],i)=><option key={label} value={i}>{label}</option>)}</select></label>
      <div className="pg-actions"><button className="pg-primary" disabled={status==="Playing sample…"} onClick={play}>Play sample</button><button onClick={stop}>Stop</button></div>
      <p role="status">{status}</p><p className="pg-quote">{transcript}</p>
    </section>
    <section className="pg-out"><span className="pg-label">Sample task</span><h2>{task}</h2><p>The team verifies the details before any external action.</p>
      <Model key={transcript} mode="voice" text={transcript}/>
    </section>
  </div>;
}

function Workflow(){
  const [source,selectSource]=useState("Web form");
  const [keyword,setKeyword]=useState("quote");
  const [owner,selectOwner]=useState("Sales");
  const [message,setMessage]=useState("I’d like a quote for the launch.");
  const [approved,approve]=useState(false);
  const match=message.toLowerCase().includes(keyword.trim().toLowerCase());
  const ready=!!keyword.trim() && !!message.trim();
  const rule=[source,"Contains “"+keyword.trim()+"” → "+owner,"Otherwise → Intake desk"];
  return <div className="pg-grid" onChangeCapture={()=>approve(false)}>
    <section><h2>Build a routing rule</h2><p>Test a phrase match, then review the assignment before a simulated handoff.</p>
      <label>Incoming channel<select value={source} onChange={e=>selectSource(e.target.value)}>{["Web form","Support inbox","Call transcript"].map(x=><option key={x}>{x}</option>)}</select></label>
      <label>Message contains<input maxLength={64} value={keyword} onChange={e=>setKeyword(e.target.value)}/></label>
      <label>When matched, assign to<select value={owner} onChange={e=>selectOwner(e.target.value)}>{["Sales","Support","Operations","Billing"].map(x=><option key={x}>{x}</option>)}</select></label>
      <label>Test message<textarea maxLength={1000} rows={3} value={message} onChange={e=>setMessage(e.target.value)}/></label>
    </section>
    <section className="pg-out"><h2>Routing preview</h2>
      <div aria-live="polite">{ready?<ol>{[source,match?"Phrase found":"No match",match?owner:"Intake desk",approved?"Approved in simulation":"Waiting for approval"].map((value,i)=><li key={i}><span>0{i+1}</span>{value}</li>)}</ol>:<p>Add a phrase and message to preview the route.</p>}</div>
      <div className="pg-actions"><button disabled={!ready} onClick={()=>approve(!approved)}>{approved?"Undo approval":"Approve simulation"}</button>
        <button disabled={!ready} onClick={()=>download("Routing rule",rule.join("\n"))}>Save rule ↓</button></div>
      <p>No CRM records are created.</p>
    </section>
  </div>;
}

function Guide({href}:{href:string}){
  const [query,set]=useState("How do I estimate costs?");
  const links=resources.filter(r=>r.match.test(query));
  return <div className="pg-grid">
    <section><h2>Find your next step</h2>
      <p>The site guide matches keywords to Agentix resources. Ask about calls, support, pricing, industries or a consultation.</p>
      <label>Your question<textarea maxLength={5000} rows={3} value={query} onChange={e=>set(e.target.value)}/></label>
      <Model key={query} text={query} mode="guide"/>
    </section>
    <section className="pg-out" aria-live="polite"><h2>Suggested pages</h2>
      {links.map(item=><div key={item.href} className="pg-note"><Link href={item.href.startsWith("/contact") ? href : item.href}>{item.label} →</Link><p>{item.detail}</p></div>)}
      {!links.length && <p>No keyword match. <Link href="/services">Browse all services →</Link></p>}
    </section>
  </div>;
}

export function Playground(){
  return <Suspense fallback={<PlaygroundTools params={new URLSearchParams()}/>}><CurrentPlayground/></Suspense>;
}

function CurrentPlayground(){
  return <PlaygroundTools params={useSearchParams()}/>;
}

function PlaygroundTools({params}:{params:Pick<URLSearchParams,"getAll">}) {
  const {tool,visit,href}=readTool(params);
  return <>
    <div className="pg-tools" role="group" aria-label="Playground tools">{tools.map(({id,label})=>
      <button key={id} aria-pressed={tool.id===id} onClick={()=>setSelection({tool:id})}>{label}</button>)}</div>
    <div hidden={tool.id!=="sales"}><Sales/></div>
    <div hidden={tool.id!=="support"}><Support/></div>
    {tool.id==="voice" && <Voice visit={visit}/>}
    <div hidden={tool.id!=="workflow"}><Workflow/></div>
    <div hidden={tool.id!=="guide"}><Guide href={href}/></div>
    <footer><p>Have a workflow you want to explore?</p><Link prefetch={false} href={href}>Discuss your project →</Link></footer>
  </>;
}
