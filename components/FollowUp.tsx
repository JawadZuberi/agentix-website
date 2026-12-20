import "./follow-up.css";

export function FollowUp() {
  return (
    <figure className="ag-follow" aria-label="Example of a call becoming a follow-up task">
      <svg viewBox="0 0 560 520" aria-hidden="true" className="ag-ribbon">
        <defs>
          <linearGradient id="ag-thread" gradientUnits="userSpaceOnUse" x1="10" y1="180" x2="540" y2="340">
            <stop stopColor="#2747ec" />
            <stop offset=".38" stopColor="#6925d9" />
            <stop offset=".65" stopColor="#ce3187" />
            <stop offset="1" stopColor="#ff7629" />
          </linearGradient>
        </defs>
        <g fill="none" stroke="url(#ag-thread)" strokeWidth="1.6">
          {Array.from({ length: 45 }, (_, i) => (
            <path key={i} d={`M12 ${245+i} C98 ${60+i*6} 180 ${475-i*3} 280 260 S449 ${-15+i*11} 548 ${238+i}`} />
          ))}
        </g>
        <path className="ag-signal" d="M12 262 C98 162 180 424 280 260 S449 172 548 255" stroke="white" fill="none" strokeWidth="3" strokeLinecap="round" strokeDasharray="16 700" />
      </svg>
      <div className="ag-call">
        <div className="ag-caption">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 10v4m5-9v14m5-17v20m5-16v12m5-8v4"/></svg>
          Call transcript · 10:42 AM
        </div>
        <p>“Could you send the revised<br/>quote before Friday?”</p>
      </div>
      <div className="ag-sound" aria-hidden="true">{[6,10,17,8,12,22,16,7,13,18,9,5,11,16,8,21,13,7,11,5].map((h,i)=><i key={i} style={{height:h+"%"}} />)}</div>
      <div className="ag-knot" aria-hidden="true">
        <svg viewBox="0 0 48 48"><path fill="white" d="M24 5 44 41H33L24 24 15 41H4Z"/></svg>
      </div>
      <div className="ag-task">
        <div className="ag-caption">
          <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><path d="m7 12 3.5 3.5L17 9"/></svg>
          Ready for review
        </div>
        <p>Send the revised quote</p>
        <div className="ag-meta"><span>Sales team</span><span>Due Thursday</span></div>
      </div>
    </figure>
  );
}
