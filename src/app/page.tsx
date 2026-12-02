import { ArrowUp } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { AreasOfExpertise } from "@/components/sections/AreasOfExpertise";
import { TechStack } from "@/components/sections/TechStack";
import { Projects } from "@/components/sections/Projects";
import { Journey } from "@/components/sections/Journey";
import { Certifications } from "@/components/sections/Certifications";
import { Contact } from "@/components/sections/Contact";
import { portfolioData } from "@/data/portfolio";

export default function Home() {
  return (
    <>
      <Navbar name={portfolioData.personal.name} />
      <main id="main-content" tabIndex={-1}>
        <Hero />
        <Projects />
        <AreasOfExpertise />
        <About />
        <TechStack />
        <Journey />
        <Certifications />
        <Contact />
      </main>
      <footer className="site-footer">
        <div className="site-container footer-inner">
          <p>© {new Date().getFullYear()} {portfolioData.personal.name}. All rights reserved.</p>
          <a className="text-link" href="#top">Back to top <ArrowUp aria-hidden="true" size={16} /></a>
        </div>
      </footer>
    </>
  );
}
