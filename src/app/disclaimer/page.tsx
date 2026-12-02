import type { Metadata } from "next";
import { PageHero } from "@/components/sections/PageHero";
import { Legal } from "@/components/sections/Pages";
import { legal } from "@/lib/data";

export const metadata: Metadata = { title: "Disclaimer" };

export default function Disclaimer() {
  return (
    <>
      <PageHero crumbs={[{ label: "Disclaimer" }]} title={legal.terms.title} text={legal.terms.intro} />
      <Legal kind="terms" />
    </>
  );
}
