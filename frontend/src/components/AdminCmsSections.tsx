"use client";

import { useState } from "react";
import { Pencil, Plus, Trash2, X } from "lucide-react";
import {
  createAdminEducation,
  createAdminExperience,
  deleteAdminEducation,
  deleteAdminExperience,
  deleteAdminSkill,
  updateAdminEducation,
  updateAdminExperience,
  updateAdminSkill,
  upsertAdminSkill,
} from "@/lib/api";
import type { Education, Experience, SkillCategory, SkillItem } from "@/lib/types";

interface CommonProps {
  token: string;
  onRefresh: (message: string) => Promise<void>;
}

/* ==================== EXPERIENCE MANAGER ==================== */
export function ExperienceManager({
  token,
  items,
  onRefresh,
}: CommonProps & { items: Experience[] }) {
  const emptyForm = {
    company: "",
    role: "",
    employmentType: "Full-time",
    location: "Lucknow, Uttar Pradesh",
    startDate: "",
    endDate: "",
    duration: "",
    highlights: "",
    techStack: "",
    order: items.length + 1,
  };

  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState(emptyForm);
  const [busy, setBusy] = useState(false);

  const startEdit = (item: Experience) => {
    setEditingId(item._id || null);
    setForm({
      company: item.company,
      role: item.role,
      employmentType: item.employmentType || "Full-time",
      location: item.location || "",
      startDate: item.startDate,
      endDate: item.endDate,
      duration: item.duration,
      highlights: item.highlights.join("\n"),
      techStack: item.techStack.join(", "),
      order: item.order ?? 1,
    });
  };

  const cancelEdit = () => {
    setEditingId(null);
    setForm(emptyForm);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    try {
      const payload = {
        company: form.company.trim(),
        role: form.role.trim(),
        employmentType: form.employmentType.trim() || "Full-time",
        location: form.location.trim() || "India",
        startDate: form.startDate.trim(),
        endDate: form.endDate.trim(),
        duration: form.duration.trim(),
        highlights: form.highlights
          .split("\n")
          .map((l) => l.trim())
          .filter(Boolean),
        techStack: form.techStack
          .split(",")
          .map((t) => t.trim())
          .filter(Boolean),
        order: Number(form.order) || 1,
      };
      if (editingId) {
        await updateAdminExperience(token, editingId, payload);
        await onRefresh("Experience updated successfully.");
      } else {
        await createAdminExperience(token, payload);
        await onRefresh("Experience added successfully.");
      }
      cancelEdit();
    } finally {
      setBusy(false);
    }
  };

  const handleDelete = async (id?: string) => {
    if (!id) return;
    await deleteAdminExperience(token, id);
    if (editingId === id) cancelEdit();
    await onRefresh("Experience deleted.");
  };

  return (
    <div className="grid gap-6 lg:grid-cols-12">
      <form
        onSubmit={handleSubmit}
        className="space-y-3.5 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 sm:p-6 lg:col-span-5"
      >
        <div className="flex items-center justify-between">
          <h2 className="inline-flex items-center gap-2 text-base font-semibold">
            {editingId ? (
              <Pencil className="h-4 w-4 text-[var(--accent)]" />
            ) : (
              <Plus className="h-4 w-4 text-[var(--accent)]" />
            )}
            {editingId ? "Edit Experience" : "Add Experience"}
          </h2>
          {editingId && (
            <button
              type="button"
              onClick={cancelEdit}
              className="inline-flex items-center gap-1 text-xs text-[var(--text-secondary)] hover:text-[var(--text)]"
            >
              <X className="h-3.5 w-3.5" /> Cancel
            </button>
          )}
        </div>

        <input
          required
          placeholder="Company name"
          value={form.company}
          onChange={(e) => setForm({ ...form, company: e.target.value })}
          className="field-input"
        />
        <input
          required
          placeholder="Job title (e.g. React Developer)"
          value={form.role}
          onChange={(e) => setForm({ ...form, role: e.target.value })}
          className="field-input"
        />
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <input
            placeholder="Type (Full-time / Internship)"
            value={form.employmentType}
            onChange={(e) => setForm({ ...form, employmentType: e.target.value })}
            className="field-input"
          />
          <input
            placeholder="City, State"
            value={form.location}
            onChange={(e) => setForm({ ...form, location: e.target.value })}
            className="field-input"
          />
        </div>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          <input
            required
            placeholder="Start (e.g. Jan 2025)"
            value={form.startDate}
            onChange={(e) => setForm({ ...form, startDate: e.target.value })}
            className="field-input"
          />
          <input
            required
            placeholder="End (e.g. Present)"
            value={form.endDate}
            onChange={(e) => setForm({ ...form, endDate: e.target.value })}
            className="field-input"
          />
          <input
            required
            placeholder="Duration (6 months)"
            value={form.duration}
            onChange={(e) => setForm({ ...form, duration: e.target.value })}
            className="field-input"
          />
        </div>
        <textarea
          required
          rows={4}
          placeholder="Key responsibilities (one bullet per line)"
          value={form.highlights}
          onChange={(e) => setForm({ ...form, highlights: e.target.value })}
          className="field-input"
        />
        <input
          placeholder="Skills used (comma-separated)"
          value={form.techStack}
          onChange={(e) => setForm({ ...form, techStack: e.target.value })}
          className="field-input"
        />
        <button
          type="submit"
          disabled={busy}
          className="w-full rounded-xl bg-[var(--btn-primary-bg)] py-2.5 text-sm font-semibold text-[var(--btn-primary-text)] hover:bg-[var(--accent)] hover:text-[#0b0d10] disabled:opacity-60"
        >
          {busy ? "Saving..." : editingId ? "Update Experience" : "Save Experience"}
        </button>
      </form>

      <div className="space-y-4 lg:col-span-7">
        {items.map((item) => (
          <article
            key={item._id}
            className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5"
          >
            <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
              <div>
                <h3 className="text-base font-semibold">{item.role}</h3>
                <p className="text-sm text-[var(--text-secondary)]">{item.company}</p>
                <p className="mt-1 font-mono text-xs text-[var(--text-muted)]">
                  {item.startDate} – {item.endDate} ({item.duration}) · {item.location}
                </p>
              </div>
              <div className="flex shrink-0 gap-2">
                <button
                  type="button"
                  onClick={() => startEdit(item)}
                  className="inline-flex items-center gap-1 rounded-lg border border-[var(--border-strong)] px-3 py-1.5 text-xs hover:border-[var(--accent)]"
                >
                  <Pencil className="h-3.5 w-3.5" /> Edit
                </button>
                <button
                  type="button"
                  onClick={() => void handleDelete(item._id)}
                  className="inline-flex items-center gap-1 rounded-lg border border-[var(--danger-border)] px-3 py-1.5 text-xs text-[var(--danger)] hover:bg-[var(--danger-bg)]"
                >
                  <Trash2 className="h-3.5 w-3.5" /> Delete
                </button>
              </div>
            </div>
            <ul className="mt-3 list-disc space-y-1 pl-5 text-xs text-[var(--text-secondary)]">
              {item.highlights.map((h, i) => (
                <li key={i}>{h}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </div>
  );
}

/* ==================== EDUCATION MANAGER ==================== */
export function EducationManager({
  token,
  items,
  onRefresh,
}: CommonProps & { items: Education[] }) {
  const emptyForm = {
    degree: "",
    field: "",
    institution: "",
    boardOrUniversity: "",
    location: "",
    startYear: "",
    endYear: "",
    scoreLabel: "",
    status: "Pursuing" as Education["status"],
    details: "",
    order: items.length + 1,
  };

  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState(emptyForm);
  const [busy, setBusy] = useState(false);

  const startEdit = (item: Education) => {
    setEditingId(item._id || null);
    setForm({
      degree: item.degree,
      field: item.field || "",
      institution: item.institution,
      boardOrUniversity: item.boardOrUniversity || "",
      location: item.location || "",
      startYear: item.startYear,
      endYear: item.endYear,
      scoreLabel: item.scoreLabel || "",
      status: item.status,
      details: item.details.join("\n"),
      order: item.order ?? 1,
    });
  };

  const cancelEdit = () => {
    setEditingId(null);
    setForm(emptyForm);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    try {
      const payload = {
        degree: form.degree.trim(),
        field: form.field.trim(),
        institution: form.institution.trim(),
        boardOrUniversity: form.boardOrUniversity.trim(),
        location: form.location.trim(),
        startYear: form.startYear.trim(),
        endYear: form.endYear.trim(),
        scoreLabel: form.scoreLabel.trim(),
        status: form.status,
        details: form.details
          .split("\n")
          .map((d) => d.trim())
          .filter(Boolean),
        order: Number(form.order) || 1,
      };
      if (editingId) {
        await updateAdminEducation(token, editingId, payload);
        await onRefresh("Education updated successfully.");
      } else {
        await createAdminEducation(token, payload);
        await onRefresh("Education added successfully.");
      }
      cancelEdit();
    } finally {
      setBusy(false);
    }
  };

  const handleDelete = async (id?: string) => {
    if (!id) return;
    await deleteAdminEducation(token, id);
    if (editingId === id) cancelEdit();
    await onRefresh("Education record deleted.");
  };

  return (
    <div className="grid gap-6 lg:grid-cols-12">
      <form
        onSubmit={handleSubmit}
        className="space-y-3.5 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 sm:p-6 lg:col-span-5"
      >
        <div className="flex items-center justify-between">
          <h2 className="inline-flex items-center gap-2 text-base font-semibold">
            {editingId ? (
              <Pencil className="h-4 w-4 text-[var(--accent)]" />
            ) : (
              <Plus className="h-4 w-4 text-[var(--accent)]" />
            )}
            {editingId ? "Edit Education" : "Add Education"}
          </h2>
          {editingId && (
            <button
              type="button"
              onClick={cancelEdit}
              className="inline-flex items-center gap-1 text-xs text-[var(--text-secondary)] hover:text-[var(--text)]"
            >
              <X className="h-3.5 w-3.5" /> Cancel
            </button>
          )}
        </div>

        <input
          required
          placeholder="Degree (e.g. B.Tech in CSE)"
          value={form.degree}
          onChange={(e) => setForm({ ...form, degree: e.target.value })}
          className="field-input"
        />
        <input
          placeholder="Specialization / Stream (e.g. Data Science)"
          value={form.field}
          onChange={(e) => setForm({ ...form, field: e.target.value })}
          className="field-input"
        />
        <input
          required
          placeholder="College / School name"
          value={form.institution}
          onChange={(e) => setForm({ ...form, institution: e.target.value })}
          className="field-input"
        />
        <input
          placeholder="Location (e.g. Lucknow, Uttar Pradesh)"
          value={form.location}
          onChange={(e) => setForm({ ...form, location: e.target.value })}
          className="field-input"
        />
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          <input
            required
            placeholder="Start year / Yr"
            value={form.startYear}
            onChange={(e) => setForm({ ...form, startYear: e.target.value })}
            className="field-input"
          />
          <input
            required
            placeholder="End year / Present"
            value={form.endYear}
            onChange={(e) => setForm({ ...form, endYear: e.target.value })}
            className="field-input"
          />
          <select
            value={form.status}
            onChange={(e) =>
              setForm({ ...form, status: e.target.value as Education["status"] })
            }
            className="field-input"
          >
            <option value="Pursuing">Pursuing</option>
            <option value="Completed">Completed</option>
          </select>
        </div>
        <input
          placeholder="Score / Status label (e.g. 77% or 3rd Year)"
          value={form.scoreLabel}
          onChange={(e) => setForm({ ...form, scoreLabel: e.target.value })}
          className="field-input"
        />
        <textarea
          rows={3}
          placeholder="Additional details (one per line)"
          value={form.details}
          onChange={(e) => setForm({ ...form, details: e.target.value })}
          className="field-input"
        />
        <button
          type="submit"
          disabled={busy}
          className="w-full rounded-xl bg-[var(--btn-primary-bg)] py-2.5 text-sm font-semibold text-[var(--btn-primary-text)] hover:bg-[var(--accent)] hover:text-[#0b0d10] disabled:opacity-60"
        >
          {busy ? "Saving..." : editingId ? "Update Education" : "Save Education"}
        </button>
      </form>

      <div className="space-y-4 lg:col-span-7">
        {items.map((edu) => (
          <article
            key={edu._id}
            className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5"
          >
            <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
              <div>
                <h3 className="text-base font-semibold">
                  {edu.degree}
                  {edu.field ? ` – ${edu.field}` : ""}
                </h3>
                <p className="text-sm text-[var(--text-secondary)]">{edu.institution}</p>
                <p className="mt-1 font-mono text-xs text-[var(--text-muted)]">
                  {edu.startYear} – {edu.endYear} · {edu.status}
                  {edu.scoreLabel ? ` · ${edu.scoreLabel}` : ""}
                </p>
              </div>
              <div className="flex shrink-0 gap-2">
                <button
                  type="button"
                  onClick={() => startEdit(edu)}
                  className="inline-flex items-center gap-1 rounded-lg border border-[var(--border-strong)] px-3 py-1.5 text-xs hover:border-[var(--accent)]"
                >
                  <Pencil className="h-3.5 w-3.5" /> Edit
                </button>
                <button
                  type="button"
                  onClick={() => void handleDelete(edu._id)}
                  className="inline-flex items-center gap-1 rounded-lg border border-[var(--danger-border)] px-3 py-1.5 text-xs text-[var(--danger)] hover:bg-[var(--danger-bg)]"
                >
                  <Trash2 className="h-3.5 w-3.5" /> Delete
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

/* ==================== SKILLS MANAGER ==================== */
export function SkillsManager({
  token,
  items,
  onRefresh,
}: CommonProps & { items: SkillCategory[] }) {
  const [editingId, setEditingId] = useState<string | null>(null);
  const [category, setCategory] = useState("");
  const [order, setOrder] = useState(items.length + 1);
  const [skillsText, setSkillsText] = useState("");
  const [busy, setBusy] = useState(false);

  const parseItems = (raw: string): SkillItem[] =>
    raw
      .split("\n")
      .map((line) => line.trim())
      .filter(Boolean)
      .map((line) => {
        const [namePart, levelPart] = line.split(":").map((s) => s.trim());
        const normalized =
          levelPart === "Core" || levelPart === "Working" || levelPart === "Proficient"
            ? levelPart
            : "Proficient";
        return { name: namePart, level: normalized };
      });

  const startEdit = (group: SkillCategory) => {
    setEditingId(group._id || null);
    setCategory(group.category);
    setOrder(group.order ?? 1);
    setSkillsText(group.items.map((s) => `${s.name}: ${s.level}`).join("\n"));
  };

  const cancelEdit = () => {
    setEditingId(null);
    setCategory("");
    setOrder(items.length + 1);
    setSkillsText("");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const parsedItems = parseItems(skillsText);
    if (!parsedItems.length) return;
    setBusy(true);
    try {
      const payload = {
        category: category.trim(),
        items: parsedItems,
        order: Number(order) || 1,
      };
      if (editingId) {
        await updateAdminSkill(token, editingId, payload);
        await onRefresh("Skill category updated.");
      } else {
        await upsertAdminSkill(token, payload);
        await onRefresh("Skill category saved.");
      }
      cancelEdit();
    } finally {
      setBusy(false);
    }
  };

  const handleDelete = async (id?: string) => {
    if (!id) return;
    await deleteAdminSkill(token, id);
    if (editingId === id) cancelEdit();
    await onRefresh("Skill category deleted.");
  };

  return (
    <div className="grid gap-6 lg:grid-cols-12">
      <form
        onSubmit={handleSubmit}
        className="space-y-3.5 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 sm:p-6 lg:col-span-5"
      >
        <div className="flex items-center justify-between">
          <h2 className="inline-flex items-center gap-2 text-base font-semibold">
            {editingId ? (
              <Pencil className="h-4 w-4 text-[var(--accent)]" />
            ) : (
              <Plus className="h-4 w-4 text-[var(--accent)]" />
            )}
            {editingId ? "Edit Skill Category" : "Add Skill Category"}
          </h2>
          {editingId && (
            <button
              type="button"
              onClick={cancelEdit}
              className="inline-flex items-center gap-1 text-xs text-[var(--text-secondary)] hover:text-[var(--text)]"
            >
              <X className="h-3.5 w-3.5" /> Cancel
            </button>
          )}
        </div>

        <input
          required
          placeholder="Category (e.g. Frontend Development)"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="field-input"
        />
        <div>
          <label className="mb-1 block text-xs text-[var(--text-muted)]">
            One skill per line: <code>Name: Core | Proficient | Working</code>
          </label>
          <textarea
            required
            rows={6}
            placeholder={"React.js: Core\nNext.js: Core\nTailwind CSS: Proficient"}
            value={skillsText}
            onChange={(e) => setSkillsText(e.target.value)}
            className="field-input font-mono text-xs"
          />
        </div>
        <button
          type="submit"
          disabled={busy}
          className="w-full rounded-xl bg-[var(--btn-primary-bg)] py-2.5 text-sm font-semibold text-[var(--btn-primary-text)] hover:bg-[var(--accent)] hover:text-[#0b0d10] disabled:opacity-60"
        >
          {busy ? "Saving..." : editingId ? "Update Category" : "Save Category"}
        </button>
      </form>

      <div className="space-y-4 lg:col-span-7">
        {items.map((group) => (
          <article
            key={group._id || group.category}
            className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5"
          >
            <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
              <div>
                <h3 className="text-base font-semibold">{group.category}</h3>
                <div className="mt-3 flex flex-wrap gap-2">
                  {group.items.map((s) => (
                    <span
                      key={s.name}
                      className="rounded-md border border-[var(--border-strong)] bg-[var(--surface-elevated)] px-2.5 py-1 text-xs"
                    >
                      {s.name}{" "}
                      <span className="font-mono text-[10px] text-[var(--text-muted)]">
                        ({s.level})
                      </span>
                    </span>
                  ))}
                </div>
              </div>
              <div className="flex shrink-0 gap-2">
                <button
                  type="button"
                  onClick={() => startEdit(group)}
                  className="inline-flex items-center gap-1 rounded-lg border border-[var(--border-strong)] px-3 py-1.5 text-xs hover:border-[var(--accent)]"
                >
                  <Pencil className="h-3.5 w-3.5" /> Edit
                </button>
                <button
                  type="button"
                  onClick={() => void handleDelete(group._id)}
                  className="inline-flex items-center gap-1 rounded-lg border border-[var(--danger-border)] px-3 py-1.5 text-xs text-[var(--danger)] hover:bg-[var(--danger-bg)]"
                >
                  <Trash2 className="h-3.5 w-3.5" /> Delete
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

