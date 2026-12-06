import { Code2, Cpu, Database, Server } from "lucide-react";
import { profileData } from "@/data/profile";
import { SectionHeading } from "@/components/ui/SectionHeading";

const focusPillars = [
  {
    icon: Server,
    title: "Backend & Enterprise Systems",
    text: "Designing RESTful APIs, RBAC authentication, and ERPNext/Frappe business workflows.",
  },
  {
    icon: Code2,
    title: "Full-Stack & Mobile Engineering",
    text: "Building responsive web platforms in React/Next.js and cross-platform Flutter apps.",
  },
  {
    icon: Cpu,
    title: "Applied AI & Explainable ML",
    text: "Developing anomaly detection, risk modeling, and SHAP-explained predictive pipelines.",
  },
  {
    icon: Database,
    title: "Data & Cloud Architecture",
    text: "Structuring relational and document databases alongside Linux/cloud deployments.",
  },
];

export function About() {
  return (
    <section id="about" className="mx-auto max-w-6xl scroll-mt-20 px-6 py-20">
      <SectionHeading
        eyebrow="01 // About Me"
        title="Grounded in clean engineering and practical problem-solving."
      />

      <div className="mt-10 grid gap-8 lg:grid-cols-12">
        <div className="space-y-4 rounded-2xl border border-border bg-card p-6 sm:p-8 lg:col-span-7">
          {profileData.summaryParagraphs.map((paragraph, idx) => (
            <p
              key={idx}
              className="text-sm leading-relaxed text-muted sm:text-base"
            >
              {paragraph}
            </p>
          ))}
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1">
          {focusPillars.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <div
                key={pillar.title}
                className="rounded-2xl border border-border bg-card p-5 transition hover:border-accent/40"
              >
                <div className="flex items-center gap-3">
                  <div className="rounded-lg border border-accent/25 bg-accent/10 p-2 text-accent">
                    <Icon className="h-4 w-4" />
                  </div>
                  <h3 className="text-sm font-semibold text-foreground">
                    {pillar.title}
                  </h3>
                </div>
                <p className="mt-2.5 text-xs leading-relaxed text-muted sm:text-sm">
                  {pillar.text}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
