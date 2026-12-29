import type { SkillCategory } from "@/lib/types";

interface SkillsProps {
  skills: SkillCategory[];
}

const levelStyles: Record<string, string> = {
  Core: "border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--text)]",
  Proficient:
    "border-[var(--border-strong)] bg-[var(--surface-elevated)] text-[var(--text-strong)]",
  Working: "border-[var(--border)] bg-transparent text-[var(--text-secondary)]",
};

export function Skills({ skills }: SkillsProps) {
  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="reveal-on-scroll border-b border-[var(--border)] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--accent)]">
              04 / Technical Skills
            </p>
            <h2
              id="skills-heading"
              className="mt-3 text-2xl font-semibold tracking-tight text-[var(--text)] sm:text-3xl lg:text-4xl"
            >
              Stack &amp; engineering toolkit.
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3 font-mono text-[11px] text-[var(--text-muted)]">
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-[var(--accent)]" aria-hidden="true" />
              Core
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-[var(--text-secondary)]" aria-hidden="true" />
              Proficient
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-[var(--border-strong)]" aria-hidden="true" />
              Working
            </span>
          </div>
        </div>

        <div className="mt-10 grid gap-4 sm:mt-12 md:grid-cols-2 lg:grid-cols-3">
          {skills.map((group) => (
            <div
              key={group._id || group.category}
              className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 sm:p-6"
            >
              <h3 className="font-mono text-xs uppercase tracking-wider text-[var(--accent)]">
                {group.category}
              </h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {group.items.map((skill) => (
                  <li
                    key={skill.name}
                    className={`rounded-lg border px-3 py-1.5 text-sm font-medium ${
                      levelStyles[skill.level] || levelStyles.Proficient
                    }`}
                  >
                    {skill.name}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
