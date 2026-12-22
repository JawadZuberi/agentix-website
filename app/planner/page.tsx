import type { Metadata } from "next";
import { Planner } from "@/components/planner/Planner";
import "./planner.css";

export const metadata: Metadata = {
  title: "AI automation readiness and project cost planner",
  description: "Choose an automation workflow, check readiness, model implementation costs and download a pilot brief.",
  alternates: { canonical: "/planner" }
};

export default function PlannerPage() {
  return <div className="container-x pilot-planner">
    <header>
      <span className="pp-tag">Automation planner</span>
      <h1>Plan your first <em>AI pilot.</em></h1>
      <p>Pick one workflow. Check what’s in place, model the cost and take a proposal back to your team.</p>
    </header>
    <Planner />
  </div>;
}
