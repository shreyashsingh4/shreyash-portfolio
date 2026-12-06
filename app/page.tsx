import { Hero } from "@/components/sections/Hero";
import { Highlights } from "@/components/sections/Highlights";
import { EngineeringVisuals } from "@/components/sections/EngineeringVisuals";
import { About } from "@/components/sections/About";
import { Skills } from "@/components/sections/Skills";
import { Experience } from "@/components/sections/Experience";
import { Projects } from "@/components/sections/Projects";
import { Research } from "@/components/sections/Research";
import { Education } from "@/components/sections/Education";
import { Certifications } from "@/components/sections/Certifications";
import { Leadership } from "@/components/sections/Leadership";
import { Contact } from "@/components/sections/Contact";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Highlights />
      <EngineeringVisuals />
      <About />
      <Skills />
      <Experience />
      <Projects />
      <Research />
      <Education />
      <Certifications />
      <Leadership />
      <Contact />
    </>
  );
}
