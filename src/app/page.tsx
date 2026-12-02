import { Hero } from "@/components/home/Hero";
import { Bento, Collage, Deck, Zoom } from "@/components/home/HomeA";
import { Curtain, Help, Sheets, Split } from "@/components/home/HomeB";
import { CtaCard, Numbers, Rev, Strips, Wall } from "@/components/sections/Shared";

export default function Home() {
  return (
    <>
      <Hero />
      <Collage />
      <Bento />
      <Zoom />
      <Deck />
      <Strips />
      <Rev>
        <Curtain />
      </Rev>
      <Sheets />
      <Numbers />
      <Wall />
      <Split />
      <Help />
      <CtaCard />
    </>
  );
}
