import Image from "next/image";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import type { ReactNode } from "react";
import { portfolioData } from "@/data/portfolio";

type Project = (typeof portfolioData.projects)[number];

const twoColumnSizes = "(min-width: 40rem) calc((100vw - 5.25rem) / 2), calc(100vw - 2.5rem)";
const cardSizes = {
  "case-study": `(min-width: 86rem) 414px, (min-width: 64rem) calc((100vw - 8.5rem) / 3), ${twoColumnSizes}`,
  "project-card": `(min-width: 86rem) 630px, (min-width: 64rem) calc((100vw - 7.25rem) / 2), ${twoColumnSizes}`,
};

type WorkCardProps = {
  variant: keyof typeof cardSizes;
  headingId: string;
  title: string;
  context: string;
  description: string;
  image: string | null;
  imageAlt: string;
  children: ReactNode;
};

function WorkCard({ variant, headingId, title, context, description, image, imageAlt, children }: WorkCardProps) {
  const Heading = variant === "case-study" ? "h3" : "h4";

  return (
    <article className={`card work-card ${variant}`} aria-labelledby={headingId}>
      {image && (
        <div className="work-card-media">
          <Image src={image} alt={imageAlt} fill sizes={cardSizes[variant]} />
        </div>
      )}
      <div className="work-card-body">
        <div>
          <p className="eyebrow">{context}</p>
          <Heading className="work-card-title" id={headingId} tabIndex={-1}>{title}</Heading>
        </div>
        <p className="work-card-description">{description}</p>
        <div className="work-card-footer">{children}</div>
      </div>
    </article>
  );
}

function WorkTags({ label, tags }: { label: string; tags: string[] }) {
  return (
    <ul className="tag-list" aria-label={label}>
      {tags.map((tag) => <li className="tag" key={tag}>{tag}</li>)}
    </ul>
  );
}

function ProjectDetails({ project, children }: { project: Project; children?: ReactNode }) {
  return (
    <>
      <details className="project-details">
        <summary aria-label={`Project highlights for ${project.title}`}>Project highlights <ChevronDown aria-hidden="true" size={16} /></summary>
        <ul className="content-list">
          {project.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}
        </ul>
        {children}
      </details>
      {project.liveUrl && project.liveUrl !== "#" && (
        <a className="text-link" href={project.liveUrl} target="_blank" rel="noopener noreferrer">Live site <ArrowUpRight aria-hidden="true" size={16} /></a>
      )}
      {project.githubUrl && project.githubUrl !== "#" && (
        <a className="text-link" href={project.githubUrl} target="_blank" rel="noopener noreferrer">Source code <ArrowUpRight aria-hidden="true" size={16} /></a>
      )}
    </>
  );
}

export function Projects() {
  const projectsById = new Map(portfolioData.projects.map((project) => [project.id, project]));
  const caseStudyIds = new Set(portfolioData.caseStudies.map(({ id }) => id));
  const otherProjects = portfolioData.projects.filter(({ id }) => !caseStudyIds.has(id));

  return (
    <section id="projects" className="section section-alt" aria-labelledby="projects-heading" tabIndex={-1}>
      <div className="site-container">
        <div className="section-head">
          <h2 id="projects-heading" className="section-title">Selected work</h2>
        </div>
        <div className="work-grid case-study-grid">
          {portfolioData.caseStudies.map((study) => {
            const project = projectsById.get(study.id);

            return (
              <WorkCard
                key={study.id}
                variant="case-study"
                headingId={`${study.id}-case-title`}
                title={study.title}
                context={study.category}
                description={study.statement}
                image={study.image}
                imageAlt={study.imageAlt}
              >
                <WorkTags label="Capabilities" tags={study.capabilities} />
                {project && (
                  <ProjectDetails project={project}>
                    <div className="project-details-technologies">
                      <p className="eyebrow">Technologies</p>
                      <WorkTags label="Technologies" tags={project.tags} />
                    </div>
                  </ProjectDetails>
                )}
              </WorkCard>
            );
          })}
        </div>
        <section className="other-projects" aria-labelledby="more-projects-heading">
          <h3 className="subsection-title" id="more-projects-heading">More projects</h3>
          <div className="work-grid project-grid">
            {otherProjects.map((project) => (
              <WorkCard
                key={project.id}
                variant="project-card"
                headingId={`${project.id}-project-title`}
                title={project.title}
                context={project.subtitle}
                description={project.description}
                image={project.image}
                imageAlt={project.imageAlt}
              >
                <WorkTags label="Technologies" tags={project.tags} />
                <ProjectDetails project={project} />
              </WorkCard>
            ))}
          </div>
        </section>
        <a className="text-link mt-6" href="#contact">Discuss a similar project <ArrowUpRight aria-hidden="true" size={16} /></a>
      </div>
    </section>
  );
}
