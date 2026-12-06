import { ArrowRight } from "lucide-react";

interface ArchitectureDiagramProps {
  nodes: string[];
}

export function ArchitectureDiagram({ nodes }: ArchitectureDiagramProps) {
  return (
    <div
      className="flex flex-wrap items-center gap-2.5"
      role="list"
      aria-label="System Architecture Flow"
    >
      {nodes.map((node, index) => (
        <div key={node} role="listitem" className="flex items-center gap-2.5">
          <div className="rounded-xl border border-border bg-background px-3.5 py-2 font-mono text-xs font-medium text-foreground shadow-sm">
            {node}
          </div>
          {index < nodes.length - 1 && (
            <ArrowRight
              className="h-4 w-4 shrink-0 text-accent"
              aria-hidden="true"
            />
          )}
        </div>
      ))}
    </div>
  );
}
