import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Award, BriefcaseBusiness, CodeXml, GraduationCap, Maximize2 } from "lucide-react";
import { CredentialViewer } from "@/components/ui/CredentialViewer";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { journey, type JourneyMilestone } from "@/data/journey";
import { portfolioData } from "@/data/portfolio";
import { caseStudyPath, projects } from "@/data/projects";
import styles from "./journey.module.css";

const categoryMarkers = {
  Achievement: Award,
  Education: GraduationCap,
  Project: CodeXml,
  "Professional Experience": BriefcaseBusiness,
};

function Milestone({ entry }: { entry: JourneyMilestone }) {
  const { category, credentialId, date, dateTime, description, featured, id, organization, preview, projectIds, title } = entry;
  const Icon = categoryMarkers[category];
  const credential = portfolioData.certifications.find((item) => item.id === credentialId);
  const previewProject = projects.find((project) => project.id === preview);
  const showCredentialPreview = credential && preview === "credential";
  const linkedProjects = projectIds?.filter((projectId) => projectId !== preview);

  return (
    <li id={`journey-${id}`} className={styles.entry} data-featured={featured || undefined} data-journey-sequence>
      <span className={styles.marker} aria-hidden="true" data-journey-marker><Icon size={15} strokeWidth={1.75} /></span>
      <div className={styles.metadata}>
        {dateTime ? <time className={styles.date} dateTime={dateTime}>{date}</time> : <span className={styles.date}>{date}</span>}
        <span>{category}</span>
      </div>
      <div className={styles.body} data-preview={Boolean(showCredentialPreview || previewProject) || undefined} data-journey-reveal>
        <div className={styles.copy}>
          <h4>{title}</h4>
          {organization && <p className={styles.organization}>{organization}</p>}
          <p className={styles.description}>{description}</p>
          {(linkedProjects?.length || (credential && !showCredentialPreview)) ? (
            <div className={styles.actions}>
              {linkedProjects?.map((projectId) => {
                const project = projects.find((item) => item.id === projectId);
                return project && (
                  <Link className="text-link" key={projectId} href={caseStudyPath(project)}>
                    <span>{project.title}</span> <ArrowRight aria-hidden="true" size={15} />
                  </Link>
                );
              })}
              {credential && !showCredentialPreview && (
                <a className="text-link" href={credential.image} data-credential-id={credential.id}
                  target="_blank" rel="noreferrer" aria-haspopup="dialog" aria-label={`View certificate for ${title}`}>
                  View certificate <Maximize2 aria-hidden="true" size={14} />
                </a>
              )}
            </div>
          ) : null}
        </div>
        {showCredentialPreview && (
          <a className={styles.preview} href={credential.image} data-credential-id={credential.id}
            target="_blank" rel="noreferrer" aria-haspopup="dialog" aria-label={`View certificate for ${title}`}>
            <Image className={styles.previewImage} src={credential.image} alt="" width={credential.width} height={credential.height} sizes="160px" />
            <span>View certificate <Maximize2 aria-hidden="true" size={14} /></span>
          </a>
        )}
        {previewProject && (
          <Link className={styles.preview} href={caseStudyPath(previewProject)} aria-label={`View case study for ${previewProject.title}`}>
            <span className={styles.projectPreview}>
              <Image className={styles.previewImage} src={previewProject.image} alt={previewProject.imageAlt} fill sizes="160px" />
            </span>
            <span>View case study <ArrowRight aria-hidden="true" size={15} /></span>
          </Link>
        )}
      </div>
    </li>
  );
}

export function Journey() {
  return (
    <section id="journey" className="section" aria-labelledby="journey-heading" tabIndex={-1}>
      <ScrollReveal scope="journey" className={`site-container ${styles.layout}`}>
        <header className={styles.intro}>
          <h2 id="journey-heading" className="section-title">Journey</h2>
          <p>From my first programming classes to building software, presenting research, and teaching IT.</p>
          <nav aria-label="Jump to journey year" className={styles.yearIndex}>
            {journey.map(({ year }) => (
              <a key={year} href={`#journey-${year}`}>{year} <ArrowRight aria-hidden="true" size={14} /></a>
            ))}
          </nav>
        </header>

        <CredentialViewer certificates={portfolioData.certifications} titleId="journey-credential-dialog-title">
          <div className={styles.years}>
            {journey.map(({ year, milestones }) => (
              <section key={year} aria-labelledby={`journey-${year}`}>
                <h3 id={`journey-${year}`} className={styles.year} tabIndex={-1}>{year}</h3>
                <ol className={styles.entries} role="list">
                  {milestones.map((entry) => <Milestone key={entry.id} entry={entry} />)}
                </ol>
              </section>
            ))}
          </div>
        </CredentialViewer>
      </ScrollReveal>
    </section>
  );
}
