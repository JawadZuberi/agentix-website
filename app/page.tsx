import AgentLab from "@/components/agentix/AgentLab";
import { Hero } from "@/components/Hero";
import { StatementMarquee } from "@/components/sections/StatementMarquee";
import { AboutPreview } from "@/components/sections/AboutPreview";
import { WhyChooseUs } from "@/components/sections/WhyChooseUs";
import { Process } from "@/components/sections/Process";
import { FeaturedSolutions } from "@/components/sections/FeaturedSolutions";
import { ProjectExamples, Consultation } from "@/components/agentix/Closing";
import { Testimonials } from "@/components/sections/Testimonials";
import { Faq } from "@/components/sections/Faq";
import { ContactForm } from "@/components/ContactForm";
import { servicesLd, faqLd, jsonLdScript } from "@/lib/jsonld";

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
      <AboutPreview />
      <WhyChooseUs />
      <Process />
      <FeaturedSolutions />
      <ProjectExamples />
      <Testimonials />
      <Faq />
      <Consultation><ContactForm /></Consultation>
    </>
  );
}

