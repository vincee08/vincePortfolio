import { ArrowDown, ArrowRight, Check } from "lucide-react";
import Link from "next/link";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { portfolioData } from "@/data/portfolio";
import { caseStudyPath, projects } from "@/data/projects";
import styles from "./services.module.css";

const projectsById = new Map(projects.map((project) => [project.id, project]));

export function AreasOfExpertise() {
  return (
    <section id="services" className="section" aria-labelledby="services-heading" tabIndex={-1}>
      <ScrollReveal scope="services" className={`site-container ${styles.container}`}>
        <header className={styles.header}>
          <div>
            <h2 id="services-heading" className="section-title">Services</h2>
            <p className="section-intro">I build websites, internal tools, and connected systems for businesses, teams, and educators.</p>
          </div>
          <a href="#contact" className={`button button-primary ${styles.contactLink}`}>
            Discuss your project <ArrowDown aria-hidden="true" size={16} />
          </a>
        </header>
        <ul className={styles.offerings} role="list" aria-label="Service offerings">
          {portfolioData.services.map(({ id, title, description, icon: Icon, deliverables, projectIds, relatedLink }) => (
            <li className={styles.offering} key={id} data-service={id} data-services-sequence>
              <div className={styles.offeringBody} data-services-reveal>
                <div className={styles.summary}>
                  <div className={styles.identity}>
                    <Icon aria-hidden="true" size={24} strokeWidth={1.75} />
                    <h3>{title}</h3>
                  </div>
                  <p>{description}</p>
                </div>
                <div>
                  <h4 className={styles.label}>What I can build</h4>
                  <ul className={styles.deliverables} role="list">
                    {deliverables.map((item) => (
                      <li key={item}><Check aria-hidden="true" size={15} strokeWidth={1.75} />{item}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h4 className={styles.label}>Supporting work</h4>
                  <ul className={styles.evidence} role="list">
                    {projectIds.map((projectId) => {
                      const project = projectsById.get(projectId);
                      if (!project?.caseStudy) return null;

                      return (
                        <li key={projectId}>
                          <Link className="text-link" href={caseStudyPath(project)} aria-label={`${project.title} case study`} prefetch={false}>
                            {project.title} <ArrowRight aria-hidden="true" size={15} />
                          </Link>
                        </li>
                      );
                    })}
                    {relatedLink && (
                      <li>
                        <a className="text-link" href={relatedLink.href}>
                          {relatedLink.label} <ArrowRight aria-hidden="true" size={15} />
                        </a>
                      </li>
                    )}
                  </ul>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </ScrollReveal>
    </section>
  );
}
