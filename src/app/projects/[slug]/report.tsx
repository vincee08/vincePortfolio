import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ChevronDown, Info } from "lucide-react";
import { caseStudyPath, projects, type Project } from "@/data/projects";
import type { ProjectReport, ReportEntry } from "@/data/reports/types";
import { ReportNavigation } from "./report-navigation";

type Study = NonNullable<Project["caseStudy"]>;
const groupLabels = ["Overview", "Engineering", "Validation"] as const;
type Section = { id: string; title: string; group: (typeof groupLabels)[number]; content: ReactNode };

function BulletList({ items }: { items: string[] }) {
  return <ul className="report-list">{items.map((item) => <li key={item}>{item}</li>)}</ul>;
}

function TermList({ items, features = false }: { items: ReportEntry[]; features?: boolean }) {
  return (
    <dl className={features ? "report-terms report-features" : "report-terms"}>
      {items.map(({ label, detail }) => (
        <div key={label}><dt>{label}</dt><dd>{detail}</dd></div>
      ))}
    </dl>
  );
}

function TechnologyTable({ items }: { items: ReportEntry[] }) {
  return (
    <div className="report-table-frame">
      <table className="report-table">
        <caption className="sr-only">Technologies and their purposes</caption>
        <thead><tr><th scope="col">Technology</th><th scope="col">Purpose</th></tr></thead>
        <tbody>
          {items.map(({ label, detail }) => <tr key={label}><th scope="row">{label}</th><td>{detail}</td></tr>)}
        </tbody>
      </table>
    </div>
  );
}

function ArchitectureDiagram({ architecture }: { architecture: ProjectReport["architecture"] }) {
  return (
    <figure className="report-diagram" aria-label="System architecture">
      <figcaption>{architecture.description}</figcaption>
      <ol className="report-nodes" role="list">
        {architecture.stages.map(({ label, detail }, index) => (
          <li key={label}>
            <strong>{label}</strong>
            <p>{detail}</p>
            {index < architecture.stages.length - 1 && <ArrowRight aria-hidden="true" size={17} />}
          </li>
        ))}
      </ol>
    </figure>
  );
}

export function TechnicalReport({ project, study, report, workflow }: { project: Project; study: Study; report: ProjectReport; workflow: ReactNode }) {
  const sections: Section[] = [
    { id: "executive-summary", title: "Executive summary", group: "Overview", content: <p>{report.summary}</p> },
    { id: "project-background", title: "Project background", group: "Overview", content: <p>{report.background}</p> },
    { id: "problem-statement", title: "Problem statement", group: "Overview", content: <p>{study.problem}</p> },
    { id: "project-objectives", title: "Project objectives", group: "Overview", content: <><p>{study.objective}</p><BulletList items={report.objectives} /></> },
    { id: "users-and-stakeholders", title: "Target users and stakeholders", group: "Overview", content: <TermList items={report.stakeholders} /> },
    { id: "scope-and-limitations", title: "Scope and limitations", group: "Overview", content: (
      <><p>{report.scope}</p><aside className="report-callout" aria-labelledby="report-limitations-title">
        <Info aria-hidden="true" size={18} />
        <div><h3 id="report-limitations-title">Limitations</h3><p>{report.limitations}</p></div>
      </aside></>
    ) },
    { id: "role-and-responsibilities", title: "My role and responsibilities", group: "Overview", content: <>{study.role && <p><strong>{study.role}</strong></p>}{report.responsibilities.map((item) => <p key={item}>{item}</p>)}</> },
    { id: "technology-stack", title: "Technology stack", group: "Engineering", content: <TechnologyTable items={[...(study.stack ?? []).map(({ name, purpose }) => ({ label: name, detail: purpose })), ...(report.technologies ?? [])]} /> },
    { id: "system-architecture", title: "System architecture", group: "Engineering", content: <ArchitectureDiagram architecture={report.architecture} /> },
    { id: "key-features", title: "Key features and functionalities", group: "Engineering", content: <TermList items={report.features} features /> },
    { id: "system-workflow", title: "System workflow", group: "Engineering", content: workflow },
    { id: "implementation", title: "Implementation and technical challenges", group: "Engineering", content: (
      <details className="report-implementation" data-print-expand open>
        <summary>Implementation notes <ChevronDown aria-hidden="true" size={16} /></summary>
        <div>{report.implementation.map((item) => <p key={item}>{item}</p>)}</div>
      </details>
    ) },
    { id: "testing-and-validation", title: "Testing and validation", group: "Validation", content: <BulletList items={report.validation} /> },
    { id: "results-and-impact", title: "Results and project impact", group: "Validation", content: <p>{report.impact}</p> },
    { id: "future-and-conclusion", title: "Future enhancements and conclusion", group: "Validation", content: <><BulletList items={report.future} /><p>{report.conclusion}</p></> },
  ];
  const navigationGroups = groupLabels.map((label) => ({
    label,
    sections: sections.filter(({ group }) => group === label).map(({ id, title }) => ({ id, title })),
  }));

  return (
    <div className="report-layout" id="report-contents" tabIndex={-1}>
      <ReportNavigation
        groups={navigationGroups}
        projects={projects.map((item) => ({ href: caseStudyPath(item), title: item.title }))}
        current={{ href: caseStudyPath(project), title: project.title }}
      />
      <div className="report-body" id="report-body">
        {sections.map(({ id, title, content }) => (
          <section className="report-section" id={id} tabIndex={-1} key={id}>
            <h2>{title}</h2>
            {content}
          </section>
        ))}
        <section className="report-section report-evidence" aria-labelledby="report-sources">
          <h2 id="report-sources">Sources and evidence</h2>
          <ul className="report-list">
            {report.sources.map(({ label, href }) => (
              <li key={label}>
                {href ? <Link href={href}>{label}</Link> : label}
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}

export function ContinueReading({ project, related }: { project: Project; related: string[] }) {
  const index = projects.findIndex(({ id }) => id === project.id);
  const previous = projects[index - 1];
  const next = projects[index + 1];
  const relatedProjects = related.flatMap((relatedId) => projects.filter(({ id }) => id === relatedId));

  return (
    <div className="report-followup">
      <nav aria-labelledby="related-projects">
        <h2 id="related-projects">Related case studies</h2>
        <ul className="report-related">
          {relatedProjects.map((item) => (
            <li key={item.id}>
              <Link className="text-link" href={caseStudyPath(item)}>{item.title} <ArrowRight aria-hidden="true" size={16} /></Link>
              <p>{item.subtitle}</p>
            </li>
          ))}
        </ul>
      </nav>
      <nav className="report-pagination" aria-label="Case study order">
        {previous && (
          <Link href={caseStudyPath(previous)} rel="prev">
            <span><ArrowLeft aria-hidden="true" size={16} /> Previous project</span>
            <strong>{previous.title}</strong>
          </Link>
        )}
        {next && (
          <Link href={caseStudyPath(next)} rel="next">
            <span>Next project <ArrowRight aria-hidden="true" size={16} /></span>
            <strong>{next.title}</strong>
          </Link>
        )}
      </nav>
    </div>
  );
}
