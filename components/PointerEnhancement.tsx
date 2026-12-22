"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";

const Cursor=dynamic(()=>import("./Cursor").then(module=>module.Cursor),{ssr:false});

// A mobile visit should not pay for a desktop pointer effect.
export function PointerEnhancement(){
  const [ready,setReady]=useState(false);
  useEffect(()=>{
    const media=matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
    const show=()=>setReady(true);
    const listen=()=>{
      window.removeEventListener("mousemove",show);
      if(media.matches) window.addEventListener("mousemove",show,{once:true,passive:true});
      else setReady(false);
    };
    listen();
    media.addEventListener("change",listen);
    return ()=>{
      media.removeEventListener("change",listen);
      window.removeEventListener("mousemove",show);
    };
  },[]);
  return ready ? <Cursor/> : null;
}
