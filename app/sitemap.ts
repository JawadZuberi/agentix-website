import type { MetadataRoute } from "next";
import { site } from "@/lib/site";
import { cases, services } from "@/lib/content";

import { products, industries } from "@/lib/catalog";
import { guides } from "@/lib/guides";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ["", "/services", "/work", "/about", "/contact",
    "/products", "/industries", "/insights", "/planner", "/playground", "/trust", "/compare",
    ...products.map(p=>"/products/"+p.slug),
    ...industries.map(i=>"/industries/"+i.slug),
    ...guides.map(g=>"/insights/"+g.slug)
  ].map(
    (path) => ({
      url: `${site.url}${path}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: path === "" ? 1 : 0.7,
    })
  );

  const work = cases.map((c) => ({
    url: `${site.url}/work/${c.slug}`,
    lastModified: new Date(),
    changeFrequency: "yearly" as const,
    priority: 0.6,
  }));

  const serviceDetail = services.map((s) => ({
    url: `${site.url}/services/${s.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  return [...routes, ...work, ...serviceDetail];
}
