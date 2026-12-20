import AgentLab from "@/components/agentix/AgentLab";
import { Hero } from "@/components/Hero";
import { StatementMarquee } from "@/components/sections/StatementMarquee";
import { ProjectExamples, Consultation } from "@/components/agentix/Closing";
import { Faq } from "@/components/sections/Faq";
import { ContactForm } from "@/components/ContactForm";
import { servicesLd, faqLd, jsonLdScript } from "@/lib/jsonld";

export const metadata = { alternates: { canonical: "/" } };

export default function HomePage() {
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
      <Hero />
      <StatementMarquee />
      <AgentLab />
      <ProjectExamples />
      <Faq />
      <Consultation><ContactForm /></Consultation>
    </>
  );
}
