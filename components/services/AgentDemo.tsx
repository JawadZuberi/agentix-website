"use client";

import { useState } from "react";
import type { ServiceAgent } from "@/lib/serviceAgents";

type Phase = "ready" | "review" | "approved" | "held";

export function AgentDemo({ examples, owner }: Pick<ServiceAgent, "examples" | "owner">) {
  const [choice, setChoice] = useState(0);
  const [phase, setPhase] = useState<Phase>("ready");
  const example = examples[choice];
  const finished = phase === "approved" || phase === "held";

  return (
    <div className="sd-demo">
      <div className="sd-source">
        <div className="sd-label">01 / Choose a sample</div>
        <div className="sd-choices" role="group" aria-label="Sample scenario">
          {examples.map(({label}, index) => (
            <button type="button" key={label} aria-pressed={choice === index}
              onClick={() => { if (choice !== index) { setChoice(index); setPhase("ready"); } }}>
              {label}
            </button>
          ))}
        </div>
        <p className="sd-input">{example.input}</p>
        <div className="sd-actions">
          {phase === "ready" ?
            <button className="sd-primary" type="button" onClick={() => setPhase("review")}>Run simulation →</button> :
            <button type="button" onClick={() => setPhase("ready")}>Reset sample</button>}
        </div>
      </div>
      <div className="sd-result">
        <div className="sd-label">02 / {finished ? "Decision" : "Agent review"}</div>
        <div role="status" aria-atomic="true">
          {phase === "ready" ? <>
            <h3>What should happen next?</h3>
            <p>Run the sample to see the evidence and proposed action. You’ll make the decision as the {owner.toLowerCase()}.</p>
          </> : finished ? <>
            <h3>{phase === "approved" ? "Proposal approved" : "Held for review"}</h3>
            <p>{phase === "approved" ? example.outcome : `The request stays with the ${owner.toLowerCase()}. The proposed action is paused pending a manual check.`}</p>
          </> : <>
            <h3>What the agent found</h3>
            <p>{example.finding}</p>
            <h3>Suggested action</h3>
            <p>{example.proposal}</p>
          </>}
        </div>
        {phase === "review" && <div className="sd-actions">
          <button type="button" className="sd-primary" onClick={() => setPhase("approved")}>Approve proposal</button>
          <button type="button" onClick={() => setPhase("held")}>Hold for review</button>
        </div>}
        {finished && <div className="sd-actions">
          <button type="button" onClick={() => setPhase("review")}>Review again</button>
          <button type="button" onClick={() => { setChoice(1-choice); setPhase("ready"); }}>Try other sample →</button>
        </div>}
      </div>
    </div>
  );
}
