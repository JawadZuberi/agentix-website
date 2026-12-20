"use client";
import { useState } from "react";
import "./conversation.css";

const replies = {
  track: ["Where’s my order?", "The carrier expects order AX-482 on Thursday. It left the warehouse this morning. Would you like delivery updates?", "Tracking request", "Offer tracking alerts"],
  alerts: ["Yes, by email", "I’ve marked your preference for email updates. In this demo, no email is sent.", "Email requested", "Save preference"],
  issue: ["My proof arrived damaged", "I’m sorry your proof arrived damaged. Please keep the packaging. I can ask a print specialist to review a replacement.", "Damaged proof", "Request human review"],
  handoff: ["Talk to a specialist", "I’ve prepared your case for a specialist with the order details and our conversation. They’ll review the next steps.", "Awaiting review", "Print support queue"],
  done: ["That’s all, thanks", "You’re welcome. I’ll close this conversation.", "Resolved", "Close ticket"]
};

export default function Chat() {
  const [thread, setThread] = useState([]);
  const current = thread[thread.length - 1];
  const options = {track:["alerts","handoff"], alerts:["done","handoff"], issue:["handoff"], handoff:[], done:[]}[current] || ["track","issue","handoff"];
  const result = replies[current];
  return <div className="cv-grid">
    <div className="cv-dialog">
      <div className="cv-head"><strong>Customer support</strong><button type="button" onClick={()=>setThread([])}>Restart ↺</button></div>
      <div role="log" aria-label="Sample conversation">
        <div className="cv-line"><b>Agentix</b>What can I help you with today?</div>
        {thread.map(key=><div key={key}>
          <div className="cv-line cv-user"><b>You</b>{replies[key][0]}</div>
          <div className="cv-line"><b>Agentix</b>{replies[key][1]}</div>
        </div>)}
      </div>
      <div className="cv-controls" aria-label="Choose your reply" role="group">
        {options.map(key=><button type="button" key={key} onClick={()=>setThread([...thread,key])}>{replies[key][0]}</button>)}
        {!options.length && <button type="button" className="cv-primary" onClick={()=>setThread([])}>Try another request</button>}
      </div>
    </div>
    <div className="cv-panel" aria-live="polite">
      <span className="cv-tag">Support desk</span>
      <h3>Case summary</h3>
      <dl>
        <dt>Sample order</dt><dd>AX-482 · Book proof</dd>
        <dt>Status</dt><dd>{result?.[2] || "Waiting for a request"}</dd>
        <dt>Next action</dt><dd>{result?.[3] || "Identify the issue"}</dd>
      </dl>
      {current === "handoff" && <div className="cv-note">Handoff prepared · {thread.includes("issue") ? "Check damage and confirm reprint eligibility." : "Review the customer’s order and conversation."}</div>}
    </div>
  </div>;
}
