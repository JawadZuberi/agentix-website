// Per-instance backstop. Configure the same limits at the hosting edge for multi-instance deployments.
const buckets = new Map<string,{until:number;count:number}>();
export function overLimit(request:Request,kind:string,max:number) {
  const now=Date.now();
  const client=process.env.VERCEL ? request.headers.get("x-real-ip") : null;
  const key=kind+":"+(client || "shared");
  if(buckets.size>2000) {
    for(const [id,item] of buckets) if(item.until<=now) buckets.delete(id);
    if(buckets.size>2000 && !buckets.has(key)) return true;
  }
  const bucket=buckets.get(key);
  if(!bucket || bucket.until<=now){
    buckets.set(key,{until:now+60000,count:1});
    return false;
  }
  return ++bucket.count>max;
}

export function httpsEndpoint(value?:string){
  if(!value) return null;
  try {
    const url=new URL(value);
    return url.protocol==="https:" && !url.username && !url.password ? url.href : null;
  } catch {return null;}
}

// Public form and model calls come from same-origin JSON fetches. Metrics use
// sendBeacon, which can use text/plain and has its own same-origin check.
export function checkJsonRequest(request: Request) {
  const source = request.headers.get("sec-fetch-site");
  if (source && source !== "same-origin") return Response.json({ error: "Invalid request origin." }, { status: 403 });
  const mediaType = request.headers.get("content-type")?.split(";")[0].trim().toLowerCase();
  if (mediaType !== "application/json") return Response.json({ error: "Expected JSON." }, { status: 415 });
  return null;
}

type BoundedJson = { ok: true; value: unknown } | { ok: false; status: 400 | 413 };

// Bound actual bytes as well as declared length, including streamed requests.
export async function readBoundedJson(source: Request | Response, limit: number): Promise<BoundedJson> {
  const body = source.body;
  if (!body) return { ok: false, status: 400 };
  const reader = body.getReader();
  const decoder = new TextDecoder("utf-8", { fatal: true });
  let bytes = 0;
  let text = "";
  try {
    if (Number(source.headers.get("content-length")) > limit) return { ok: false, status: 413 };
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      bytes += value.byteLength;
      if (bytes > limit) return { ok: false, status: 413 };
      text += decoder.decode(value, { stream: true });
    }
    return { ok: true, value: JSON.parse(text + decoder.decode()) };
  } catch {
    return { ok: false, status: 400 };
  } finally {
    void reader.cancel().catch(() => {});
    reader.releaseLock();
  }
}
