import { Hub, meta } from "@/components/explore/Hub";
import { products } from "@/lib/catalog";

const intro = "Try five products with sample data, compare industry scenarios and estimate the value of time saved.";
export const metadata = meta("/products", "AI Products — Try an AI workflow", intro);

export default function Page(){
  return <Hub path="/products" label="AI Products" title="Try an AI workflow" intro={intro} items={products} action="Try demo"/>;
}
