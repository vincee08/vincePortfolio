import { ArrowUpRight, Mail, Phone } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { ContactForm } from "@/components/ui/ContactForm";

const { personal } = portfolioData;
const contactMethods = [
  { label: "Email", value: personal.email, href: `mailto:${personal.email}`, icon: Mail },
  { label: "Phone", value: personal.phone, href: `tel:${personal.phone.replace(/\s/g, "")}`, icon: Phone },
];
const socialLinks = [
  { label: "LinkedIn", href: personal.socials.linkedin },
  { label: "GitHub", href: personal.socials.github },
  { label: "WhatsApp", href: personal.socials.whatsapp },
  { label: "Facebook", href: personal.socials.facebook },
  { label: "Instagram", href: personal.socials.instagram },
];

export function Contact() {
  return (
    <section id="contact" className="section section-alt" aria-labelledby="contact-heading" tabIndex={-1}>
      <div className="site-container">
        <div className="section-head">
          <div>
            <p className="section-kicker">{personal.availability}</p>
            <h2 id="contact-heading" className="section-title">Let&apos;s talk about your project</h2>
          </div>
        </div>
        <div className="contact-grid">
          <div>
            <div className="contact-list">
              {contactMethods.map(({ label, value, href, icon: Icon }) => (
                <a className="contact-method" key={label} href={href}>
                  <Icon aria-hidden="true" size={20} />
                  <span><small>{label}</small><strong>{value}</strong></span>
                </a>
              ))}
            </div>
            <p className="mt-6 muted">{personal.location}</p>
            <ul className="social-links" aria-label="Social profiles">
              {socialLinks.map(({ label, href }) => (
                <li key={label}><a className="text-link" href={href} target="_blank" rel="noopener noreferrer">{label} <ArrowUpRight aria-hidden="true" size={16} /></a></li>
              ))}
            </ul>
          </div>
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
