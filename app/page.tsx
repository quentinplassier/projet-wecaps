import { CapsuleHero } from "@/components/three/CapsuleHero";
import { Concept } from "@/components/sections/Concept";
import { Stats } from "@/components/sections/Stats";
import { CapsuleSection } from "@/components/sections/CapsuleSection";
import { Experience } from "@/components/sections/Experience";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { Segments } from "@/components/sections/Segments";
import { Airports } from "@/components/sections/Airports";
import { Pricing } from "@/components/sections/Pricing";
import { Partners } from "@/components/sections/Partners";
import { Faq } from "@/components/sections/Faq";
import { FinalCta } from "@/components/sections/FinalCta";

export default function Home() {
  return (
    <>
      <CapsuleHero />
      <Concept />
      <Stats />
      <CapsuleSection />
      <Experience />
      <HowItWorks />
      <Segments />
      <Airports />
      <Pricing />
      <Partners />
      <Faq />
      <FinalCta />
    </>
  );
}
