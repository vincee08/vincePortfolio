import { CredentialGallery } from "@/components/ui/CredentialGallery";

export function Certifications() {
  return (
    <section id="certifications" className="section section-alt" aria-labelledby="credentials-heading" tabIndex={-1}>
      <CredentialGallery headingId="credentials-heading" />
    </section>
  );
}
