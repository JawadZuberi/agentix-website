"use client";

import { useState, useRef, useEffect } from "react";
import "./studio.css";

const demos = [
  ["Sales QA", "sales call quality reviews", () => import("./Sales")],
  ["Support", "support and escalation", () => import("./Chat")],
  ["Voice", "voice agents and call summaries", () => import("./Voice")],
  ["Workflow", "lead qualification and follow-up", () => import("./Workflow")],
  ["Dashboard", "business reporting", () => import("./Dashboard")],
];

export default function Studio() {
  const root = useRef(null);
  const [index, select] = useState(0);
  const [ready, setReady] = useState(false);
  const [attempt, retry] = useState(0);
  const [panel, setPanel] = useState(null);

  useEffect(() => {
    if (ready) return;
    if (!window.IntersectionObserver) {
      setReady(true);
      return;
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) setReady(true);
    }, {rootMargin: "240px"});
    observer.observe(root.current);
    return () => observer.disconnect();
  }, [ready]);

  useEffect(() => {
    if (!ready) return;
    let current = true;
    demos[index][2]().then(module => {
      if (current) setPanel({index, Demo: module.default});
    }).catch(() => {
      if (current) setPanel({index, error: true});
    });
    return () => { current = false; };
  }, [ready, index, attempt]);

  function discuss(e) {
    if (e.metaKey || e.ctrlKey || e.altKey || e.shiftKey) return;
    window.dispatchEvent(new CustomEvent("agentix:brief", {
      detail: {service:["ai-agent-development","ecommerce-development","crm-dashboard-development","ai-automation","crm-dashboard-development"][index], message: `I tried the ${demos[index][0]} demo and would like to discuss ${demos[index][1]} for our team.`}
    }));
  }

  const Demo = panel?.index === index && panel.Demo;
  return (
    <section id="agents" className="studio" ref={root} aria-labelledby="studio-title">
      <div className="studio-head">
        <h2 id="studio-title">Try the <span>AI demos.</span></h2>
        <p>Interactive simulations with sample data.<br/>No accounts connected or messages sent.</p>
      </div>
      <div className="studio-tabs" role="group" aria-label="Choose a product demo">
        {demos.map(([label], i) => (
          <button key={label} type="button" aria-pressed={index === i}
            aria-controls="studio-preview" onClick={() => { select(i); setReady(true); }}>
            {label}
          </button>
        ))}
      </div>
      <div id="studio-preview" className="studio-panel" role="region" aria-label={demos[index][0]+" demo"}>
        {Demo ? <Demo /> : panel?.index === index && panel.error ?
          <div role="alert">This demo couldn’t load. <button onClick={() => { setPanel(null); retry(n => n+1); }}>Retry</button></div>
          : <div role="status">Loading {demos[index][0]}…</div>}
      </div>
      <div className="studio-foot">
        <a href="#contact" onClick={discuss}>Discuss {demos[index][1]} →</a>
        <a href="/products">Explore AI products →</a>
        <a href="#roles" onClick={() => { const more = document.querySelector(".ax-more"); if (more) more.open = true; }}>Explore all six agent roles ↓</a>
      </div>
    </section>
  );
}
