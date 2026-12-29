import { fallbackPortfolioData } from "./fallbackData";
import type {
  AdminStats,
  ContactMessage,
  Education,
  Experience,
  PortfolioFetchResult,
  Profile,
  Project,
  SkillCategory,
  VisitLog,
} from "./types";

export const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL?.replace(/\/$/, "") || "https://profile-5-lw8y.onrender.com/api";

interface ApiEnvelope<T> {
  success: boolean;
  message?: string;
  source?: "mongodb";
  data: T;
  errors?: Array<{ field: string; message: string }>;
}

async function requestJson<T>(
  path: string,
  options: RequestInit = {}
): Promise<ApiEnvelope<T>> {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...(options.headers || {}),
    },
  });

  const payload = (await response.json().catch(() => null)) as ApiEnvelope<T> | null;

  if (!response.ok || !payload?.success) {
    const errorMsg =
      payload?.errors?.[0]?.message ||
      payload?.message ||
      `Request failed (${response.status})`;
    throw new Error(errorMsg);
  }

  return payload;
}

export async function fetchPortfolio(): Promise<PortfolioFetchResult> {
  try {
    const res = await fetch(`${API_BASE_URL}/portfolio`, {
      cache: "no-store",
      signal: AbortSignal.timeout(4000),
    });

    if (!res.ok) {
      throw new Error(`HTTP ${res.status}`);
    }

    const payload = (await res.json()) as ApiEnvelope<PortfolioFetchResult["data"]>;
    if (!payload?.success || !payload?.data?.profile) {
      throw new Error("Incomplete API response");
    }

    return {
      data: payload.data,
      source: "mongodb",
    };
  } catch {
    return {
      data: fallbackPortfolioData,
      source: "fallback",
    };
  }
}

export async function recordProjectView(slug: string): Promise<number | null> {
  try {
    const res = await requestJson<Project>(`/projects/${encodeURIComponent(slug)}`);
    return res.data.views ?? null;
  } catch {
    return null;
  }
}

export async function submitContactMessage(input: {
  name: string;
  email: string;
  subject: string;
  message: string;
}) {
  return requestJson<{ id: string; createdAt: string }>("/messages", {
    method: "POST",
    body: JSON.stringify(input),
  });
}

// --- Admin Authenticated APIs ---

export async function adminLogin(email: string, password: string) {
  return requestJson<{
    token: string;
    admin: { id: string; name: string; email: string; role: string; lastLoginAt?: string };
  }>("/auth/login", {
    method: "POST",
    body: JSON.stringify({ email, password }),
  });
}

export async function fetchAdminStats(token: string) {
  return requestJson<AdminStats>("/admin/stats", {
    headers: { Authorization: `Bearer ${token}` },
  });
}

export async function fetchAdminMessages(token: string) {
  return requestJson<ContactMessage[]>("/messages", {
    headers: { Authorization: `Bearer ${token}` },
  });
}

export async function updateMessageStatus(
  token: string,
  id: string,
  status: ContactMessage["status"]
) {
  return requestJson<ContactMessage>(`/messages/${id}/status`, {
    method: "PATCH",
    headers: { Authorization: `Bearer ${token}` },
    body: JSON.stringify({ status }),
  });
}

export async function deleteMessageById(token: string, id: string) {
  return requestJson<{ id: string }>(`/messages/${id}`, {
    method: "DELETE",
    headers: { Authorization: `Bearer ${token}` },
  });
}

export async function fetchAdminProjects(token: string) {
  return requestJson<Project[]>("/projects", {
    headers: { Authorization: `Bearer ${token}` },
  });
}

export async function createAdminProject(
  token: string,
  payload: Omit<Project, "_id" | "slug" | "views"> & { slug?: string }
) {
  return requestJson<Project>("/projects", {
    method: "POST",
    headers: { Authorization: `Bearer ${token}` },
    body: JSON.stringify(payload),
  });
}

