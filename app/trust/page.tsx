import Link from "next/link";
import { meta } from "@/components/explore/Hub";
import { site } from "@/lib/site";

export const metadata=meta("/trust","Trust center and data handling","See how Agentix handles demo inputs, project enquiries, model requests and human review before a pilot.");
export default function Trust(){
  return <div className="container-x explore ex-reading">
    <header className="ex-heading"><span>Trust center</span>
      <h1>What happens to your information?</h1>
      <p>Use fictional examples to explore the site. Before a project uses real records, agree on access, retention and who can approve an action.</p>
    </header>
    <nav className="ex-links" aria-label="Trust topics"><a href="#demos">Demo inputs</a><a href="#enquiries">Enquiries</a><a href="#pilot">Pilot controls</a><a href="#use">Site use</a></nav>
    <section id="demos" className="ex-section">
      <h2>Demo inputs and reports</h2>
      <p>The playground’s local tools use rules and templates in your browser. Where model analysis is enabled, choosing that option sends your text through our server to the configured model provider. Use fictional text only. Voice playback uses your browser’s speech service, which may process audio remotely.</p>
      <p>Selected examples, review decisions and planner choices can appear in page URLs, browser history and hosting logs. Check a link before sharing it. Downloaded reports stay on your device until you share or remove them.</p>
    </section>
    <section id="enquiries" className="ex-section">
      <h2>Project enquiries</h2>
      <p>We use the name, email, project message and optional details you submit to assess your request and follow up. The form sends an email through Resend. When configured, a copy goes to our CRM and you may receive a receipt. Booking links open a separate scheduling service.</p>
      <p>Keep passwords, patient records, payment details and confidential documents out of the form. Ask us about storage, correction or deletion at <a href={"mailto:"+site.email}>{site.email}</a>.</p>
      <p>Our hosting provider processes request information to serve the site. When site measurement is enabled, we record page categories, performance measurements, browser error counts and enquiry events. These events exclude form text and query strings.</p>
    </section>
    <section id="pilot" className="ex-section">
      <h2>What to verify before launch</h2>
      <ol>
        <li><span>01</span><p>Specify which records each integration can read and whether it needs write access. Test with anonymized examples first.</p></li>
        <li><span>02</span><p>Assign an approver for ambiguous records, customer messages and changes to payments or appointments.</p></li>
        <li><span>03</span><p>Agree on retention, deletion, audit access and rollback. Test what happens when a connection fails or a request arrives twice.</p></li>
      </ol>
    </section>
    <section id="use" className="ex-section">
      <h2>Using examples and estimates</h2>
      <p>Project concepts illustrate possible designs. Figures in calculators and proposals are planning assumptions. Verify generated suggestions with a qualified reviewer before acting. Scope, fees, permissions and delivery dates require a separate agreement.</p>
      <div className="ex-links"><Link href="/planner">Plan a pilot →</Link><Link href="/contact">Ask a question →</Link></div>
    </section>
  </div>;
}
