import Image from "next/image";
import { Check, Globe, Layers, ListChecks, UsersRound } from "lucide-react";
import { ProjectActions } from "@/components/ui/ProjectActions";
import { ProjectStatus } from "@/components/ui/ProjectStatus";
import type { Project } from "@/data/projects";
import { reports } from "@/data/reports";
import type { ProjectReport } from "@/data/reports/types";

const imageSizes = "(min-width: 88rem) 680px, (min-width: 60rem) 48vw, (min-width: 40rem) calc(100vw - 3rem), calc(100vw - 2rem)";

export function FeaturedProject({ project, reverse = false }: { project: Project; reverse?: boolean }) {
  const study = project.caseStudy;
  if (!study) return null;

  const report: ProjectReport = reports[project.id];
  const host = project.liveUrl && new URL(project.liveUrl).hostname;
  const dimensions = study.coverSize;
  const titleId = project.id + "-title";
  const technologies = [
    ...(study.stack ?? []).map(({ name }) => name),
    ...(report.technologies ?? []).map(({ label }) => label),
  ];

  return (
    <article className="featured-project" data-project={project.id} data-reverse={reverse || undefined} aria-labelledby={titleId}>
      <div className="featured-project-main">
        <figure className="featured-project-media" data-work-sequence>
          <div className="featured-preview" data-work-reveal>
            {host && (
              <div className="featured-browser-bar" aria-hidden="true">
                <span className="featured-browser-dots"><span /><span /><span /></span>
                <span className="featured-browser-address"><Globe size={12} /> <span>{host}</span></span>
              </div>
            )}
            <div className="featured-preview-image" style={dimensions && { aspectRatio: dimensions.width + " / " + dimensions.height }}>
              <Image src={project.image} alt={project.imageAlt} fill sizes={imageSizes} />
            </div>
          </div>
          <figcaption data-work-reveal="next">{project.imageCaption}</figcaption>
        </figure>
        <div className="featured-project-copy">
          <div className="featured-project-intro" data-work-sequence>
            <div data-work-reveal>
              <p className="featured-project-category">{project.subtitle}</p>
              <h3 id={titleId}>{project.title}</h3>
              <ProjectStatus project={project} />
            </div>
            <p className="featured-project-overview" data-work-reveal="next">{report.summary}</p>
          </div>
          <div className="featured-project-brief" data-work-sequence>
            <div className="featured-project-field" data-work-reveal>
              <h4>Problem statement</h4>
              <p>{study.problem}</p>
            </div>
            <div className="featured-project-field" data-work-reveal="next">
              <h4>Project objective</h4>
              <p>{study.objective}</p>
            </div>
          </div>
          <ProjectActions project={project} className="featured-project-actions" />
        </div>
      </div>
      <div className="featured-project-details">
        <div className="featured-project-group" data-work-sequence>
          <div className="featured-project-field" data-work-reveal>
            <h4><UsersRound aria-hidden="true" size={18} />My role and contributions</h4>
            {study.role && <p className="featured-project-role">{study.role}</p>}
            <p>{report.responsibilities[0]}</p>
          </div>
          <div className="featured-project-field" data-work-reveal="next">
            <h4>Target users</h4>
            <p>{study.users}</p>
          </div>
        </div>
        <div className="featured-project-group" data-work-sequence>
          <div className="featured-project-field" data-work-reveal>
            <h4><ListChecks aria-hidden="true" size={18} />Key features and functionalities</h4>
            <ul className="featured-project-features" role="list">
              {report.features.map(({ label }) => (
                <li key={label}><Check aria-hidden="true" size={16} />{label}</li>
              ))}
            </ul>
          </div>
        </div>
        <div className="featured-project-group" data-work-sequence>
          <div className="featured-project-field" data-work-reveal>
            <h4><Layers aria-hidden="true" size={18} />Technology stack</h4>
            <p className="featured-project-tech">{technologies.join(" · ")}</p>
          </div>
          <div className="featured-project-field" data-work-reveal="next">
            <h4>Project outcomes</h4>
            <p>{report.outcomeSummary ?? report.impact}</p>
          </div>
        </div>
      </div>
    </article>
  );
}
