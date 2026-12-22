"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { useReportWebVitals } from "next/web-vitals";

function sectionFor(path:string){return path.split("/")[1] || "home";}
function record(event:string,value=1,section=sectionFor(location.pathname)){
  if(navigator.doNotTrack==="1" || !navigator.sendBeacon) return;
  navigator.sendBeacon("/api/metrics",JSON.stringify({section,event,value}));
}
function metric({name,value}:{name:string;value:number}){
  if(!["LCP","CLS","INP","FCP","TTFB"].includes(name)) return;
  // Document metrics may arrive after the visitor follows a client-side link.
  const initial=performance.getEntriesByType("navigation")[0]?.name;
  record(name,value,sectionFor(initial ? new URL(initial).pathname : location.pathname));
}
export function Metrics(){
  const path=usePathname();
  const last=useRef("");
  useReportWebVitals(metric);
  useEffect(()=>{
    if(last.current===path) return;
    last.current=path;
    record("visit",1,sectionFor(path));
  },[path]);
  useEffect(()=>{
    const accepted=()=>record("enquiry");
    const failure=()=>record("error");
    window.addEventListener("agentix:enquiry-accepted",accepted);
    window.addEventListener("error",failure);
    window.addEventListener("unhandledrejection",failure);
    return ()=>{
      window.removeEventListener("agentix:enquiry-accepted",accepted);
      window.removeEventListener("error",failure);
      window.removeEventListener("unhandledrejection",failure);
    };
  },[]);
  return null;
}
