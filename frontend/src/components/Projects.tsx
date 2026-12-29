"use client";

import { useEffect, useRef, useState } from "react";
import {
  ArrowUpRight,
  Award,
  CheckCircle2,
  Github,
  Layers,
  X,
} from "lucide-react";
import { recordProjectView } from "@/lib/api";
import type { Project } from "@/lib/types";

interface ProjectsProps {
  projects: Project[];
}

export function Projects({ projects }: ProjectsProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [activeProject, setActiveProject] = useState<Project | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  const categories = ["All", ...Array.from(new Set(projects.map((p) => p.category)))];

  const visibleProjects =
    selectedCategory === "All"
      ? projects
      : projects.filter((p) => p.category === selectedCategory);

  // Light-dismiss fallback for browsers without <dialog closedby="any"> support
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (!("closedBy" in HTMLDialogElement.prototype)) {
      const handleBackdropClick = (event: MouseEvent) => {
        if (event.target !== dialog) return;
        const rect = dialog.getBoundingClientRect();
        const inside =
          rect.top <= event.clientY &&
          event.clientY <= rect.top + rect.height &&
          rect.left <= event.clientX &&
          event.clientX <= rect.left + rect.width;
        if (!inside) dialog.close();
      };
      dialog.addEventListener("click", handleBackdropClick);
      return () => dialog.removeEventListener("click", handleBackdropClick);
    }
  }, []);

  const openCaseStudy = (project: Project) => {
    setActiveProject(project);
    dialogRef.current?.showModal();
    void recordProjectView(project.slug);
  };

  const closeCaseStudy = () => {
    dialogRef.current?.close();
  };

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="reveal-on-scroll border-b border-[var(--border)] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--accent)]">
              03 / Selected Projects
            </p>
            <h2
              id="projects-heading"
              className="mt-3 text-2xl font-semibold tracking-tight text-[var(--text)] sm:text-3xl lg:text-4xl"
            >
              Real-world systems, architected end to end.
            </h2>
            <p className="mt-3 text-sm text-[var(--text-secondary)] sm:text-[15px]">
              Select any project to explore key features, architecture decisions, and
              technology stack.
            </p>
          </div>

          {categories.length > 2 && (
            <div className="flex flex-wrap gap-2" role="group" aria-label="Filter projects by category">
              {categories.map((cat) => {
                const active = selectedCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setSelectedCategory(cat)}
                    className={`rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors ${
                      active
                        ? "border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--text)]"
                        : "border-[var(--border-strong)] text-[var(--text-secondary)] hover:border-[var(--accent-border)] hover:text-[var(--text)]"
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        <div className="mt-10 grid gap-5 sm:mt-12 md:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {visibleProjects.map((project, index) => (
            <article
              key={project._id || project.slug}
              className="group flex flex-col overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] transition-colors hover:border-[var(--accent-border)]"
            >
              <div className="relative border-b border-[var(--border)] bg-[var(--surface-elevated)] p-5">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                    0{index + 1} · {project.category}
                  </span>
                  <span className="inline-flex items-center rounded-full border border-[var(--border-strong)] bg-[var(--surface)] px-2.5 py-0.5 font-mono text-[10px] font-medium text-[var(--text-secondary)]">
                    {project.status}
                  </span>
                </div>

                <div className="mt-4">
                  <h3 className="text-xl font-semibold tracking-tight text-[var(--text)]">
                    {project.title}
                  </h3>
                  <p className="mt-0.5 font-serif text-lg italic text-[var(--accent)]">
                    {project.subtitle}
                  </p>
                </div>

                {project.badge && (
                  <div className="mt-4 inline-flex items-center gap-1.5 rounded-md border border-[var(--accent-border)] bg-[var(--accent-soft)] px-2.5 py-1 text-[11px] font-medium text-[var(--accent-strong)]">
                    <Award className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    {project.badge}
                  </div>
                )}
              </div>

              <div className="flex flex-1 flex-col p-5">
                <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                  {project.summary}
                </p>

                <div className="mt-5 flex flex-wrap gap-1.5">
                  {project.techStack.slice(0, 5).map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-[var(--border)] bg-[var(--surface-elevated)] px-2 py-0.5 font-mono text-[11px] text-[var(--text-secondary)]"
                    >
                      {tech}
                    </span>
                  ))}
                  {project.techStack.length > 5 && (
                    <span className="rounded-md px-1.5 py-0.5 font-mono text-[11px] text-[var(--text-muted)]">
                      +{project.techStack.length - 5}
                    </span>
                  )}
                </div>

                <div className="mt-auto flex items-center justify-between gap-3 border-t border-[var(--border)] pt-5 mt-6">
                  <button
                    type="button"
                    onClick={() => openCaseStudy(project)}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--text)] transition-colors hover:text-[var(--accent)]"
                  >
                    Case Study
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </button>

                  {project.repoUrl && (
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs text-[var(--text-secondary)] transition-colors hover:text-[var(--text)]"
                      aria-label={`View ${project.title} source code on GitHub`}
                    >
                      <Github className="h-3.5 w-3.5" aria-hidden="true" />
                      Code
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Native accessible modal <dialog> */}
      <dialog
        ref={dialogRef}
        {...({ closedby: "any" } as Record<string, string>)}
        aria-labelledby="case-study-title"
        onClose={() => setActiveProject(null)}
        className="case-study-dialog"
      >
        {activeProject && (
          <div className="flex max-h-[88dvh] flex-col">
            <div className="flex items-start justify-between gap-4 border-b border-[var(--border)] bg-[var(--surface-elevated)] p-5 sm:p-6">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono text-[11px] uppercase tracking-wider text-[var(--accent)]">
                    {activeProject.category} · {activeProject.year}
                  </span>
                  {activeProject.badge && (
                    <span className="rounded-md border border-[var(--accent-border)] bg-[var(--accent-soft)] px-2 py-0.5 text-[11px] font-medium text-[var(--accent-strong)]">
                      {activeProject.badge}
                    </span>
                  )}
                </div>
                <h3
                  id="case-study-title"
                  className="mt-2 text-xl font-semibold text-[var(--text)] sm:text-2xl"
                >
                  {activeProject.title}
                </h3>
                <p className="font-serif text-lg italic text-[var(--text-secondary)]">
                  {activeProject.subtitle}
                </p>
              </div>
              <button
                type="button"
                onClick={closeCaseStudy}
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[var(--border-strong)] text-[var(--text-secondary)] transition-colors hover:border-[var(--accent-border)] hover:text-[var(--text)]"
                aria-label="Close case study dialog"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="space-y-6 overflow-y-auto p-5 sm:p-6">
              <div>
                <h4 className="font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                  Overview
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-[var(--text-strong)]">
                  {activeProject.summary}
                </p>
              </div>

              {activeProject.highlights.length > 0 && (
                <div>
                  <h4 className="font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                    Key Contributions
                  </h4>
                  <ul className="mt-3 space-y-2.5">
                    {activeProject.highlights.map((item, idx) => (
                      <li key={idx} className="flex gap-2.5 text-sm text-[var(--text-secondary)]">
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {activeProject.architectureNotes.length > 0 && (
                <div className="rounded-xl border border-[var(--border)] bg-[var(--bg)] p-4">
                  <h4 className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-[var(--accent)]">
                    <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                    Architecture Decisions
                  </h4>
                  <ul className="mt-3 space-y-2 text-sm text-[var(--text-secondary)]">
                    {activeProject.architectureNotes.map((note, idx) => (
                      <li key={idx} className="flex gap-2.5">
                        <span className="font-mono text-xs text-[var(--text-muted)]">
                          0{idx + 1}
                        </span>
                        <span>{note}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div>
                <h4 className="font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                  Technology Stack
                </h4>
                <div className="mt-3 flex flex-wrap gap-2">
                  {activeProject.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-[var(--border-strong)] bg-[var(--surface-elevated)] px-3 py-1 font-mono text-xs text-[var(--text)]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border)] bg-[var(--surface-elevated)] px-5 py-4 sm:px-6">
              <div className="flex flex-wrap gap-2.5">
                {activeProject.liveUrl && (
                  <a
                    href={activeProject.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--accent)] px-4 py-2 text-xs font-semibold text-[#0b0d10] transition-opacity hover:opacity-90"
                  >
                    Live Preview
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                )}
                {activeProject.repoUrl && (
                  <a
                    href={activeProject.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-strong)] px-4 py-2 text-xs font-medium text-[var(--text)] transition-colors hover:border-[var(--accent-border)]"
                  >
                    <Github className="h-3.5 w-3.5" />
                    View on GitHub
                  </a>
                )}
              </div>
              <button
                type="button"
                onClick={closeCaseStudy}
                className="rounded-lg px-3 py-2 text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text)]"
              >
                Close (Esc)
              </button>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
