"use client";

import { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export function ScrollStory() {
  const anchor = useRef<HTMLSpanElement>(null);
  useLayoutEffect(() => {
    const root = anchor.current?.closest("main");
    if (!root) return;
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();
    mm.add({
      motion: "(prefers-reduced-motion: no-preference)",
      wide: "(min-width: 1024px)",
    }, ({conditions}) => {
      if (!conditions?.motion) return;
      const wide = conditions.wide;
      const lab = root.querySelector(".ax");
      const context = gsap.context(()=>{},root);
      const sections = () => {
        context.revert();
        if (lab?.getAttribute("data-still")==="true") return;
        context.add(()=>{
          const reveal = (selector:string, from:gsap.TweenVars) => {
            root.querySelectorAll<HTMLElement>(selector).forEach(node=>{
              gsap.from(node,{
                ...from, ease:"power1.out",immediateRender:false,
                scrollTrigger:{trigger:node,start:"top 98%",end:"top 54%",scrub:.22,
                  invalidateOnRefresh:true},
              });
            });
          };
          reveal(".ag-show > div:first-child, .end-brief",{
            x:wide?-20:0,y:wide?8:14,opacity:.78});
          reveal("#value .ax-result, .ag-detail, .end-board",{
            y:wide?24:14,scale:.99,opacity:.8});
        });
      }
      sections();
      const observer = new MutationObserver(sections);
      if(lab) observer.observe(lab,{attributes:true,attributeFilter:["data-still"]});
      return ()=>{observer.disconnect();context.revert();};
    });
    return ()=>mm.revert();
  },[]);
  return <span ref={anchor} hidden aria-hidden="true"/>;
}
