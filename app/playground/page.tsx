import { Playground } from "@/components/playground/Playground";
import "./playground.css";

export const metadata = {
  title:"Automation playground | Sales QA, support and routing",
  description:"Check a fictional sales transcript, test a support draft, hear sample calls and build a routing rule in your browser.",
  alternates:{canonical:"/playground"}
};

export default function Page(){
  return <div className="container-x pg-lab">
    <header>
      <span className="pg-label">Agentix playground</span>
      <h1>Put a workflow to the test.</h1>
      <p>Try a sample or write your own fictional example. These tools use local rules and templates. No messages are sent to customers. Model analysis requires a separate click when available.</p>
    </header>
    <Playground/>
  </div>;
}
