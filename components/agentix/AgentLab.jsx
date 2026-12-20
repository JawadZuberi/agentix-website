"use client";
import Studio from "../studio/Studio";
import { Icon } from "@/components/Icon";
import Showcase from "./Showcase";
import IntegrationOrbit from "./IntegrationOrbit";
import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import "./lab.css";
import "./white.css";

const agents = [
 ["Sales QA", "Find promises that need a second look.", "Review sales conversations against your approved offer before a misunderstanding becomes a complaint.", "We guarantee you’ll be a bestseller within a week.", "Outcome guarantee", "Check the signed package. Ask the rep to clarify which launch services are included and correct the promise.", "Publishing", "#ab95ff"],
 ["Voice", "Turn calls into clear next steps.", "Capture the caller’s preferences and prepare a handoff for the right person.", "Can your leasing team call me tomorrow after three, London time?", "Callback requested", "Route to leasing. Confirm the calendar date and time zone before scheduling a callback after 3 pm.", "Real estate", "#ff9979"],
 ["Support", "Catch urgent requests in the queue.", "Surface order issues while your team still has time to act.", "The proof came glossy. Please hold the rest until we get a matte copy.", "Production hold requested", "Ask production to pause the remaining copies. Verify the ordered finish before confirming a reprint.", "Print services", "#62dfec"],
 ["Follow-up", "Keep the next conversation moving.", "Turn a specific customer request into a draft task with a clear owner.", "Could you send the revised quote before Friday’s meeting?", "Quote due before meeting", "Assign the account owner to confirm the meeting time and send the revised quote in advance.", "Agencies", "#84b4ff"],
 ["HR", "Give new hires a clear starting point.", "Use approved company guidance to answer routine questions and escalate missing information.", "My first day is Monday. Where should I pick up my badge?", "Office location missing", "Ask which office the employee will join, then check the site’s onboarding guide. Route to HR if instructions are missing.", "Human resources", "#71e5c1"],
 ["Operations", "Spot exceptions before handoff.", "Compare requests with the information your team needs to complete an order.", "Send 20 copies to our new office. Use the address on the last invoice.", "Shipping address unclear", "Ask the buyer to confirm the new delivery address before releasing the shipment.", "E-commerce", "#ffa7cb"]
];

