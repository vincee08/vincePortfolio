import { ArrowUpRight } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { ContactForm } from "@/components/ui/ContactForm";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { SocialLinks } from "@/components/ui/SocialLinks";
import styles from "./contact.module.css";

const { personal } = portfolioData;
const contactMethods = [
  { label: "Email", value: personal.email, href: `mailto:${personal.email}` },
  { label: "Phone", value: personal.phone, href: `tel:${personal.phone.replace(/\s/g, "")}` },
];
export function Contact() {
  return (
    <section id="contact" className="section section-alt" aria-labelledby="contact-heading" tabIndex={-1}>
      <ScrollReveal scope="contact" className={`site-container ${styles.layout}`}>
        <p className={styles.label}>Contact</p>
        <h2 id="contact-heading" className={styles.heading} data-contact-sequence data-contact-reveal>
          <span>Let&apos;s work</span>{" "}<span>together.</span>
        </h2>
        <p className={styles.intro} data-contact-sequence data-contact-reveal>
          Have a project in mind? Let&apos;s discuss your ideas, technical requirements, or opportunities to collaborate.
        </p>

        <ContactForm />

        <div className={styles.direct} data-contact-sequence>
          <dl className={styles.details} data-contact-reveal>
            {contactMethods.map(({ label, value, href }) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd><a className={styles.method} href={href}>{value} <ArrowUpRight aria-hidden="true" size={16} /></a></dd>
              </div>
            ))}
            <div>
              <dt>Location</dt>
              <dd className={styles.location}>{personal.location}</dd>
            </div>
          </dl>
          <div>
            <h3 id="contact-socials-heading" className={styles.socialHeading}>Find me online</h3>
            <SocialLinks className={styles.socials} labelledBy="contact-socials-heading" itemAttributes={{ "data-contact-reveal": "" }} />
          </div>
        </div>
      </ScrollReveal>
    </section>
  );
}
