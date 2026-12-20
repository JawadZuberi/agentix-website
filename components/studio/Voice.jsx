"use client";
import { useEffect, useRef, useState } from "react";
import "./conversation.css";

const transcript = [
  ["Caller", "Hi, it’s Maya. Could you revise the quote for five hundred copies?"],
  ["Agent", "Of course. Do you have a deadline in mind?"],
  ["Caller", "Please email it by Thursday, before our Friday meeting."],
  ["Agent", "I’ll ask Alex to review the price and send the updated quote."]
];

export default function Voice() {
  const [line,setLine] = useState(-1);
  const [playing,setPlaying] = useState(false);
  const [silent,setSilent] = useState(false);
  const run = useRef(null);
  useEffect(()=>()=>run.current?.(),[]);

  function play(textOnly) {
    run.current?.();
    const synth = !textOnly && window.speechSynthesis;
    let audio = Boolean(synth && window.SpeechSynthesisUtterance);
    let stopped = false, timer, speaking = false;
    run.current = () => {
      stopped = true;
      clearTimeout(timer);
      if (speaking) synth.cancel();
    };
    setPlaying(true);
    setSilent(!audio);
    function read(index) {
      if (stopped) return;
      if (index === transcript.length) {
        setPlaying(false);
        return;
      }
      setLine(index);
      let finished = false;
      function next() {
        if (finished || stopped) return;
        finished = true;
        speaking = false;
        clearTimeout(timer);
        read(index + 1);
      }
      function captions() {
        if (finished || stopped || !audio) return;
        audio = false;
        setSilent(true);
        clearTimeout(timer);
        if (speaking) synth.cancel();
        speaking = false;
        timer = setTimeout(next, 3600);
      }
      if (!audio) {
        timer = setTimeout(next, 3600);
        return;
      }
      try {
        const utterance = new SpeechSynthesisUtterance(transcript[index][1]);
        utterance.lang = "en-US";
        utterance.pitch = index % 2 ? 0.85 : 1.15;
        utterance.onend = () => { if (audio) next(); };
        utterance.onerror = captions;
        timer = setTimeout(captions, 12000);
        speaking = true;
        synth.speak(utterance);
      } catch { captions(); }
    }
    read(0);
  }

  return <div className="cv-grid">
    <div className="cv-dialog">
      <div className="cv-head"><strong>Quote request</strong><span className="cv-tag">Sample call</span></div>
      <div className="cv-controls">
        <button type="button" className="cv-primary" onClick={()=>{if(playing){run.current?.();setPlaying(false);setLine(-1);}else play(false);}}>
          {playing ? "■ Stop" : line < 0 ? "▶ Play call" : "▶ Replay call"}
        </button>
        {!playing && <button type="button" onClick={()=>play(true)}>Text only</button>}
      </div>
      <div className="cv-mode" role="status">{line < 0 ? "Uses your browser’s voice when available." : (silent?"Silent transcript":"Synthetic voices") + (playing?" · "+(line+1)+" of 4":" · Complete")}</div>
      {transcript.map(([who,text],i)=><div className="cv-line cv-turn" key={i} aria-current={playing && line===i ? "step" : undefined}><b>{who}</b>{text}</div>)}
    </div>
    <div className="cv-panel" aria-live="polite">
      <span className="cv-tag">Call notes</span>
      <h3>CRM task</h3>
      <dl>
        <dt>Request</dt><dd>{line>=0?"Maya · Quote for 500 copies":"Waiting for caller"}</dd>
        <dt>Delivery</dt><dd>{line>=2?"Email by Thursday":"Pending"}</dd>
        <dt>Owner</dt><dd>{line>=3?"Alex · Sales":"Unassigned"}</dd>
      </dl>
      {line>=3 && <div className="cv-note">Draft for review · Confirm pricing and email Maya before Friday’s meeting.</div>}
    </div>
  </div>;
}