function Core({active, paused, onUnavailable}) {
 const canvas = useRef(null);
 const control = useRef({active,paused});
 const refresh = useRef(null);
 useEffect(()=>{
  control.current={active,paused};
  refresh.current?.();
 },[active,paused]);
 useEffect(()=>{
  let disposed=false,cleanup;
  const el=canvas.current;
  function unavailable(){
   if(!disposed)onUnavailable(true);
  }
  el.addEventListener("webglcontextlost",unavailable);
  // The model is optional. Load only after an explicit request and when visible.
  const preload = new IntersectionObserver(([entry]) => {
   if (!entry.isIntersecting || disposed) return;
   preload.disconnect();
   mount();
  });
  preload.observe(el);
  function mount() {
  import("three").then(T=>{
   if(disposed)return;
   if(!el.getContext("webgl2",{alpha:true,antialias:true}))return unavailable();
   const renderer=new T.WebGLRenderer({canvas:el,alpha:true,antialias:true});
   const scene=new T.Scene(),camera=new T.PerspectiveCamera(39,1,.1,20);
   camera.position.z=4.7;
   const geo=new T.BufferGeometry(),n=innerWidth<760?8500:24500;
   const arr=new Float32Array(n*3);
   for(let i=0;i<n;i++){
    arr[i*3]=i/n*6.283185;
    arr[i*3+1]=(i*0.618033989%1)*6.283185;
    arr[i*3+2]=Math.sin(i*473.19);
   }
   geo.setAttribute("position",new T.BufferAttribute(arr,3));
   const uniforms={clock:{value:0},mode:{value:0},accent:{value:new T.Color(agents[0][7])},size:{value:1}};
   const mat=new T.ShaderMaterial({uniforms,transparent:true,depthWrite:false,blending:T.NormalBlending,
    vertexShader:`
     uniform float clock,mode,size;
     uniform vec3 accent;
     varying vec3 tint;
     void main(){
      float u=position.x,v=position.y,t=clock;
      float wave=sin(3.*u+t+mode)*.23+sin(5.*u-t)*.07;
      float r=.78+.32*cos(v)+wave*.48+.04*position.z;
      vec3 p=vec3(r*cos(u),r*sin(u),.34*sin(v)+wave);
      float w=sin(mode*1.57);
      p.z+=.19*w*cos(8.*u+t);
      p.xy*=1.+.11*cos(2.*u+mode);
      vec4 view=modelViewMatrix*vec4(p,1.);
      gl_Position=projectionMatrix*view;
      gl_PointSize=max(1.,size*(1.7+.55*position.z)*4.7/-view.z);
      tint=mix(vec3(.07,.22,1.),accent,.5+.5*cos(u+t*.4));
      tint=mix(tint,vec3(1.,.18,.055),smoothstep(.35,1.,sin(u-t*.3)));
     }`,
    fragmentShader:`varying vec3 tint;
     void main(){float d=length(gl_PointCoord-.5);gl_FragColor=vec4(tint, .86*(1.-smoothstep(.18,.5,d)));}`
   });
   const cloud=new T.Points(geo,mat);cloud.frustumCulled=false;scene.add(cloud);
   let visible=false,running=false,last=-1;
   const aim={x:0,y:0};
   function move(e){
    gsap.to(aim,{x:e.clientX/innerWidth-.5,y:e.clientY/innerHeight-.5,duration:.65,overwrite:true});
   }
   function draw(_,delta){
    if(!visible || document.hidden || disposed)return;
    const {active,paused}=control.current;
    if(last!==active || paused){
     gsap.to(uniforms.mode,{value:active,duration:paused?0:1.15,overwrite:true,ease:"power3.inOut"});
     uniforms.accent.value.set(agents[active][7]);
     last=active;
    }
    if(!paused)uniforms.clock.value+=Math.min(50,delta)*.00054;
    cloud.rotation.set(.69+aim.y*.7,aim.x*.8,.38+uniforms.clock.value*.22+uniforms.mode.value*.68);
    try {
     renderer.render(scene,camera);
     if(el.style.opacity!=="1")el.style.opacity="1";
    } catch {
     unavailable();
    }
   }
   function sync(){
    const canDraw=visible && !document.hidden && !disposed;
    const play=canDraw && !control.current.paused;
    if(running!==play){
     running=play;
     if(play){
      gsap.ticker.add(draw);
      window.addEventListener("pointermove",move);
     }else{
      gsap.ticker.remove(draw);
      window.removeEventListener("pointermove",move);
      gsap.killTweensOf([aim,uniforms.mode]);
      last=-1;
     }
    }
    // A paused model needs just one frame after a role or size change.
    if(canDraw && !play)draw(0,0);
   }
   refresh.current=sync;
   const resize=new ResizeObserver(()=>{
    const width=Math.min(960,Math.round(el.clientWidth*Math.min(devicePixelRatio,1.5)));
    if(!width || (width===el.width && width===el.height))return;
    renderer.setSize(width,width,false);
    uniforms.size.value=width/570;
    sync();
   });
   resize.observe(el);
   const observer=new IntersectionObserver(([entry])=>{
    visible=entry.isIntersecting;
    sync();
   });
   observer.observe(el);
   document.addEventListener("visibilitychange",sync);
   cleanup=()=>{
    refresh.current=null;
    sync();
    document.removeEventListener("visibilitychange",sync);
    observer.disconnect();
    resize.disconnect();
    geo.dispose();
    mat.dispose();
    renderer.dispose();
   };
  }).catch(unavailable);
  }
  return ()=>{
   disposed=true;
   el.removeEventListener("webglcontextlost",unavailable);
   preload.disconnect();
   cleanup?.();
  };
 },[onUnavailable]);
 return <div className="ax-orb" aria-hidden="true"><canvas ref={canvas}/></div>;
}

