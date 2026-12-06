"use client";

import { useState } from "react";
import { ProjectCategory, ProjectItem } from "@/types";
import { ProjectCard } from "./ProjectCard";
import { cn } from "@/lib/utils";

const categories: ProjectCategory[] = [
  "All",
  "Full Stack",
  "Backend",
  "Enterprise Software",
  "AI/ML",
  "Research",
  "Cloud Computing",
];

interface ProjectFilterProps {
  projects: ProjectItem[];
}

export function ProjectFilter({ projects }: ProjectFilterProps) {
  const [selected, setSelected] = useState<ProjectCategory>("All");

  const filteredProjects =
    selected === "All"
      ? projects
      : projects.filter((p) => p.filterCategories.includes(selected));

  return (
    <div className="mt-8">
      <div
        role="tablist"
        aria-label="Filter projects by category"
        className="flex flex-wrap gap-2"
      >
        {categories.map((category) => {
          const active = selected === category;
          return (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setSelected(category)}
              className={cn(
                "rounded-lg border px-3.5 py-1.5 text-xs font-medium transition-all sm:text-sm",
                active
                  ? "border-accent bg-accent text-white shadow-sm"
                  : "border-border bg-card text-muted hover:border-accent/50 hover:text-foreground"
              )}
            >
              {category}
            </button>
          );
        })}
      </div>

      <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filteredProjects.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </div>
    </div>
  );
}
