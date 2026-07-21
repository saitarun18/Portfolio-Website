import type { LucideIcon } from "lucide-react";

export type Availability = "available" | "open" | "unavailable";

export interface Stat {
  label: string;
  value: number;
  suffix?: string;
  icon?: LucideIcon;
}

export interface Project {
  slug: string;
  title: string;
  tagline: string;
  description: string;
  category: "Web" | "Mobile" | "AI/ML" | "Open Source" | "Systems";
  featured: boolean;
  year: number;
  cover: string;
  gallery: string[];
  demoUrl?: string;
  repoUrl?: string;
  stack: string[];
  tags: string[];
  metrics: { label: string; value: string }[];
  problem: string;
  solution: string;
  challenges: string[];
  features: string[];
  architecture: string;
}

export interface SkillNode {
  name: string;
  level: number; // 0-100
  years: number;
  projects: number;
}

export interface SkillGroup {
  domain: string;
  icon: LucideIcon;
  accent: string;
  skills: SkillNode[];
}

export interface ExperienceProject {
  name: string;
  highlights: string[];
}

export interface ExperienceItem {
  role: string;
  company: string;
  companyUrl?: string;
  start: string;
  end: string | "Present";
  location: string;
  summary: string;
  highlights?: string[];
  projects?: ExperienceProject[];
  stack: string[];
}

export interface EducationItem {
  school: string;
  degree: string;
  start: string;
  end: string;
  detail: string;
}

export interface Certification {
  title: string;
  issuer: string;
  date: string;
  credentialId: string;
  verifyUrl: string;
  skills: string[];
}

export interface TimelineEvent {
  date: string;
  type: "commit" | "project" | "blog" | "certificate" | "hackathon" | "milestone";
  title: string;
  description: string;
  href?: string;
}

export interface RoadmapItem {
  title: string;
  status: "completed" | "current" | "planned";
  track: "Frontend" | "Backend" | "DevOps" | "Cloud" | "AI" | "System Design";
}

export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  tags: string[];
  cover: string;
  readingMinutes: number;
  content: string;
}

export interface CodingProfile {
  platform: string;
  handle: string;
  url: string;
  accent: string;
  stats: { label: string; value: string | number }[];
}
