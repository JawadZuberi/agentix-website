"use client";

import { Suspense, useState } from "react";
import { useSearchParams } from "next/navigation";
import { readPlan, setSelection } from "@/lib/toolLinks";
import Link from "next/link";
import { criteria, plans, readiness } from "@/lib/planner";

const money = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });
const note = "Sample figures for planning only. Actual scope and fees require review. Hosting, subscriptions, usage, maintenance and taxes are excluded.";

export function Planner() {
  return <Suspense fallback={<PlannerForm params={new URLSearchParams()}/>}><CurrentPlanner/></Suspense>;
}

function CurrentPlanner(){
  return <PlannerForm params={useSearchParams()}/>;
}

function PlannerForm({params}:{params:Pick<URLSearchParams,"getAll">}) {
  const {plan,checks,connections,href}=readPlan(params);
  const [rate, setRate] = useState("75");
  const { points, stage, next, gaps } = readiness(checks);
  const integration = Number(connections) * 12;
  const hours = plan.hours + integration;
  const high = Math.ceil(hours * 1.25);
  const valid = /^\d{1,4}$/.test(rate) && Number(rate) > 0;
  const cost = valid ? money.format(hours * Number(rate)) + " – " + money.format(high * Number(rate)) : "Check your rate";
  const systems = connections === "0" ? "Sample files only" : connections === "1" ? "1 system" : connections + " systems";
  function download() {
    const report = [
      "AGENTIX SOLUTION   /   AI PILOT BRIEF", plan.title, "",
      "PROPOSED SCOPE", plan.scope, systems, "",
      "READINESS AUDIT", points + "/100 · " + stage, "Each confirmed item earns 20 points.",
      ...criteria.map(([item, step], i) => checks[i] === "1" ? "[x] " + item : "[ ] " + step),
      "", "DELIVERY PLAN", "1. " + next, "2. Build a test workflow and keep approvals with staff.",
      "3. " + plan.test, "Track · " + plan.measure, "",
      "ILLUSTRATIVE BUILD COST (USD)", cost,
      `${plan.hours} base hours + ${integration} connection hours (12 per system).`,
      `${hours}–${high} hours at ${money.format(Number(rate))} per hour. Upper limit includes a 25% buffer rounded up to whole hours.`,
      note
    ].join("\n");
    const url = URL.createObjectURL(new Blob([report], { type: "text/plain;charset=utf-8" }));
    const link = document.createElement("a");
    link.href = url;
    link.download = "agentix-" + plan.id + "-pilot.txt";
    document.body.append(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 30000);
  }
  return <div className="pp-grid">
    <div className="pp-form">
      <section>
        <h2><span>01</span> Choose your workflow</h2>
        <label>Project focus
          <select value={plan.id} onChange={e => {
            setSelection({plan:e.target.value,checks:"00000"});
          }}>{plans.map(item => <option key={item.id} value={item.id}>{item.title}</option>)}</select>
        </label>
        <p>{plan.scope}</p>
      </section>
      <section>
        <h2><span>02</span> Check your readiness</h2>
        <p>Tick what’s confirmed for this workflow. Each check earns 20 points. Changing the workflow resets this list.</p>
        {criteria.map(([item], i) => <label key={item} className="pp-check">
          <input type="checkbox" checked={checks[i] === "1"} onChange={e =>
            setSelection({checks:checks.slice(0, i) + (e.target.checked ? "1" : "0") + checks.slice(i+1)})} />
          {item}
        </label>)}
      </section>
      <section>
        <h2><span>03</span> Adjust the estimate</h2>
        <div className="pp-fields">
          <label>Systems to connect
            <select value={connections} onChange={e => setSelection({connections:e.target.value})}>
              <option value="0">Sample files only</option>
              {[1,2,3,4,5].map(n => <option value={n} key={n}>{n}</option>)}
            </select>
          </label>
          <label>Hourly rate (USD)
            <input type="text" inputMode="numeric" value={rate} onChange={e => setRate(e.target.value)}
              aria-invalid={!valid} aria-describedby={!valid ? "pp-error" : undefined} />
          </label>
        </div>
        {!valid && <p role="alert" id="pp-error">Enter a whole dollar amount from 1 to 9,999.</p>}
        <p>Our example allows {plan.hours} hours for this workflow and 12 hours per system. The upper estimate adds 25%, rounded up to whole hours.</p>
      </section>
    </div>
    <aside aria-label="Your pilot brief">
      <div className="pp-sheet">
        <div className="pp-result">
          <span className="pp-tag">Your pilot brief</span>
          <h2>{plan.title}</h2>
          <div className="pp-meter" aria-live="polite">
            <strong>{points}<small>/100</small></strong>
            <div>{stage}<div className="pp-scale">{criteria.map((_, i) => <i key={i} data-on={points > i*20}/>)}</div></div>
          </div>
          <p>{next}</p>
          <div className="pp-cost" aria-live="polite"><b>Illustrative build cost · USD</b>
            <strong>{cost}</strong>
            <span>{hours}–{high} hours · {systems}</span>
          </div>
        </div>
        <details><summary>View delivery plan</summary>
          {gaps.length > 0 && <ul>{gaps.map(([,step]) => <li key={step}>{step}</li>)}</ul>}
          <p>Build a test workflow and keep approvals with staff. {plan.test}</p>
          <p><b>Track</b> · {plan.measure}</p>
        </details>
        <p className="pp-small">{note}</p>
        <Link prefetch={false} href={href}>Discuss this pilot <span aria-hidden="true">→</span></Link>
        <button type="button" onClick={download} disabled={!valid}>Download audit and proposal (.txt)</button>
        <p className="pp-small">The consultation link includes your workflow, checklist and system count. Your hourly rate stays in this browser.</p>
      </div>
    </aside>
  </div>;
}
