import { Users } from "lucide-react";
import { leadershipRoles } from "@/data/achievements";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Badge } from "@/components/ui/Badge";

export function Leadership() {
  return (
    <section
      id="leadership"
      className="mx-auto max-w-6xl scroll-mt-20 px-6 py-20"
    >
      <SectionHeading
        eyebrow="08 // Leadership & Volunteering"
        title="Entrepreneurial Initiatives & Community Engagement"
      />

      <div className="mt-10 grid gap-6 md:grid-cols-2">
        {leadershipRoles.map((item) => (
          <div
            key={item.id}
            className="rounded-2xl border border-border bg-card p-6"
          >
            <div className="flex flex-wrap items-start justify-between gap-2">
              <div>
                <h3 className="text-lg font-bold text-foreground">
                  {item.role}
                </h3>
                <p className="mt-1 flex items-center gap-2 text-sm font-medium text-accent">
                  <Users className="h-4 w-4" />
                  {item.organization}
                </p>
              </div>
              {item.duration && <Badge variant="outline">{item.duration}</Badge>}
            </div>

            <p className="mt-3 text-sm leading-relaxed text-muted">
              {item.description}
            </p>

            {item.contributions && item.contributions.length > 0 && (
              <ul className="mt-4 space-y-2 border-t border-border pt-4">
                {item.contributions.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-2.5 text-xs text-muted sm:text-sm"
                  >
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
