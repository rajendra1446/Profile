"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft, Github, Mail, Phone, Printer } from "lucide-react";
import { fetchPortfolio } from "@/lib/api";
import { fallbackPortfolioData } from "@/lib/fallbackData";
import type { PortfolioPayload } from "@/lib/types";

export default function ResumePage() {
  const [data, setData] = useState<PortfolioPayload>(fallbackPortfolioData);

  useEffect(() => {
    void fetchPortfolio().then((res) => {
      setData(res.data);
    });
  }, []);

  const { profile, educations, experiences, projects, skills } = data;
  const github = profile.socials.find((s) => s.platform.toLowerCase() === "github");

  return (
    <div className="min-h-screen bg-[var(--bg)] px-4 py-8 text-[var(--text)] sm:px-8">
      <div className="no-print mx-auto mb-6 flex max-w-4xl flex-wrap items-center justify-between gap-3">
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-lg border border-[var(--border-strong)] px-3.5 py-2 text-xs font-medium text-[var(--text-secondary)] transition-colors hover:border-[var(--accent-border)] hover:text-[var(--text)]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to Portfolio
        </Link>

        <button
          type="button"
          onClick={() => window.print()}
          className="inline-flex items-center gap-2 rounded-lg bg-[var(--btn-primary-bg)] px-4 py-2 text-xs font-semibold text-[var(--btn-primary-text)] transition-colors hover:bg-[var(--accent)] hover:text-[#0b0d10]"
        >
          <Printer className="h-3.5 w-3.5" />
          Print / Save PDF
        </button>
      </div>

      <article className="resume-sheet mx-auto max-w-4xl rounded-2xl border border-[var(--border-strong)] bg-white p-6 text-[#111827] shadow-2xl sm:p-12">
        <header className="border-b-2 border-[#111827] pb-5 text-center">
          <h1 className="text-2xl font-bold uppercase tracking-tight sm:text-4xl">
            {profile.fullName}
          </h1>
          <p className="mt-1 text-sm font-medium text-[#374151]">{profile.headline}</p>
          <div className="mt-3 flex flex-wrap items-center justify-center gap-x-5 gap-y-1 text-xs text-[#374151]">
            <span className="inline-flex items-center gap-1">
              <Phone className="h-3 w-3" /> {profile.phone}
            </span>
            <a href={`mailto:${profile.email}`} className="inline-flex items-center gap-1 hover:underline">
              <Mail className="h-3 w-3" /> {profile.email}
            </a>
            {github && (
              <a
                href={github.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 hover:underline"
              >
                <Github className="h-3 w-3" /> {github.label || github.url}
              </a>
            )}
          </div>
        </header>

        <section className="mt-5">
          <h2 className="border-b border-[#d1d5db] pb-1 text-xs font-bold uppercase tracking-widest text-[#111827]">
            Summary
          </h2>
          <p className="mt-2 text-[13px] leading-relaxed text-[#1f2937]">{profile.summary}</p>
        </section>

        <section className="mt-5">
          <h2 className="border-b border-[#d1d5db] pb-1 text-xs font-bold uppercase tracking-widest text-[#111827]">
            Education
          </h2>
          <div className="mt-2.5 space-y-2.5">
            {educations.map((edu, i) => (
              <div key={edu._id || i} className="flex flex-wrap items-baseline justify-between gap-x-4 text-[13px]">
                <div>
                  <p className="font-bold text-[#111827]">
                    {edu.degree}
                    {edu.field ? ` – ${edu.field}` : ""}
                  </p>
                  <p className="text-[#374151]">
                    {edu.institution}
                    {edu.location ? `, ${edu.location}` : ""}
                  </p>
                </div>
                <div className="text-right text-xs text-[#374151]">
                  <p className="font-semibold">
                    {edu.startYear} – {edu.endYear}
                  </p>
                  {edu.scoreLabel && <p>{edu.scoreLabel}</p>}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-5">
          <h2 className="border-b border-[#d1d5db] pb-1 text-xs font-bold uppercase tracking-widest text-[#111827]">
            Professional Experience
          </h2>
          <div className="mt-2.5 space-y-3.5">
            {experiences.map((exp, i) => (
              <div key={exp._id || i} className="text-[13px]">
                <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                  <p className="font-bold text-[#111827]">
                    {exp.company} — <span className="font-semibold">{exp.role}</span>
                  </p>
                  <p className="text-xs font-medium text-[#374151]">
                    {exp.startDate} – {exp.endDate} ({exp.duration})
                  </p>
                </div>
                <ul className="mt-1.5 list-disc space-y-1 pl-5 text-[#1f2937]">
                  {exp.highlights.map((h, idx) => (
                    <li key={idx}>{h}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-5">
          <h2 className="border-b border-[#d1d5db] pb-1 text-xs font-bold uppercase tracking-widest text-[#111827]">
            Projects
          </h2>
          <div className="mt-2.5 space-y-3.5">
            {projects.map((proj) => (
              <div key={proj._id || proj.slug} className="text-[13px]">
                <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                  <p className="font-bold text-[#111827]">
                    {proj.title} – {proj.subtitle}
                    <span className="font-normal text-[#4b5563]">
                      {" "}
                      | {proj.techStack.slice(0, 3).join(", ")} | {proj.status}
                    </span>
                  </p>
                  {proj.badge && (
                    <span className="text-xs font-semibold text-[#92400e]">{proj.badge}</span>
                  )}
                </div>
                <p className="mt-0.5 text-[#374151]">{proj.summary}</p>
                <ul className="mt-1 list-disc space-y-0.5 pl-5 text-[#1f2937]">
                  {proj.highlights.map((h, idx) => (
                    <li key={idx}>{h}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-5">
          <h2 className="border-b border-[#d1d5db] pb-1 text-xs font-bold uppercase tracking-widest text-[#111827]">
            Technical Skills
          </h2>
          <dl className="mt-2.5 space-y-1.5 text-[13px]">
            {skills.map((group) => (
              <div key={group._id || group.category} className="flex flex-wrap gap-x-2">
                <dt className="font-bold text-[#111827]">{group.category}:</dt>
                <dd className="text-[#1f2937]">{group.items.map((i) => i.name).join(", ")}</dd>
              </div>
            ))}
          </dl>
        </section>
      </article>
    </div>
  );
}
