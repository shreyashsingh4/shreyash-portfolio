"use client";

import { useState } from "react";
import { ChevronDown, GraduationCap, MapPin } from "lucide-react";
import { educationData } from "@/data/experience";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Badge } from "@/components/ui/Badge";

export function Education() {
  const [showSchoolScores, setShowSchoolScores] = useState(false);

  return (
    <section
      id="education"
      className="mx-auto max-w-6xl scroll-mt-20 px-6 py-20"
    >
      <SectionHeading
        eyebrow="06 // Education"
        title="Academic Foundation"
      />

      <div className="mt-10 rounded-2xl border border-border bg-card p-6 sm:p-8">
        <div className="flex flex-col justify-between gap-4 border-b border-border pb-6 sm:flex-row sm:items-start">
          <div>
            <div className="flex items-center gap-2.5">
              <GraduationCap className="h-5 w-5 text-accent" />
              <h3 className="text-xl font-bold text-foreground">
                {educationData.institution}
              </h3>
            </div>
            <p className="mt-1.5 text-base font-medium text-foreground/90">
              {educationData.degree}
            </p>
            <p className="mt-1 flex items-center gap-1.5 text-xs text-muted sm:text-sm">
              <MapPin className="h-3.5 w-3.5 text-accent" />
              {educationData.location}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 sm:flex-col sm:items-end">
            <Badge variant="outline">{educationData.duration}</Badge>
            <Badge variant="accent">CGPA: {educationData.cgpa}</Badge>
          </div>
        </div>

        <div className="mt-6">
          <p className="font-mono text-xs uppercase tracking-wider text-muted">
            Core Computer Science Coursework
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            {educationData.coursework.map((course) => (
              <span
                key={course}
                className="rounded-lg border border-border bg-background px-3 py-1.5 text-xs font-medium text-foreground/90"
              >
                {course}
              </span>
            ))}
          </div>
        </div>

        <div className="mt-6 border-t border-border pt-5">
          <button
            type="button"
            onClick={() => setShowSchoolScores((prev) => !prev)}
            aria-expanded={showSchoolScores}
            className="inline-flex items-center gap-2 text-xs font-medium text-muted transition hover:text-foreground"
          >
            <span>Pre-University Academic Records (Class 10 & Class 12)</span>
            <ChevronDown
              className={`h-4 w-4 transition-transform ${
                showSchoolScores ? "rotate-180" : ""
              }`}
            />
          </button>

          {showSchoolScores && (
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {educationData.schoolScores.map((record) => (
                <div
                  key={record.label}
                  className="flex items-center justify-between rounded-xl border border-border bg-background px-4 py-3 text-sm"
                >
                  <span className="text-muted">{record.label}</span>
                  <span className="font-mono font-semibold text-foreground">
                    {record.score}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
