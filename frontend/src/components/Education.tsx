import { GraduationCap, MapPin } from "lucide-react";
import type { Education as EducationType } from "@/lib/types";

interface EducationProps {
  educations: EducationType[];
}

export function Education({ educations }: EducationProps) {
  return (
    <section
      id="education"
      aria-labelledby="education-heading"
      className="reveal-on-scroll border-b border-[var(--border)] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--accent)]">
            05 / Education
          </p>
          <h2
            id="education-heading"
            className="mt-3 text-2xl font-semibold tracking-tight text-[var(--text)] sm:text-3xl lg:text-4xl"
          >
            Academic background.
          </h2>
          <p className="mt-3 text-sm text-[var(--text-secondary)] sm:text-[15px]">
            Formal foundation in Computer Science strengthened by ongoing specialization in
            Data Science.
          </p>
        </div>

        <div className="mt-10 grid gap-5 sm:mt-12 md:grid-cols-2 lg:grid-cols-3">
          {educations.map((edu, idx) => {
            const isPursuing = edu.status === "Pursuing";
            return (
              <article
                key={edu._id || `${edu.degree}-${idx}`}
                className={`flex flex-col rounded-2xl border p-5 sm:p-6 ${
                  isPursuing
                    ? "border-[var(--accent-border)] bg-[var(--surface-elevated)]"
                    : "border-[var(--border)] bg-[var(--surface)]"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent)]">
                    <GraduationCap className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <span
                    className={`rounded-full px-2.5 py-0.5 font-mono text-[10px] font-medium uppercase tracking-wider ${
                      isPursuing
                        ? "border border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent-strong)]"
                        : "border border-[var(--border-strong)] bg-[var(--surface)] text-[var(--text-secondary)]"
                    }`}
                  >
                    {edu.status}
                  </span>
                </div>

                <h3 className="mt-5 text-lg font-semibold leading-snug text-[var(--text)]">
                  {edu.degree}
                </h3>
                {edu.field && (
                  <p className="mt-1 font-serif text-lg italic text-[var(--accent)]">
                    {edu.field}
                  </p>
                )}

                <p className="mt-3 text-sm font-medium text-[var(--text-strong)]">
                  {edu.institution}
                </p>

                {edu.location && (
                  <p className="mt-1 inline-flex items-center gap-1.5 text-xs text-[var(--text-muted)]">
                    <MapPin className="h-3 w-3 shrink-0" aria-hidden="true" />
                    {edu.location}
                  </p>
                )}

                {edu.details.length > 0 && (
                  <ul className="mt-4 space-y-1.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                    {edu.details.map((line, dIdx) => (
                      <li key={dIdx}>{line}</li>
                    ))}
                  </ul>
                )}

                <div className="mt-auto flex items-center justify-between gap-2 border-t border-[var(--border)] pt-4 text-xs mt-6">
                  <span className="font-mono text-[var(--text-muted)]">
                    {edu.startYear} – {edu.endYear}
                  </span>
                  {edu.scoreLabel && (
                    <span className="font-mono font-semibold text-[var(--accent)]">
                      {edu.scoreLabel}
                    </span>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
