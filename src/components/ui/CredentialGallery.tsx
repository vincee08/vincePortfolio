import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { credentialCategories, credentialRecords } from "@/data/credentials";
import { portfolioData } from "@/data/portfolio";
import { CredentialViewer } from "./CredentialViewer";
import { ScrollReveal } from "./ScrollReveal";
import styles from "./credential-gallery.module.css";

const credentials = portfolioData.certifications.map((certificate) => ({
  ...certificate,
  ...credentialRecords[certificate.id],
  featured: portfolioData.featuredCredentialIds.includes(certificate.id),
}));

const groups = credentialCategories.map((category) => ({
  ...category,
  credentials: credentials.filter((credential) => credential.category === category.id)
    .sort((a, b) => b.date.localeCompare(a.date) || Number(b.featured) - Number(a.featured)),
}));

const galleryOrder = groups.flatMap((group) => group.credentials);
const dateFormat = new Intl.DateTimeFormat("en-US", { timeZone: "UTC", dateStyle: "medium" });
const previewSizes = "(min-width: 88rem) 254px, (min-width: 72rem) 19vw, (min-width: 64rem) 37vw, (min-width: 40rem) 46vw, calc(100vw - 2rem)";

export function CredentialGallery({ headingId }: { headingId: string }) {
  return (
    <ScrollReveal scope="credentials" className={`site-container ${styles.gallery}`}>
      <header className={styles.header}>
        <div>
          <h2 id={headingId} className="section-title">Credentials</h2>
          <p className={styles.intro}>Recognition, project milestones, and technical learning.</p>
        </div>
        <p className={styles.count}><span data-credential-count>{galleryOrder.length}</span> documented {galleryOrder.length === 1 ? "credential" : "credentials"}</p>
      </header>

      <CredentialViewer certificates={galleryOrder} titleId="credential-dialog-title" browse>
        {groups.map(({ id, title, credentials }) => (
          <section key={id} className={styles.group} data-credential-group={id} aria-labelledby={`credentials-${id}`}>
            <h3 id={`credentials-${id}`} tabIndex={-1}>{title}</h3>
            <div className={styles.documents}>
              {credentials.map(({ id, title, issuer, issuerLabel, image, date, width, height, classification, detail }) => (
                <article key={id} className={styles.document} data-credential-card={id} data-credentials-sequence>
                  <a className={styles.trigger} href={image} target="_blank" rel="noreferrer" data-credential-id={id}
                    aria-haspopup="dialog" aria-labelledby={`view-credential-${id} credential-${id}-title`}>
                    <div className={styles.artwork}>
                      <Image src={image} alt="" width={width} height={height} sizes={previewSizes} />
                    </div>
                    <p className={styles.metadata}>
                      {issuerLabel ? <abbr title={issuer}>{issuerLabel}</abbr> : issuer}
                      {" "}<span aria-hidden="true">·</span>{" "}<time dateTime={date}>{dateFormat.format(new Date(date))}</time>
                    </p>
                    <h4 id={`credential-${id}-title`}>{title}</h4>
                    <p className={styles.classification}>{detail ?? `Certificate of ${classification.toLowerCase()}`}</p>
                    <span id={`view-credential-${id}`} className={styles.action}><span>View certificate</span> <ArrowUpRight size={15} aria-hidden="true" /></span>
                  </a>
                </article>
              ))}
            </div>
          </section>
        ))}
      </CredentialViewer>
    </ScrollReveal>
  );
}
