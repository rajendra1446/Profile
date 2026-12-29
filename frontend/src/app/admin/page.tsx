"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Briefcase,
  CheckCircle2,
  Eye,
  FolderGit2,
  GraduationCap,
  LogOut,
  Mail,
  Pencil,
  Plus,
  RefreshCw,
  ShieldCheck,
  Trash2,
  UserCheck,
  Wrench,
  X,
} from "lucide-react";
import {
  adminLogin,
  createAdminProject,
  deleteAdminProject,
  deleteMessageById,
  fetchAdminEducation,
  fetchAdminExperiences,
  fetchAdminMessages,
  fetchAdminProfile,
  fetchAdminProjects,
  fetchAdminSkills,
  fetchAdminStats,
  fetchAdminVisits,
  updateAdminProfile,
  updateAdminProject,
  updateMessageStatus,
} from "@/lib/api";
import {
  EducationManager,
  ExperienceManager,
  SkillsManager,
} from "@/components/AdminCmsSections";
import type {
  AdminStats,
  ContactMessage,
  Education,
  Experience,
  Profile,
  Project,
  SkillCategory,
  VisitLog,
} from "@/lib/types";

const TOKEN_STORAGE_KEY = "rajendra_portfolio_admin_jwt";

type AdminTab = "messages" | "visits" | "profile" | "experience" | "projects" | "skills" | "education";

