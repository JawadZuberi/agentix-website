import { Hub, meta } from "@/components/explore/Hub";
import { guides } from "@/lib/guides";

const intro = "Explore sales reviews, scheduling, reconciliation and lead routing. Use worked examples to estimate costs and test your workflow.";
export const metadata = meta("/insights", "Insights — Practical guides to AI automation", intro);

export default function Page(){
  return <><Hub path="/insights" label="Insights" title="Practical guides to AI automation" intro={intro} items={guides} action="Read guide"/><div className="container-x pb-16"><a className="font-semibold text-indigo-800" href="/compare">Compare rules, AI agents and human review →</a></div></>;
}
