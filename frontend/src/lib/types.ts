export interface SocialLink {
  platform: string;
  url: string;
  label?: string;
}

export interface ProfileHighlight {
  label: string;
  value: string;
}

export interface Profile {
  _id?: string;
  fullName: string;
  headline: string;
  tagline: string;
  summary: string;
  email: string;
  phone: string;
  location: string;
  availability: string;
  photoUrl: string;
  resumeUrl: string;
  yearsLabel: string;
  socials: SocialLink[];
  highlights: ProfileHighlight[];
}

export interface Project {
  _id?: string;
  title: string;
  slug: string;
  subtitle: string;
  category: "Full Stack" | "Frontend" | "Backend" | "Data Science";
  status: "Live" | "Completed" | "In Progress";
  featured: boolean;
  badge?: string;
  summary: string;
  highlights: string[];
  architectureNotes: string[];
  techStack: string[];
  liveUrl?: string;
  repoUrl?: string;
  year: string;
  order: number;
  views?: number;
}

export interface Experience {
  _id?: string;
  company: string;
  role: string;
  employmentType: string;
  location: string;
  startDate: string;
  endDate: string;
  duration: string;
  highlights: string[];
  techStack: string[];
  order: number;
}

export interface Education {
  _id?: string;
  degree: string;
  field: string;
  institution: string;
  boardOrUniversity: string;
  location: string;
  startYear: string;
  endYear: string;
  scoreLabel: string;
  status: "Pursuing" | "Completed";
  details: string[];
  order: number;
}

export interface SkillItem {
  name: string;
  level: "Core" | "Proficient" | "Working";
}

export interface SkillCategory {
  _id?: string;
  category: string;
  items: SkillItem[];
  order: number;
}

export interface ContactMessage {
  _id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  status: "unread" | "read" | "replied";
  createdAt: string;
}

export interface PortfolioPayload {
  profile: Profile;
  projects: Project[];
  experiences: Experience[];
  educations: Education[];
  skills: SkillCategory[];
}

export interface PortfolioFetchResult {
  data: PortfolioPayload;
  source: "mongodb" | "fallback";
}

export interface AdminStats {
  projects: number;
  experiences: number;
  educations: number;
  skillCategories: number;
  unreadMessages: number;
  totalMessages: number;
  totalVisits?: number;
}

export interface VisitLog {
  _id: string;
  path: string;
  referrer: string;
  device: string;
  browser: string;
  emailSent: boolean;
  createdAt: string;
}

