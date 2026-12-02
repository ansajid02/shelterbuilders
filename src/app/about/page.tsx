import type { Metadata } from "next";
import { PageHero } from "@/components/sections/PageHero";
import { Timeline } from "@/components/sections/Pages";
import { CtaCard, Numbers, Strips, Wall } from "@/components/sections/Shared";
import { IMG } from "@/lib/images";

export const metadata: Metadata = {
  title: "About",
  description: "Shelter Group has been crafting quality homes and vibrant communities across Navi Mumbai since 1999.",
};

export default function About() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "About" }]}
        title="Building homes | you can *trust.*"
        text="One of the leading real estate developers in Navi Mumbai, Shelter Group has been crafting quality homes and vibrant communities since 1999. Every home we build is a commitment — to quality construction, transparent dealings, and timely handover."
        chips={["Since 1999", "1,200+ units built", "100% on-time possession"]}
        img={IMG.aerial}
        note={{ k: "Our promise", p: "No compromise on materials. No delays. No excuses." }}
      />
      <Timeline />
      <Strips />
      <Numbers />
      <Wall />
      <CtaCard />
    </>
  );
}
