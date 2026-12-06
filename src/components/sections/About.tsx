import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BriefcaseBusiness, ChevronDown, GraduationCap, LibraryBig, Maximize2 } from "lucide-react";
import { CredentialViewer } from "@/components/ui/CredentialViewer";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { about } from "@/data/about";
import { portfolioData } from "@/data/portfolio";
import { caseStudyPath, projects, type Project } from "@/data/projects";
import styles from "./about.module.css";

const { personal, certifications } = portfolioData;
const projectById = new Map(projects.map((project) => [project.id, project]));
const credentialsById = new Map(certifications.map((credential) => [credential.id, credential]));
const highlightedCredentials = about.credentialHighlights.flatMap(({ id, description }) => {
  const credential = credentialsById.get(id);
  return credential ? [{ credential, description }] : [];
});
const highlightedCertificates = highlightedCredentials.map(({ credential }) => credential);

function ProjectLinks({ ids }: { ids: readonly Project["id"][] }) {
  if (!ids.length) return null;

  return (
    <ul className={styles.projectLinks} aria-label="Project case studies" role="list">
      {ids.map((id) => {
        const project = projectById.get(id);
        if (!project) return null;

        return (
          <li key={id}>
            <Link className="text-link" href={caseStudyPath(project)} prefetch={false}>
              {project.title} <ArrowRight aria-hidden="true" size={14} />
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

export function About() {
  return (
    <section id="about" className={`section ${styles.surface}`} aria-labelledby="about-heading" tabIndex={-1}>
      <ScrollReveal scope="about" className={`site-container ${styles.content}`}>
        <div className={styles.intro} data-about-sequence>
          <div className={styles.profile} data-about-reveal>
            <div>
              <p className="eyebrow">About me</p>
              <h2 id="about-heading" className={styles.headline}>{about.heading}</h2>
            </div>
            <div className={styles.bio}>
              <p>
                {about.bio.beforeFullName}
                <strong>{personal.fullName}</strong>
                {about.bio.betweenNames}
                <strong>{personal.preferredName}</strong>
                {about.bio.afterPreferredName}
              </p>
              {about.bio.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            </div>
          </div>

          <div className={`card ${styles.qualifications}`} data-about-reveal>
            <div className={styles.qualificationGroup}>
              <h3>Education</h3>
              <ul role="list">
                <li className={styles.qualification}>
                  <span className={styles.qualificationIcon}><GraduationCap aria-hidden="true" size={18} /></span>
                  <div>
                    <strong>{personal.education.qualification}</strong>
                    <p>{personal.education.institution} (DNSC)</p>
                  </div>
                </li>
                <li className={styles.qualification}>
                  <span className={styles.qualificationIcon}><LibraryBig aria-hidden="true" size={18} /></span>
                  <strong>{personal.education.currentStudy}</strong>
                </li>
              </ul>
            </div>
            <div className={styles.qualificationGroup}>
              <h3>Current role</h3>
              <div className={styles.qualification}>
                <span className={styles.qualificationIcon}><BriefcaseBusiness aria-hidden="true" size={18} /></span>
                <div>
                  <strong>IT Instructor</strong>
                  <p>{personal.instructorEmployer}</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <section className={styles.group} aria-labelledby="about-capabilities-heading">
          <h3 id="about-capabilities-heading" className="subsection-title">What I do best</h3>
          <ul className={styles.capabilities} role="list" data-about-capabilities>
            {about.capabilities.map(({ title, description, icon: Icon, projectIds, previewId }) => {
              const preview = previewId ? projectById.get(previewId)?.caseStudy?.supportingImage : undefined;

              return (
                <li className={`${styles.capability}${preview ? ` ${styles.capabilityFeature}` : ""}`} key={title}>
                  <div className={styles.capabilityName}>
                    <Icon aria-hidden="true" size={22} />
                    <h4>{title}</h4>
                  </div>
                  <div className={styles.capabilityEvidence}>
                    <p>{description}</p>
                    <ProjectLinks ids={projectIds} />
                  </div>
                  {preview && (
                    <Image className={styles.capabilityPreview} src={preview.src} alt={preview.alt} width={preview.width} height={preview.height} sizes="(min-width: 1024px) 380px, (min-width: 640px) 45vw, 90vw" />
                  )}
                </li>
              );
            })}
          </ul>
        </section>

        <div className={`${styles.group} ${styles.experienceLayout}`}>
          <section className={styles.experience} aria-labelledby="about-experience-heading">
            <h3 className="subsection-title" id="about-experience-heading">Professional experience</h3>
            <ol className={styles.timeline} role="list" data-about-sequence>
              {about.experience.map(({ title, context, period, description, projectIds }) => (
                <li className={styles.stage} data-about-reveal key={title}>
                  <details open>
                    <summary className={styles.stageSummary}>
                      <span className={styles.stageIdentity}>
                        <strong>{title}</strong>
                        <span className={styles.stageContext}>{context}</span>
                        {period && <span className={styles.stagePeriod}>{period}</span>}
                      </span>
                      <span className={styles.stageToggle}><ChevronDown aria-hidden="true" size={17} /></span>
                    </summary>
                    <p className={styles.stageDescription}>{description}</p>
                  </details>
                  <ProjectLinks ids={projectIds} />
                </li>
              ))}
            </ol>
          </section>

          <aside className={styles.credentials} aria-labelledby="about-credentials">
            <h3 className="subsection-title" id="about-credentials">Credential highlights</h3>
            <CredentialViewer certificates={highlightedCertificates} titleId="about-credential-dialog-title">
              <ul className={styles.credentialHighlights} role="list">
                {highlightedCredentials.map(({ credential, description }, index) => (
                  <li className={styles.credential} key={credential.id}>
                    <a className={styles.credentialPreview} href={credential.image} target="_blank" rel="noreferrer" data-credential-id={credential.id} aria-haspopup="dialog" aria-label={`Enlarge ${credential.title} certificate`}>
                      <span className={styles.certificateArt}>
                        <Image src={credential.image} alt="" width={credential.width} height={credential.height} sizes={index === 0 ? "(min-width: 1024px) 360px, (min-width: 640px) 48vw, 90vw" : "100px"} />
                        <span className={styles.previewIcon}><Maximize2 aria-hidden="true" size={15} /></span>
                      </span>
                      <div className={styles.credentialDetails}>
                        <p className={styles.credentialMeta}>{credential.issuer} · {credential.date}</p>
                        <h4>{credential.title}</h4>
                        <p>{description}</p>
                      </div>
                    </a>
                  </li>
                ))}
              </ul>
            </CredentialViewer>
            <a className="text-link" href="#certifications">
              All credentials <ArrowRight aria-hidden="true" size={16} />
            </a>
          </aside>
        </div>
      </ScrollReveal>
    </section>
  );
}
