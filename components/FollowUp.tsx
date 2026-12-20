import "./follow-up.css";

const amplitudes = [3,6,8,4,10,16,8,5,8,20,12,24,17,9,5,3,5,11,20,16,12,6,8,4,8,13,8,19,26,16,10,7,4,3,6,13,8,17,10,5,11,5,3,7,8,16,21,10,19,15,7,9,5,3,6,14,20,12,15,7,4,3,8,12,22,17,12,7,9,6,12,7,4,3];

export function FollowUp() {
  return (
    <figure className="ag-follow" aria-label="Sample sales call analysis and proposed CRM task">
      <div className="ag-report">
        <div className="ag-title"><strong>Sales call review</strong><span>Sample data</span></div>
        <div className="ag-record">
          <div className="ag-meta"><span>Customer · 01:42</span><span>04:16</span></div>
          <svg viewBox="0 0 444 56" aria-hidden="true">
            <defs>
              <linearGradient id="ag-audio" x1="0" x2="1">
                <stop stopColor="#2549dc"/><stop offset=".42" stopColor="#8238d7"/>
                <stop offset=".75" stopColor="#dc4171"/><stop offset="1" stopColor="#fc793b"/>
              </linearGradient>
            </defs>
            <path fill="none" stroke="url(#ag-audio)" strokeWidth="3.4" strokeLinecap="round"
              d={amplitudes.map((v,i)=>`M${i*6+3} ${28-v}v${2*v}`).join(" ")}/>
          </svg>
          <blockquote>“Could you send the <mark>revised quote</mark> before Friday’s meeting?”</blockquote>
        </div>
        <div className="ag-task">
          <div className="ag-meta"><span>CRM task</span><b>Needs approval</b></div>
          <strong>Send the revised quote</strong>
          <div className="ag-owner"><span>Alex · Sales</span><span>Due Thursday</span></div>
        </div>
      </div>
    </figure>
  );
}
