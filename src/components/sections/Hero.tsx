import Image from "next/image";
import { ArrowDownRight, MapPin } from "lucide-react";
import { portfolioData } from "@/data/portfolio";

export function Hero() {
  const { personal } = portfolioData;

  return (
    <section id="top" className="hero" aria-labelledby="hero-heading" tabIndex={-1}>
      <div className="site-container hero-grid">
        <div className="hero-copy">
          <h1 id="hero-heading">{personal.name}</h1>
          <p className="hero-role">{personal.title}</p>
          <p className="hero-subtitle">{personal.subtitle}</p>
          <div className="hero-actions">
            <a className="button button-primary" href="#projects">View selected work <ArrowDownRight aria-hidden="true" size={18} /></a>
            <a className="button" href="#contact">Let&apos;s talk</a>
          </div>
        </div>
        <figure className="hero-visual">
          <div className="hero-portrait">
            <Image src={personal.profileImage} alt={`Portrait of ${personal.name}`} fill fetchPriority="high" sizes="(max-width: 439px) calc(100vw - 40px), (max-width: 767px) 400px, (max-width: 1199px) 36vw, 432px" />
          </div>
          <figcaption className="hero-caption">
            <span><MapPin aria-hidden="true" size={16} />{personal.location}</span>
            <span className="availability">{personal.availability}</span>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
