"use client";

import { useEffect, useState } from "react";
import { Moon, Palette, Sun, X } from "lucide-react";

type ThemeMode = "dark" | "light";
type AccentKey = "amber" | "ocean" | "violet" | "rose";

const accents: Array<{ key: AccentKey; label: string; color: string }> = [
  { key: "amber", label: "Amber", color: "#d4a359" },
  { key: "ocean", label: "Ocean", color: "#38bdf8" },
  { key: "violet", label: "Violet", color: "#a78bfa" },
  { key: "rose", label: "Rose", color: "#fb7185" },
];

export function ThemeController() {
  const [theme, setTheme] = useState<ThemeMode>("dark");
  const [accent, setAccent] = useState<AccentKey>("amber");
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const savedTheme = (window.localStorage.getItem("rc_theme") as ThemeMode) || "dark";
    const savedAccent = (window.localStorage.getItem("rc_accent") as AccentKey) || "amber";
    setTheme(savedTheme);
    setAccent(savedAccent);
    document.documentElement.dataset.theme = savedTheme;
    document.documentElement.dataset.accent = savedAccent;
  }, []);

  const applyTheme = (next: ThemeMode) => {
    setTheme(next);
    document.documentElement.dataset.theme = next;
    window.localStorage.setItem("rc_theme", next);
  };

  const applyAccent = (next: AccentKey) => {
    setAccent(next);
    document.documentElement.dataset.accent = next;
    window.localStorage.setItem("rc_accent", next);
  };

  return (
    <>
      {/* Desktop / Tablet: sleek vertical theme rail on the right side */}
      <aside
        aria-label="Theme settings"
        className="no-print fixed right-3 top-1/2 z-40 hidden -translate-y-1/2 flex-col items-center gap-2.5 rounded-full border border-[var(--border-strong)] bg-[var(--surface)]/90 px-2 py-3 shadow-lg backdrop-blur-md md:flex lg:right-5"
      >
        <button
          type="button"
          onClick={() => applyTheme(theme === "dark" ? "light" : "dark")}
          className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border)] text-[var(--text-secondary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
          title={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
          aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
        >
          {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
        </button>

        <span className="h-px w-5 bg-[var(--border)]" aria-hidden="true" />

        {accents.map((item) => {
          const active = accent === item.key;
          return (
            <button
              key={item.key}
              type="button"
              onClick={() => applyAccent(item.key)}
              title={`${item.label} accent`}
              aria-label={`Select ${item.label} accent color`}
              aria-pressed={active}
              className={`h-5 w-5 rounded-full transition-transform hover:scale-110 ${
                active
                  ? "scale-110 ring-2 ring-[var(--text)] ring-offset-2 ring-offset-[var(--surface)]"
                  : "opacity-70 hover:opacity-100"
              }`}
              style={{ backgroundColor: item.color }}
            />
          );
        })}
      </aside>

      {/* Mobile: compact floating toggle at bottom-right */}
      <div className="no-print fixed bottom-4 right-4 z-40 flex flex-col items-end gap-2 md:hidden">
        {mobileOpen && (
          <div className="flex items-center gap-2.5 rounded-full border border-[var(--border-strong)] bg-[var(--surface)]/95 px-3.5 py-2.5 shadow-xl backdrop-blur-md">
            <button
              type="button"
              onClick={() => applyTheme(theme === "dark" ? "light" : "dark")}
              className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-[var(--border)] text-[var(--text)]"
              aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
            >
              {theme === "dark" ? <Sun className="h-3.5 w-3.5" /> : <Moon className="h-3.5 w-3.5" />}
            </button>
            <span className="h-4 w-px bg-[var(--border)]" aria-hidden="true" />
            {accents.map((item) => {
              const active = accent === item.key;
              return (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => applyAccent(item.key)}
                  aria-label={`Select ${item.label} accent color`}
                  aria-pressed={active}
                  className={`h-5 w-5 rounded-full ${
                    active
                      ? "ring-2 ring-[var(--text)] ring-offset-2 ring-offset-[var(--surface)]"
                      : "opacity-75"
                  }`}
                  style={{ backgroundColor: item.color }}
                />
              );
            })}
          </div>
        )}
        <button
          type="button"
          onClick={() => setMobileOpen((v) => !v)}
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[var(--border-strong)] bg-[var(--surface)]/95 text-[var(--accent)] shadow-xl backdrop-blur-md"
          aria-expanded={mobileOpen}
          aria-label="Toggle theme options"
        >
          {mobileOpen ? <X className="h-4 w-4" /> : <Palette className="h-4 w-4" />}
        </button>
      </div>
    </>
  );
}

