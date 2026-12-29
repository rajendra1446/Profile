import Link from "next/link";
import { ArrowUpRight, Github, Mail, MapPin, FileText, Phone, Sparkles } from "lucide-react";
import type { Profile } from "@/lib/types";

interface HeroProps {
  profile: Profile;
}

export function Hero({ profile }: HeroProps) {
  const github = profile.socials.find((s) => s.platform.toLowerCase() === "github");

  return (
    <section
      aria-labelledby="hero-heading"
      className="bg-grid-subtle relative border-b border-[var(--border)]"
    >
      <div
        aria-hidden="true"
        className="hero-glow pointer-events-none absolute inset-x-0 top-0 h-[420px]"
      />

      <div className="relative mx-auto max-w-6xl px-4 pb-14 pt-10 sm:px-6 sm:pb-20 sm:pt-14 lg:px-8 lg:pb-24 lg:pt-16">
        <div className="grid items-center gap-10 md:grid-cols-12 md:gap-8 lg:gap-12">
          {/* Portrait first on small mobile for strong personal intro, right on tablet+ */}
          <div className="order-first md:order-last md:col-span-5">
            <figure className="relative mx-auto w-full max-w-[260px] sm:max-w-[300px] md:max-w-[320px] lg:ml-auto lg:mr-0 lg:max-w-[370px]">
              <div
                aria-hidden="true"
                className="absolute -inset-2 rounded-[1.6rem] border border-[var(--accent-border)] opacity-60 sm:-inset-2.5"
              />
              <div className="relative overflow-hidden rounded-2xl border border-[var(--border-strong)] bg-[var(--surface-elevated)] shadow-[var(--shadow-card)]">
                <div className="aspect-[4/5] w-full overflow-hidden">
                  <img
                    src={profile.photoUrl || "/images/rajendra.jpg"}
                    alt={`Portrait of ${profile.fullName}`}
                    className="h-full w-full object-cover object-top transition-transform duration-500 hover:scale-[1.02]"
                    loading="eager"
                  />
                </div>
                <figcaption className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border)] bg-[var(--surface)] px-4 py-3">
                  <div className="min-w-0">
                    <p className="truncate text-xs font-semibold text-[var(--text)]">
                      {profile.fullName}
                    </p>
                    <p className="truncate font-mono text-[10px] text-[var(--text-muted)] sm:text-[11px]">
                      B.Tech CSE (Data Science) · 3rd Yr
                    </p>
                  </div>
                  <span className="shrink-0 rounded-md border border-[var(--accent-border)] bg-[var(--accent-soft)] px-2 py-0.5 font-mono text-[10px] font-medium text-[var(--accent)]">
                    GCRG Lucknow
                  </span>
                </figcaption>
              </div>
            </figure>
          </div>

          {/* Editorial copy */}
          <div className="order-last text-center md:order-first md:col-span-7 md:text-left">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[var(--accent-border)] bg-[var(--accent-soft)] px-3.5 py-1.5 text-xs font-medium text-[var(--accent-strong)]">
              <Sparkles className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{profile.availability}</span>
            </div>

            <h1
              id="hero-heading"
              className="text-3xl font-semibold leading-[1.08] tracking-[-0.03em] text-[var(--text)] sm:text-5xl lg:text-[3.75rem]"
            >
              {profile.fullName}
              <span className="mt-2 block font-serif text-[1.95rem] font-normal italic leading-[1.12] tracking-normal text-[var(--accent)] sm:text-[2.7rem] lg:text-[3.2rem]">
                {profile.headline}
              </span>
            </h1>

            <p className="mx-auto mt-5 max-w-xl text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base md:mx-0 lg:text-lg">
              {profile.tagline}
            </p>

            <div className="mt-5 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs text-[var(--text-muted)] sm:text-sm md:justify-start">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
                {profile.location}
              </span>
              <a
                href={`tel:+91${profile.phone.replace(/\D/g, "")}`}
                className="inline-flex items-center gap-1.5 transition-colors hover:text-[var(--text)]"
              >
                <Phone className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
                {profile.phone}
              </a>
            </div>

            <div className="mt-7 flex flex-wrap items-center justify-center gap-2.5 sm:gap-3 md:justify-start">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-xl bg-[var(--btn-primary-bg)] px-4 py-2.5 text-sm font-semibold text-[var(--btn-primary-text)] transition-colors hover:bg-[var(--accent)] hover:text-[#0b0d10] sm:px-5 sm:py-3"
              >
                View Projects
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <Link
                href="/resume"
                className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-strong)] bg-[var(--surface)] px-4 py-2.5 text-sm font-medium text-[var(--text)] transition-colors hover:border-[var(--accent-border)] hover:bg-[var(--accent-soft)] sm:px-5 sm:py-3"
              >
                <FileText className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
                Resume
              </Link>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-xl border border-[var(--border)] px-4 py-2.5 text-sm font-medium text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text)] sm:py-3"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                Contact
              </a>
              {github && (
                <a
                  href={github.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border-strong)] text-[var(--text-secondary)] transition-colors hover:border-[var(--accent-border)] hover:text-[var(--text)] sm:h-11 sm:w-11"
                  aria-label="Visit Rajendra Chauhan on GitHub"
                >
                  <Github className="h-4 w-4" />
                </a>
              )}
            </div>
          </div>
        </div>

        {/* Highlights Row */}
        {profile.highlights && profile.highlights.length > 0 && (
          <dl className="mt-12 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--border)] sm:mt-14 lg:grid-cols-4">
            {profile.highlights.map((item) => (
              <div key={item.label} className="bg-[var(--surface)] px-4 py-4 sm:px-5 sm:py-5">
                <dt className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)] sm:text-[11px]">
                  {item.label}
                </dt>
                <dd className="mt-1.5 text-sm font-semibold tracking-tight text-[var(--text)] sm:text-base lg:text-lg">
                  {item.value}
                </dd>
              </div>
            ))}
          </dl>
        )}
      </div>
    </section>
  );
}
