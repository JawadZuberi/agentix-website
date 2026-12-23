import { z } from "zod";
import { overLimit, readBoundedJson } from "@/lib/intake";

const metric=z.object({
  section:z.enum(["home","planner","playground","work","services","contact","about","trust","compare","products","industries","insights"]),
  event:z.enum(["LCP","INP","CLS","TTFB","FCP","visit","enquiry","error"]),
  value:z.number().min(0).max(3600000)
}).strict();

export async function POST(request:Request){
  if(process.env.AGENTIX_METRICS!=="enabled" || request.headers.get("sec-fetch-site")!=="same-origin" ||
     request.headers.get("dnt")==="1" || overLimit(request,"metrics",100)) return new Response(null,{status:204});
  const body=await readBoundedJson(request,256);
  if(!body.ok) return new Response(null,{status:204});
  const entry=metric.safeParse(body.value);
  if(entry.success) console.info("[site-metric]",entry.data);
  return new Response(null,{status:204});
}
