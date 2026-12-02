import type { Metadata } from "next";
import { Suspense } from "react";
import { PageHero } from "@/components/sections/PageHero";
import { ProjectGrid } from "@/components/sections/Commerce";
import { CtaCard, Numbers } from "@/components/sections/Shared";
import { projects } from "@/lib/data";

export const metadata: Metadata = {
  title: "Our Projects",
  description: "A legacy of homes across Navi Mumbai since 1999 — Shelter One, Shelter Riverside and 16 delivered projects from Kharghar to Taloja.",
};

export default function ProjectsPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Projects" }]}
        title="Our *portfolio.*"
        text="A legacy of homes across Navi Mumbai since 1999 — from Kharghar to Taloja. Every project we have built stands as a testament to quality, honesty and timely delivery."
        chips={["1 ongoing", "1 ready possession", `${projects.length - 2} delivered`]}
      />
      <Suspense>
        <ProjectGrid />
      </Suspense>
      <Numbers />
      <CtaCard />
    </>
  );
}
