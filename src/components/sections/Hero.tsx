import { Barlow_Condensed } from "next/font/google";
import Image from "next/image";
import Link from "next/link";
import { ArrowDownRight, ArrowUpRight, MapPin } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { projects } from "@/data/projects";
import { HeroLighting } from "./HeroLighting";
import "./hero.css";

const heroDisplay = Barlow_Condensed({
  subsets: ["latin"],
  weight: "800",
  variable: "--font-hero-display",
  display: "swap",
});

const documentedProjectCount = projects.filter((project) => project.caseStudy).length;

export function Hero() {
  const { personal, heroExperience } = portfolioData;

  return (
    <section id="top" className={`hero ${heroDisplay.variable}`} aria-labelledby="hero-heading" tabIndex={-1}>
      <div className="site-container hero-grid">
        <div className="hero-intro">
          <div className="hero-title">
            <p className="hero-greeting">Hi, I’m</p>
            <h1 id="hero-heading">
              {personal.heroName.given}<br />{personal.heroName.family}
            </h1>
            <p className="hero-role">{personal.title}</p>
          </div>
          <div className="hero-bio">
            <p>{personal.bio}</p>
            <p className="hero-location"><MapPin aria-hidden="true" size={17} /> {personal.location}</p>
            <div className="hero-actions">
              <a className="button button-primary" href="#projects">View selected work <ArrowDownRight aria-hidden="true" size={17} /></a>
              <a className="button" href="#contact">Let&apos;s talk</a>
            </div>
          </div>
        </div>
        <div className="hero-portrait-stage">
          <HeroLighting />
          <div className="hero-portrait">
            <Image
              src={personal.profileImage}
              alt={personal.name + " in a cream barong"}
              width={960}
              height={1200}
              loading="eager"
              fetchPriority="high"
              sizes="(min-width: 78rem) 672px, (min-width: 64rem) 56vw, (min-width: 48rem) 528px, 448px"
            />
          </div>
        </div>
        <aside className="card hero-highlights" aria-label="Professional highlights">
          <ul role="list">
            <li>
              <Link href="/projects" className="hero-highlight-metric hero-project-link">
                <strong className="hero-highlight-value">{documentedProjectCount}</strong>
                <span className="hero-highlight-label">Documented projects <ArrowUpRight aria-hidden="true" size={15} /></span>
              </Link>
            </li>
            <li className="hero-highlight-copy">
              <strong className="hero-highlight-title">IT Instructor</strong>
              <span className="hero-highlight-caption">{personal.instructorEmployer}</span>
              <span className="hero-highlight-caption">{personal.instructorPeriod}</span>
            </li>
            <li className="hero-highlight-copy">
              <strong className="hero-highlight-title">{personal.education.credential}</strong>
              <span className="hero-highlight-caption">{personal.education.institution}</span>
              <span className="hero-highlight-caption">{personal.education.currentStudy}</span>
            </li>
            <li className="hero-highlight-metric">
              <strong className="hero-highlight-value">{heroExperience.years}</strong>
              <div className="hero-highlight-copy">
                <strong className="hero-highlight-label">Years of experience</strong>
                <span className="hero-highlight-caption">{heroExperience.context}</span>
              </div>
            </li>
          </ul>
        </aside>
      </div>
    </section>
  );
}
