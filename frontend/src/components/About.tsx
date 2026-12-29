import { Database, Layers, Sparkles, Terminal } from "lucide-react";
import type { Profile } from "@/lib/types";

interface AboutProps {
  profile: Profile;
}

const pillars = [
  {
    icon: Layers,
    title: "Frontend Architecture",
    body: "Reusable React.js and Next.js component systems styled with Tailwind CSS, Shadcn UI, and MUI — focused on performance, SEO, and responsive clarity.",
  },
  {
    icon: Terminal,
    title: "Backend & REST APIs",
    body: "Structured Node.js and Express.js services with clean validation, JWT authentication, and role-based access control (RBAC).",
  },
  {
    icon: Database,
    title: "Database & Data Science",
    body: "MongoDB schema design with Mongoose ODM alongside SQL fundamentals and Python coursework from B.Tech CSE (Data Science).",
  },
  {
    icon: Sparkles,
    title: "Product Delivery",
    body: "Shipped multi-role web applications including SchoolExl (presented at an AI Summit), e-commerce systems, and property platforms.",
  },
];

export function About({ profile }: AboutProps) {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="reveal-on-scroll border-b border-[var(--border)] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--accent)]">
              01 / Summary
            </p>
            <h2
              id="about-heading"
              className="mt-3 text-2xl font-semibold tracking-tight text-[var(--text)] sm:text-3xl lg:text-4xl"
            >
              Building reliable web systems from{" "}
              <span className="font-serif font-normal italic text-[var(--accent)]">
                schema to interface.
              </span>
            </h2>
            <p className="mt-5 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-[15px]">
              {profile.summary}
            </p>

            <dl className="mt-6 grid grid-cols-2 gap-3 rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4 text-xs">
              <div>
                <dt className="text-[var(--text-muted)]">Based in</dt>
                <dd className="mt-0.5 font-medium text-[var(--text)]">{profile.location}</dd>
              </div>
              <div>
                <dt className="text-[var(--text-muted)]">Experience</dt>
                <dd className="mt-0.5 font-medium text-[var(--text)]">{profile.yearsLabel}</dd>
              </div>
              <div className="col-span-2 border-t border-[var(--border)] pt-3">
                <dt className="text-[var(--text-muted)]">Current Focus</dt>
                <dd className="mt-0.5 font-medium text-[var(--accent)]">
                  Full-Stack Web Engineering · Data Science
                </dd>
              </div>
            </dl>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
            {pillars.map(({ icon: Icon, title, body }) => (
              <article
                key={title}
                className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 transition-colors hover:border-[var(--accent-border)] sm:p-6"
              >
                <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent)]">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="text-base font-semibold text-[var(--text)]">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {body}
                </p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
