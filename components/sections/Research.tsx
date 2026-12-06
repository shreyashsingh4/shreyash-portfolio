import Link from "next/link";
import { ArrowUpRight, BookOpen, ExternalLink } from "lucide-react";
import { researchWorks } from "@/data/research";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Badge } from "@/components/ui/Badge";

export function Research() {
  return (
    <section
      id="research"
      className="mx-auto max-w-6xl scroll-mt-20 px-6 py-20"
    >
      <SectionHeading
        eyebrow="05 // Research & Publications"
        title="Academic Research Contributions"
        description="Peer-reviewed and accepted academic research spanning accessible natural language processing and explainable machine learning for sustainable energy."
      />

      <div className="mt-10 grid gap-6 md:grid-cols-2">
        {researchWorks.map((paper) => (
          <article
            key={paper.id}
            className="flex flex-col justify-between rounded-2xl border border-border bg-card p-6 sm:p-8"
          >
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <Badge
                  variant={paper.status === "Published" ? "success" : "accent"}
                >
                  {paper.statusDetail}
                </Badge>
                <span className="font-mono text-xs text-muted">
                  {paper.researchPeriod || paper.year}
                </span>
              </div>

              <h3 className="mt-4 text-lg font-bold leading-snug text-foreground sm:text-xl">
                {paper.title}
              </h3>

              <p className="mt-2 flex items-center gap-2 text-xs font-medium text-accent sm:text-sm">
                <BookOpen className="h-4 w-4 shrink-0" />
                {paper.journal}
              </p>

              <p className="mt-2 font-mono text-xs text-muted">
                Domain: {paper.domain}
              </p>

              <p className="mt-4 text-sm leading-relaxed text-muted">
                {paper.summary}
              </p>

              {paper.citation && (
                <div className="mt-4 rounded-lg border border-border bg-background p-3 font-mono text-xs text-muted">
                  {paper.citation}
                </div>
              )}
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-border pt-4">
              <Link
                href={`/projects/${paper.projectSlug}`}
                className="inline-flex items-center gap-1.5 text-sm font-medium text-foreground transition hover:text-accent"
              >
                Technical Overview
                <ArrowUpRight className="h-4 w-4" />
              </Link>

              {paper.paperUrl && (
                <a
                  href={paper.paperUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg bg-accent px-3.5 py-1.5 text-xs font-medium text-white transition hover:bg-blue-600"
                >
                  Read Paper
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
