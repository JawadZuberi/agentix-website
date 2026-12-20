"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import "./orbit.css";

const apps = [
  ["Gmail", "#ff9985", "M3 5h18v14H3z M3 6l9 7 9-7"],
  ["Slack", "#93dbc5", "M10 3L7 21M17 3l-3 18M3 10l18-3M3 17l18-3"],
  ["Jira", "#78aaff", "M12 2l10 10-10 10L2 12z M12 8l4 4-4 4-4-4z"],
  ["HubSpot", "#ff995f", "M13 12a4 4 0 1 0 8 0 4 4 0 1 0-8 0M17 8V3M14 10L4 4M14 15l-6 6"],
  ["Calendar", "#b6a6ff", "M3 5h18v16H3z M3 10h18M8 3v4m8-4v4M8 15h3m2 0h3"],
  ["Sheets", "#80df9b", "M4 3h16v18H4zM4 9h16M4 15h16M10 9v12"]
];

// Each route is an illustration. No external requests or credentials are needed.
const examples = [
  [3, "Turn a reply into a follow-up", "A prospect asks for a new quote. The agent drafts a follow-up task for the account owner to review in HubSpot."],
  [2, "Give a bug report an owner", "A teammate flags a checkout issue. The agent extracts the steps to reproduce it and drafts a Jira ticket for triage."],
  [1, "Share a release update", "An engineer closes a ticket. The agent prepares a plain-language summary for the support channel in Slack."],
  [4, "Plan the next conversation", "A deal reaches the proposal stage. The agent suggests a meeting slot for the owner to confirm in Calendar."],
  [0, "Prepare a meeting recap", "A meeting ends. The agent uses approved notes to draft a Gmail recap with decisions and next steps."],
  [3, "Check new leads before import", "A new spreadsheet row arrives. The agent checks for missing fields and flags possible duplicates before a HubSpot import."]
];

export default function IntegrationOrbit({ paused, toggle }) {
  const [source, setSource] = useState(0);
  const [target, title, detail] = examples[source];
  const stage = useRef(null);
  const angle = useRef(0);

  useEffect(() => {
    const root = stage.current;
    const tiles = [...root.querySelectorAll("button")];
    const wires = [...root.querySelectorAll("line")];
    const pulse = root.querySelector("circle");
    let points = [];
    let progress = 0;
    let visible = false;
    let hover = false;
    let focused = false;

    function draw(updatePositions=true) {
      // Project a tilted circular orbit, keeping icon faces readable.
      if(updatePositions) points = tiles.map((tile, i) => {
        const a = angle.current + i * Math.PI / 3;
        const depth = Math.sin(a) * .54;
        const scale = 1 / (1 - depth * .24);
        const x = 300 + 218 * Math.cos(a) * scale;
        const y = 300 + 182 * Math.sin(a) * scale;
        tile.style.left = x / 6 + "%";
        tile.style.top = y / 6 + "%";
        tile.style.transform = "translate(-50%,-50%) scale(" + scale + ")";
        wires[i].setAttribute("x2", x);
        wires[i].setAttribute("y2", y);
        return [x, y];
      });
      const [x, y] = points[progress < .5 ? source : target];
      const factor = Math.abs(1 - 2 * progress);
      pulse.setAttribute("cx", 300 + (x - 300) * factor);
      pulse.setAttribute("cy", 300 + (y - 300) * factor);
    }
    function tick(_, delta) {
      if (!visible || document.hidden) return;
      const dt = Math.min(delta, 48);
      if (!hover && !focused) angle.current += dt * .00009;
      progress = (progress + dt / 2600) % 1;
      draw(!hover && !focused);
    }
    function sync(){
      if(visible && !document.hidden && !events.signal.aborted) gsap.ticker.add(tick);
      else gsap.ticker.remove(tick);
    }
    draw();
    if (paused) return;
    const observer = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      hover = root.matches(":hover");
      focused = root.matches(":focus-within");
      sync();
    });
    observer.observe(root);
    const events = new AbortController();
    const opts = {signal:events.signal};
    root.addEventListener("pointerenter", () => { hover = true; }, opts);
    root.addEventListener("pointerleave", () => { hover = false; }, opts);
    root.addEventListener("focusin", () => { focused = true; }, opts);
    root.addEventListener("focusout", () => { focused = false; }, opts);
    document.addEventListener("visibilitychange", sync, opts);
    return () => {
      events.abort();
      observer.disconnect();
      gsap.ticker.remove(tick);
    };
  }, [source, target, paused]);

  return (
    <section id="integrations" className="ax-integrations">
      <div>
        <small>03　/　Integration examples</small>
        <h3>Where does the work go next?</h3>
        <p>Choose a starting app to trace a sample workflow. No accounts are connected.</p>
        <div className="ax-transfer" aria-live="polite" aria-atomic="true">
          <small>{apps[source][0]} → Agentix → {apps[target][0]}</small>
          <h4>{title}</h4>
          <p>{detail}</p>
        </div>
        <div className="ax-controls">
          <button onClick={() => setSource((source + 1) % apps.length)}>Next example →</button>
          <button onClick={toggle}>{paused ? "Play motion" : "Pause motion"}</button>
        </div>
      </div>
      <div ref={stage} className="ax-orbit" role="group" aria-label="Starting app">
        <svg aria-hidden="true" viewBox="0 0 600 600">
          <ellipse cx="300" cy="324" rx="220" ry="185" fill="none" stroke="#9185cd55"/>
          <ellipse cx="300" cy="324" rx="244" ry="210" fill="none" stroke="#9185cd66" strokeDasharray="2 10"/>
          {apps.map(([name, color], i) => (
            <line key={name} x1="300" y1="300" x2="300" y2="300"
              stroke={i===source || i===target ? color : "#a3a0ee2b"}
              strokeWidth={i===source || i===target ? 2 : 1}/>
          ))}
          <circle r={paused ? 0 : 5} fill="white"/>
        </svg>
        <div className="ax-hub" aria-hidden="true">Agentix</div>
        {apps.map(([name, color, path], i) => (
          <button key={name} aria-pressed={i===source} data-target={i===target}
            style={{"--ink":color}} onClick={() => setSource(i)}>
            <svg aria-hidden="true" viewBox="0 0 24 24" stroke={color} fill="none" strokeWidth="1.9" strokeLinejoin="round" strokeLinecap="round"><path d={path}/></svg>
            {name}
          </button>
        ))}
      </div>
    </section>
  );
}
