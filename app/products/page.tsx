import { Hub, meta } from "@/components/explore/Hub";
import { products } from "@/lib/catalog";

const intro = "Explore five interactive simulations with sample data. See the proposed action, then decide which steps your team should control.";
export const metadata = meta("/products", "AI Products — Try an AI workflow", intro);

export default function Page(){
  return <Hub path="/products" label="AI Products" title="Try an AI workflow" intro={intro} items={products} action="Try demo"/>;
}
