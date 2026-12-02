import Image from "next/image";
import { portfolioData } from "@/data/portfolio";

export function About() {
  return (
    <section id="about" className="section" aria-labelledby="about-heading" tabIndex={-1}>
      <div className="site-container about-grid">
        <div className="about-copy">
          <h2 id="about-heading" className="section-title">About</h2>
          <p>{portfolioData.personal.bio}</p>
          <p>{portfolioData.about.journey}</p>
          <a className="text-link mt-4" href="#tech-stack">Explore my tech stack</a>
        </div>
        <div className="about-image">
          <Image src="/assets/vince_on_chair.webp" alt="Vince Buladaco seated in a woven chair" fill sizes="(max-width: 399px) calc(100vw - 40px), 360px" />
        </div>
      </div>
    </section>
  );
}
