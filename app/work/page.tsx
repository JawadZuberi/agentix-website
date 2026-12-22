import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { WorkGallery } from "@/components/WorkGallery";
import Link from "next/link";

import { cases } from "@/lib/content";
import { site } from "@/lib/site";

const projectCount = cases.length;
const serviceCount = new Set(cases.flatMap((c) => c.services)).size;

const workTitle = "Work — example projects";
const workDescription =
  "Explore concept projects for AI automation, software, ecommerce and business operations. Compare design approaches, workflows and project goals.";

export const metadata: Metadata = {
  title: workTitle,
  description: workDescription,
  alternates: { canonical: "/work" },
  openGraph: {
    type: "website",
    siteName: site.name,
    title: `${workTitle} · ${site.name}`,
    description: workDescription,
    url: `${site.url}/work`,
  },
  twitter: {
    card: "summary_large_image",
    title: `${workTitle} · ${site.name}`,
    description: workDescription,
  },
};

export default function WorkPage() {
  return (
    <>
      <PageHeader
        eyebrow="Work"
        title={<>Explore <span className="text-gradient">project concepts.</span></>}
        intro={`Browse ${projectCount} examples across ${serviceCount} service areas. Each scenario shows a possible approach. All figures are illustrative design targets.`}
      />
      <div className="container-x -mt-5 mb-8 flex flex-wrap gap-5 text-sm font-semibold text-indigo-800">
        <Link href="/playground">Test a workflow →</Link>
        <Link href="/compare">Compare automation methods →</Link>
        <Link href="/contact">Discuss your project →</Link>
      </div>
      <WorkGallery cases={cases} />
    </>
  );
}
