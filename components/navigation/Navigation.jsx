"use client";

import { useEffect, useRef, useState } from "react";
import { services } from "@/lib/content";
import { Icon } from "@/components/Icon";
import "./navigation.css";
import "./services-menu.css";

const sections = [
  ["agents","AI agents","Explore six roles"],
  ["flow","Workflow","Approve or hold a request"],
  ["integrations","Integrations","Trace an app connection"],
  ["value","Calculator","Estimate time saved"],
  ["services","Services","Explore our capabilities"],
  ["industries","Industries","Find a workflow"],
  ["projects","Examples","Compare two workflows"]
];

export default function Navigation({pathname, links, brand, Anchor, contact, preview}) {
  const [panel,setPanel] = useState("");
  const [current,setCurrent] = useState("");
  const bar = useRef(null);
  const desktop = useRef(null);
  const mobile = useRef(null);
  const serviceButton = useRef(null);
  const local = preview || pathname === "/";
  const pages = links.filter(item => item.href !== "/contact");
  useEffect(() => {
    const el = bar.current;
    let frame = 0;
    const targets = local ? sections.map(([id])=>document.getElementById(id)) : [];
    function sync(){
      frame = 0;
      const max = document.documentElement.scrollHeight - innerHeight;
      el.style.setProperty("--progress",Math.max(0,Math.min(1,scrollY/Math.max(1,max))));
      el.toggleAttribute("data-floating",scrollY > 16);
      const marker = Math.min(innerHeight*.42,310);
      const active = targets.find(node=>{
        if(!node) return false;
        const box = node.getBoundingClientRect();
        return box.top <= marker && box.bottom > marker;
      });
      setCurrent(active?.id || "");
    }
    function schedule(){if(!frame)frame=requestAnimationFrame(sync)}
    const events = new AbortController();
    const options = {signal:events.signal};
    window.addEventListener("scroll",schedule,{...options,passive:true});
    window.addEventListener("resize",schedule,options);
    const observer = new ResizeObserver(schedule);
    observer.observe(document.body);
    const breakpoint = matchMedia("(max-width: 960px)");
    breakpoint.addEventListener("change",()=>setPanel(""),options);
    const dismiss = e=>{if(!el.contains(e.target))setPanel("")};
    document.addEventListener("pointerdown",dismiss,options);
    document.addEventListener("focusin",dismiss,options);
    sync();
    return ()=>{events.abort();observer.disconnect();cancelAnimationFrame(frame)};
  },[local]);

  function close(){setPanel("")}
  function toggle(name){setPanel(old=>old===name?"":name)}
  function escape(e){
    if(e.key==="Escape" && panel){
      (panel==="mobile"?mobile:panel==="services"?serviceButton:desktop).current?.focus();
      close();
    }
  }
  function jump(e,id){
    close();
    if(!local || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey)return;
    const target=document.getElementById(id);
    if(!target)return;
    target.setAttribute("tabindex","-1");
    target.focus({preventScroll:true});
  }
  const demos = sections.filter(([id]) => preview || id !== "services").map(([id,label,hint])=>
    <a key={id} href={(local?"":"/")+"#"+id}
       onClick={e=>jump(e,id)} aria-current={current===id?"location":undefined}>
      {label}<span>{hint}</span>
    </a>);
  const catalog = services.map(({slug,title,icon})=>(
    <Anchor key={slug} href={"/services/"+slug} prefetch={false} onClick={close}
      aria-current={pathname==="/services/"+slug?"page":undefined}>
      <Icon name={icon} width={20} height={20}/>{title}
    </Anchor>
  ));
  const routes = pages.filter(item=>item.href!=="/services").map(({href,label})=>
    <Anchor key={href} href={href} onClick={close}
      aria-current={pathname===href || pathname.startsWith(href+"/")?"page":undefined}>
      {label}
    </Anchor>);
  return (
    <header ref={bar} className="ag-top" onKeyDown={escape}>
      <div className="ag-shell">
        <div className="ag-brand" onClickCapture={close}>{brand}</div>
        <nav className="ag-wide" aria-label="Main">
          <div className="ag-chooser" onBlur={e=>{
            if(!e.currentTarget.contains(e.relatedTarget)) close();
          }}>
            <button ref={desktop} onClick={()=>toggle("desktop")} aria-expanded={panel==="desktop"} aria-controls="ag-list">
              Agent lab <i aria-hidden="true">⌄</i>
            </button>
            <div hidden={panel!=="desktop"} id="ag-list" className="ag-drop">{demos}</div>
          </div>
          {!preview && <div className="ag-catalog" onBlur={e=>{
            if(!e.currentTarget.contains(e.relatedTarget)) close();
          }}>
            <button ref={serviceButton} aria-expanded={panel==="services"} aria-controls="service-menu" onClick={()=>toggle("services")}>Services <i aria-hidden="true">⌄</i></button>
            <div id="service-menu" hidden={panel!=="services"} className="ag-drop ag-menu">
              <div className="ag-menu-links">{panel==="services" && catalog}</div>
              <Anchor href="/services" onClick={close}>Compare all services →</Anchor>
            </div>
          </div>}
          {preview ? sections.slice(3).map(([id,label])=>
            <a key={id} href={"#"+id} onClick={e=>jump(e,id)} aria-current={current===id?"location":undefined}>{label}</a>) : routes}
        </nav>
        <Anchor className="ag-start" href={contact} onClick={close}>Free consultation <span aria-hidden="true">→</span></Anchor>
        <button className="ag-toggle" ref={mobile} aria-expanded={panel==="mobile"} aria-controls="ag-phone"
          aria-label={panel==="mobile"?"Close navigation":"Open navigation"} onClick={()=>toggle("mobile")}>
          <i/><i/>
        </button>
        <div className="ag-progress" aria-hidden="true"/>
      </div>
      <nav hidden={panel!=="mobile"} className="ag-drop ag-phone" id="ag-phone" aria-label="Mobile" data-lenis-prevent="">
        {!preview && <details key={panel}><summary>Services</summary>
          <div className="ag-menu-links">{panel==="mobile" && catalog}</div>
          <Anchor href="/services" onClick={close}>Compare all services →</Anchor>
        </details>}
        {demos}{routes}
        <Anchor href={contact} onClick={close}>Free consultation →</Anchor>
      </nav>
    </header>
  );
}
