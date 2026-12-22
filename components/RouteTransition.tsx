"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

// Let Next handle navigation immediately. Never hide the page or intercept clicks.
export function RouteTransition() {
  const path=usePathname();
  const previous=useRef(path);
  const bar=useRef<HTMLDivElement>(null);
  useEffect(()=>{
    if(previous.current===path) return;
    previous.current=path;
    if(matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const animation=bar.current?.animate?.([
      {transform:"scaleX(.15)",opacity:1},
      {transform:"scaleX(1)",opacity:1,offset:0.72},
      {transform:"scaleX(1)",opacity:0}
    ],{duration:280,easing:"ease-out"});
    return ()=>animation?.cancel();
  },[path]);
  return <div ref={bar} aria-hidden="true" className="pointer-events-none fixed inset-x-0 top-0 z-[95] h-0.5 origin-left bg-grad opacity-0"/>;
}
