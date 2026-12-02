import Image from "next/image";
import { Network, Radio, type LucideIcon } from "lucide-react";
import { portfolioData } from "@/data/portfolio";

type Technology = (typeof portfolioData.techStack)[keyof typeof portfolioData.techStack][number];

const technologyMarks = {
  React: "react",
  "Next.js": "nextjs",
  "Tailwind CSS": "tailwindcss",
  "Framer Motion": "framermotion",
  TypeScript: "typescript",
  "Node.js": "nodejs",
  PHP: "php",
  Express: "express",
  "REST APIs": Network,
  Python: "python",
  MySQL: "mysql",
  PostgreSQL: "postgresql",
  MongoDB: "mongodb",
  Git: "git",
  Docker: "docker",
  AWS: "amazonwebservices",
  "IoT Sensors": Radio,
  Linux: "linux",
} satisfies Record<Technology, string | LucideIcon>;

const monochromeMarks = new Set<Technology>(["Next.js", "Framer Motion", "Express", "MySQL", "AWS", "Linux"]);

const groups = [
  { label: "Frontend", items: portfolioData.techStack.frontend },
  { label: "Backend", items: portfolioData.techStack.backend },
  { label: "Databases", items: portfolioData.techStack.database },
  { label: "Tools", items: portfolioData.techStack.tools },
];

export function TechStack() {
  return (
    <section id="tech-stack" className="section section-alt section-compact" aria-labelledby="tech-heading" tabIndex={-1}>
      <div className="site-container">
        <div className="section-head">
          <h2 id="tech-heading" className="section-title">Tech stack</h2>
        </div>
        <div className="tech-grid">
          {groups.map((group) => (
            <div className="tech-card" key={group.label}>
              <h3>{group.label}</h3>
              <ul className="tech-list">
                {group.items.map((item) => {
                  const Mark = technologyMarks[item];
                  return (
                    <li key={item}>
                      {typeof Mark === "string" ? (
                        <Image className="tech-mark" data-monochrome={monochromeMarks.has(item) || undefined} src={`/assets/tech/${Mark}.svg`} alt="" width={24} height={24} />
                      ) : (
                        <Mark className="tech-mark" aria-hidden="true" size={24} />
                      )}
                      <span>{item}</span>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
