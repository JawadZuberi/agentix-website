import { Hub, meta } from "@/components/explore/Hub";
import { industries } from "@/lib/catalog";

const intro = "Compare two sample cases, review the agent’s proposal and decide what your team should do next.";
export const metadata = meta("/industries", "Industries — Find your industry", intro);

export default function Page(){
  return <Hub path="/industries" label="Industries" title="Find your industry" intro={intro} items={industries} action="View workflow"/>;
}
