import { ArrowUpRight } from "lucide-react";
import { portfolioData } from "@/data/portfolio";

const projectLinks = new Map<string, { title: string; href: string }>([
  ...portfolioData.projects.map(({ id, title }) => [id, { title, href: `#${id}-project-title` }] as const),
  ...portfolioData.caseStudies.map(({ id, title }) => [id, { title, href: `#${id}-case-title` }] as const),
]);

export function Journey() {
  return (
    <section id="journey" className="section" aria-labelledby="journey-heading" tabIndex={-1}>
      <div className="site-container">
        <div className="section-head"><h2 id="journey-heading" className="section-title">Project journey</h2></div>
        <ol className="timeline">
          {portfolioData.journey.map(({ year, title, icon: Icon, description, achievements, projectIds }) => (
            <li className="timeline-entry" key={title}>
              <p className="timeline-year">{year}</p>
              <span className="timeline-marker" aria-hidden="true"><Icon size={18} /></span>
              <div className="timeline-content">
                <h3>{title}</h3>
                {description && <p>{description}</p>}
                {achievements.length > 0 && (
                  <ul className="content-list">{achievements.map((achievement) => <li key={achievement}>{achievement}</li>)}</ul>
                )}
                {projectIds.length > 0 && (
                  <ul className="timeline-links" aria-label="Related projects">
                    {projectIds.map((id) => {
                      const project = projectLinks.get(id);
                      return project && <li key={id}><a className="text-link" href={project.href}>{project.title} <ArrowUpRight aria-hidden="true" size={16} /></a></li>;
                    })}
                  </ul>
                )}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
