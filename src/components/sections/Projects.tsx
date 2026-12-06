import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { FeaturedProject } from "@/components/ui/FeaturedProject";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { projects } from "@/data/projects";
import "./featured-work.css";

const featuredProjects = projects.filter((project) => project.featured);

export function Projects() {
  return (
    <section id="projects" className="section featured-work-section" aria-labelledby="projects-heading" tabIndex={-1}>
      <ScrollReveal scope="work" className="site-container featured-work-container">
        <div className="section-head featured-work-heading" data-work-sequence>
          <h2 id="projects-heading" className="section-title" data-work-reveal>Selected work</h2>
          <p data-work-reveal="next">IoT systems, business websites, and institutional software.</p>
        </div>
        <div className="featured-work">
          {featuredProjects.map((project, index) => (
            <FeaturedProject key={project.id} project={project} reverse={index % 2 === 1} />
          ))}
        </div>
        <div className="featured-work-action">
          <Link className="button button-primary" href="/projects">
            View all projects <ArrowRight aria-hidden="true" size={17} />
          </Link>
        </div>
      </ScrollReveal>
    </section>
  );
}
