import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Amenities, Brochure, Gallery, Location, ProjectView } from "@/components/sections/ProductView";
import { Related } from "@/components/sections/Commerce";
import { CtaCard, Wall } from "@/components/sections/Shared";
import { getProject, projects } from "@/lib/data";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const p = getProject((await params).slug);
  return p ? { title: `${p.name} — ${p.area}`, description: p.line } : {};
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const p = getProject((await params).slug);
  if (!p) notFound();
  return (
    <>
      <ProjectView p={p} />
      <Amenities p={p} />
      <Gallery p={p} />
      <Location p={p} />
      <Brochure p={p} />
      <Related exclude={p.slug} />
      {p.stage !== "delivered" && <Wall />}
      <CtaCard />
    </>
  );
}
