import { projects } from "@/data/projects";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ProjectFilter } from "@/components/projects/ProjectFilter";

export function Projects() {
  return (
    <section
      id="projects"
      className="mx-auto max-w-6xl scroll-mt-20 px-6 py-20"
    >
      <SectionHeading
        eyebrow="04 // Featured Projects & Research Works"
        title="Engineering Systems & Applied Research"
        description="Filter across full-stack platforms, backend architectures, enterprise ERP implementations, machine learning systems, and academic research."
      />
      <ProjectFilter projects={projects} />
    </section>
  );
}
