import { toolBrief } from "@/lib/toolLinks";
import { httpsEndpoint } from "@/lib/intake";
import { plannerBrief } from "@/lib/planner";
import type { Metadata } from "next";
import { project, cases, type Query } from "@/lib/journey";
import { serviceAgents } from "@/lib/serviceAgents";
import { ContactForm } from "@/components/ContactForm";
import { site } from "@/lib/site";
import { services } from "@/lib/content";
import "../company.css";

const pageTitle = "Contact — start a project";
const pageDescription =
  "Tell Agentix Solution the outcome you want. We'll scope the fastest sensible path to a shipped result — AI automation, agents, websites, mobile apps, software, SaaS, CRMs, and dashboards.";

export const metadata: Metadata = {
  title: pageTitle,
  description: pageDescription,
  alternates: { canonical: "/contact" },
  openGraph: {
    type: "website",
    siteName: site.name,
    title: `${pageTitle} · ${site.name}`,
    description: pageDescription,
    url: `${site.url}/contact`,
  },
  twitter: {
    card: "summary_large_image",
    title: `${pageTitle} · ${site.name}`,
    description: pageDescription,
  },
};

export default async function ContactPage({searchParams}: {
  searchParams: Promise<Query>;
}) {
  const calendar=httpsEndpoint(process.env.AGENTIX_BOOKING_URL);
  const params = await searchParams;
  const selected = services.find(item => item.slug === params.service);
  const agent = selected && serviceAgents[selected.slug];
  const sample = params.sample === "0" || params.sample === "1"
    ? agent?.examples[Number(params.sample)] : undefined;
  const {industry,product,branch,decision,advice,pick}=project(selected?.slug ?? "",params);
  const toolIntro=plannerBrief(params,selected?.slug) || toolBrief(params,selected?.slug);
  const intro = industry && product
    ? `I’d like to explore the ${product.title} demo for our ${industry.title} team. Can we discuss ${selected?.title} and how to connect our existing tools?`
    : product ? `I’d like to discuss the ${product.title} demo and how it could work with our existing tools.`
    : industry ? `I’d like to discuss a project for our team based on the ${industry.title} workflow example.`
    : selected && agent
    ? `I’m interested in ${selected.title}. I’d like to discuss how the ${agent.name.toLowerCase()}${sample ? " (" + sample.label + ")" : ""} could fit our process.`
    : "";
  const brief = toolIntro || [intro,
    industry && `Sample case · ${cases[industry.slug][branch][0]}`,
    industry?.slug==="healthcare" && branch===1 && pick && "Proposed sample time · "+pick,
    industry?.slug==="finance" && pick && "Invoice inspected · "+pick,
    industry?.slug==="real-estate" && pick && "Listing inspected · "+pick,
    industry && decision && (decision==="queue" ? "Demo decision · Queue proposal" : "Demo decision · Hold for review"),
    product && sample && "Service example · "+sample.label,
    advice && "Suggested pilot · "+advice
  ].filter(Boolean).join("\n");
  return (
    <div className="container-x co-page co-contact">
      <header>
        <span className="co-label">Free consultation</span>
        <h1>What would you like to <em>improve?</em></h1>
        <p>Tell us where work slows down, which tools you use and what a better outcome would look like. A short example is enough.</p>
      </header>
      <section id="enquiry" aria-label="Project enquiry">
        <ContactForm key={brief} initialService={selected?.title} initialMessage={brief} />
      </section>
      <aside>
        <h2>What happens next</h2>
        <ol className="co-list">
          <li><strong>Review your request</strong><p>We’ll check the requirements and email you to arrange a conversation.</p></li>
          <li><strong>Walk through the workflow</strong><p>On the call, we’ll identify the first useful change and where you need human approval.</p></li>
          <li><strong>Agree on scope</strong><p>If there’s a fit, we’ll outline deliverables, timing and costs before you commit.</p></li>
        </ol>
        {calendar && <a className="co-action" href={calendar} target="_blank" rel="noopener noreferrer">Choose a consultation time ↗</a>}
        <address>
          <a href={`mailto:${site.email}`}>{site.email}</a>
          <a href={`tel:${site.phone.replace(/\s/g,"")}`}>{site.phone}</a>
          <span>{site.location}</span>
        </address>
      </aside>
    </div>
  );
}
