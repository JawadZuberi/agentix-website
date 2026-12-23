"use client";

import { readPlan, readTool } from "@/lib/toolLinks";
import { readQuery, project } from "@/lib/journey";
import { useSearchParams } from "next/navigation";
import { products, industries } from "@/lib/catalog";
import { Suspense, useEffect, useRef, useState } from "react";
import { services } from "@/lib/content";
import { Icon } from "@/components/Icon";
import "./navigation.css";
import "./services-menu.css";

const sections = [
  ["agents","Product demos","Try five simulations"],
  ["roles","Agent roles","Explore six roles"],
  ["flow","Workflow","Approve or hold a request"],
  ["integrations","Integrations","Trace an app connection"],
  ["value","Calculator","Estimate time saved"],
  ["services","Services","Explore our capabilities"],
  ["industries","Workflow picker","Choose an industry"],
  ["projects","Examples","Compare two workflows"]
];

const groups = [
  ["AI & operations", ["ai-agent-development","ai-automation","crm-dashboard-development","api-integration"]],
  ["Software & apps", ["software-development","mobile-app-development","saas-development"]],
  ["Web & growth", ["website-development","ecommerce-development","digital-marketing"]]
];

const tools = [
  ["/playground","AI playground","Explore a sample task"],
  ["/planner","Project planner","Scope a pilot"],
  ["/trust","Trust center","Review our approach to data"]
];

function ProjectLink({pathname, render, fallback}) {
  const params = useSearchParams();
  if(pathname==="/planner") return render(readPlan(params).href);
  if(pathname==="/playground") return render(readTool(params).href);
  const product = products.find(p=>pathname==="/products/"+p.slug);
  const industry = industries.find(i=>pathname==="/industries/"+i.slug ||
    (product?.slug===i.product && params.getAll("industry").length===1 && params.get("industry")===i.slug));
  const service = industry?.service ?? product?.service ?? (pathname.startsWith("/services/") ? pathname.split("/")[2] : "");
  if (!service) return render(fallback);
  const values=readQuery(params);
  if(product || industry){
    values.product=industry?.product ?? product.slug;
    values.industry=industry?.slug;
  }
  return render("/contact?"+project(service,values).query+"#enquiry");
}

