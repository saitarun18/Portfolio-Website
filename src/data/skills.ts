import type { SkillGroup } from "@/types";
import { Palette, Server, Database, Cloud, Cog, Brain } from "lucide-react";

export const skillGroups: SkillGroup[] = [
  {
    domain: "Frontend",
    icon: Palette,
    accent: "#38bdf8",
    skills: [
      { name: "React / Next.js", level: 95, years: 5, projects: 30 },
      { name: "TypeScript", level: 93, years: 5, projects: 34 },
      { name: "Tailwind CSS", level: 92, years: 4, projects: 28 },
      { name: "Framer Motion", level: 85, years: 3, projects: 16 },
      { name: "Three.js / R3F", level: 74, years: 2, projects: 6 },
    ],
  },
  {
    domain: "Backend",
    icon: Server,
    accent: "#2563eb",
    skills: [
      { name: "Node.js", level: 90, years: 5, projects: 26 },
      { name: "Go", level: 78, years: 2, projects: 8 },
      { name: "Python / FastAPI", level: 82, years: 3, projects: 12 },
      { name: "GraphQL / tRPC", level: 84, years: 3, projects: 14 },
    ],
  },
  {
    domain: "Database",
    icon: Database,
    accent: "#8b5cf6",
    skills: [
      { name: "PostgreSQL", level: 88, years: 4, projects: 22 },
      { name: "Redis", level: 82, years: 4, projects: 18 },
      { name: "MongoDB", level: 80, years: 4, projects: 20 },
      { name: "Prisma", level: 86, years: 3, projects: 16 },
    ],
  },
  {
    domain: "Cloud & DevOps",
    icon: Cloud,
    accent: "#38bdf8",
    skills: [
      { name: "AWS", level: 80, years: 3, projects: 14 },
      { name: "Docker", level: 88, years: 4, projects: 24 },
      { name: "Kubernetes", level: 72, years: 2, projects: 7 },
      { name: "CI/CD", level: 85, years: 4, projects: 20 },
    ],
  },
  {
    domain: "AI / ML",
    icon: Brain,
    accent: "#8b5cf6",
    skills: [
      { name: "LLMs / RAG", level: 82, years: 2, projects: 9 },
      { name: "PyTorch", level: 68, years: 2, projects: 5 },
      { name: "Vector Search", level: 78, years: 2, projects: 7 },
    ],
  },
  {
    domain: "Tooling",
    icon: Cog,
    accent: "#2563eb",
    skills: [
      { name: "Git", level: 94, years: 6, projects: 42 },
      { name: "Vitest / Jest", level: 84, years: 4, projects: 22 },
      { name: "Playwright", level: 80, years: 2, projects: 10 },
    ],
  },
];
