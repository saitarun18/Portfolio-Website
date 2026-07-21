import type { SkillGroup } from "@/types";
import { Code2, Workflow, Palette, Cloud, Brain, BarChart3 } from "lucide-react";

export const skillGroups: SkillGroup[] = [
  {
    domain: "Languages",
    icon: Code2,
    accent: "#38bdf8",
    skills: [
      { name: "Python", level: 90, years: 4, projects: 12 },
      { name: "Java", level: 85, years: 2, projects: 6 },
      { name: "SQL", level: 85, years: 3, projects: 10 },
      { name: "JavaScript", level: 82, years: 3, projects: 8 },
      { name: "C#", level: 70, years: 1, projects: 3 },
    ],
  },
  {
    domain: "Data Engineering",
    icon: Workflow,
    accent: "#2563eb",
    skills: [
      { name: "Apache Flink", level: 85, years: 2, projects: 4 },
      { name: "Apache Beam", level: 80, years: 1, projects: 3 },
      { name: "Apache Kafka", level: 82, years: 2, projects: 4 },
      { name: "Apache Samza", level: 78, years: 1, projects: 3 },
      { name: "Azure Data Factory", level: 80, years: 2, projects: 5 },
      { name: "Kusto (KQL)", level: 75, years: 1, projects: 4 },
    ],
  },
  {
    domain: "Web Development",
    icon: Palette,
    accent: "#8b5cf6",
    skills: [
      { name: "React", level: 82, years: 3, projects: 7 },
      { name: "Node.js", level: 80, years: 3, projects: 6 },
      { name: "Express.js", level: 78, years: 2, projects: 5 },
      { name: "MongoDB", level: 78, years: 3, projects: 6 },
      { name: "MySQL", level: 78, years: 2, projects: 5 },
      { name: "ASP.NET", level: 68, years: 1, projects: 2 },
    ],
  },
  {
    domain: "Cloud & DevOps",
    icon: Cloud,
    accent: "#38bdf8",
    skills: [
      { name: "Microsoft Azure", level: 80, years: 2, projects: 6 },
      { name: "Kubernetes", level: 78, years: 2, projects: 4 },
      { name: "Hadoop YARN", level: 72, years: 1, projects: 3 },
      { name: "Git & GitHub", level: 88, years: 4, projects: 15 },
      { name: "Grafana", level: 80, years: 2, projects: 4 },
      { name: "Prometheus", level: 72, years: 1, projects: 3 },
    ],
  },
  {
    domain: "AI / ML",
    icon: Brain,
    accent: "#8b5cf6",
    skills: [
      { name: "Machine Learning", level: 78, years: 2, projects: 5 },
      { name: "Prompt Engineering", level: 82, years: 1, projects: 4 },
      { name: "Kaldi (Speech)", level: 70, years: 1, projects: 1 },
    ],
  },
  {
    domain: "BI & Tools",
    icon: BarChart3,
    accent: "#2563eb",
    skills: [
      { name: "Power BI", level: 78, years: 2, projects: 5 },
      { name: "Power Apps", level: 72, years: 1, projects: 3 },
      { name: "JIRA", level: 80, years: 2, projects: 6 },
      { name: "Notion", level: 82, years: 3, projects: 8 },
    ],
  },
];
