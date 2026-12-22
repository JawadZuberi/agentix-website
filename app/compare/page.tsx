import Link from "next/link";
import { meta } from "@/components/explore/Hub";

export const metadata=meta("/compare","Rules, AI agents or human review?","Compare three approaches to business automation with real-world examples, decision criteria and pilot checks.");
const paths=[
  ["Rules","The same inputs always lead to the same action.","A form already contains the customer ID, assigned rep and region. Route it to that rep and suppress a duplicate submission.","Change the territory rule and replay last week’s sample. Inspect every changed assignment.","/products/lead-automation"],
  ["AI assistance","People describe the same request in different ways.","A caller asks to move a visit and mentions a new address. Extract the requested change and show the dispatcher the original wording.","Compare names, dates and addresses against staff notes. Separate missing details from incorrect guesses.","/products/voice-agent?industry=local-businesses"],
  ["Human review","A mistake would change a balance, promise or obligation.","Two open invoices match one payment. Show the evidence for each and leave posting to the person responsible.","Send an ambiguous payment through the queue. Verify that it stays unallocated until someone records a decision.","/industries/finance"]
];
export default function Compare(){
  return <div className="container-x explore">
    <header className="ex-heading"><span>Decision guide</span><h1>Which steps should you automate?</h1>
      <p>Start with the decision a person makes today. Check whether the inputs are consistent, what a mistake would cost and who can reverse it.</p></header>
    <div className="ex-cards">{paths.map(([title,fit,example,test,href])=>
      <Link key={title} href={href}><span className="ex-index">{title}</span><h2>{fit}</h2><p>{example}</p><p className="mt-4">{test}</p><strong>Try this example →</strong></Link>)}</div>
    <section className="ex-section mt-10"><h2>Combine all three in a returns workflow</h2>
      <div className="lab-flow">
        <div><b>01 · Rules</b>Find the order, check the delivery date and flag repeat claims.</div>
        <div><b>02 · AI assistance</b>Summarize the customer’s description and identify missing evidence.</div>
        <div><b>03 · Human review</b>Decide whether a damaged item qualifies for an exception and approve the reply.</div>
      </div>
      <p>Time the full path, including exceptions. Compare corrections per hundred requests and the age of the oldest open case before expanding the pilot.</p>
      <div className="ex-links"><Link href="/industries/ecommerce">Try a return →</Link><Link href="/planner">Scope a pilot →</Link></div>
    </section>
  </div>;
}
