import { ServiceArt } from "@/components/services/ServiceArt";
import { project, type Query } from "@/lib/journey";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { workflows } from "@/lib/workflows";
import { playbooks } from "@/lib/playbooks";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/Icon";
import { services, cases } from "@/lib/content";
import { site } from "@/lib/site";
import { jsonLdScript, breadcrumbLd } from "@/lib/jsonld";

import { ServiceGuide } from "@/components/services/ServiceGuide";

const summaries: Record<string, string> = {
  "ai-automation": "Automate lead routing, reporting and follow-ups across your existing tools. Explore workflow design and human approval steps.",
  "ai-agent-development": "Build AI agents for sales, support and internal operations. Connect your knowledge base and route exceptions to the right reviewer.",
  "website-development": "Plan a responsive business website with clear navigation, service pages and enquiry forms that connect to your sales process.",
  "software-development": "Replace spreadsheet handoffs with custom software for approvals, reporting and daily operations. Explore what the project includes.",
  "mobile-app-development": "Explore custom iOS and Android apps for customers and staff, from mobile interface design to backend integrations.",
  "saas-development": "Build subscription software with customer workspaces, billing, permissions and onboarding. See what goes into a SaaS project.",
  "crm-dashboard-development": "Bring leads and follow-up tasks into a custom CRM. Give each team a dashboard for its day-to-day decisions.",
  "api-integration": "Connect CRM, store and internal tools with API integrations that keep records in sync and flag failed transfers.",
  "digital-marketing": "Connect search campaigns, landing pages and conversion tracking so your team can follow enquiries from first click to sale.",
  "ecommerce-development": "Build an online store with checkout, payments and order tracking connected to inventory and fulfillment.",
};

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const s = services.find((x) => x.slug === slug);
  if (!s) return { title: "Service not found" };
  const title = s.title;
  const description = summaries[s.slug] ?? s.description;
  const url = `${site.url}/services/${s.slug}`;
  return {
    title,
    description,
    alternates: { canonical: `/services/${s.slug}` },
    openGraph: {
      type: "website",
      siteName: site.name,
      title: `${title} · ${site.name}`,
      description,
      url,
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} · ${site.name}`,
      description,
    },
  };
}

export default async function ServiceDetailPage({ params,searchParams }: Params & {searchParams:Promise<Query>}) {
  const { slug } = await params;
  const context=project(slug,await searchParams);
  const service = services.find((s) => s.slug === slug);
  if (!service) notFound();

  const idx = services.findIndex((s) => s.slug === slug);
  const next = services[(idx + 1) % services.length];
  const related = cases.filter((c) => service.relatedWork.includes(c.slug));

  const ld = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    description: service.description,
    provider: { "@type": "Organization", name: site.name, url: site.url },
    url: `${site.url}/services/${service.slug}`,
  };

  const breadcrumb = breadcrumbLd([
    { name: "Home", url: site.url },
    { name: "Services", url: `${site.url}/services` },
    { name: service.title, url: `${site.url}/services/${service.slug}` },
  ]);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdScript(ld)} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={jsonLdScript(breadcrumb)}
      />

      <header className="container-x sd-hero">
        <div>
          <Link href="/services">← All services</Link>
          <h1>{service.title}</h1>
          <p>{service.description}</p>
          <nav aria-label="On this service page">
            <a href="#agent-demo">Try the agent ↓</a>
            <a href="#roi">Estimate ROI</a>
            <a href="#implementation">Our process</a>
            <a href="#included">Deliverables</a>
          </nav>
        </div>
        <div className="sd-blueprint">
          <ServiceArt service={service}/>
          <div className="sd-label">The business problem</div>
          <p>{playbooks[slug].problem}</p>
          <ol>{workflows[slug].map((step, i) => (
            <li key={step}>
              <span><Icon name={i === 1 ? service.icon : i === 0 ? "stack" : "arrow"} className="size-5" /></span>
              {step}
            </li>
          ))}</ol>
        </div>
      </header>
      <ServiceGuide slug={service.slug} context={context} />

      <section id="included" className="container-x sd-guide sd-handover scroll-mt-28">
        <h2>Scope and handover</h2>
        <p>{service.bestFor}</p>
        <details><summary>What’s included</summary>
          <ul>{service.includes.map(item => <li key={item}>{item}</li>)}</ul>
        </details>
        <details><summary>What you receive</summary>
          <ul>{playbooks[slug].deliverables.map(item => <li key={item}>{item}</li>)}</ul>
        </details>
        <h2>Common questions</h2>
        {playbooks[slug].faq.map(([question, answer]) => (
          <details key={question}><summary>{question}</summary><p>{answer}</p></details>
        ))}
        {related.length > 0 && <details><summary>Related project concepts</summary>
          {related.map(item => <div key={item.slug}><Link href={`/work/${item.slug}`}>{item.title} →</Link></div>)}
        </details>}
      </section>

      {/* CTA + next service */}
      <section id="service-contact" className="container-x py-12">
        <div className="flex flex-col items-start justify-between gap-6 border-t border-line pt-10 sm:flex-row sm:items-center">
          <div>
            <p className="text-sm text-faint">Ready when you are</p>
            <h2 className="display mt-1 text-2xl font-bold sm:text-3xl">
              Let&rsquo;s scope your {service.title.toLowerCase()} project.
            </h2>
          </div>
          <Button href={"/contact?"+context.query+"#enquiry"} arrow>
            {service.cta}
          </Button>
        </div>
        <Link
          href={`/services/${next.slug}`}
          className="card-hover group mt-10 flex items-center justify-between rounded-3xl border border-line bg-surface/40 p-6"
        >
          <div>
            <p className="text-xs uppercase tracking-wider text-faint">Next service</p>
            <p className="display text-xl font-semibold">{next.title}</p>
          </div>
          <Icon
            name="arrow"
            className="size-6 text-fg transition-transform duration-300 group-hover:translate-x-1.5"
          />
        </Link>
      </section>
    </>
  );
}
