import { Briefcase, Calendar, MapPin } from "lucide-react";
import { experiences } from "@/data/experience";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Badge } from "@/components/ui/Badge";

export function Experience() {
  return (
    <section
      id="experience"
      className="mx-auto max-w-6xl scroll-mt-20 px-6 py-20"
    >
      <SectionHeading
        eyebrow="03 // Work Experience"
        title="Professional Internship Experience"
        description="Hands-on engineering contributions across enterprise ERP customization, full-stack mobile/API systems, and machine learning anomaly detection."
      />

      <div className="mt-10 space-y-8">
        {experiences.map((exp) => (
          <div
            key={exp.id}
            className="rounded-2xl border border-border bg-card p-6 sm:p-8"
          >
            <div className="flex flex-col justify-between gap-4 border-b border-border pb-6 sm:flex-row sm:items-start">
              <div>
                <div className="flex flex-wrap items-center gap-2.5">
                  <h3 className="text-xl font-bold text-foreground">
                    {exp.role}
                  </h3>
                  <Badge variant="accent">{exp.employmentType}</Badge>
                </div>
                <p className="mt-1.5 flex items-center gap-2 text-base font-medium text-foreground/90">
                  <Briefcase className="h-4 w-4 text-accent" />
                  {exp.company}
                </p>
              </div>

              <div className="flex flex-col gap-1.5 text-xs text-muted sm:items-end sm:text-sm">
                <span className="inline-flex items-center gap-1.5 font-mono">
                  <Calendar className="h-3.5 w-3.5 text-accent" />
                  {exp.duration}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5 text-accent" />
                  {exp.location}
                </span>
              </div>
            </div>

            {exp.contextNote && (
              <p className="mt-4 rounded-xl border border-border bg-background/70 px-4 py-2.5 text-xs text-muted sm:text-sm">
                {exp.contextNote}
              </p>
            )}

            <ul className="mt-6 space-y-2.5">
              {exp.responsibilities.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 text-sm leading-relaxed text-muted"
                >
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-6 flex flex-wrap gap-2 border-t border-border pt-5">
              {exp.technologies.map((tech) => (
                <span
                  key={tech}
                  className="rounded-md border border-border bg-background px-2.5 py-1 font-mono text-xs text-muted"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