const routes = [
 ["Call transcript", "Sales policy", "Sales manager", "CRM", "Review the guarantee with the rep"],
 ["Phone log", "Callback details", "Leasing team", "Calendar", "Confirm a callback window"],
 ["Support inbox", "Order details", "Production lead", "Help desk", "Verify the finish and hold request"],
 ["Email", "Meeting details", "Account owner", "CRM", "Prepare the revised quote"],
 ["Team chat", "Onboarding guide", "HR coordinator", "HR portal", "Confirm the new hire’s office"],
 ["Order inbox", "Shipping details", "Order manager", "Order system", "Verify the delivery address"],
];

function Workflow({active, onChange}) {
 const [step,setStep] = useState(0);
 const [held,setHeld] = useState(false);
 const [previous,setPrevious] = useState(active);
 if(previous!==active){setPrevious(active);setStep(0);setHeld(false)}
 const [name,,,quote,flag,action] = agents[active];
 const [source,check,owner,tool,task] = routes[active];
 const nodes = [source,check,owner,tool];
 const titles = ["Request received",flag,"Review the proposal",held ? "Held for review" : "Draft task recorded"];
 const details = ["“"+quote+"”",name+" flagged this request for "+owner.toLowerCase()+" review.",action,
   held ? "The request stays with the reviewer. No task is added to the "+tool+"." : task+". Assigned to "+owner.toLowerCase()+" in this example."];
 return (
  <section id="flow">
   <small>Workflow simulator</small>
   <h3>Follow a request through your tools.</h3>
   <div className="ax-picker">
    <label>Choose an agent
     <select value={active} onChange={e=>onChange(Number(e.target.value))}>
      {agents.map(([label],i)=><option key={label} value={i}>{label}</option>)}
     </select>
    </label>
    <p>Sample data only. No accounts are connected.</p>
   </div>
   <ol className="ax-route" aria-label="Workflow progress">
    {nodes.map((node,i)=>(
     <li key={node} aria-current={step===i?"step":undefined} data-done={step>i}>
      <span aria-hidden="true">{step>i?"✓":"0"+(i+1)}</span>
      <div><small>{["Capture","Check","Review","Outcome"][i]}</small>
       <strong>{i===3&&held?"On hold":node}</strong></div>
     </li>
    ))}
   </ol>
   <div className="ax-console">
    <div aria-live="polite" aria-atomic="true">
     <small>{name}　/　Step {step+1} of 4</small>
     <h4>{titles[step]}</h4><p>{details[step]}</p>
    </div>
    <div className="ax-actions">
     <button className="ax-primary" onClick={()=>{
      setHeld(false);
      setStep((step+1)%4);
     }}>{["Check request →","Review action →","Simulate approval","Run again ↺"][step]}</button>
     {step===2&&<button onClick={()=>{setHeld(true);setStep(3)}}>Keep on hold</button>}
    </div>
   </div>
  </section>
 );
}

