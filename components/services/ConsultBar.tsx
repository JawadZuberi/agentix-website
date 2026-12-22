"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

export function ConsultBar({slug}:{slug:string}) {
  const [visible,show] = useState(false);
  useEffect(()=>{
    const start=document.getElementById("agent-demo");
    const end=document.getElementById("service-contact");
    if (!start || !end) return;
    const update=()=>show(start.getBoundingClientRect().top < innerHeight && end.getBoundingClientRect().top > innerHeight && !document.activeElement?.matches("input, select, textarea"));
    const observer=new IntersectionObserver(update);
    observer.observe(start);
    observer.observe(end);
    document.addEventListener("focusin",update);
    document.addEventListener("focusout",update);
    update();
    return ()=>{ observer.disconnect(); document.removeEventListener("focusin",update); document.removeEventListener("focusout",update); };
  },[]);
  return visible ? <Link className="sd-consult" href={`/contact?service=${slug}#enquiry`}>Free consultation →</Link> : null;
}
