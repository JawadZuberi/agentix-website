import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";
import { serviceAgents } from "@/lib/serviceAgents";
import { workflows } from "@/lib/workflows";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/Icon";
import { Faq } from "@/components/sections/Faq";
import { services } from "@/lib/content";
import { servicesLd, faqLd, jsonLdScript } from "@/lib/jsonld";
import { site } from "@/lib/site";

const pageTitle = "Services — AI automation, web, mobile, software & growth";
const pageDescription = "Explore Agentix Solution’s AI agents, workflow automation, software, websites and mobile apps. Compare services and request a free consultation.";

export const metadata: Metadata = {
  title: pageTitle,
  description: pageDescription,
  alternates: { canonical: "/services" },
  openGraph: {
    type: "website",
    siteName: site.name,
    title: `${pageTitle} · ${site.name}`,
    description: pageDescription,
    url: `${site.url}/services`,
  },
  twitter: {
    card: "summary_large_image",
    title: `${pageTitle} · ${site.name}`,
    description: pageDescription,
  },
};

export default function ServicesPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={jsonLdScript(servicesLd())}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={jsonLdScript(faqLd())}
      />

      <PageHeader
        eyebrow="Services"
        title={<>What do you want to <span className="text-gradient">build?</span></>}
        intro="Compare ten services through everyday tasks. Try a sample agent or explore how we’d implement it for your team."
      />
      <section className="container-x grid gap-4 pb-12 md:grid-cols-2" aria-label="Compare services">
        {services.map(s => (
          <article key={s.slug} id={s.slug}
            className="relative flex min-w-0 scroll-mt-28 flex-col gap-4 rounded-3xl border border-line bg-white p-5 transition-colors hover:border-indigo-400 focus-within:border-indigo-700 sm:p-7">
            <div className="flex items-center gap-3">
              <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-grad text-white">
                <Icon name={s.icon} className="size-6" />
              </span>
              <h2 className="display text-xl font-semibold leading-tight sm:text-2xl">{s.title}</h2>
            </div>
            <p className="text-sm leading-relaxed text-muted">{s.tagline}</p>
            <p className="mt-auto rounded-xl bg-violet-50 p-3 text-sm leading-relaxed text-violet-950">
              <span className="mb-1 block text-xs font-semibold uppercase tracking-wide text-violet-800">Example workflow</span>
              {workflows[s.slug].join(" → ")}
            </p>
            <div className="flex flex-wrap items-center justify-between gap-x-5 text-sm font-semibold text-indigo-800">
              <Link href={`/services/${s.slug}`} aria-label={`Explore ${s.title}`} prefetch={false}
                className="py-3 after:absolute after:inset-0 hover:underline">Service details →</Link>
              <Link href={`/services/${s.slug}#agent-demo`} prefetch={false}
                className="relative z-10 py-3 hover:underline">Try the {serviceAgents[s.slug].name.toLowerCase()} →</Link>
            </div>
          </article>
        ))}
      </section>
      <section className="container-x pb-10">
        <h2 className="display text-2xl font-semibold">How we work together</h2>
        <p className="mt-3 max-w-3xl leading-relaxed text-muted">Start with a discovery sprint to map the problem, agree on a fixed scope for a specific build, or choose ongoing support for an existing automation.</p>
        <Link className="mt-4 inline-block font-medium text-indigo-800 underline" href="/work">Browse example projects →</Link>
      </section>

      <div className="container-x">
        <div className="card-hover shine flex flex-col items-start justify-between gap-6 overflow-hidden rounded-3xl border-grad p-8 sm:flex-row sm:items-center sm:p-10">
          <div>
            <p className="text-sm text-faint">One partner for every digital system</p>
            <h2 className="display mt-1 text-2xl font-bold sm:text-3xl">
              Let&rsquo;s scope the right solution for your business.
            </h2>
          </div>
          <Button href="/contact" arrow>
            Start your project
          </Button>
        </div>
      </div>

      <Faq />
    </>
  );
}
