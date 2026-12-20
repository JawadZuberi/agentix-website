"use client";

import { useState } from "react";
import "./sales.css";

const calls = [
  {
    title: "Publishing · Book launch",
    risk: "High",
    followUp: "Missing deadline",
    checks: [
      {
        question: "Will the launch make my book a bestseller?",
        answer: "Yes, we guarantee a bestseller ranking in week one.",
        label: "Unsupported guarantee",
        points: 16,
        why: "The launch package covers promotion. Retailer rankings depend on sales.",
        fix: "We’ll run the launch campaign and share the sales report. We can’t guarantee a ranking."
      },
      {
        question: "When can I see the campaign plan?",
        answer: "I’ll send it over soon.",
        label: "Vague follow-up",
        points: 6,
        why: "The author needs a specific delivery time to plan the launch.",
        fix: "I can email you the draft by Thursday at 3 pm Eastern. Does that work?"
      }
    ]
  },
  {
    title: "Software · Renewal",
    risk: "Moderate",
    followUp: "Scheduled",
    checks: [
      {
        question: "Can I add four seats at my current price?",
        answer: "Sure, the extra seats are free.",
        label: "Unverified price",
        points: 12,
        why: "The renewal quote lists only the current seats. A rep needs approval to waive fees.",
        fix: "I’ll check the cost of four more seats and include it in a revised quote."
      },
      {
        question: "When will we review the quote?",
        answer: "I’ll call you on Friday at 10 am Pacific.",
        label: "Clear next step",
        points: 0,
        why: "The rep names the owner, channel, day, time and time zone.",
        fix: "Keep the commitment and add the call to the account calendar."
      }
    ]
  },
  {
    title: "Printing · Rush order",
    risk: "Low",
    followUp: "Scheduled",
    checks: [
      {
        question: "Can you deliver 300 copies by Monday?",
        answer: "I’ll check press capacity and shipping before I confirm.",
        label: "Delivery check",
        points: 0,
        why: "The rep identifies both dependencies before promising a date.",
        fix: "Verify stock and the carrier cutoff with production."
      },
      {
        question: "Can you confirm before lunch?",
        answer: "Yes, I’ll email you by 11 am Central today with our options.",
        label: "Clear next step",
        points: 0,
        why: "The rep commits to a specific update time without promising the delivery.",
        fix: "Log the reminder and send the options by 11 am Central."
      }
    ]
  }
];

export default function Sales() {
  const [choice, setChoice] = useState(0);
  const [active, setActive] = useState(null);
  const call = calls[choice];
  const check = call.checks[active];
  const score = call.checks.reduce((total, item) => total - item.points, 100);
  const flags = call.checks.filter(item => item.points).length;
  return (
    <div className="sq-shell">
      <div className="sq-grid">
        <div className="sq-call">
          <label className="sq-label">
            Sample call
            <select value={choice} onChange={e => {
              setChoice(Number(e.target.value));
              setActive(null);
            }}>
              {calls.map(({ title }, i) => <option key={title} value={i}>{title}</option>)}
            </select>
          </label>
          {call.checks.map(({ question, answer, points }, i) => (
            <div className="sq-turn" key={question}>
              <div className="sq-question">“{question}”</div>
              <div className="sq-answer" data-state={active === i ? (points ? "flag" : "pass") : undefined}>
                <span>Rep · 0{i + 1}</span> {answer}
              </div>
            </div>
          ))}
          <button className="sq-run" onClick={() => setActive(check ? null : 0)}>
            {check ? "Reset analysis" : "Analyze call"} <span aria-hidden="true">{check ? "↺" : "→"}</span>
          </button>
        </div>
        <div className="sq-panel" aria-live="polite">
          <div className="sq-summary">
            <div className="sq-ring" style={{ "--sq-score": check ? score + "%" : "0%" }}>
              <div>{check ? score : "—"}<span> / 100</span></div>
            </div>
            <div>
              <div className="sq-title">{check ? "Call quality" : "Ready for review"}</div>
              <div className="sq-muted">{check ? `${flags} flagged · ${call.risk} refund risk` : "Two replies to check"}</div>
            </div>
          </div>
          {check ? (
            <>
              <div className="sq-muted">Follow-up · {call.followUp}</div>
              <div className="sq-options" role="group" aria-label="Inspect a reply">
                {call.checks.map(({ label, points }, i) => (
                  <button key={label} aria-pressed={active === i} onClick={() => setActive(i)}>
                    <span>0{i+1}　{label}</span><b>{points ? "−" + points : "Pass"}</b>
                  </button>
                ))}
              </div>
              <div className="sq-muted">{check.why}</div>
              <div className="sq-fix"><strong>{check.points ? "Suggested reply" : "Next action"}</strong>{check.fix}</div>
            </>
          ) : (
            <div className="sq-guide">
              <strong>What did the rep promise?</strong>
              <div className="sq-muted">Compare the offer with what the team can actually deliver.</div>
              <strong>Who follows up, and when?</strong>
              <div className="sq-muted">Check for a named owner and a clear deadline.</div>
              <div className="sq-rule">Each call starts at 100. Inspect each deduction and try a safer reply.</div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
