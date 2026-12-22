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