export default function AdminPage() {
  const [token, setToken] = useState<string | null>(null);
  const [adminEmail, setAdminEmail] = useState("");
  const [password, setPassword] = useState("");
  const [authError, setAuthError] = useState("");
  const [loggingIn, setLoggingIn] = useState(false);

  const [tab, setTab] = useState<AdminTab>("messages");
  const [stats, setStats] = useState<AdminStats | null>(null);
  const [messages, setMessages] = useState<ContactMessage[]>([]);
  const [projects, setProjects] = useState<Project[]>([]);
  const [experiences, setExperiences] = useState<Experience[]>([]);
  const [educations, setEducations] = useState<Education[]>([]);
  const [skills, setSkills] = useState<SkillCategory[]>([]);
  const [visits, setVisits] = useState<VisitLog[]>([]);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [notice, setNotice] = useState("");
  const [loading, setLoading] = useState(false);

  // Project create/edit form state
  const emptyProjectForm = {
    title: "",
    subtitle: "",
    category: "Full Stack" as Project["category"],
    status: "Completed" as Project["status"],
    badge: "",
    summary: "",
    techStack: "Next.js, Node.js, MongoDB",
    highlights: "",
    architectureNotes: "",
    repoUrl: "",
    liveUrl: "",
    year: "2026",
  };
  const [editingProjectId, setEditingProjectId] = useState<string | null>(null);
  const [projForm, setProjForm] = useState(emptyProjectForm);

  useEffect(() => {
    const saved = window.localStorage.getItem(TOKEN_STORAGE_KEY);
    if (saved) setToken(saved);
  }, []);

  const loadDashboard = useCallback(async (activeToken: string, flash?: string) => {
    setLoading(true);
    if (flash !== undefined) setNotice(flash);
    try {
      const [statsRes, msgRes, projRes, expRes, eduRes, skillRes, profRes, visitRes] =
        await Promise.all([
          fetchAdminStats(activeToken),
          fetchAdminMessages(activeToken),
          fetchAdminProjects(activeToken),
          fetchAdminExperiences(activeToken),
          fetchAdminEducation(activeToken),
          fetchAdminSkills(activeToken),
          fetchAdminProfile(activeToken),
          fetchAdminVisits(activeToken),
        ]);
      setStats(statsRes.data);
      setMessages(msgRes.data);
      setProjects(projRes.data);
      setExperiences(expRes.data);
      setEducations(eduRes.data);
      setSkills(skillRes.data);
      setProfile(profRes.data);
      setVisits(visitRes.data);
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Failed to load admin data.";
      if (msg.toLowerCase().includes("token") || msg.toLowerCase().includes("authentication")) {
        window.localStorage.removeItem(TOKEN_STORAGE_KEY);
        setToken(null);
      }
      setAuthError(msg);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (token) {
      void loadDashboard(token);
    }
  }, [token, loadDashboard]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoggingIn(true);
    setAuthError("");
    try {
      const res = await adminLogin(adminEmail.trim(), password);
      window.localStorage.setItem(TOKEN_STORAGE_KEY, res.data.token);
      setToken(res.data.token);
      setPassword("");
    } catch (err) {
      setAuthError(
        err instanceof Error ? err.message : "Invalid email or password."
      );
    } finally {
      setLoggingIn(false);
    }
  };

  const handleLogout = () => {
    window.localStorage.removeItem(TOKEN_STORAGE_KEY);
    setToken(null);
    setStats(null);
    setMessages([]);
    setProjects([]);
  };

  const handleMarkStatus = async (id: string, status: ContactMessage["status"]) => {
    if (!token) return;
    await updateMessageStatus(token, id, status);
    await loadDashboard(token, `Message marked as ${status}.`);
  };

  const handleDeleteMessage = async (id: string) => {
    if (!token) return;
    await deleteMessageById(token, id);
    await loadDashboard(token, "Message deleted.");
  };

  const startEditProject = (proj: Project) => {
    setEditingProjectId(proj._id || null);
    setProjForm({
      title: proj.title,
      subtitle: proj.subtitle,
      category: proj.category,
      status: proj.status,
      badge: proj.badge || "",
      summary: proj.summary,
      techStack: proj.techStack.join(", "),
      highlights: proj.highlights.join("\n"),
      architectureNotes: (proj.architectureNotes || []).join("\n"),
      repoUrl: proj.repoUrl || "",
      liveUrl: proj.liveUrl || "",
      year: proj.year || "2026",
    });
  };

  const cancelEditProject = () => {
    setEditingProjectId(null);
    setProjForm(emptyProjectForm);
  };

  const handleSaveProject = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!token) return;
    try {
      const payload = {
        title: projForm.title.trim(),
        subtitle: projForm.subtitle.trim(),
        category: projForm.category,
        status: projForm.status,
        featured: true,
        badge: projForm.badge.trim(),
        summary: projForm.summary.trim(),
        techStack: projForm.techStack
          .split(",")
          .map((t) => t.trim())
          .filter(Boolean),
        highlights: projForm.highlights
          .split("\n")
          .map((h) => h.trim())
          .filter(Boolean),
        architectureNotes: projForm.architectureNotes
          .split("\n")
          .map((a) => a.trim())
          .filter(Boolean),
        repoUrl: projForm.repoUrl.trim(),
        liveUrl: projForm.liveUrl.trim(),
        year: projForm.year.trim() || "2026",
        order: editingProjectId ? undefined : projects.length + 1,
      };
      if (editingProjectId) {
        await updateAdminProject(token, editingProjectId, payload);
        await loadDashboard(token, "Project updated successfully.");
      } else {
        await createAdminProject(token, { ...payload, order: projects.length + 1 });
        await loadDashboard(token, "New project published.");
      }
      cancelEditProject();
    } catch (err) {
      setNotice(err instanceof Error ? err.message : "Could not save project.");
    }
  };

  const handleToggleFeatured = async (proj: Project) => {
    if (!token || !proj._id) return;
    await updateAdminProject(token, proj._id, { featured: !proj.featured });
    await loadDashboard(token, "Featured status updated.");
  };

  const handleDeleteProject = async (id?: string) => {
    if (!token || !id) return;
    await deleteAdminProject(token, id);
    if (editingProjectId === id) cancelEditProject();
    await loadDashboard(token, "Project removed.");
  };

  const handleProfileSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!token || !profile) return;
    try {
      await updateAdminProfile(token, {
        fullName: profile.fullName,
        headline: profile.headline,
        tagline: profile.tagline,
        availability: profile.availability,
        summary: profile.summary,
        location: profile.location,
        phone: profile.phone,
        email: profile.email,
        yearsLabel: profile.yearsLabel,
        photoUrl: profile.photoUrl,
        highlights: profile.highlights,
      });
      await loadDashboard(token, "Profile & About details saved.");
    } catch (err) {
      setNotice(err instanceof Error ? err.message : "Could not update profile.");
    }
  };

  if (!token) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[var(--bg)] px-4 py-12 text-[var(--text)]">
        <div className="w-full max-w-md rounded-2xl border border-[var(--border-strong)] bg-[var(--surface)] p-6 shadow-2xl sm:p-8">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs text-[var(--text-secondary)] hover:text-[var(--text)]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to Portfolio
          </Link>

          <div className="mt-6 flex items-center gap-3">
            <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent)]">
              <ShieldCheck className="h-5 w-5" />
            </div>
            <div>
              <h1 className="text-xl font-semibold">Admin Dashboard</h1>
              <p className="text-xs text-[var(--text-muted)]">
                Sign in to manage all portfolio content
              </p>
            </div>
          </div>

          <form onSubmit={handleLogin} className="mt-7 space-y-4">
            <div>
              <label htmlFor="admin-email" className="block text-sm font-medium text-[var(--text-strong)]">
                Email Address
              </label>
              <input
                id="admin-email"
                type="email"
                required
                autoComplete="email"
                placeholder="you@gmail.com"
                value={adminEmail}
                onChange={(e) => setAdminEmail(e.target.value)}
                className="field-input mt-1.5"
              />
            </div>

            <div>
              <label htmlFor="admin-password" className="block text-sm font-medium text-[var(--text-strong)]">
                Password
              </label>
              <input
                id="admin-password"
                type="password"
                required
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                className="field-input mt-1.5"
              />
            </div>

            {authError && (
              <p
                role="alert"
                className="rounded-lg border border-[var(--danger-border)] bg-[var(--danger-bg)] px-3 py-2 text-xs text-[var(--danger)]"
              >
                {authError}
              </p>
            )}

            <button
              type="submit"
              disabled={loggingIn}
              className="w-full rounded-xl bg-[var(--btn-primary-bg)] py-3 text-sm font-semibold text-[var(--btn-primary-text)] transition-colors hover:bg-[var(--accent)] hover:text-[#0b0d10] disabled:opacity-60"
            >
              {loggingIn ? "Signing in..." : "Sign In"}
            </button>
          </form>
        </div>
      </div>
    );
  }

  const tabs: Array<{ id: AdminTab; label: string; count?: number; icon: typeof Mail }> = [
    { id: "messages", label: "Messages", count: messages.length, icon: Mail },
    { id: "visits", label: "Visits", count: stats?.totalVisits ?? visits.length, icon: Eye },
    { id: "profile", label: "Profile & About", icon: UserCheck },
    { id: "experience", label: "Experience", count: experiences.length, icon: Briefcase },
    { id: "projects", label: "Projects", count: projects.length, icon: FolderGit2 },
    { id: "skills", label: "Skills", count: skills.length, icon: Wrench },
    { id: "education", label: "Education", count: educations.length, icon: GraduationCap },
  ];

  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--text)]">
      <header className="border-b border-[var(--border)] bg-[var(--surface)]">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <ShieldCheck className="h-5 w-5 text-[var(--accent)]" />
            <div>
              <h1 className="text-base font-semibold">Portfolio Admin</h1>
              <p className="text-xs text-[var(--text-muted)]">
                Manage profile, skills, experience, education &amp; projects
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => void loadDashboard(token, "")}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-strong)] px-3 py-1.5 text-xs text-[var(--text-secondary)] hover:text-[var(--text)]"
            >
              <RefreshCw className={`h-3.5 w-3.5 ${loading ? "animate-spin" : ""}`} />
              Refresh
            </button>
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-strong)] px-3 py-1.5 text-xs text-[var(--text-secondary)] hover:text-[var(--text)]"
            >
              View Site
            </Link>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--danger-border)] bg-[var(--danger-bg)] px-3 py-1.5 text-xs text-[var(--danger)]"
            >
              <LogOut className="h-3.5 w-3.5" />
              Sign Out
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
        {notice && (
          <div
            role="status"
            className="mb-6 flex items-center justify-between gap-2 rounded-xl border border-[var(--accent-border)] bg-[var(--accent-soft)] px-4 py-3 text-sm text-[var(--text)]"
          >
            <span className="inline-flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-[var(--accent)]" />
              {notice}
            </span>
            <button
              type="button"
              onClick={() => setNotice("")}
              aria-label="Dismiss message"
              className="text-[var(--text-muted)] hover:text-[var(--text)]"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        )}

        {stats && (
          <div className="mb-7 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
            <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4">
              <p className="font-mono text-[10px] uppercase text-[var(--text-muted)]">Unread</p>
              <p className="mt-1 text-2xl font-semibold text-[var(--accent)]">{stats.unreadMessages}</p>
            </div>
            <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4">
              <p className="font-mono text-[10px] uppercase text-[var(--text-muted)]">Projects</p>
              <p className="mt-1 text-2xl font-semibold">{stats.projects}</p>
            </div>
            <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4">
              <p className="font-mono text-[10px] uppercase text-[var(--text-muted)]">Experience</p>
              <p className="mt-1 text-2xl font-semibold">{stats.experiences}</p>
            </div>
            <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4">
              <p className="font-mono text-[10px] uppercase text-[var(--text-muted)]">Education</p>
              <p className="mt-1 text-2xl font-semibold">{stats.educations}</p>
            </div>
            <div className="col-span-2 rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4 sm:col-span-1">
              <p className="font-mono text-[10px] uppercase text-[var(--text-muted)]">Visits</p>
              <p className="mt-1 text-2xl font-semibold">{stats.totalVisits ?? 0}</p>
            </div>
          </div>
        )}

        {/* Scrollable tabs on mobile */}
        <div className="mb-6 flex gap-2 overflow-x-auto border-b border-[var(--border)] pb-4">
          {tabs.map(({ id, label, count, icon: Icon }) => {
            const active = tab === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => setTab(id)}
                className={`inline-flex shrink-0 items-center gap-2 rounded-lg px-3.5 py-2 text-xs font-medium transition-colors ${
                  active
                    ? "bg-[var(--accent)] text-[#0b0d10]"
                    : "border border-[var(--border-strong)] text-[var(--text-secondary)] hover:text-[var(--text)]"
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                {label}
                {typeof count === "number" ? ` (${count})` : ""}
              </button>
            );
          })}
        </div>

        {/* Messages */}
        {tab === "messages" && (
          <div className="space-y-4">
            {messages.length === 0 ? (
              <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-10 text-center text-sm text-[var(--text-muted)]">
                No inquiries yet. Messages submitted from your contact form will appear here.
              </div>
            ) : (
              messages.map((msg) => (
                <article
                  key={msg._id}
                  className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5"
                >
                  <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="text-base font-semibold">{msg.subject}</h3>
                        <span className="rounded-full border border-[var(--accent-border)] bg-[var(--accent-soft)] px-2 py-0.5 font-mono text-[10px] uppercase text-[var(--accent)]">
                          {msg.status}
                        </span>
                      </div>
                      <p className="mt-1 text-xs text-[var(--text-secondary)]">
                        From <strong className="text-[var(--text)]">{msg.name}</strong> ({msg.email}) ·{" "}
                        {new Date(msg.createdAt).toLocaleString()}
                      </p>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      <button
                        type="button"
                        onClick={() => void handleMarkStatus(msg._id, "read")}
                        className="rounded-lg border border-[var(--border-strong)] px-2.5 py-1 text-xs hover:text-[var(--text)]"
                      >
                        Mark Read
                      </button>
                      <button
                        type="button"
                        onClick={() => void handleMarkStatus(msg._id, "replied")}
                        className="rounded-lg border border-[var(--accent-border)] px-2.5 py-1 text-xs text-[var(--accent)]"
                      >
                        Replied
                      </button>
                      <button
                        type="button"
                        onClick={() => void handleDeleteMessage(msg._id)}
                        className="inline-flex items-center gap-1 rounded-lg border border-[var(--danger-border)] px-2.5 py-1 text-xs text-[var(--danger)] hover:bg-[var(--danger-bg)]"
                      >
                        <Trash2 className="h-3 w-3" /> Delete
                      </button>
                    </div>
                  </div>
                  <p className="mt-4 whitespace-pre-wrap rounded-xl bg-[var(--bg)] p-4 text-sm text-[var(--text-strong)]">
                    {msg.message}
                  </p>
                </article>
              ))
            )}
          </div>
        )}

        {/* Visits */}
        {tab === "visits" && (
          <div className="overflow-x-auto rounded-2xl border border-[var(--border)] bg-[var(--surface)]">
            {visits.length === 0 ? (
              <p className="p-10 text-center text-sm text-[var(--text-muted)]">
                No visits recorded yet. When someone opens your portfolio, their visit is logged
                here and an email alert is sent once SMTP is configured in Backend/.env.
              </p>
            ) : (
              <table className="w-full min-w-[600px] text-left text-xs">
                <thead className="border-b border-[var(--border)] bg-[var(--surface-elevated)] font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                  <tr>
                    <th className="px-4 py-3">Time</th>
                    <th className="px-4 py-3">Page</th>
                    <th className="px-4 py-3">Referrer</th>
                    <th className="px-4 py-3">Device</th>
                    <th className="px-4 py-3">Email Alert</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--border)]">
                  {visits.map((v) => (
                    <tr key={v._id}>
                      <td className="px-4 py-3 text-[var(--text-secondary)]">
                        {new Date(v.createdAt).toLocaleString()}
                      </td>
                      <td className="px-4 py-3 font-mono text-[var(--text)]">{v.path}</td>
                      <td className="max-w-[200px] truncate px-4 py-3 text-[var(--text-secondary)]">
                        {v.referrer}
                      </td>
                      <td className="px-4 py-3 text-[var(--text)]">
                        {v.device} · {v.browser}
                      </td>
                      <td className="px-4 py-3">
                        <span className="rounded-full border border-[var(--border-strong)] px-2 py-0.5 font-mono text-[10px]">
                          {v.emailSent ? "Sent" : "Logged"}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        )}

        {/* Projects */}
        {tab === "projects" && (
          <div className="grid gap-6 lg:grid-cols-12">
            <form
              onSubmit={handleSaveProject}
              className="space-y-3.5 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 sm:p-6 lg:col-span-5"
            >
              <div className="flex items-center justify-between">
                <h2 className="inline-flex items-center gap-2 text-base font-semibold">
                  {editingProjectId ? (
                    <Pencil className="h-4 w-4 text-[var(--accent)]" />
                  ) : (
                    <Plus className="h-4 w-4 text-[var(--accent)]" />
                  )}
                  {editingProjectId ? "Edit Project" : "Add Project"}
                </h2>
                {editingProjectId && (
                  <button
                    type="button"
                    onClick={cancelEditProject}
                    className="inline-flex items-center gap-1 text-xs text-[var(--text-secondary)] hover:text-[var(--text)]"
                  >
                    <X className="h-3.5 w-3.5" /> Cancel
                  </button>
                )}
              </div>

              <input
                required
                placeholder="Project Title"
                value={projForm.title}
                onChange={(e) => setProjForm({ ...projForm, title: e.target.value })}
                className="field-input"
              />
              <input
                required
                placeholder="Subtitle"
                value={projForm.subtitle}
                onChange={(e) => setProjForm({ ...projForm, subtitle: e.target.value })}
                className="field-input"
              />
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                <select
                  value={projForm.category}
                  onChange={(e) =>
                    setProjForm({ ...projForm, category: e.target.value as Project["category"] })
                  }
                  className="field-input"
                >
                  <option value="Full Stack">Full Stack</option>
                  <option value="Frontend">Frontend</option>
                  <option value="Backend">Backend</option>
                  <option value="Data Science">Data Science</option>
                </select>
                <select
                  value={projForm.status}
                  onChange={(e) =>
                    setProjForm({ ...projForm, status: e.target.value as Project["status"] })
                  }
                  className="field-input"
                >
                  <option value="Completed">Completed</option>
                  <option value="Live">Live</option>
                  <option value="In Progress">In Progress</option>
                </select>
                <input
                  placeholder="Year"
                  value={projForm.year}
                  onChange={(e) => setProjForm({ ...projForm, year: e.target.value })}
                  className="field-input"
                />
              </div>
              <input
                placeholder="Highlight badge (optional)"
                value={projForm.badge}
                onChange={(e) => setProjForm({ ...projForm, badge: e.target.value })}
                className="field-input"
              />
              <textarea
                required
                minLength={10}
                rows={3}
                placeholder="Project overview..."
                value={projForm.summary}
                onChange={(e) => setProjForm({ ...projForm, summary: e.target.value })}
                className="field-input"
              />
              <input
                required
                placeholder="Tech stack (comma-separated)"
                value={projForm.techStack}
                onChange={(e) => setProjForm({ ...projForm, techStack: e.target.value })}
                className="field-input"
              />
              <textarea
                rows={3}
                placeholder="Key contributions (one per line)"
                value={projForm.highlights}
                onChange={(e) => setProjForm({ ...projForm, highlights: e.target.value })}
                className="field-input"
              />
              <textarea
                rows={2}
                placeholder="Architecture notes (one per line, optional)"
                value={projForm.architectureNotes}
                onChange={(e) => setProjForm({ ...projForm, architectureNotes: e.target.value })}
                className="field-input"
              />
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <input
                  placeholder="GitHub URL"
                  value={projForm.repoUrl}
                  onChange={(e) => setProjForm({ ...projForm, repoUrl: e.target.value })}
                  className="field-input"
                />
                <input
                  placeholder="Live URL (optional)"
                  value={projForm.liveUrl}
                  onChange={(e) => setProjForm({ ...projForm, liveUrl: e.target.value })}
                  className="field-input"
                />
              </div>
              <button
                type="submit"
                className="w-full rounded-xl bg-[var(--btn-primary-bg)] py-2.5 text-sm font-semibold text-[var(--btn-primary-text)] hover:bg-[var(--accent)] hover:text-[#0b0d10]"
              >
                {editingProjectId ? "Update Project" : "Publish Project"}
              </button>
            </form>

            <div className="space-y-4 lg:col-span-7">
              {projects.map((proj) => (
                <article
                  key={proj._id || proj.slug}
                  className="flex flex-col justify-between gap-4 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 sm:flex-row sm:items-start"
                >
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="text-base font-semibold">{proj.title}</h3>
                      <span className="rounded-md border border-[var(--border-strong)] px-2 py-0.5 font-mono text-[10px] text-[var(--text-secondary)]">
                        {proj.category} · {proj.status}
                      </span>
                      {proj.featured && (
                        <span className="rounded-md border border-[var(--accent-border)] bg-[var(--accent-soft)] px-2 py-0.5 font-mono text-[10px] text-[var(--accent)]">
                          Featured
                        </span>
                      )}
                    </div>
                    <p className="mt-1 text-xs text-[var(--text-secondary)]">{proj.subtitle}</p>
                    <p className="mt-2 text-xs text-[var(--text-muted)]">
                      {proj.techStack.join(", ")}
                    </p>
                  </div>
                  <div className="flex shrink-0 flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={() => startEditProject(proj)}
                      className="inline-flex items-center gap-1 rounded-lg border border-[var(--border-strong)] px-3 py-1.5 text-xs hover:border-[var(--accent)]"
                    >
                      <Pencil className="h-3.5 w-3.5" /> Edit
                    </button>
                    <button
                      type="button"
                      onClick={() => void handleToggleFeatured(proj)}
                      className="rounded-lg border border-[var(--border-strong)] px-3 py-1.5 text-xs hover:border-[var(--accent)]"
                    >
                      {proj.featured ? "Unfeature" : "Feature"}
                    </button>
                    <button
                      type="button"
                      onClick={() => void handleDeleteProject(proj._id)}
                      className="inline-flex items-center gap-1 rounded-lg border border-[var(--danger-border)] px-3 py-1.5 text-xs text-[var(--danger)] hover:bg-[var(--danger-bg)]"
                    >
                      <Trash2 className="h-3.5 w-3.5" /> Delete
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        )}

        {/* Experience */}
        {tab === "experience" && (
          <ExperienceManager
            token={token}
            items={experiences}
            onRefresh={(msg) => loadDashboard(token, msg)}
          />
        )}

        {/* Education */}
        {tab === "education" && (
          <EducationManager
            token={token}
            items={educations}
            onRefresh={(msg) => loadDashboard(token, msg)}
          />
        )}

        {/* Skills */}
        {tab === "skills" && (
          <SkillsManager
            token={token}
            items={skills}
            onRefresh={(msg) => loadDashboard(token, msg)}
          />
        )}

        {/* Profile & About */}
        {tab === "profile" && profile && (
          <form
            onSubmit={handleProfileSave}
            className="max-w-3xl space-y-4 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 sm:p-6"
          >
            <h2 className="text-base font-semibold">Edit Profile &amp; About Details</h2>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-xs text-[var(--text-muted)]">Full Name</label>
                <input
                  required
                  value={profile.fullName}
                  onChange={(e) => setProfile({ ...profile, fullName: e.target.value })}
                  className="field-input"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs text-[var(--text-muted)]">Headline</label>
                <input
                  required
                  value={profile.headline}
                  onChange={(e) => setProfile({ ...profile, headline: e.target.value })}
                  className="field-input"
                />
              </div>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-xs text-[var(--text-muted)]">Availability Text</label>
                <input
                  value={profile.availability}
                  onChange={(e) => setProfile({ ...profile, availability: e.target.value })}
                  className="field-input"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs text-[var(--text-muted)]">Experience Summary</label>
                <input
                  value={profile.yearsLabel}
                  onChange={(e) => setProfile({ ...profile, yearsLabel: e.target.value })}
                  className="field-input"
                />
              </div>
            </div>
            <div>
              <label className="mb-1 block text-xs text-[var(--text-muted)]">Hero Tagline</label>
              <textarea
                rows={2}
                value={profile.tagline}
                onChange={(e) => setProfile({ ...profile, tagline: e.target.value })}
                className="field-input"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs text-[var(--text-muted)]">About Summary</label>
              <textarea
                rows={5}
                value={profile.summary}
                onChange={(e) => setProfile({ ...profile, summary: e.target.value })}
                className="field-input"
              />
            </div>
            <div className="grid gap-4 sm:grid-cols-3">
              <div>
                <label className="mb-1 block text-xs text-[var(--text-muted)]">Email</label>
                <input
                  type="email"
                  value={profile.email}
                  onChange={(e) => setProfile({ ...profile, email: e.target.value })}
                  className="field-input"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs text-[var(--text-muted)]">Phone</label>
                <input
                  value={profile.phone}
                  onChange={(e) => setProfile({ ...profile, phone: e.target.value })}
                  className="field-input"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs text-[var(--text-muted)]">Location</label>
                <input
                  value={profile.location}
                  onChange={(e) => setProfile({ ...profile, location: e.target.value })}
                  className="field-input"
                />
              </div>
            </div>
            <div>
              <label className="mb-1 block text-xs text-[var(--text-muted)]">Portrait Image URL</label>
              <input
                value={profile.photoUrl}
                onChange={(e) => setProfile({ ...profile, photoUrl: e.target.value })}
                className="field-input"
              />
            </div>

            {/* Editable Highlights */}
            <div className="border-t border-[var(--border)] pt-4">
              <div className="mb-3 flex items-center justify-between">
                <h3 className="text-sm font-semibold">Hero Highlight Stats</h3>
                <button
                  type="button"
                  onClick={() =>
                    setProfile({
                      ...profile,
                      highlights: [...(profile.highlights || []), { label: "", value: "" }],
                    })
                  }
                  className="inline-flex items-center gap-1 rounded-lg border border-[var(--border-strong)] px-2.5 py-1 text-xs hover:border-[var(--accent)]"
                >
                  <Plus className="h-3 w-3" /> Add Stat
                </button>
              </div>
              <div className="space-y-2.5">
                {(profile.highlights || []).map((item, idx) => (
                  <div key={idx} className="flex flex-col gap-2 sm:flex-row">
                    <input
                      placeholder="Label (e.g. Core Stack)"
                      value={item.label}
                      onChange={(e) => {
                        const next = [...profile.highlights];
                        next[idx] = { ...next[idx], label: e.target.value };
                        setProfile({ ...profile, highlights: next });
                      }}
                      className="field-input"
                    />
                    <input
                      placeholder="Value (e.g. MERN + Next.js)"
                      value={item.value}
                      onChange={(e) => {
                        const next = [...profile.highlights];
                        next[idx] = { ...next[idx], value: e.target.value };
                        setProfile({ ...profile, highlights: next });
                      }}
                      className="field-input"
                    />
                    <button
                      type="button"
                      onClick={() =>
                        setProfile({
                          ...profile,
                          highlights: profile.highlights.filter((_, i) => i !== idx),
                        })
                      }
                      className="inline-flex shrink-0 items-center justify-center rounded-xl border border-[var(--danger-border)] px-3 py-2 text-[var(--danger)]"
                      aria-label="Remove highlight"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>

            <button
              type="submit"
              className="rounded-xl bg-[var(--btn-primary-bg)] px-6 py-2.5 text-sm font-semibold text-[var(--btn-primary-text)] hover:bg-[var(--accent)] hover:text-[#0b0d10]"
            >
              Save Profile Changes
            </button>
          </form>
        )}
      </main>
    </div>
  );
}
