import { Medal } from "lucide-react";
import { personalInterests, sportsAchievements } from "@/data/achievements";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Achievements() {
  return (
    <section
      id="achievements"
      className="mx-auto max-w-6xl scroll-mt-20 px-6 py-20"
    >
      <SectionHeading
        eyebrow="10 // Sports & Personal Interests"
        title="Athletics & Beyond the Keyboard"
      />

      <div className="mt-10 grid gap-6 md:grid-cols-12">
        <div className="rounded-2xl border border-border bg-card p-6 md:col-span-7">
          <h3 className="text-base font-bold text-foreground">
            Sports Achievements
          </h3>
          <div className="mt-4 grid gap-3 sm:grid-cols-3">
            {sportsAchievements.map((item) => (
              <div
                key={item.id}
                className="rounded-xl border border-border bg-background p-4"
              >
                <Medal className="h-5 w-5 text-accent" />
                <p className="mt-3 text-sm font-bold text-foreground">
                  {item.sport}
                </p>
                <p className="mt-1 text-xs font-medium text-muted">
                  {item.achievement}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-border bg-card p-6 md:col-span-5">
          <h3 className="text-base font-bold text-foreground">
            Personal Interests
          </h3>
          <p className="mt-1 text-xs text-muted">
            Areas that keep me curious, active, and energized outside engineering.
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            {personalInterests.map((interest) => (
              <span
                key={interest}
                className="rounded-lg border border-border bg-background px-3 py-1.5 text-xs font-medium text-foreground/90"
              >
                {interest}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
