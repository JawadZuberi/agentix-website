"use client";

import { useState } from "react";

export function Comparison({before,after,benefit,measure}:Record<"before"|"after"|"benefit"|"measure",string>) {
  const [assisted,setAssisted] = useState(true);
  return <section className="sd-change" aria-label="Compare workflows">
    <div>
      <div className="sd-switch" role="group" aria-label="Workflow type">
        <button type="button" aria-pressed={!assisted} onClick={()=>setAssisted(false)}>Manual</button>
        <button type="button" aria-pressed={assisted} onClick={()=>setAssisted(true)}>With AI</button>
      </div>
      <p aria-live="polite">{assisted ? after : before}</p>
    </div>
    <div><h3>How your team benefits</h3><p>{benefit}</p>
      <details><summary>How to measure impact</summary><p>{measure}</p></details>
    </div>
  </section>;
}
