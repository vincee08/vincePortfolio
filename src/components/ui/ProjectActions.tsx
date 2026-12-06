import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { caseStudyPath, type Project } from "@/data/projects";

export function LiveProjectLink({ project }: { project: Project }) {
  if (project.visibility !== "public") return null;

  return (
    <a className="button" href={project.liveUrl} target="_blank" rel="noreferrer" aria-label={`Live site for ${project.title} (opens in a new tab)`}>
      Live site <ArrowUpRight aria-hidden="true" size={16} />
    </a>
  );
}

export function ProjectActions({ project, className }: { project: Project; className: string }) {
  return (
    <div className={className}>
      {project.caseStudy && (
        <Link className="button button-primary" href={caseStudyPath(project)} aria-label={`View case study for ${project.title}`}>
          View case study <ArrowRight aria-hidden="true" size={16} />
        </Link>
      )}
      <LiveProjectLink project={project} />
    </div>
  );
}
