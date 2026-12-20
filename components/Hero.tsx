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
            Turn sales calls into <em>follow-ups.</em>
          </h1>
          <p>Our AI agents flag risky promises, draft replies and assign next steps in your CRM. Your team approves what goes out.</p>
          <div className="ag-choices">
            <a href="#contact">Request a free consultation <span aria-hidden="true">→</span></a>
            <a href="#services">See all services <span aria-hidden="true">↓</span></a>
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

