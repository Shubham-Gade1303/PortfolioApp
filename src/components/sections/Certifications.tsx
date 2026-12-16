import { BadgeCheck } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GlassCard } from "@/components/ui/GlassCard";
import { RevealOnScroll } from "@/components/ui/RevealOnScroll";
import { CERTIFICATIONS } from "@/constants/data";
import { CertificatePreviewModal } from "./CertificatePreviewModal";

export function Certifications() {
  return (
    <section id="certifications" className="py-24">
      <Container>
        <SectionHeading index="06." label="certifications" title="Certifications" />

        <div className="grid gap-5 sm:grid-cols-2">
          {CERTIFICATIONS.map((cert, i) => (
            <RevealOnScroll key={cert.name} delay={(i % 4) * 0.08}>
              <GlassCard className="h-full">
                <BadgeCheck className="text-[var(--color-accent)]" size={22} />
                <h3 className="mt-3 font-[family-name:var(--font-display)] text-base font-medium">
                  {cert.name}
                </h3>
                <p className="mt-1 text-sm text-[var(--color-text-muted)]">{cert.issuer}</p>
                {cert.issueDate && (
                  <p className="mt-2 text-xs text-[var(--color-text-muted)]">
                    Issued: {cert.issueDate}
                  </p>
                )}
                {cert.expiryDate && (
                  <p className="mt-1 text-xs text-[var(--color-text-muted)]">
                    Expires: {cert.expiryDate}
                  </p>
                )}
                {cert.validity && (
                  <p className="mt-1 font-mono text-xs text-[var(--color-text-muted)]">
                    Validity: {cert.validity}
                  </p>
                )}
                {cert.skills && (
                  <ul className="mt-3 flex flex-wrap gap-2">
                    {cert.skills.map((skill) => (
                      <li key={skill} className="rounded-full border border-[var(--color-border)] px-2.5 py-1 text-[10px] text-[var(--color-text-muted)]">
                        {skill}
                      </li>
                    ))}
                  </ul>
                )}
                <div className="mt-5 flex flex-wrap gap-2">
                  <CertificatePreviewModal certification={cert} />
                  {cert.credentialUrl && (
                    <a
                      href={cert.credentialUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="project-action"
                    >
                      Verify Credential
                    </a>
                  )}
                  {!cert.certificateImage && !cert.credentialUrl && (
                    <p className="text-xs text-[var(--color-text-muted)]">
                      Certificate image and verification link not provided.
                    </p>
                  )}
                </div>
              </GlassCard>
            </RevealOnScroll>
          ))}
        </div>
      </Container>
    </section>
  );
}
