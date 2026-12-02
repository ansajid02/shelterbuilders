import type { Metadata } from "next";
import { PageHero } from "@/components/sections/PageHero";
import { FaqPage } from "@/components/sections/Pages";

export const metadata: Metadata = { title: "Questions", description: "Shelter One, Shelter Riverside, RERA, site visits and brochures — answered." };

export default function Faq() {
  return (
    <>
      <PageHero crumbs={[{ label: "Questions" }]} title="Questions, *answered.*" text="Shelter One, Shelter Riverside, RERA, site visits and brochures. Search, or pick a topic." />
      <FaqPage />
    </>
  );
}
