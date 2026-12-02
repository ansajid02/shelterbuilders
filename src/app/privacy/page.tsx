import type { Metadata } from "next";
import { PageHero } from "@/components/sections/PageHero";
import { Legal } from "@/components/sections/Pages";
import { legal } from "@/lib/data";

export const metadata: Metadata = { title: "Privacy policy" };

export default function Privacy() {
  return (
    <>
      <PageHero crumbs={[{ label: "Privacy" }]} title={legal.privacy.title} text={legal.privacy.intro} />
      <Legal kind="privacy" />
    </>
  );
}
