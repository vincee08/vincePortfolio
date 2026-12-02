import { portfolioData } from "@/data/portfolio";
import { CredentialGallery } from "@/components/ui/CredentialGallery";

export function Certifications() {
  return (
    <section id="certifications" className="section" aria-labelledby="credentials-heading" tabIndex={-1}>
      <div className="site-container">
        <div className="section-head">
          <h2 id="credentials-heading" className="section-title">Credentials</h2>
          <p className="section-intro">Certificates, training, and project recognitions. Select a certificate to enlarge it.</p>
        </div>
        <CredentialGallery certificates={portfolioData.certifications} />
      </div>
    </section>
  );
}
