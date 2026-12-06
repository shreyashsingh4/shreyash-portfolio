import Link from "next/link";
import { ArrowUpRight, ExternalLink, FileText, Github } from "lucide-react";
import { ProjectItem } from "@/types";
import { Badge } from "@/components/ui/Badge";

interface ProjectCardProps {
  project: ProjectItem;
}

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <article className="group flex flex-col justify-between rounded-2xl border border-border bg-card p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-accent/50 hover:bg-card-hover">
      <div>
        <div className="flex items-start justify-between gap-3">
          <Badge variant="accent">{project.filterCategories[0]}</Badge>
          <span className="font-mono text-xs text-muted">{project.duration}</span>
        </div>

        <h3 className="mt-4 text-xl font-bold tracking-tight text-foreground group-hover:text-accent transition-colors">
          <Link href={`/projects/${project.slug}`}>{project.name}</Link>
        </h3>
        <p className="mt-1 text-xs font-medium text-muted">
          {project.fullName}
        </p>

        <p className="mt-3 text-sm leading-relaxed text-muted">
          {project.shortDescription}
        </p>

        <div className="mt-4 rounded-lg border border-border/80 bg-background/70 px-3 py-2 font-mono text-[11px] text-muted">
          {project.architectureNodes.join(" → ")}
        </div>
      </div>

      <div className="mt-6">
        <div className="flex flex-wrap gap-1.5">
          {project.techStack.slice(0, 5).map((tech) => (
            <span
              key={tech}
              className="rounded-md border border-border bg-background px-2 py-0.5 font-mono text-[11px] text-muted"
            >
              {tech}
            </span>
          ))}
          {project.techStack.length > 5 && (
            <span className="rounded-md border border-border bg-background px-2 py-0.5 font-mono text-[11px] text-muted">
              +{project.techStack.length - 5}
            </span>
          )}
        </div>

        <div className="mt-5 flex items-center justify-between border-t border-border pt-4">
          <Link
            href={`/projects/${project.slug}`}
            className="inline-flex items-center gap-1 text-sm font-medium text-foreground transition hover:text-accent"
          >
            Case Study
            <ArrowUpRight className="h-4 w-4" />
          </Link>

          <div className="flex items-center gap-2">
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${project.name} GitHub Repository`}
                className="rounded-lg border border-border bg-background p-1.5 text-muted transition hover:border-accent hover:text-foreground"
              >
                <Github className="h-4 w-4" />
              </a>
            )}
            {project.liveDemoUrl && (
              <a
                href={project.liveDemoUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${project.name} Live Demo`}
                className="rounded-lg border border-border bg-background p-1.5 text-muted transition hover:border-accent hover:text-foreground"
              >
                <ExternalLink className="h-4 w-4" />
              </a>
            )}
            {project.researchPaperUrl && (
              <a
                href={project.researchPaperUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${project.name} Research Paper`}
                className="rounded-lg border border-border bg-background p-1.5 text-muted transition hover:border-accent hover:text-foreground"
              >
                <FileText className="h-4 w-4" />
              </a>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
