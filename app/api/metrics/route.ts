import { z } from "zod";
import { overLimit } from "@/lib/intake";

const metric=z.object({
  section:z.enum(["home","planner","playground","work","services","contact","about","trust","compare","products","industries","insights"]),
  event:z.enum(["LCP","INP","CLS","TTFB","FCP","visit","enquiry","error"]),
  value:z.number().min(0).max(3600000)
}).strict();

export async function POST(request:Request){
  if(process.env.AGENTIX_METRICS!=="enabled" || request.headers.get("sec-fetch-site")!=="same-origin" ||
     Number(request.headers.get("content-length"))>256 || overLimit(request,"metrics",100)) return new Response(null,{status:204});
  const entry=metric.safeParse(await request.json().catch(()=>null));
  if(entry.success) console.info("[site-metric]",entry.data);
  return new Response(null,{status:204});
}
