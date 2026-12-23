"use client";
import {useState} from "react";
import { industries } from "@/lib/catalog";
import { services } from "@/lib/content";
import "./showcase.css";

export default function Showcase() {
  const [industry, change] = useState(0);
  const item = industries[industry];
  const service = services.find(s => s.slug === item.service);
  const query = new URLSearchParams({industry:item.slug, product:item.product});

  function prepareBrief(e) {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    window.dispatchEvent(new CustomEvent("agentix:brief", {
      detail: {service:item.service, message: `I’d like to explore the ${item.title} workflow with your team. We’d like to measure ${item.metric[0].toLowerCase() + item.metric.slice(1)}\n\nHow we handle this today — `}
    }));
  }

  return (
    <section id="industries" className="ag-show">
      <div>
        <small>01　/　Industries</small>
        <h3>How would it work<br/><em>for your team?</em></h3>
        <label>Choose your industry
          <select value={industry} onChange={e => change(Number(e.target.value))}>
            {industries.map(({title}, i) => <option value={i} key={title}>{title}</option>)}
          </select>
        </label>
        <a className="ag-browse" href="/industries">All industry guides →</a>
      </div>
      <div className="ag-detail" aria-live="polite">
        <small>Example · {item.title}</small>
        <h4>{item.example}</h4>
        <ol className="ag-steps" key={item.slug}>
          {item.steps.map((step,i)=><li key={step}>
            <span aria-hidden="true">0{i+1}</span>
            <div><strong>{["Intake","Review","Handoff"][i]}</strong><p>{step}</p></div>
          </li>)}
        </ol>
        <div className="ag-workflow-links">
          <a className="ax-primary" href={"/industries/"+item.slug}>Try this scenario →</a>
          <a href="#contact" onClick={prepareBrief}>Discuss this workflow →</a>
          {service && <a href={`/services/${item.service}?${query}#implementation`}>Explore {service.title} →</a>}
        </div>
      </div>
    </section>
  );
}
