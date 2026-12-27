import { createFileRoute } from "@tanstack/react-router";
import { SiteNav } from "@/components/SiteNav";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { TechnicalFocus } from "@/components/sections/TechnicalFocus";
import { FeaturedProjects } from "@/components/sections/FeaturedProjects";

import { Skills } from "@/components/sections/Skills";
import { EducationExperience } from "@/components/sections/EducationExperience";
import { Contact } from "@/components/sections/Contact";

const title = "Dishan Panchigar — Digital & Mixed-Signal VLSI Engineer";
const description =
  "Portfolio of Dishan Panchigar: RISC-V & FFT RTL-to-GDSII ASICs, SKY130A mixed-signal Delta-Sigma ADC/DAC, 180 nm custom standard cells, KiCad PCBs, and embedded RF systems.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <>
      <SiteNav />
      <main>
        <Hero />
        <About />
        <TechnicalFocus />
        <FeaturedProjects />
        
        <Skills />
        <EducationExperience />
        <Contact />
      </main>
    </>
  );
}
