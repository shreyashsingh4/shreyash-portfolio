import Image from "next/image";
import { Award, ExternalLink } from "lucide-react";
import { certifications } from "@/data/certifications";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Certifications() {
  return (
    <section
      id="certifications"
      className="mx-auto max-w-6xl scroll-mt-20 px-6 py-20"
    >
      <SectionHeading
        eyebrow="07 // Certifications"
        title="Technical Certifications, Hackathons, Expos & Coursework Credentials"
      />

      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {certifications.map((cert) => (
          <div
            key={cert.id}
            className="flex flex-col justify-between rounded-2xl border border-border bg-card p-5 transition hover:border-accent/40"
          >
            <div>
              {cert.imagePath && (
                <div className="relative mb-4 aspect-video w-full overflow-hidden rounded-xl border border-border bg-background">
                  <Image
                    src={cert.imagePath}
                    alt={cert.title}
                    fill
                    className="object-cover"
                  />
                </div>
              )}

              <div className="flex items-start justify-between gap-2">
                <div className="rounded-lg border border-accent/25 bg-accent/10 p-2 text-accent">
                  <Award className="h-4 w-4" />
                </div>
                {cert.issueDate && (
                  <span className="font-mono text-xs text-muted">
                    {cert.issueDate}
                  </span>
                )}
              </div>

              <h3 className="mt-4 text-sm font-bold leading-snug text-foreground sm:text-base">
                {cert.title}
              </h3>
              <p className="mt-1.5 text-xs text-muted">{cert.issuer}</p>

              {cert.credentialId && (
                <p className="mt-2 font-mono text-[11px] text-muted">
                  ID: {cert.credentialId}
                </p>
              )}
            </div>

            {cert.credentialUrl && (
              <div className="mt-4 border-t border-border pt-3">
                <a
                  href={cert.credentialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-accent transition hover:underline"
                >
                  Verify Credential
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
