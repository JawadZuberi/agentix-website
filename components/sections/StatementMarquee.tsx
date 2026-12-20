import Link from "next/link";
import { Icon } from "@/components/Icon";
import { services } from "@/lib/content";
import "./capabilities.css";

const labels: Record<string, string> = {
  "ai-automation": "AI automation",
  "ai-agent-development": "AI agents",
  "website-development": "Websites",
  "software-development": "Software",
  "mobile-app-development": "Mobile apps",
  "saas-development": "SaaS",
  "crm-dashboard-development": "CRM & dashboards",
  "api-integration": "API integrations",
  "digital-marketing": "Digital marketing",
  "ecommerce-development": "Ecommerce",
};

const examples: Record<string, string> = {
  "ai-automation": "Route new leads",
  "ai-agent-development": "Review sales calls",
  "website-development": "Capture enquiries",
  "software-development": "Track approvals",
  "mobile-app-development": "Dispatch field teams",
  "saas-development": "Onboard subscribers",
  "crm-dashboard-development": "Spot overdue deals",
  "api-integration": "Sync orders",
  "digital-marketing": "Track ad leads",
  "ecommerce-development": "Manage returns",
};

export function StatementMarquee() {
  return (
    <nav id="services" style={{scrollMarginTop:96}} className="ag-directory" aria-label="Explore services">
      <div className="ag-directory-head">
        <h2>What we <span>build</span></h2>
        <Link href="/services" prefetch={false}>All services <Icon name="arrow" /></Link>
      </div>
      <ul>
        {services.map(({slug, icon, title}) => (
          <li key={slug}>
            <Link href={`/services/${slug}`} prefetch={false}>
              <span aria-hidden="true">
                <svg className="ag-plinth" viewBox="0 0 48 48">
                  <path d="M2 31 24 20 46 31 24 43Z" fill="currentColor" opacity=".14"/>
                  <path d="M2 24 24 13 46 24V30L24 41 2 30Z" fill="currentColor"/>
                  <path d="M2 24 24 35V41L2 30Z" fill="white" opacity=".38"/>
                  <path d="M2 24 24 13 46 24 24 35Z" fill="var(--wash)" stroke="currentColor"/>
                </svg>
                <Icon name={icon} />
              </span>
              <div>{labels[slug] ?? title}<small>{examples[slug]}</small></div>
              <Icon name="arrow" className="ag-dir-arrow" />
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
