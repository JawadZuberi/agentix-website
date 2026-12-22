"use client";

import { useEffect } from "react";
import { useReportWebVitals } from "next/web-vitals";

function record(event:string,value=1){
  if(navigator.doNotTrack==="1" || !navigator.sendBeacon) return;
  const section=location.pathname.split("/")[1] || "home";
  navigator.sendBeacon("/api/metrics",JSON.stringify({section,event,value}));
}
function metric({name,value}:{name:string;value:number}){
  if(["LCP","CLS","INP","FCP","TTFB"].includes(name)) record(name,value);
}
export function Metrics(){
  useReportWebVitals(metric);
  useEffect(()=>{
    const accepted=()=>record("enquiry");
    const failure=()=>record("error");
    const view=()=>record("visit");
    view();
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