export default function Navigation({pathname, links, brand, Anchor, contact, preview}) {
  const [panel,setPanel] = useState("");
  const [current,setCurrent] = useState("");
  const bar = useRef(null);
  const desktop = useRef(null);
  const mobile = useRef(null);
  const serviceButton = useRef(null);
  const local = preview || pathname === "/";
  const inServices = current==="services" || pathname==="/services" || pathname.startsWith("/services/");
  const inLab = tools.some(([url])=>url===pathname) || Boolean(current) && current!=="contact" && (!inServices || preview);
  const contactState = pathname==="/contact" ? "page" : current==="contact" ? "location" : undefined;
  const focusEdge = useRef(null);
  const consultation = render => /^\/((products|industries|services)\/|(planner|playground)$)/.test(pathname)
    ? <Suspense fallback={render(contact)}><ProjectLink pathname={pathname} render={render} fallback={contact}/></Suspense>
    : render(pathname==="/contact" ? "#enquiry" : contact);
  const pages = links.filter(item => item.href !== "/contact");
  useEffect(() => {
    const el = bar.current;
    let frame = 0;
    const targets = local ? [...sections.map(([id])=>id), "contact"] : [];
    function sync(){
      frame = 0;
      const max = document.documentElement.scrollHeight - innerHeight;
      el.style.setProperty("--progress",Math.max(0,Math.min(1,scrollY/Math.max(1,max))));
      el.toggleAttribute("data-floating",scrollY > 16);
      const marker = Math.min(innerHeight*.42,310);
      const active = targets.find(id=>{
        const node = document.getElementById(id);
        if(!node) return false;
        const box = node.getBoundingClientRect();
        return box.top <= marker && box.bottom > marker;
      });
      setCurrent(active || "");
    }
    function schedule(){if(!frame)frame=requestAnimationFrame(sync)}
    const events = new AbortController();
    const options = {signal:events.signal};
    window.addEventListener("scroll",schedule,{...options,passive:true});
    window.addEventListener("resize",schedule,options);
    const observer = new ResizeObserver(schedule);
    observer.observe(document.body);
    const breakpoint = matchMedia("(max-width: 1120px)");
    breakpoint.addEventListener("change",()=>setPanel(""),options);
    const dismiss = e=>{if(!el.contains(e.target))setPanel("")};
    document.addEventListener("pointerdown",dismiss,options);
    document.addEventListener("focusin",dismiss,options);
    sync();
    return ()=>{events.abort();observer.disconnect();cancelAnimationFrame(frame)};
  },[local]);

  function close(){setPanel("")}
  function toggle(name){setPanel(old=>old===name?"":name)}
  // Keep native disclosure and Tab behaviour. Arrow keys are optional shortcuts.
  function items(id){
    return Array.from(document.getElementById(id).querySelectorAll("a,summary"))
      .filter(item=>item.getClientRects().length);
  }
  useEffect(()=>{
    if(!panel || !focusEdge.current)return;
    const {id,last}=focusEdge.current;
    focusEdge.current=null;
    items(id).at(last ? -1 : 0)?.focus();
  },[panel]);
  function navigate(e){
    if(e.ctrlKey || e.metaKey || e.shiftKey || e.altKey)return;
    if(e.key==="Escape" && panel){
      (panel==="mobile"?mobile:panel==="services"?serviceButton:desktop).current?.focus();
      close();
      return;
    }
    const arrow = e.key==="ArrowDown" || e.key==="ArrowUp";
    const id = e.target.getAttribute("aria-controls");
    if(id && arrow){
      e.preventDefault();
      const last=e.key==="ArrowUp";
      if(e.target.getAttribute("aria-expanded")==="true"){
        items(id).at(last ? -1 : 0)?.focus();
      } else {
        focusEdge.current={id,last};
        setPanel(id==="ag-phone" ? "mobile" : id==="ag-list" ? "desktop" : "services");
      }
      return;
    }
    const list=e.target.closest(".ag-drop");
    if(!list || !(arrow || e.key==="Home" || e.key==="End"))return;
    const links=items(list.id);
    const index=links.indexOf(e.target);
    if(index<0)return;
    e.preventDefault();
    const next=e.key==="Home" ? 0 : e.key==="End" ? -1 : (index+(e.key==="ArrowUp"?-1:1))%links.length;
    links.at(next)?.focus();
  }
  function jump(e,id){
    close();
    if(!local || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey)return;
    const target=document.getElementById(id);
    if(!target)return;
    const disclosure = target.closest("details");
    if (disclosure) disclosure.open = true;
    target.setAttribute("tabindex","-1");
    target.focus({preventScroll:true});
  }
  const demos = sections.filter(([id]) => preview || id !== "services").map(([id,label,hint])=>
    <a key={id} href={(local?"":"/")+"#"+id}
       onClick={e=>jump(e,id)} aria-current={current===id?"location":undefined}>
      {label}<span>{hint}</span>
    </a>);
  const resources = !preview && (
    <div className="ag-tools">
      <strong>Tools & resources</strong>
      {tools.map(([url,label,description])=>
        <Anchor key={url} href={url} prefetch={false} onClick={close} aria-current={pathname===url?"page":undefined}>
          {label} ↗<span>{description}</span>
        </Anchor>)}
    </div>
  );
  const catalog = groups.map(([name,slugs])=>
    <div key={name}>
      <strong>{name}</strong>
      {services.filter(s=>slugs.includes(s.slug)).map(({slug,title,icon})=>(
    <Anchor key={slug} href={"/services/"+slug} prefetch={false} onClick={close}
      aria-current={pathname==="/services/"+slug?"page":undefined}>
      <Icon name={icon} width={20} height={20}/>{title}
    </Anchor>
      ))}
    </div>
  );
  const routes = pages.filter(item=>item.href!=="/services").map(({href,label})=>
    <Anchor key={href} href={href} onClick={close}
      aria-current={pathname===href || pathname.startsWith(href+"/")?"page":undefined}>
      {label}
    </Anchor>);
  return (
    <header ref={bar} className="ag-top" onKeyDown={navigate}>
      <div className="ag-shell">
        <div className="ag-brand" onClickCapture={close}>{brand}</div>
        <nav className="ag-wide" aria-label="Main">
          <div className="ag-chooser" onBlur={e=>{
            if(!e.currentTarget.contains(e.relatedTarget)) close();
          }}>
            <button ref={desktop} data-active={inLab || undefined} onClick={()=>toggle("desktop")} aria-expanded={panel==="desktop"} aria-controls="ag-list">
              Demos <i aria-hidden="true">⌄</i>
            </button>
            <div hidden={panel!=="desktop"} id="ag-list" className="ag-drop ag-lab">
              <div className="ag-demos"><strong>Interactive demos</strong>{demos}</div>
              {panel==="desktop" && resources}
            </div>
          </div>
          {!preview && <div className="ag-catalog" onBlur={e=>{
            if(!e.currentTarget.contains(e.relatedTarget)) close();
          }}>
            <button ref={serviceButton} data-active={inServices || undefined} aria-expanded={panel==="services"} aria-controls="service-menu" onClick={()=>toggle("services")}>Services <i aria-hidden="true">⌄</i></button>
            <div id="service-menu" hidden={panel!=="services"} className="ag-drop ag-menu">
              <div className="ag-menu-links">{panel==="services" && catalog}</div>
              <Anchor aria-current={pathname==="/services"?"page":undefined} href="/services" onClick={close}>Compare all services →</Anchor>
              {panel==="services" && <Anchor href="/planner" prefetch={false} onClick={close}>Plan a project →</Anchor>}
            </div>
          </div>}
          {preview ? sections.slice(3).map(([id,label])=>
            <a key={id} href={"#"+id} onClick={e=>jump(e,id)} aria-current={current===id?"location":undefined}>{label}</a>) : routes}
        </nav>
        {consultation(href => <Anchor className="ag-start" prefetch={false} href={href} aria-current={contactState} onClick={e=>local?jump(e,"contact"):close()}>Free consultation <span aria-hidden="true">→</span></Anchor>)}
        <button className="ag-toggle" ref={mobile} aria-expanded={panel==="mobile"} aria-controls="ag-phone"
          aria-label={panel==="mobile"?"Close navigation":"Open navigation"} onClick={()=>toggle("mobile")}>
          <i/><i/>
        </button>
        <div className="ag-progress" aria-hidden="true"/>
      </div>
      <nav hidden={panel!=="mobile"} className="ag-drop ag-phone" id="ag-phone" aria-label="Mobile" data-lenis-prevent="">
        {consultation(href => <Anchor className="ag-phone-cta" prefetch={false} href={href} aria-current={contactState} onClick={e=>local?jump(e,"contact"):close()}>Free consultation →</Anchor>)}
        {!preview && <details key={panel}><summary data-active={inServices || undefined}>Services</summary>
          <div className="ag-menu-links">{panel==="mobile" && catalog}</div>
          <Anchor aria-current={pathname==="/services"?"page":undefined} href="/services" onClick={close}>Compare all services →</Anchor>
        </details>}
        {routes}
        {panel==="mobile" && resources}
        <div className="ag-demos"><strong>Interactive demos</strong>{demos}</div>
      </nav>
    </header>
  );
}
