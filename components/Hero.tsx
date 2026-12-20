import { FollowUp } from "./FollowUp";
import { ScrollStory } from "./ScrollStory";
import "./home-intro.css";

export function Hero() {
  return (
    <div className="ag-scene">
      <section className="ag-intro" aria-labelledby="home-title">
        <div className="ag-intro-copy">
          <span className="ag-kicker">AI agents &amp; automation</span>
          <h1 id="home-title">
            AI agents and <em>custom software.</em>
          </h1>
          <p>We build websites, apps and automations that connect your tools. See how a sales call becomes a CRM task your team can review.</p>
          <div className="ag-choices">
            <a href="#contact">Free consultation <span aria-hidden="true">→</span></a>
            <a href="#agents">Try a demo <span aria-hidden="true">↓</span></a>
          </div>
        </div>
        <FollowUp />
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
