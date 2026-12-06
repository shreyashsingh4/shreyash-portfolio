import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ExternalLink,
  FileText,
  Github,
  Layers,
  CheckCircle2,
  Terminal,
  Info,
} from "lucide-react";
import { projects } from "@/data/projects";
import { ArchitectureDiagram } from "@/components/projects/ArchitectureDiagram";
import { Badge } from "@/components/ui/Badge";

interface ProjectPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return projects.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);

  if (!project) {
    return { title: "Project Not Found" };
  }

  return {
    title: `${project.name} — ${project.fullName}`,
    description: project.shortDescription,
    alternates: {
      canonical: `/projects/${project.slug}`,
    },
  };
}

export default async function ProjectDetailPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);

  if (!project) {
    notFound();
  }

  return (
    <article className="mx-auto max-w-5xl px-6 pb-24 pt-28 sm:pt-32">
      <Link
        href="/#projects"
        className="inline-flex items-center gap-2 text-sm font-medium text-muted transition hover:text-foreground"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to All Projects
      </Link>

      <header className="mt-8 rounded-2xl border border-border bg-card p-6 sm:p-10">
        <div className="flex flex-wrap items-center gap-3">
          <Badge variant="accent">{project.categoryLabel}</Badge>
          <Badge variant="outline">{project.duration}</Badge>
          <Badge variant="neutral">{project.status}</Badge>
        </div>

        <h1 className="mt-5 text-3xl font-bold tracking-tight sm:text-4xl">
          {project.fullName}
        </h1>
        <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">
          {project.detailedDescription}
        </p>

        <div className="mt-7 flex flex-wrap items-center gap-3">
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg bg-accent px-4 py-2.5 text-sm font-medium text-white transition hover:bg-blue-600"
            >
              <Github className="h-4 w-4" />
              View Source on GitHub
            </a>
          )}
          {project.liveDemoUrl && (
            <a
              href={project.liveDemoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-border bg-background px-4 py-2.5 text-sm font-medium text-foreground transition hover:border-accent"
            >
              <ExternalLink className="h-4 w-4 text-accent" />
              Open Live Demo
            </a>
          )}
          {project.researchPaperUrl && (
            <a
              href={project.researchPaperUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-border bg-background px-4 py-2.5 text-sm font-medium text-foreground transition hover:border-accent"
            >
              <FileText className="h-4 w-4 text-accent" />
              Read Research Paper
            </a>
          )}
        </div>

        {project.note && (
          <div className="mt-6 flex items-start gap-2.5 rounded-xl border border-border/80 bg-background/60 p-3.5 text-xs text-muted sm:text-sm">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
            <span>{project.note}</span>
          </div>
        )}
      </header>

      <section className="mt-8 rounded-2xl border border-border bg-card p-6 sm:p-8">
        <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-accent">
          <Layers className="h-4 w-4" />
          System Architecture
        </div>
        <div className="mt-5">
          <ArchitectureDiagram nodes={project.architectureNodes} />
        </div>
        {project.apiEndpoints && project.apiEndpoints.length > 0 && (
          <div className="mt-6 border-t border-border pt-5">
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-muted">
              <Terminal className="h-3.5 w-3.5 text-accent" />
              Exposed REST Endpoints
            </div>
            <div className="mt-3 flex flex-wrap gap-2">
              {project.apiEndpoints.map((endpoint) => (
                <code
                  key={endpoint}
                  className="rounded-md border border-border bg-background px-2.5 py-1 font-mono text-xs text-accent"
                >
                  {endpoint}
                </code>
              ))}
            </div>
          </div>
        )}
      </section>

      <div className="mt-8 grid gap-6 md:grid-cols-2">
        <section className="rounded-2xl border border-border bg-card p-6 sm:p-8">
          <h2 className="text-lg font-semibold">Problem Statement</h2>
          <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
            {project.problemStatement}
          </p>
        </section>
        <section className="rounded-2xl border border-border bg-card p-6 sm:p-8">
          <h2 className="text-lg font-semibold">Technical Solution</h2>
          <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
            {project.technicalSolution}
          </p>
        </section>
      </div>

      <div className="mt-8 grid gap-6 md:grid-cols-2">
        <section className="rounded-2xl border border-border bg-card p-6 sm:p-8">
          <h2 className="text-lg font-semibold">Key Capabilities</h2>
          <ul className="mt-4 space-y-3">
            {project.keyFeatures.map((feature) => (
              <li
                key={feature}
                className="flex items-start gap-2.5 text-sm text-muted"
              >
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                <span>{feature}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="rounded-2xl border border-border bg-card p-6 sm:p-8">
          <h2 className="text-lg font-semibold">My Engineering Contribution</h2>
          <ul className="mt-4 space-y-3">
            {project.myContribution.map((item) => (
              <li
                key={item}
                className="flex items-start gap-2.5 text-sm text-muted"
              >
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>
      </div>

      <section className="mt-8 rounded-2xl border border-border bg-card p-6 sm:p-8">
        <h2 className="text-lg font-semibold">Technology Stack</h2>
        <div className="mt-4 flex flex-wrap gap-2">
          {project.techStack.map((tech) => (
            <Badge key={tech} variant="neutral">
              {tech}
            </Badge>
          ))}
        </div>
      </section>

      {project.screenshots && project.screenshots.length > 0 && (
        <section className="mt-8 rounded-2xl border border-border bg-card p-6 sm:p-8">
          <h2 className="text-lg font-semibold">System Previews</h2>
          <div className="mt-5 grid gap-6 sm:grid-cols-2">
            {project.screenshots.map((shot) => (
              <figure
                key={shot.src}
                className="overflow-hidden rounded-xl border border-border bg-background"
              >
                <div className="relative aspect-video w-full">
                  <Image
                    src={shot.src}
                    alt={shot.alt}
                    fill
                    className="object-cover"
                  />
                </div>
                <figcaption className="p-3 text-xs text-muted">
                  {shot.caption}
                </figcaption>
              </figure>
            ))}
          </div>
        </section>
      )}
    </article>
  );
}
