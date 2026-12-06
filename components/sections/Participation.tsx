import { CalendarCheck2 } from "lucide-react";
import { technicalEvents } from "@/data/achievements";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Badge } from "@/components/ui/Badge";

export function Participation() {
  return (
    <section
      id="events"
      className="mx-auto max-w-6xl scroll-mt-20 px-6 py-20"
    >
      <SectionHeading
        eyebrow="08 // Technical Events & Participation"
        title="Hackathons, Ideathons & Project Expos"
        description="Active participation in university-level ideathons and technical project exhibitions."
      />

      <div className="mt-10 grid gap-6 md:grid-cols-3">
        {technicalEvents.map((event) => (
          <div
            key={event.id}
            className="flex flex-col justify-between rounded-2xl border border-border bg-card p-6"
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <Badge variant="outline">{event.status}</Badge>
                <span className="font-mono text-xs text-muted">
                  {event.year}
                </span>
              </div>

              <h3 className="mt-4 text-base font-bold text-foreground">
                {event.title}
              </h3>
              <p className="mt-1 flex items-center gap-1.5 text-xs font-medium text-accent">
                <CalendarCheck2 className="h-3.5 w-3.5 shrink-0" />
                {event.organizer}
              </p>
              <p className="mt-3 text-xs leading-relaxed text-muted sm:text-sm">
                {event.description}
              </p>
            </div>

            <p className="mt-4 border-t border-border pt-3 font-mono text-[11px] text-muted">
              {event.category}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
