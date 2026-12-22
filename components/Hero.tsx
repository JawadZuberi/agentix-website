import { FollowUp } from "./FollowUp";
import { ScrollStory } from "./ScrollStory";
import "./home-intro.css";
import "./agentix/intro.css";

export function Hero() {
  return (
    <div className="ag-scene">
      <section className="ag-intro" aria-labelledby="home-title">
        <div className="ag-intro-copy">
          <span className="ag-kicker">Agentix Solution · AI development</span>
          <h1 id="home-title">
            AI agents and <em>custom software.</em>
          </h1>
          <p>We connect your website, apps and CRM so a call can become a follow-up, a lead gets an owner and your team approves each next step.</p>
          <div className="ag-choices">
            <a href="/planner">Plan a project <span aria-hidden="true">→</span></a>
            <a href="#agents">Try a demo <span aria-hidden="true">↓</span></a>
          </div>
        </div>
        <div className="ag-sample">
          <svg viewBox="0 0 520 480" className="ag-lines" aria-hidden="true" fill="none">
            <defs>
              <linearGradient id="ag-connect" x1="0" y1="0" x2="1" y2="1">
                <stop stopColor="#2950e7"/><stop offset=".5" stopColor="#8a48e0"/><stop offset="1" stopColor="#fc7031"/>
              </linearGradient>
            </defs>
            <g stroke="url(#ag-connect)" strokeWidth="1.4">
              <path d="M0 120 H46 Q76 120 76 90 V62 Q76 29 114 29 H218 Q239 29 239 5 M312 477 V451 H424 Q479 451 479 394 V348 H520"/>
              <path d="M44 70 H109 V10 M380 470 V430 H511" strokeDasharray="3 5"/>
            </g>
            <circle cx="76" cy="70" r="5" fill="#4254c7"/>
            <circle cx="479" cy="430" r="5" fill="#ef6e35"/>
          </svg>
          <FollowUp />
        </div>
        <ul className="ag-benefits" aria-label="What your team gets">
          <li>A named owner for each task</li>
          <li>Human review before sending</li>
          <li>Source code and documentation</li>
        </ul>
      </section>
      <ScrollStory />
    </div>
  );
}
