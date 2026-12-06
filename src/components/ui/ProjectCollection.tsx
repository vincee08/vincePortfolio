import Image from "next/image";
import { ProjectActions } from "@/components/ui/ProjectActions";
import { ProjectStatus } from "@/components/ui/ProjectStatus";
import type { Project } from "@/data/projects";

const liveImageSizes = "(min-width: 78rem) 584px, (min-width: 42rem) 47vw, calc(100vw - 2rem)";
const privateImageSizes = "(min-width: 78rem) 284px, (min-width: 64rem) 24vw, (min-width: 42rem) 29vw, calc(100vw - 2rem)";

export function ProjectCollection({ items, visibility }: { items: readonly Project[]; visibility: Project["visibility"] }) {
  const imageSizes = visibility === "public" ? liveImageSizes : privateImageSizes;

  return (
    <div className="work-grid" data-visibility={visibility}>
      {items.map((project) => (
        <article className="work-card" key={project.id} data-project={project.id} aria-labelledby={project.id + "-title"}>
          <figure className="work-card-figure">
            <div className="work-card-media">
              <Image src={project.image} alt={project.imageAlt} fill sizes={imageSizes} />
            </div>
            {project.illustrative && <figcaption className="work-image-caption">{project.imageCaption}</figcaption>}
          </figure>
          <div className="work-card-body">
            <header>
              <p className="work-category">{project.subtitle}</p>
              <h3 className="work-card-title" id={project.id + "-title"}>{project.title}</h3>
            </header>
            <ProjectStatus project={project} />
            <p className="work-card-description">{project.description}</p>
            <ul className="work-technologies" aria-label="Technologies" role="list">
              {project.tags.map((tag) => <li key={tag}>{tag}</li>)}
            </ul>
            <ProjectActions project={project} className="work-card-footer" />
          </div>
        </article>
      ))}
    </div>
  );
}
