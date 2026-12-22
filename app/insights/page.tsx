import { Hub, meta } from "@/components/explore/Hub";
import { guides } from "@/lib/guides";

const intro = "Learn how to review a sales call, route leads and calculate whether a workflow is worth automating.";
export const metadata = meta("/insights", "Insights — Practical guides to AI automation", intro);

export default function Page(){
  return <Hub path="/insights" label="Insights" title="Practical guides to AI automation" intro={intro} items={guides} action="Read guide"/>;
}
