"use client";

import { useState } from "react";
import "./dashboard.css";

const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun"];
const metrics = [
  ["Revenue", [28400, 31500, 30100, 36200, 38800, 43500], "$", "Sales revenue recorded in the selected month."],
  ["Sales win rate", [21, 24, 29, 26, 32, 36], "%", "Share of closed sales opportunities that became paying customers."],
  ["Team output", [42, 47, 44, 53, 52, 58], " tasks", "Average number of tasks completed per team member."],
  ["Positive feedback", [73, 81, 84, 82, 89, 92], "%", "Share of customer messages classified as positive."],
  ["Dispute risk", [17, 12, 15, 9, 11, 6], " cases", "Accounts flagged for potential refunds or chargebacks. A reviewer decides which need follow-up."],
  ["Time saved", [68, 92, 106, 145, 138, 174], " hrs", "Estimated hours saved by automating routine work compared with manual processing."],
];

function format(value, unit) {
  return unit === "$" ? "$" + value.toLocaleString("en-US") : value + unit;
}

export default function Dashboard() {
  const [selected, choose] = useState(0);
  const [month, inspect] = useState(5);
  const [label, data, unit, definition] = metrics[selected];
  const delta = data[month] - data[month - 1];
  const ceiling = unit === "%" ? 100 : Math.max(...data);

  return (
    <div className="bd-root">
      <div className="bd-heading">
        <strong>Business overview</strong>
        <label>Month
          <select value={month} onChange={e => inspect(Number(e.target.value))}>
            {months.map((name,i) => <option key={name} value={i}>{name}</option>)}
          </select>
        </label>
      </div>
      <div className="bd-layout">
        <div className="bd-metrics" role="group" aria-label="Select a metric">
          {metrics.map(([name, values, suffix], i) => {
            const low = Math.min(...values);
            const range = Math.max(...values) - low || 1;
            return (
              <button type="button" className="bd-metric" key={name} aria-pressed={selected === i} onClick={() => choose(i)}>
                <span>{name}</span>
                <b>{format(values[month], suffix)}</b>
                <svg aria-hidden="true" viewBox="0 0 104 24" preserveAspectRatio="none">
                  <polyline points={values.map((v,j) => [2 + 20*j, 21 - (v-low)*18/range].join(",")).join(" ")}
                    stroke="currentColor" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" vectorEffect="non-scaling-stroke" fill="none" />
                  <circle cx={2+20*month} cy={21-(values[month]-low)*18/range} r="2" fill="currentColor"/>
                </svg>
              </button>
            );
          })}
        </div>
        <div className="bd-plot">
          <div aria-live="polite" aria-atomic="true">
            <strong>{label} · {months[month]}</strong>
            <div className="bd-value">{format(data[month], unit)}</div>
            <div className="bd-change">
              {month === 0 ? "First month in this sample" :
                (delta > 0 ? "+" : "−") + format(Math.abs(delta), unit === "%" ? " percentage points" : unit) + " vs " + months[month-1]}
            </div>
          </div>
          <div className="bd-bars" role="group" aria-label={label + " by month. Select a bar to update the dashboard."}>
            {data.map((v,i) => (
              <button type="button" className="bd-bar" key={i} aria-pressed={month === i}
                aria-label={months[i]+" "+format(v, unit)} title={format(v,unit)} onClick={() => inspect(i)}>
                <svg viewBox="0 0 36 100" preserveAspectRatio="none" aria-hidden="true">
                  <rect width="36" y={100-v*100/ceiling} height={v*100/ceiling} rx="4" fill="currentColor"/>
                </svg>
                {months[i]}
              </button>
            ))}
          </div>
          <div className="bd-note">{definition}</div>
        </div>
      </div>
    </div>
  );
}
