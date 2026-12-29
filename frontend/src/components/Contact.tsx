"use client";

import { useEffect, useRef, useState } from "react";
import {
  Check,
  CheckCircle2,
  Copy,
  Github,
  Mail,
  MapPin,
  Phone,
  Send,
} from "lucide-react";
import { submitContactMessage } from "@/lib/api";
import type { Profile } from "@/lib/types";

interface ContactProps {
  profile: Profile;
}

export function Contact({ profile }: ContactProps) {
  const formRef = useRef<HTMLFormElement>(null);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [statusMsg, setStatusMsg] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);
  const [copied, setCopied] = useState(false);

  // Sync aria-invalid and error aria-describedby with :user-invalid
  useEffect(() => {
    const form = formRef.current;
    if (!form) return;

    const linkError = (el: HTMLElement, shown: boolean) => {
      const errorId = el.dataset.error;
      if (!errorId) return;
      const ids = (el.getAttribute("aria-describedby") || "")
        .split(/\s+/)
        .filter((id) => id && id !== errorId);
      if (shown) ids.push(errorId);
      if (ids.length) el.setAttribute("aria-describedby", ids.join(" "));
      else el.removeAttribute("aria-describedby");
    };

    const syncAria = (target: EventTarget | null) => {
      if (!(target instanceof HTMLInputElement || target instanceof HTMLTextAreaElement)) {
        return;
      }
      const supportsUserInvalid = CSS.supports("selector(:user-invalid)");
      const invalid = supportsUserInvalid
        ? target.matches(":user-invalid")
        : target.classList.contains("user-invalid-fallback");
      target.setAttribute("aria-invalid", invalid ? "true" : "false");
      linkError(target, invalid);
    };

    form.querySelectorAll("input, textarea").forEach((el) => {
      el.setAttribute("aria-invalid", "false");
    });

    const onBlur = (e: FocusEvent) => {
      if (
        !CSS.supports("selector(:user-invalid)") &&
        (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement)
      ) {
        const valid = e.target.validity.valid;
        e.target.classList.toggle("user-invalid-fallback", !valid);
        e.target.classList.toggle("user-valid-fallback", valid);
      }
      syncAria(e.target);
    };

    const onInput = (e: Event) => {
      if (
        e.target instanceof HTMLInputElement ||
        e.target instanceof HTMLTextAreaElement
      ) {
        if (e.target.hasAttribute("aria-invalid")) {
          if (!CSS.supports("selector(:user-invalid)")) {
            const valid = e.target.validity.valid;
            e.target.classList.toggle("user-invalid-fallback", !valid);
            e.target.classList.toggle("user-valid-fallback", valid);
          }
          syncAria(e.target);
        }
      }
    };

    form.addEventListener("blur", onBlur, true);
    form.addEventListener("input", onInput);
    return () => {
      form.removeEventListener("blur", onBlur, true);
      form.removeEventListener("input", onInput);
    };
  }, []);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    setSubmitting(true);
    setStatusMsg(null);
    try {
      await submitContactMessage({
        name: name.trim(),
        email: email.trim(),
        subject: subject.trim() || "Portfolio Inquiry",
        message: message.trim(),
      });
      setStatusMsg({
        type: "success",
        text: "Thank you for reaching out! Your message has been received and I will get back to you soon.",
      });
      setName("");
      setEmail("");
      setSubject("");
      setMessage("");
      form.reset();
    } catch {
      setStatusMsg({
        type: "error",
        text: "Unable to send your message right now. Please reach out directly by email or phone.",
      });
    } finally {
      setSubmitting(false);
    }
  };

  const github = profile.socials.find((s) => s.platform.toLowerCase() === "github");

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="reveal-on-scroll py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--accent)]">
              06 / Contact
            </p>
            <h2
              id="contact-heading"
              className="mt-3 text-2xl font-semibold tracking-tight text-[var(--text)] sm:text-3xl lg:text-4xl"
            >
              Let&apos;s build something{" "}
              <span className="font-serif font-normal italic text-[var(--accent)]">
                meaningful together.
              </span>
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-[15px]">
              Open to Full-Stack Developer, React / Next.js Engineer, and Software
              Engineering internship opportunities. Feel free to send a message or reach
              out directly.
            </p>

            <div className="mt-7 space-y-3">
              <div className="flex items-center justify-between gap-3 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-4 py-3.5">
                <a
                  href={`mailto:${profile.email}`}
                  className="inline-flex min-w-0 items-center gap-3 text-sm text-[var(--text)] hover:text-[var(--accent)]"
                >
                  <Mail className="h-4 w-4 shrink-0 text-[var(--accent)]" aria-hidden="true" />
                  <span className="truncate">{profile.email}</span>
                </a>
                <button
                  type="button"
                  onClick={copyEmail}
                  className="inline-flex shrink-0 items-center gap-1 rounded-md border border-[var(--border-strong)] px-2.5 py-1 font-mono text-[11px] text-[var(--text-secondary)] transition-colors hover:border-[var(--accent-border)] hover:text-[var(--text)]"
                  aria-label="Copy email address"
                >
                  {copied ? (
                    <>
                      <Check className="h-3 w-3 text-[var(--accent)]" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3 w-3" />
                      Copy
                    </>
                  )}
                </button>
              </div>

              <a
                href={`tel:+91${profile.phone.replace(/\D/g, "")}`}
                className="flex items-center gap-3 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-4 py-3.5 text-sm text-[var(--text)] transition-colors hover:border-[var(--border-strong)]"
              >
                <Phone className="h-4 w-4 shrink-0 text-[var(--accent)]" aria-hidden="true" />
                +91 {profile.phone}
              </a>

              {github && (
                <a
                  href={github.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-4 py-3.5 text-sm text-[var(--text)] transition-colors hover:border-[var(--border-strong)]"
                >
                  <Github className="h-4 w-4 shrink-0 text-[var(--accent)]" aria-hidden="true" />
                  <span className="truncate">{github.label || github.url}</span>
                </a>
              )}

              <div className="flex items-center gap-3 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-4 py-3.5 text-sm text-[var(--text-secondary)]">
                <MapPin className="h-4 w-4 shrink-0 text-[var(--accent)]" aria-hidden="true" />
                {profile.location}
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <form
              ref={formRef}
              onSubmit={handleSubmit}
              className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 sm:p-8"
            >
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-name" className="block text-sm font-medium text-[var(--text)]">
                    Your Name
                  </label>
                  <span id="contact-name-hint" className="mt-0.5 block text-xs text-[var(--text-muted)]">
                    Enter your full name
                  </span>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    minLength={2}
                    maxLength={100}
                    autoComplete="name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Rahul Verma"
                    aria-describedby="contact-name-hint"
                    data-error="contact-name-error"
                    className="field-input mt-2"
                  />
                  <p id="contact-name-error" className="field-error">
                    Please enter your name (at least 2 characters).
                  </p>
                </div>

                <div>
                  <label htmlFor="contact-email" className="block text-sm font-medium text-[var(--text)]">
                    Email Address
                  </label>
                  <span id="contact-email-hint" className="mt-0.5 block text-xs text-[var(--text-muted)]">
                    Format: rahul@gmail.com
                  </span>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    maxLength={150}
                    autoComplete="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="rahul.verma@gmail.com"
                    aria-describedby="contact-email-hint"
                    data-error="contact-email-error"
                    className="field-input mt-2"
                  />
                  <p id="contact-email-error" className="field-error">
                    Please enter a valid email address.
                  </p>
                </div>
              </div>

              <div className="mt-5">
                <label htmlFor="contact-subject" className="block text-sm font-medium text-[var(--text)]">
                  Subject <span className="font-normal text-[var(--text-muted)]">(optional)</span>
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  maxLength={160}
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="Interview discussion / Project inquiry"
                  className="field-input mt-2"
                />
              </div>

              <div className="mt-5">
                <label htmlFor="contact-message" className="block text-sm font-medium text-[var(--text)]">
                  Message
                </label>
                <span id="contact-message-hint" className="mt-0.5 block text-xs text-[var(--text-muted)]">
                  At least 10 characters
                </span>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  required
                  minLength={10}
                  maxLength={3000}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Hi Rajendra, I saw your portfolio and would love to talk about an opportunity."
                  aria-describedby="contact-message-hint"
                  data-error="contact-message-error"
                  className="field-input mt-2 resize-y"
                />
                <p id="contact-message-error" className="field-error">
                  Please write a short message (at least 10 characters).
                </p>
              </div>

              {statusMsg && (
                <div
                  role="status"
                  aria-live="polite"
                  className={`mt-5 flex items-start gap-2.5 rounded-xl border px-4 py-3 text-sm ${
                    statusMsg.type === "success"
                      ? "border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--text)]"
                      : "border-[var(--danger-border)] bg-[var(--danger-bg)] text-[var(--danger)]"
                  }`}
                >
                  {statusMsg.type === "success" && (
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]" />
                  )}
                  <span>{statusMsg.text}</span>
                </div>
              )}

              <div className="mt-6 flex justify-end">
                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[var(--btn-primary-bg)] px-6 py-3 text-sm font-semibold text-[var(--btn-primary-text)] transition-colors hover:bg-[var(--accent)] hover:text-[#0b0d10] disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  {submitting ? "Sending..." : "Send Message"}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