export async function updateAdminProject(
  token: string,
  id: string,
  payload: Partial<Project>
) {
  return requestJson<Project>(`/projects/${id}`, {
    method: "PUT",
    headers: { Authorization: `Bearer ${token}` },
    body: JSON.stringify(payload),
  });
}

export async function deleteAdminProject(token: string, id: string) {
  return requestJson<{ id: string }>(`/projects/${id}`, {
    method: "DELETE",
    headers: { Authorization: `Bearer ${token}` },
  });
}

export async function fetchAdminProfile(token: string) {
  return requestJson<Profile>("/profile", {
    headers: { Authorization: `Bearer ${token}` },
  });
}

export async function updateAdminProfile(token: string, payload: Partial<Profile>) {
  return requestJson<Profile>("/profile", {
    method: "PUT",
    headers: { Authorization: `Bearer ${token}` },
    body: JSON.stringify(payload),
  });
}

// --- Experience CRUD ---
export async function fetchAdminExperiences(token: string) {
  return requestJson<Experience[]>("/experiences", {
    headers: { Authorization: `Bearer ${token}` },
  });
}

export async function createAdminExperience(
  token: string,
  payload: Omit<Experience, "_id">
) {
  return requestJson<Experience>("/experiences", {
    method: "POST",
    headers: { Authorization: `Bearer ${token}` },
    body: JSON.stringify(payload),
  });
}

export async function updateAdminExperience(
  token: string,
  id: string,
  payload: Partial<Experience>
) {
  return requestJson<Experience>(`/experiences/${id}`, {
    method: "PUT",
    headers: { Authorization: `Bearer ${token}` },
    body: JSON.stringify(payload),
  });
}

export async function deleteAdminExperience(token: string, id: string) {
  return requestJson<{ id: string }>(`/experiences/${id}`, {
    method: "DELETE",
    headers: { Authorization: `Bearer ${token}` },
  });
}

// --- Education CRUD ---
export async function fetchAdminEducation(token: string) {
  return requestJson<Education[]>("/education", {
    headers: { Authorization: `Bearer ${token}` },
  });
}

export async function createAdminEducation(
  token: string,
  payload: Omit<Education, "_id">
) {
  return requestJson<Education>("/education", {
    method: "POST",
    headers: { Authorization: `Bearer ${token}` },
    body: JSON.stringify(payload),
  });
}

export async function updateAdminEducation(
  token: string,
  id: string,
  payload: Partial<Education>
) {
  return requestJson<Education>(`/education/${id}`, {
    method: "PUT",
    headers: { Authorization: `Bearer ${token}` },
    body: JSON.stringify(payload),
  });
}

export async function deleteAdminEducation(token: string, id: string) {
  return requestJson<{ id: string }>(`/education/${id}`, {
    method: "DELETE",
    headers: { Authorization: `Bearer ${token}` },
  });
}

// --- Skills CRUD ---
export async function fetchAdminSkills(token: string) {
  return requestJson<SkillCategory[]>("/skills", {
    headers: { Authorization: `Bearer ${token}` },
  });
}

export async function upsertAdminSkill(
  token: string,
  payload: Omit<SkillCategory, "_id">
) {
  return requestJson<SkillCategory>("/skills", {
    method: "POST",
    headers: { Authorization: `Bearer ${token}` },
    body: JSON.stringify(payload),
  });
}

export async function updateAdminSkill(
  token: string,
  id: string,
  payload: Partial<SkillCategory>
) {
  return requestJson<SkillCategory>(`/skills/${id}`, {
    method: "PUT",
    headers: { Authorization: `Bearer ${token}` },
    body: JSON.stringify(payload),
  });
}

export async function deleteAdminSkill(token: string, id: string) {
  return requestJson<{ id: string }>(`/skills/${id}`, {
    method: "DELETE",
    headers: { Authorization: `Bearer ${token}` },
  });
}

// --- Visits Log (Admin) ---
export async function fetchAdminVisits(token: string) {
  return requestJson<VisitLog[]>("/visits", {
    headers: { Authorization: `Bearer ${token}` },
  });
}

