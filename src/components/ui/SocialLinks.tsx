import type { CSSProperties } from "react";
import { portfolioData } from "@/data/portfolio";
import styles from "./social-links.module.css";

const profiles = [
  ["linkedin", "LinkedIn"],
  ["github", "GitHub"],
  ["whatsapp", "WhatsApp"],
  ["facebook", "Facebook"],
  ["instagram", "Instagram"],
] as const;

type SocialLinksProps = {
  labelledBy: string;
  className: string;
  itemAttributes?: Readonly<Record<`data-${string}`, string>>;
};

export function SocialLinks({ labelledBy, className, itemAttributes }: SocialLinksProps) {
  return (
    <ul className={`${styles.list} ${className}`} role="list" aria-labelledby={labelledBy}>
      {profiles.map(([brand, label]) => (
        <li key={brand} {...itemAttributes}>
          <a className={styles.link} href={portfolioData.personal.socials[brand]} target="_blank" rel="noopener noreferrer" aria-label={label} title={label}>
            <span className={styles.mark} aria-hidden="true" style={{ "--social-asset": `url(/assets/social/${brand}.svg)` } as CSSProperties} />
          </a>
        </li>
      ))}
    </ul>
  );
}
