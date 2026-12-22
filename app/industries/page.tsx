import { Hub, meta } from "@/components/explore/Hub";
import { industries } from "@/lib/catalog";

const intro = "Follow an example request through three decisions and see what to measure in a pilot.";
export const metadata = meta("/industries", "Industries — Find your industry", intro);

export default function Page(){
  return <Hub path="/industries" label="Industries" title="Find your industry" intro={intro} items={industries} action="View workflow"/>;
}
