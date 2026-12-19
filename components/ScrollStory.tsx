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
          reveal(".ax-content, .ag-show > div:first-child, .end-brief",{
            x:wide?-65:0,y:wide?15:32,opacity:.45});
          reveal(".ax-orb, .ax-orbit", {scale:.74,rotation:wide?-19:-7,opacity:.5});
          reveal(".ax-console, #value .ax-result, .ag-detail, .end-board",{
            y:wide?85:36,scale:wide?.91:.97,rotation:wide?2:0,opacity:.48});
          reveal("#sample .ax-result blockquote, .ax-transfer",{y:35,opacity:.4});
          const route = root.querySelector(".ax-route");
          if(route) gsap.from(route.querySelectorAll("li"),{
            y:wide?45:24,opacity:.36,stagger:.22,ease:"power1.out",
            scrollTrigger:{trigger:route,start:"top 95%",end:"bottom 65%",scrub:.16},
          });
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
