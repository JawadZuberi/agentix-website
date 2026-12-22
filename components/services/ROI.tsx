"use client";

import { useId, useState } from "react";
import "./roi.css";

type Inputs = { unit: string; volume: number; minutes: number };

const usd = new Intl.NumberFormat("en-US", {
  style: "currency", currency: "USD", maximumFractionDigits: 2,
});
const count = new Intl.NumberFormat("en-US", { maximumFractionDigits: 1 });

export function ROI(props: Inputs) {
  return <Calculator key={props.unit} {...props} />;
}

function Calculator({ unit, volume, minutes }: Inputs) {
  const id = useId();
  const defaults = [String(volume), String(minutes), "25", "2500", "200"];
  const labels = [
    unit + " per month",
    "Minutes saved per item",
    "Hourly labor cost ($)",
    "One-time setup ($)",
    "Monthly running cost ($)",
  ];
  const [values, setValues] = useState(defaults);
  const numbers = values.map(Number);
  const errors = numbers.map((n, i) => {
    if (!values[i].trim() || !Number.isFinite(n) || n < 0) return "Enter zero or a positive number.";
    if (i === 0 && !Number.isInteger(n)) return "Enter a whole number.";
    return "";
  });
  const [items, saved, rate, setup, recurring] = numbers;
  const hours = items * saved / 60;
  const gross = hours * rate * 12;
  const cost = setup + recurring * 12;
  const net = gross - cost;
  const roi = cost > 0 ? net / cost * 100 : null;
  const monthlyValue = gross / 12 - recurring;
  const payback = monthlyValue > 0 ? setup / monthlyValue : null;
  const annualPerItem = saved * rate * 12 / 60;
  const threshold = cost === 0 ? 0 : annualPerItem > 0 ? Math.ceil(cost / annualPerItem) : null;
  const valid = !errors.some(Boolean) && [hours, gross, cost, net, roi ?? 0].every(Number.isFinite);

  return (
    <section id="roi" className="roi-wrap" aria-labelledby={id}>
      <h2 id={id}>Estimate your first-year ROI</h2>
      <p>Replace these sample assumptions with your own figures in USD. The example costs are illustrative.</p>
      <div className="roi-grid">
        <div className="roi-fields">
          {labels.map((label, i) => (
            <label key={label}>
              {label}
              <input type="number" min="0" step={i === 0 ? 1 : "any"}
                inputMode={i === 0 ? "numeric" : "decimal"}
                value={values[i]} aria-invalid={!!errors[i]}
                aria-describedby={errors[i] ? id + i : undefined}
                onChange={event => {
                  const input = event.target.value;
                  setValues(old => old.map((value, j) => j === i ? input : value));
                }} />
              {errors[i] && <span id={id + i}>{errors[i]}</span>}
            </label>
          ))}
          <button type="button" onClick={() => setValues(defaults)}>Reset example</button>
        </div>
        <div className="roi-result" aria-live="polite" aria-atomic="true">
          {valid ? <>
            <span>Estimated first-year net value</span>
            <strong className={net < 0 ? "roi-loss" : undefined}>{usd.format(net)}</strong>
            <dl>
              <div><dt>Hours freed per month</dt><dd>{count.format(hours)}</dd></div>
              <div><dt>Annual capacity value</dt><dd>{usd.format(gross)}</dd></div>
              <div><dt>First-year cost</dt><dd>{usd.format(cost)}</dd></div>
              <div><dt>First-year ROI</dt><dd>{roi === null ? "Undefined" : count.format(roi) + "%"}</dd></div>
              <div><dt>Setup payback</dt><dd>{setup === 0 ? "No setup cost" : payback === null ? "No payback" : payback < 1 ? "Under 1 month" : count.format(payback) + " months"}</dd></div>
              <div><dt>First-year break-even</dt><dd>{threshold === null ? "Not reachable" : threshold.toLocaleString("en-US") + " / month"}</dd></div>
            </dl>
            {threshold !== null && items < threshold && <p>At these costs, you’d need {threshold.toLocaleString("en-US")} {unit.toLowerCase()} per month to cover the first year.</p>}
            {roi === null && <p>ROI requires a cost above zero.</p>}
            {net < 0 && <p>At these settings, first-year costs exceed the value of time freed.</p>}
          </> : <p>Check the amounts to see your estimate.</p>}
        </div>
      </div>
      <details>
        <summary>How the estimate works</summary>
        <p>Monthly volume × minutes saved ÷ 60 gives hours freed per month. We multiply by hourly labor cost and 12, then subtract setup and 12 months of running costs. ROI is that net value divided by total first-year cost, expressed as a percentage.</p>
        <p>Payback is setup cost divided by the monthly value of time saved after running costs. Break-even is the minimum monthly volume that covers all first-year costs at the chosen rate. Both assume steady usage from month one.</p>
        <p>Time freed creates capacity. Cash savings depend on how your team uses that time. Allow for human review and rollout delays when estimating minutes saved.</p>
      </details>
    </section>
  );
}
