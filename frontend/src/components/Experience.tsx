import { Briefcase, Calendar, MapPin } from "lucide-react";
import type { Experience as ExperienceType } from "@/lib/types";

interface ExperienceProps {
  experiences: ExperienceType[];
}

export function Experience({ experiences }: ExperienceProps) {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="reveal-on-scroll border-b border-[var(--border)] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--accent)]">
            02 / Professional Experience
          </p>
          <h2
            id="experience-heading"
            className="mt-3 text-2xl font-semibold tracking-tight text-[var(--text)] sm:text-3xl lg:text-4xl"
          >
            Hands-on engineering experience.
          </h2>
          <p className="mt-3 text-sm text-[var(--text-secondary)] sm:text-[15px]">
            Production frontend work and full-stack MERN development across client and
            product environments.
          </p>
        </div>

        <ol className="mt-10 space-y-5 sm:mt-12 sm:space-y-6">
          {experiences.map((item, idx) => (
            <li
              key={item._id || `${item.company}-${idx}`}
              className="relative rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 transition-colors hover:border-[var(--border-strong)] sm:p-8"
            >
              <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between sm:gap-4">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="text-lg font-semibold text-[var(--text)] sm:text-xl">
                      {item.role}
                    </h3>
                    <span className="rounded-full border border-[var(--accent-border)] bg-[var(--accent-soft)] px-2.5 py-0.5 font-mono text-[11px] font-medium text-[var(--accent)]">
                      {item.employmentType}
                    </span>
                  </div>
                  <p className="mt-1.5 inline-flex items-center gap-2 text-sm font-medium text-[var(--text-strong)]">
                    <Briefcase className="h-4 w-4 shrink-0 text-[var(--accent)]" aria-hidden="true" />
                    {item.company}
                  </p>
                </div>

                <div className="flex flex-col items-start gap-1 text-xs text-[var(--text-muted)] sm:items-end">
                  <span className="inline-flex items-center gap-1.5 font-mono text-[var(--text-secondary)]">
                    <Calendar className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
                    {item.startDate} – {item.endDate}
                  </span>
                  <span className="inline-flex flex-wrap items-center gap-1.5">
                    <span className="font-mono text-[var(--accent)]">{item.duration}</span>
                    {item.location && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className="inline-flex items-center gap-1">
                          <MapPin className="h-3 w-3" aria-hidden="true" />
                          {item.location}
                        </span>
                      </>
                    )}
                  </span>
                </div>
              </div>

              <ul className="mt-5 space-y-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                {item.highlights.map((bullet, bIdx) => (
                  <li key={bIdx} className="flex gap-3">
                    <span
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]"
                      aria-hidden="true"
                    />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>

              {item.techStack.length > 0 && (
                <div className="mt-6 flex flex-wrap gap-2 border-t border-[var(--border)] pt-4">
                  {item.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-[var(--border)] bg-[var(--surface-elevated)] px-2.5 py-1 font-mono text-[11px] text-[var(--text-secondary)]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              )}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
