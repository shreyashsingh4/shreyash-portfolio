import { profileData } from "@/data/profile";

export function Highlights() {
  return (
    <section
      aria-label="Professional Highlights"
      className="mx-auto max-w-6xl px-6 py-6"
    >
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {profileData.highlights.map((stat) => (
          <div
            key={stat.id}
            className="rounded-2xl border border-border bg-card p-6 transition hover:border-accent/40"
          >
            <p className="text-3xl font-bold tracking-tight text-foreground">
              {stat.value}
            </p>
            <p className="mt-2 text-sm font-semibold text-foreground/90">
              {stat.label}
            </p>
            <p className="mt-1 text-xs text-muted">{stat.detail}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
