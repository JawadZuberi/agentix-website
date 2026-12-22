import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/lib/site";
import "../company.css";

const pageTitle = "About — AI Automation & Technology Development Agency";
const pageDescription =
  "Agentix Solution is an AI automation and technology development agency. We combine AI automation, custom software development, and premium design to help businesses replace manual work with intelligent, reliable systems.";

export const metadata: Metadata = {
  title: pageTitle,
  description: pageDescription,
  alternates: { canonical: "/about" },
  openGraph: {
    type: "website",
    siteName: site.name,
    title: pageTitle,
    description: pageDescription,
    url: `${site.url}/about`,
  },
  twitter: {
    card: "summary_large_image",
    title: pageTitle,
    description: pageDescription,
  },
};

export default function AboutPage() {
  return (
    <div className="container-x co-page co-about">
      <header>
        <div>
          <span className="co-label">About Agentix Solution · Karachi, Pakistan</span>
          <h1>Software built around <em>how you work.</em></h1>
          <p>We build AI agents, websites and business software. Our starting point is one real task your team handles every day, from reviewing a sales call to resolving an order issue.</p>
          <Link className="co-action" href="/contact">Talk through your project →</Link>
        </div>
        <figure>
          <div className="co-portrait" role="img" aria-label="Jawad Zuberi"><span>JZ</span></div>
          <figcaption><strong>Jawad Zuberi</strong><br/>CEO, Agentix Solution</figcaption>
        </figure>
      </header>
      <section className="co-method">
        <div>
          <span className="co-label">Our approach</span>
          <h2>From the first conversation to handover</h2>
          <p>We agree on what success means and who owns each decision before building the workflow.</p>
        </div>
        <ol className="co-list">
          <li><strong>Map the current process</strong><p>Walk us through one routine case and one exception. Together we identify the systems involved, access limits and the baseline to measure.</p></li>
          <li><strong>Test a working pilot</strong><p>Your team reviews sample outputs, checks failure cases and decides which actions require approval before a wider rollout.</p></li>
          <li><strong>Transfer control</strong><p>We agree on source code, access, documentation and training in the project scope. We plan for ongoing maintenance and a way to revert changes.</p></li>
        </ol>
      </section>
      <section className="co-example">
        <span className="co-label">Interactive example · Sales quality</span>
        <h2>What if a rep promises more than the offer includes?</h2>
        <p>Try the sample call. Compare the rep’s words with the approved offer and decide whether to flag the promise for coaching.</p>
        <Link href="/services/ai-agent-development#agent-demo">Review a sample call →</Link>
        <Link href="/work">Explore project concepts →</Link>
        <Link href="/trust">How we handle data →</Link>
      </section>
    </div>
  );
}