export default function AgentLab(){
 const [showCore,setShowCore]=useState(false);
 const [unavailable,setUnavailable]=useState(false);
 const viewingCore=showCore && !unavailable;
 const [active,setActive]=useState(0),[paused,setPaused]=useState(true);
 const [volume,setVolume]=useState(800),[minutes,setMinutes]=useState(8),[share,setShare]=useState(50),[rate,setRate]=useState(25),[cost,setCost]=useState(500);
 const root=useRef(null),sample=useRef(null);
 useEffect(()=>{
  const media=matchMedia("(prefers-reduced-motion: reduce)");
  function update(){setPaused(media.matches)}
  update();media.addEventListener("change",update);return ()=>media.removeEventListener("change",update);
 },[]);
 useEffect(()=>{
  if(paused || !sample.current || sample.current.getBoundingClientRect().bottom<0)return;
  const ctx=gsap.context(()=>{gsap.from(sample.current,{y:14,opacity:.15,duration:.48,ease:"power2.out"})},root);
  return ()=>ctx.revert();
 },[active,paused]);
 const [source,check,owner,tool,task]=routes[active];
 const a=agents[active],hours=volume*minutes*share/6000;
 const money=x=>x.toLocaleString("en-US",{style:"currency",currency:"USD",maximumFractionDigits:0});
 return <><Studio/><div ref={root} className="ax" style={{"--tone":a[7],"--role":a[7]}} data-still={paused}>
 <details className="ax-more" onToggle={e => {
   if (!e.currentTarget.open) setShowCore(false);
   window.dispatchEvent(new Event("resize"));
 }}>
 <summary>Explore six agent roles, approvals and integrations</summary>
 <section className="ax-stage" id="roles">
 <div className="ax-content">
 <small>Agent roles</small>
 <h2>See what each<br/><em>agent catches.</em></h2>
 <p>{a[2]}</p>
 <div className="ax-tabs" role="group" aria-label="Agent role">{agents.map(([name],i)=><button key={name} aria-pressed={i===active} onClick={()=>setActive(i)}>{name}</button>)}</div>
 <div className="ax-example" id="sample" ref={sample} aria-live="polite">
  <small>{a[0]} · Sample request</small>
  <blockquote>“{a[3]}”</blockquote>
  <strong>{a[4]}</strong>
 </div>
 </div>
 <div className="ax-preview">
  {!viewingCore ? <div className="ax-ticket" aria-live="polite">
   <header><Icon name={["search","mobile","agent","bolt","crm","stack"][active]} width={24} height={24}/>
    <strong>{tool} · Sample task</strong></header>
   <h3>{task}</h3>
   <dl>{[["Source",source],["Check",check],["Owner",owner]].map(([key,value])=>
    <div key={key}><dt>{key}</dt><dd>{value}</dd></div>)}</dl>
   <p>{a[5]}</p>
   <a href="#flow">Review this request →</a>
  </div> : <div className="ax-visual"><div className="ax-symbol" aria-hidden="true"><Icon name={["search","mobile","agent","bolt","crm","stack"][active]} width={30} height={30}/></div><Core active={active} paused={paused} onUnavailable={setUnavailable}/><button className="ax-motion" onClick={()=>setPaused(!paused)}>{paused?"▷ Play":"Ⅱ Pause"} motion</button></div>}
  {unavailable && <p role="status">The 3D view is unavailable. You can still review the sample task.</p>}
  <button className="ax-view" onClick={()=>{setUnavailable(false);setShowCore(!viewingCore)}}>
   {viewingCore?"Back to sample task":unavailable?"Retry 3D view":"View 3D model"}
  </button>
 </div>
 </section>

 <Workflow active={active} onChange={setActive}/>
 <IntegrationOrbit paused={paused} toggle={()=>setPaused(!paused)}/>
 </details>
 <Showcase/>
 <section id="value" className="ax-panel"><div><small>02　/　Value calculator</small><h3>What could you reclaim?</h3>
 {[[ "Tasks per month",volume,setVolume,0,5000,50],["Minutes per task",minutes,setMinutes,1,60,1],["Time saved (%)",share,setShare,0,100,5],["Hourly cost ($)",rate,setRate,0,150,1],["Monthly software cost ($)",cost,setCost,0,5000,50]].map(([name,value,set,min,max,step])=><label key={name}>{name}<b>{value}</b><input type="range" aria-label={name} min={min} max={max} step={step} value={value} onChange={e=>set(+e.target.value)}/></label>)}</div>
 <div className="ax-result" aria-live="polite"><small>Estimated monthly capacity</small><h3>{hours.toFixed(1)} hours</h3><hr/><small>Monthly value after software</small><h3>{money(hours*rate-cost)}</h3><p>Tasks × minutes × share saved ÷ 60 gives hours freed. Multiply by hourly cost and subtract software fees. This estimate excludes setup costs and assumes your team can reuse the time.</p></div>
 </section>
 </div></>
}
