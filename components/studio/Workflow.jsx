"use client";

import { useEffect, useState } from "react";
import "./workflow.css";

const stages = [
  ["New lead", "M3 5h18v14H3z M3 6l9 7 9-7"],
  ["Qualify", "M3 5h18l-7 8v5l-4 2v-7z"],
  ["CRM entry", "M4 6a8 3 0 1 0 16 0a8 3 0 1 0-16 0v12a8 3 0 0 0 16 0V6 M4 12a8 3 0 0 0 16 0"],
  ["Follow-up", "M3 3l18 9-18 9 4-9z M7 12h14"],
  ["Manager", "M5 10a7 7 0 0 1 14 0v4l2 3H3l2-3z M10 20q2 2 4 0"],
];

const leads = [
  {
    label: "Demo request",
    message: "We need call reviews for 25 sales reps this month. Could we see a demo?",
    results: ["Web form", "High intent", "Sales team", "Demo invite", "Priority alert"],
    notes: [
      "A visitor requested a demo through the website.",
      "A team size, a deadline and a demo request indicate buying intent.",
      "Create a sales opportunity for 25 seats and assign it to the sales team.",
      "Draft a reply offering two demo times and ask which CRM the team uses.",
      "Flag the opportunity for the sales manager to review today."
    ]
  },
  {
    label: "Early enquiry",
    message: "We’re exploring options for next year. Do you have an overview I can share?",
    results: ["Web form", "Research", "Nurture list", "Overview draft", "Weekly digest"],
    notes: [
      "A visitor requested product information through the website.",
      "The buyer is researching next year’s options with no immediate deadline.",
      "Record the enquiry in the CRM and tag it for longer-term follow-up.",
      "Draft a reply with a product overview and ask when to check back.",
      "Include this lead in the manager’s weekly summary. No urgent alert is needed."
    ]
  }
];

export default function Workflow() {
  const [lead, choose] = useState(0);
  const [step, advance] = useState(-1);
  const [running, play] = useState(false);
  const current = leads[lead];
  const last = stages.length - 1;
  useEffect(() => {
    if (!running) return;
    const timer = setTimeout(() => {
      advance(step + 1);
      if (step + 1 === last) play(false);
    }, 1200);
    return () => clearTimeout(timer);
  }, [running, step, last]);

  function toggle() {
    if (running) return play(false);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      advance(last);
      return;
    }
    if (step < 0 || step === last) advance(0);
    play(true);
  }

  return (
    <div className="wf-demo">
      <div className="wf-head">
        <label>Incoming lead
          <select value={lead} onChange={e => {
            play(false);
            advance(-1);
            choose(Number(e.target.value));
          }}>
            {leads.map(({label}, i) => <option key={label} value={i}>{label}</option>)}
          </select>
        </label>
        <button type="button" onClick={toggle}>
          {running ? "Pause" : step === last ? "Replay workflow" : step < 0 ? "Run workflow" : "Resume"}
        </button>
      </div>
      <blockquote>“{current.message}”</blockquote>
      <ol aria-label="Lead workflow">
        {stages.map(([name, path], i) => (
          <li key={name} data-reached={i <= step} aria-current={step === i ? "step" : undefined}>
            <button type="button" onClick={() => { play(false); advance(i); }}>
              <span className="wf-node">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true"><path d={path}/></svg>
              </span>
              <span>{name}<span className="wf-result">{i <= step ? current.results[i] : "Pending"}</span></span>
            </button>
          </li>
        ))}
      </ol>
      <div className="wf-detail" role="status" aria-atomic="true">
        <b>{step < 0 ? "Ready to run" : (step + 1) + " / 5 · " + stages[step][0]}</b>
        {step < 0 ? "Run the workflow or select a step to inspect it. No messages will be sent." : current.notes[step]}
      </div>
    </div>
  );
}
