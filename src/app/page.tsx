import { Navbar } from "@/components/layout/Navbar";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { AreasOfExpertise } from "@/components/sections/AreasOfExpertise";
import { TechStack } from "@/components/sections/TechStack";

import { Projects } from "@/components/sections/Projects";
import { Journey } from "@/components/sections/Journey";
import { Certifications } from "@/components/sections/Certifications";
import { Testimonials } from "@/components/sections/Testimonials";
import { Contact } from "@/components/sections/Contact";

export default function Home() {
  return (
    <main className="min-h-screen bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-[#1c1813] via-[#050505] to-black text-white selection:bg-white/20">
      <Navbar />
      <Hero />
      <About />
      <AreasOfExpertise />
      <TechStack />

      <section className="relative overflow-hidden">
        <Projects />
      </section>

      <section className="relative overflow-hidden">
        <Journey />
      </section>
      <Testimonials />
      <Certifications />
      <Contact />
      <footer className="py-10 text-center text-[#C6BCAF] text-sm border-t border-white/5">
        <p className="tracking-wide">
          © {new Date().getFullYear()}{" "}
          <span className="text-white font-semibold">Vince Buladaco</span>.
          All rights reserved.
        </p>
        <p className="mt-2 text-xs text-white/30 tracking-widest uppercase">
          Designed & Built with precision
        </p>
      </footer>
    </main>
  );
}
