import { CircleCheck, Globe, GraduationCap, LockKeyhole } from "lucide-react";
import type { Project } from "@/data/projects";
import styles from "./project-status.module.css";

const labels = {
  capstone: { text: "Capstone", Icon: GraduationCap },
  deployed: { text: "Deployed", Icon: Globe },
  completed: { text: "Completed", Icon: CircleCheck },
  private: { text: "Private", Icon: LockKeyhole },
} as const;

export function ProjectStatus({ project }: { project: Project }) {
  const keys = [project.classification, project.status, project.visibility === "private" ? "private" : undefined] as const;

  return (
    <ul className={styles.list} data-project-status aria-label="Project status and access" role="list">
      {keys.map((key) => {
        if (!key) return null;
        const { text, Icon } = labels[key];

        return (
          <li className={styles.label} data-state={key} key={key}>
            <Icon size={14} strokeWidth={1.75} aria-hidden="true" />
            {text}
          </li>
        );
      })}
    </ul>
  );
}
