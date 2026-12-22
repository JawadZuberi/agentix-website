import Link from "next/link";
import { serviceAgents } from "@/lib/serviceAgents";
import { AgentDemo } from "./AgentDemo";
import { playbooks } from "@/lib/playbooks";
import { ROI } from "./ROI";
import { Comparison } from "./Comparison";
import { ConsultBar } from "./ConsultBar";
import { TechMark } from "./TechMark";
import "./guide.css";

const phases = ["Discovery and scope", "Design and integration", "Testing and acceptance", "Rollout and handover"];

export function ServiceGuide({slug}: {slug: string}) {
  const agent = serviceAgents[slug];
  const plan = playbooks[slug];
  return (
    <div className="container-x sd-guide">
      <section id="agent-demo" aria-labelledby="demo-name">
        <div className="sd-label">Interactive demo</div>
        <h2 id="demo-name">{agent.name}</h2>
        <p className="sd-note">Scripted simulation with sample data. No live systems are connected.</p>
        <AgentDemo key={slug} slug={slug} examples={agent.examples} owner={agent.owner} />
      </section>
      <Comparison before={plan.before} after={plan.after} benefit={agent.benefit} measure={agent.measure} />
      <ConsultBar slug={slug}/>
      <ROI unit={plan.unit} volume={plan.volume} minutes={plan.minutes} />
      <section id="implementation" aria-labelledby="method-title">
        <div className="sd-label">Implementation</div>
        <h2 id="method-title">How we’d build it</h2>
        <p className="sd-note">A proposed delivery plan for the {agent.name.toLowerCase()}. We agree on scope, access and acceptance criteria with your team before development.</p>
        <ol className="sd-steps">
          {agent.stages.map((body, i) => (
            <li key={phases[i]}>
              <details open={i === 0}>
                <summary><span aria-hidden="true">0{i + 1}</span>{phases[i]}</summary>
                <p>{body}</p>
              </details>
            </li>
          ))}
        </ol>
        <h3>Technology options</h3>
        <p>We check compatibility, permissions and cost against your existing tools before choosing a stack.</p>
        <ul className="sd-tools">{plan.tools.map(tool => <li key={tool}><TechMark tool={tool}/>{tool}</li>)}</ul>
        <Link href={`/contact?service=${slug}#enquiry`}>Discuss this implementation →</Link>
      </section>
    </div>
  );
}
