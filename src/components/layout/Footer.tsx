import { ArrowUp, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { SocialLinks } from "@/components/ui/SocialLinks";
import { FooterScrollLink } from "./FooterScrollLink";
import styles from "./footer.module.css";

const navigation = [
  {
    title: "Portfolio",
    id: "footer-portfolio",
    links: [
      { label: "About", href: "/#about" },
      { label: "Selected work", href: "/#projects" },
      { label: "All projects", href: "/projects" },
      { label: "Services", href: "/#services" },
    ],
  },
  {
    title: "Explore",
    id: "footer-explore",
    links: [
      { label: "Technologies", href: "/#tech-stack" },
      { label: "Journey", href: "/#journey" },
      { label: "Credentials", href: "/#certifications" },
      { label: "Contact", href: "/#contact" },
    ],
  },
];

export function Footer() {
  return (
    <footer id="site-footer" className={`site-footer ${styles.footer}`}>
      <div className="site-container">
        <div className={styles.columns}>
          <div className={styles.identity}>
            <h2 className={styles.name}>John Vincent Buladaco<span>.</span></h2>
            <p className={styles.role}>Full-stack developer &amp; IT instructor</p>
            <p className={styles.description}>Building practical software for businesses, education, and everyday workflows.</p>
            <p className={styles.location}>Based in the Philippines</p>
          </div>

          {navigation.map(({ title, id, links }) => (
            <nav key={id} aria-labelledby={id}>
              <h2 className={styles.label} id={id}>{title}</h2>
              <ul className={styles.links} role="list">
                {links.map(({ label, href }) => (
                  <li key={href}>
                    {href === "/projects" ? (
                      <Link href={href}><span>{label}</span></Link>
                    ) : (
                      <a href={href}><span>{label}</span></a>
                    )}
                  </li>
                ))}
              </ul>
            </nav>
          ))}

          <div className={styles.connect}>
            <h2 className={styles.label}>Let&apos;s connect</h2>
            <FooterScrollLink href="/#contact" className={`button button-primary ${styles.cta}`}>
              Get in touch <ArrowUpRight aria-hidden="true" size={20} />
            </FooterScrollLink>
            <h3 id="footer-socials" className={styles.socialHeading}>Find me online</h3>
            <SocialLinks labelledBy="footer-socials" className={styles.socials} />
          </div>
        </div>

        <div className={styles.bottom}>
          <p>© {new Date().getFullYear()} Vince.Dev</p>
          <p className={styles.credit}>Designed &amp; developed by Vince.Dev</p>
          <FooterScrollLink href="#main-content" className={styles.topLink}>
            Back to top <span className={styles.topIcon}><ArrowUp aria-hidden="true" size={16} /></span>
          </FooterScrollLink>
        </div>
      </div>
    </footer>
  );
}
