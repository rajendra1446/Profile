import Link from "next/link";
import { Github, Mail, ShieldCheck, FileText } from "lucide-react";
import type { Profile } from "@/lib/types";

interface FooterProps {
  profile: Profile;
}

export function Footer({ profile }: FooterProps) {
  const github = profile.socials.find((s) => s.platform.toLowerCase() === "github");

  return (
    <footer className="border-t border-[var(--border)] bg-[var(--bg)] py-8 sm:py-10">
      <div className="mx-auto flex max-w-6xl flex-col gap-5 px-4 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
        <div>
          <p className="text-sm font-semibold text-[var(--text)]">{profile.fullName}</p>
          <p className="mt-1 text-xs text-[var(--text-muted)]">
            {profile.headline} · {profile.location}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-4 text-xs text-[var(--text-secondary)]">
          <Link href="/resume" className="inline-flex items-center gap-1.5 hover:text-[var(--text)]">
            <FileText className="h-3.5 w-3.5" aria-hidden="true" />
            Resume
          </Link>
          <Link href="/admin" className="inline-flex items-center gap-1.5 hover:text-[var(--text)]">
            <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
            Admin
          </Link>
          {github && (
            <a
              href={github.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-[var(--text)]"
            >
              <Github className="h-3.5 w-3.5" aria-hidden="true" />
              GitHub
            </a>
          )}
          <a
            href={`mailto:${profile.email}`}
            className="inline-flex items-center gap-1.5 hover:text-[var(--text)]"
          >
            <Mail className="h-3.5 w-3.5" aria-hidden="true" />
            Email
          </a>
        </div>
      </div>
    </footer>
  );
}
