import { FollowUp } from "./FollowUp";
import { ScrollStory } from "./ScrollStory";
import "./home-intro.css";

export function Hero() {
  return (
    <div className="ag-scene">
      <section className="ag-intro" aria-labelledby="home-title">
        <div className="ag-intro-copy">
          <span className="ag-kicker">Agentix Solution</span>
          <h1 id="home-title">
            AI automation that moves your <em>business forward.</em>
          </h1>
          <p>We build AI agents and custom software that connect your tools, cut manual work and help your team respond faster.</p>
          <div className="ag-choices">
            <a href="#contact">Request a free consultation <span aria-hidden="true">→</span></a>
            <a href="#services">Explore solutions <span aria-hidden="true">↓</span></a>
          </div>
        </div>
        <FollowUp />
        <ul className="ag-benefits" aria-label="What your team gets">
          <li>Follow-ups assigned to a clear owner</li>
          <li>Human review before approval</li>
          <li>Source code and documentation</li>
        </ul>
      </section>
      <ScrollStory />
    </div>
  );
}
