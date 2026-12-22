"use client";

import Link from "next/link";
import VisualA from "./VisualA";
import VisualB from "./VisualB";
import { useRef, useState } from "react";
import type { ServiceAgent } from "@/lib/serviceAgents";

type Phase = "ready" | "review" | "approved" | "held";

export function AgentDemo({ slug, enquiry, examples, owner }: Pick<ServiceAgent, "examples" | "owner"> & {slug: string;enquiry:string}) {
  const [note, setNote] = useState("");
  const [deadline, setDeadline] = useState("Next business day");
  const [choice, setChoice] = useState(0);
  const [phase, setPhase] = useState<Phase>("ready");
  const panel = useRef<HTMLDivElement>(null);
  const run = useRef<HTMLButtonElement>(null);
  const Visual = ["ai-automation","ai-agent-development","website-development","software-development","mobile-app-development"].includes(slug) ? VisualA : VisualB;
  function change(next: Phase) {
    setPhase(next);
    requestAnimationFrame(() => {
      const target = next === "ready" ? run.current : panel.current;
      target?.focus({preventScroll:true});
      target?.scrollIntoView({block:"nearest"});
    });
  }
  const example = examples[choice];
  const finished = phase === "approved" || phase === "held";

  return (
    <div className="sd-demo">
      <div className="sd-source">
        <div className="sd-label">01 / Choose a sample</div>
        <div className="sd-choices" role="group" aria-label="Sample scenario">
          {examples.map(({label}, index) => (
            <button type="button" key={label} aria-pressed={choice === index}
              onClick={() => { if (choice !== index) { setChoice(index); setNote(""); setPhase("ready"); } }}>
              {label}
            </button>
          ))}
        </div>
        <Visual key={choice} slug={slug} choice={choice} phase={phase} />
        <p className="sd-input">{example.input}</p>
        <label className="sd-deadline">Review deadline
          <select value={deadline} disabled={phase!=="ready"} onChange={e=>setDeadline(e.target.value)}>
            <option>Within one hour</option><option>End of day</option><option>Next business day</option>
          </select>
        </label>
        <div className="sd-actions">
          {phase === "ready" ?
            <button ref={run} className="sd-primary" type="button" onClick={() => change("review")}>Run simulation →</button> :
            <button type="button" onClick={() => { setNote(""); setDeadline("Next business day"); change("ready"); }}>Reset sample</button>}
        </div>
      </div>
      <div className="sd-result">
        <div className="sd-label">02 / {finished ? "Decision" : "Agent review"}</div>
        <div ref={panel} tabIndex={-1} className="sd-feedback" role="group" aria-label="Simulation result">
          {phase !== "ready" && <div className="sd-record"><strong>{owner}</strong><span>{deadline}</span></div>}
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
        {phase === "review" && <label className="sd-note-field">Reviewer note (optional)
          <input maxLength={160} value={note} onChange={event=>setNote(event.target.value)}
            placeholder="Add a sample instruction" />
        </label>}
        {finished && note.trim() && <div className="sd-record"><strong>Reviewer note</strong><span>{note}</span></div>}
        {phase === "review" && <div className="sd-actions">
          <button type="button" className="sd-primary" onClick={() => change("approved")}>Approve proposal</button>
          <button type="button" onClick={() => change("held")}>Hold for review</button>
        </div>}
        {finished && <div className="sd-actions">
          <button type="button" onClick={() => change("review")}>Review again</button>
          <button type="button" onClick={() => { setChoice(1-choice); setNote(""); change("ready"); }}>Try other sample →</button>
        </div>}
        <Link href={`${enquiry}&sample=${choice}#enquiry`} prefetch={false}>Discuss this scenario →</Link>
      </div>
    </div>
  );
}
