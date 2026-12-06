import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUp, ArrowUpRight, ChevronDown } from "lucide-react";
import { notFound } from "next/navigation";
import { PrintReport } from "@/components/ui/PrintReport";
import { LiveProjectLink } from "@/components/ui/ProjectActions";
import { ProjectStatus } from "@/components/ui/ProjectStatus";
import { caseStudyPath, projects, type CaseImage, type CaseWorkflow } from "@/data/projects";
import { reports } from "@/data/reports";
import { pageMetadata } from "@/lib/metadata";
import { ReportImagePreview } from "./image-preview";
import { ContinueReading, TechnicalReport } from "./report";
import "./report.css";

type PageProps = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.filter((project) => project.caseStudy).map((project) => ({ slug: project.id }));
}

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params;
  const project = projects.find((item) => item.id === slug);
  if (!project?.caseStudy) notFound();

  return pageMetadata(
    project.title + " case study | Vince Buladaco",
    project.description,
    caseStudyPath(project),
    project.illustrative ? null : { url: project.image, alt: project.imageAlt },
  );
}

function ProjectImage({ image, sizes, title, opening = false }: { image: CaseImage; sizes: string; title: string; opening?: boolean }) {
  return (
    <figure className="case-figure">
      <ReportImagePreview image={image} title={title}>
        <Image className="case-image" src={image.src} alt={image.alt} width={image.width} height={image.height} sizes={sizes} loading={opening ? "eager" : "lazy"} />
      </ReportImagePreview>
      <figcaption>{image.caption}</figcaption>
    </figure>
  );
}

function WorkflowDiagram({ workflow }: { workflow: CaseWorkflow }) {
  return (
    <figure className="case-figure" aria-labelledby="workflow-visual-title">
      <h3 id="workflow-visual-title">{workflow.title}</h3>
      <ol className="report-workflow" role="list">
        {workflow.steps.map(({ label, detail, example }, index) => (
          <li key={label}>
            <details open={index === 0} data-print-expand>
              <summary>
                <span className="report-step-number" aria-hidden="true">{index + 1}</span>
                <strong>{label}</strong>
                <ChevronDown aria-hidden="true" size={16} />
              </summary>
              <div className="report-step-detail">
                <p>{detail}</p>
                {example && (
                  <dl className="case-example">
                    {example.map(({ label, value }) => (
                      <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
                    ))}
                  </dl>
                )}
              </div>
            </details>
          </li>
        ))}
      </ol>
      {workflow.caption && <figcaption>{workflow.caption}</figcaption>}
    </figure>
  );
}

export default async function CaseStudyPage({ params }: PageProps) {
  const { slug } = await params;
  const project = projects.find((item) => item.id === slug);
  if (!project?.caseStudy) notFound();

  const study = project.caseStudy;
  const report = reports[project.id];
  const cover: CaseImage | undefined = study.coverSize && {
    src: project.image, alt: project.imageAlt, caption: project.imageCaption,
    ...study.coverSize,
  };
  const mediaSizes = "(min-width: 78rem) 580px, (min-width: 48rem) 49vw, calc(100vw - 4rem)";

  return (
    <main className="site-container route-content case-page" id="main-content" tabIndex={-1}>
      <article>
        <header className="case-header">
          <Link className="button back-link" href="/projects"><ArrowLeft aria-hidden="true" size={17} /> Back to all projects</Link>
          <div className="case-overview">
            <div className="case-introduction">
              <p className="report-category">{project.subtitle}</p>
              <h1>{project.title}</h1>
              <ProjectStatus project={project} />
              <p className="report-byline">Technical project report · Vince Buladaco</p>
              <p className="case-intro">{project.description}</p>
              <dl className="case-facts" aria-label="Project overview">
                {study.role && <div><dt>My role</dt><dd>{study.role}</dd></div>}
                <div><dt>Target users</dt><dd>{study.users}</dd></div>
                {study.stack && <div><dt>Key technologies</dt><dd>{study.stack.map(({ name }) => name).join(" · ")}</dd></div>}
              </dl>
              <div className="report-intro-actions">
                <a className="button button-primary" href="#report-contents">Read report <ArrowDown aria-hidden="true" size={16} /></a>
                <LiveProjectLink project={project} />
                <PrintReport />
              </div>
            </div>
            {cover && <ProjectImage image={cover} sizes={mediaSizes} title={project.title + " project image"} opening />}
          </div>
        </header>

        <TechnicalReport
          project={project}
          study={study}
          report={report}
          workflow={(
            <div className={study.supportingImage ? "case-process case-process-with-image" : "case-process"}>
              <WorkflowDiagram workflow={study.workflow} />
              {study.supportingImage && <ProjectImage image={study.supportingImage} sizes="(min-width: 78rem) 430px, (min-width: 64rem) 37vw, calc(100vw - 2rem)" title={project.title + " workflow screenshot"} />}
            </div>
          )}
        />

        <ContinueReading project={project} related={report.related} />
        <div className="case-actions">
          <Link className="button" href="/#contact">Discuss a similar project <ArrowRight aria-hidden="true" size={17} /></Link>
          {project.visibility === "public" && project.githubUrl && <a className="text-link" href={project.githubUrl}>View source <ArrowUpRight aria-hidden="true" size={17} /></a>}
          <a className="text-link" href="#main-content">Back to top <ArrowUp aria-hidden="true" size={16} /></a>
        </div>
      </article>
    </main>
  );
}
