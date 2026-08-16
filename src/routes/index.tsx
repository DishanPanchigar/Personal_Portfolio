import { createFileRoute } from "@tanstack/react-router";
import { SiteNav } from "@/components/SiteNav";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { TechnicalFocus } from "@/components/sections/TechnicalFocus";
import { FeaturedProjects } from "@/components/sections/FeaturedProjects";

import { Skills } from "@/components/sections/Skills";
import { EducationExperience } from "@/components/sections/EducationExperience";
import { Contact } from "@/components/sections/Contact";

const title = "Dishan Panchigar — Digital Hardware & VLSI Engineer";
const description =
  "Portfolio of Dishan Panchigar: RISC-V processor design, RTL development, ASIC implementation with open-source EDA, physical design, embedded systems and IoT.";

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
