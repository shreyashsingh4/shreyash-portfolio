import { skillCategories } from "@/data/skills";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Skills() {
  return (
    <section id="skills" className="mx-auto max-w-6xl scroll-mt-20 px-6 py-20">
      <SectionHeading
        eyebrow="02 // Technical Skills"
        title="Technologies & Engineering Capabilities"
        description="Organized by architectural layer and practical implementation across internships, enterprise workflows, and research."
      />

      <div className="mt-10 grid gap-6 md:grid-cols-2">
        {skillCategories.map((category) => (
          <div
            key={category.id}
            className="rounded-2xl border border-border bg-card p-6 transition hover:border-accent/40"
          >
            <h3 className="text-base font-bold text-foreground">
              {category.title}
            </h3>
            <p className="mt-1 text-xs text-muted">{category.description}</p>

            <div className="mt-4 flex flex-wrap gap-2">
              {category.skills.map((skill) => (
                <span
                  key={skill.name}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-background px-3 py-1.5 text-xs font-medium text-foreground/90"
                >
                  <span>{skill.name}</span>
                  {skill.note && (
                    <span className="rounded bg-accent/15 px-1.5 py-0.5 font-mono text-[10px] text-accent">
                      {skill.note}
                    </span>
                  )}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
