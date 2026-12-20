import Link from "next/link";
import { serviceAgents } from "@/lib/serviceAgents";
import { AgentDemo } from "./AgentDemo";
import "./guide.css";

const phases = ["Discovery and scope", "Design and integration", "Testing and acceptance", "Rollout and handover"];

export function ServiceGuide({slug}: {slug: string}) {
  const agent = serviceAgents[slug];
  return (
    <div className="container-x sd-guide">
      <section id="agent-demo" aria-labelledby="demo-name">
        <div className="sd-label">Interactive demo</div>
        <h2 id="demo-name">{agent.name}</h2>
        <p className="sd-note">Scripted simulation with sample data. No live systems are connected.</p>
        <AgentDemo key={slug} examples={agent.examples} owner={agent.owner} />
      </section>
      <section className="sd-value" aria-label="Agent benefits">
        <div><h3>How your team benefits</h3><p>{agent.benefit}</p></div>
        <div><h3>How to measure impact</h3><p>{agent.measure}</p></div>
      </section>
      <section id="implementation" aria-labelledby="method-title">
        <div className="sd-label">Implementation</div>
        <h2 id="method-title">How we’d build it</h2>
        <p className="sd-note">A proposed delivery plan for the {agent.name.toLowerCase()}. We agree on scope, access and acceptance criteria with your team before development.</p>
        <ol className="sd-steps">
          {agent.stages.map((body, i) => (
            <li key={phases[i]}>
              <span aria-hidden="true">0{i + 1}</span>
              <div><h3>{phases[i]}</h3><p>{body}</p></div>
            </li>
          ))}
        </ol>
        <Link href="/contact">Discuss this implementation →</Link>
      </section>
    </div>
  );
}
