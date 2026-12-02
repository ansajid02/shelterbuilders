import type { Metadata } from "next";
import { Suspense } from "react";
import { PageHero } from "@/components/sections/PageHero";
import { Enquiry } from "@/components/sections/Enquiry";
import { Help } from "@/components/home/HomeB";

export const metadata: Metadata = { title: "Enquire", description: "Find your perfect home — book a site visit at Shelter One or Shelter Riverside." };

export default function Contact() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Enquire" }]}
        title="Find your perfect *home.*"
        text="Four quick steps — your details, the project, your budget and your timeline. Our team will call you shortly."
        chips={["+91 91455 55559", "+91 91455 55558", "WhatsApp"]}
      />
      <Suspense>
        <Enquiry />
      </Suspense>
      <Help />
    </>
  );
}
