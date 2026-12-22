"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

export function SmoothScroll(){
  const path=usePathname();
  useEffect(()=>{
    if(!path.startsWith("/work") && path!=="/about") return;
    const motion=matchMedia("(prefers-reduced-motion: reduce)");
    let disposed=false;
    let destroy:(()=>void)|undefined;
    async function start(){
      if(motion.matches) return;
      const {default:Lenis}=await import("lenis");
      if(disposed || motion.matches) return;
      const scroll=new Lenis({autoRaf:true,duration:0.85,allowNestedScroll:true,anchors:true});
      destroy=()=>scroll.destroy();
    }
    const change=()=>{destroy?.();destroy=undefined;if(!motion.matches) void start().catch(()=>{});};
    change();
    motion.addEventListener("change",change);
    return ()=>{disposed=true;motion.removeEventListener("change",change);destroy?.();};
  },[path]);
  return null;
}
