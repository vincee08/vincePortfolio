import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { AreasOfExpertise } from "@/components/sections/AreasOfExpertise";
import { TechStack } from "@/components/sections/TechStack";
import { Projects } from "@/components/sections/Projects";
import { Journey } from "@/components/sections/Journey";
import { Certifications } from "@/components/sections/Certifications";
import { Contact } from "@/components/sections/Contact";

export default function Home() {
  return (
    <main id="main-content" tabIndex={-1}>
      <Hero />
      <About />
      <Projects />
      <AreasOfExpertise />
      <TechStack />
      <Journey />
      <Certifications />
      <Contact />
    </main>
  );
}
