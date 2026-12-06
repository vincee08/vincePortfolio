import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Cpu, Network, Radio, type LucideIcon } from "lucide-react";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { portfolioData, type Technology } from "@/data/portfolio";
import { caseStudyPath, projects } from "@/data/projects";
import styles from "./technologies.module.css";

const { techStack, stackExamples } = portfolioData;

const technologyMarks = {
  React: "react",
  "Next.js": "nextjs",
  "Tailwind CSS": "tailwindcss",
  "Framer Motion": "framermotion",
  TypeScript: "typescript",
  Java: "java",
  "Node.js": "nodejs",
  PHP: "php",
  Express: "express",
  "REST APIs": Network,
  Python: "python",
  Supabase: "supabase",
  MySQL: "mysql",
  PostgreSQL: "postgresql",
  MongoDB: "mongodb",
  Firebase: "firebase",
  Git: "git",
  Docker: "docker",
  AWS: "amazonwebservices",
  Arduino: "arduino",
  ESP32: Cpu,
  "IoT Sensors": Radio,
  Linux: "linux",
  Vercel: "vercel",
  GitHub: "github",
  Canva: "canva",
} satisfies Record<Technology, string | LucideIcon>;

const monochromeMarks = new Set<Technology>(["Next.js", "Framer Motion", "Express", "MySQL", "AWS", "Linux", "Vercel", "GitHub"]);

const groups = [
  { id: "languages", label: "Programming Languages", items: techStack.languages },
  { id: "frontend", label: "Frontend Development", items: techStack.frontend },
  { id: "backend", label: "Backend Development", items: techStack.backend },
  { id: "database", label: "Databases & Data Platforms", items: techStack.database },
  { id: "tools", label: "Development, Deployment & Design Tools", items: techStack.tools },
  { id: "embedded", label: "IoT & Embedded Systems", items: techStack.embedded },
];

function TechnologyMark({ name }: { name: Technology }) {
  const Mark = technologyMarks[name];
  return typeof Mark === "string" ? (
    <Image className={styles.mark} data-monochrome={monochromeMarks.has(name) || undefined} src={`/assets/tech/${Mark}.svg`} alt="" width={44} height={44} />
  ) : (
    <Mark className={styles.mark} aria-hidden="true" size={44} strokeWidth={1.75} />
  );
}

const toolLabels: Partial<Record<Technology, string>> = {
  Arduino: "Arduino Uno",
  "IoT Sensors": "IoT sensors",
};

const examples = stackExamples.flatMap(({ projectId, tools }) => {
  const project = projects.find(({ id }) => id === projectId);
  if (!project?.caseStudy) return [];

  return [{
    id: project.id,
    title: project.title,
    href: caseStudyPath(project),
    tools: tools.map((tool) => toolLabels[tool] ?? tool).join(" · "),
  }];
});

export function TechStack() {
  return (
    <section id="tech-stack" className="section section-alt section-compact" aria-labelledby="tech-heading" tabIndex={-1}>
      <ScrollReveal scope="tech" className={`site-container ${styles.container}`}>
        <header className={styles.header}>
          <h2 id="tech-heading" className={`section-title ${styles.heading}`}>Technologies &amp; Tools</h2>
          <p className={styles.inventory}>{groups.reduce((count, group) => count + group.items.length, 0)} technologies · {groups.length} categories</p>
        </header>
        <div className={styles.layout}>
          <div className={styles.groups}>
            {groups.map(({ id, label, items }) => (
              <section className={styles.group} key={id} aria-labelledby={`tech-category-${id}`} data-tech-group={id} data-tech-sequence>
                <div data-tech-reveal>
                  <h3 id={`tech-category-${id}`}>{label}</h3>
                  <ul className={styles.technologies} role="list">
                    {items.map((name) => (
                      <li className={styles.tile} key={name} data-technology={name}>
                        <TechnologyMark name={name} />
                        <span>{name}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </section>
            ))}
          </div>
          <section className={styles.projects} id="tech-projects" aria-labelledby="tech-examples-heading" data-tech-sequence>
            <div className={styles.projectContent} data-tech-reveal>
              <h3 id="tech-examples-heading">Applied in Projects</h3>
              <p className={styles.panelIntro}>Project-backed technical experience</p>
              <ul className={styles.examples} role="list">
                {examples.map(({ id, title, href, tools }) => (
                  <li key={id} data-tech-project={id}>
                    <Link className={styles.example} href={href} prefetch={false}>
                      <span>{title}</span>
                      <span className={styles.exampleTools}>{tools}</span>
                      <ArrowUpRight aria-hidden="true" size={17} />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        </div>
      </ScrollReveal>
    </section>
  );
}
