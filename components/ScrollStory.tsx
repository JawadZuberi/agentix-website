"use client";

import { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export function ScrollStory() {
  const anchor = useRef<HTMLSpanElement>(null);
  useLayoutEffect(() => {
    const scene = anchor.current?.closest<HTMLElement>(".ag-scene");
    const intro = scene?.querySelector<HTMLElement>(".ag-intro");
    const root = scene?.closest("main");
    if (!scene || !intro || !root) return;
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();
    mm.add({
      motion: "(prefers-reduced-motion: no-preference)",
      wide: "(min-width: 1024px)",
      tall: "(min-height: 740px)",
    }, ({conditions}) => {
      if (!conditions?.motion) return;
      const wide = conditions.wide;
      // Never hold a screen whose controls extend below the fold.
      const fit = () => scene.toggleAttribute("data-scrub",
        !!(wide && conditions.tall && intro.scrollHeight <= window.innerHeight + 1));
      fit();
      const q = gsap.utils.selector(scene);
      const travel = gsap.timeline({
        defaults: {ease:"none"},
        scrollTrigger:{
          trigger:scene,
          start: () => wide ? "top top" : "bottom 94%",
          end: () => scene.hasAttribute("data-scrub") ? "bottom 98%" : "bottom 25%",
          scrub:0.22, invalidateOnRefresh:true,
          onRefreshInit: () => { fit(); },
        },
      });
      travel
        .to(q(".ag-call"),{xPercent:-5,yPercent:-14,rotation:-5,scale:.9,opacity:.6,duration:.64},0)
        .to(q(".ag-ribbon"),{scale:1.17,rotation:-14,duration:1},0)
        .to(q(".ag-signal"),{strokeDashoffset:-670,duration:1},0)
        .to(q(".ag-knot"),{scale:1.29,rotation:12,yoyo:true,repeat:1,duration:.32},.13)
        .to(q(".ag-task"),{xPercent:-10,yPercent:-8,scale:1.1,duration:.5,ease:"power2.out"},.5)
        .to(q(".ag-meta span"),{backgroundColor:"#e4dbff",stagger:.08,duration:.15},.77);
      if(wide) travel.to(q(".ag-intro-copy"),{y:-28,duration:1},0);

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
      return ()=>{observer.disconnect();context.revert();scene.removeAttribute("data-scrub")};
    });
    return ()=>mm.revert();
  },[]);
  return <span ref={anchor} hidden aria-hidden="true"/>;
}
