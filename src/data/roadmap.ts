import type { RoadmapItem } from "@/types";

export const roadmap: RoadmapItem[] = [
  { title: "Advanced React patterns", status: "completed", track: "Frontend" },
  { title: "WebGL & shaders", status: "completed", track: "Frontend" },
  { title: "Go for backend services", status: "completed", track: "Backend" },
  { title: "Event-driven architecture", status: "current", track: "Backend" },
  { title: "Kubernetes operators", status: "current", track: "DevOps" },
  { title: "Multi-region deployments", status: "planned", track: "Cloud" },
  { title: "LLM fine-tuning", status: "current", track: "AI" },
  { title: "Vector databases at scale", status: "planned", track: "AI" },
  { title: "Distributed consensus (Raft)", status: "planned", track: "System Design" },
  { title: "High-throughput streaming", status: "planned", track: "System Design" },
];

export const roadmapTracks = [
  "Frontend",
  "Backend",
  "DevOps",
  "Cloud",
  "AI",
  "System Design",
] as const;
