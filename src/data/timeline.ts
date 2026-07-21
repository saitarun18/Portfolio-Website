import type { TimelineEvent } from "@/types";

export const timeline: TimelineEvent[] = [
  {
    date: "2025-07-18",
    type: "project",
    title: "Launched Nebula Analytics v2",
    description: "Shipped real-time funnels and a new query builder.",
    href: "/projects/nebula-analytics",
  },
  {
    date: "2025-07-10",
    type: "blog",
    title: "Wrote: Scaling ClickHouse for product analytics",
    description: "A deep-dive on materialized views and tiered storage.",
    href: "/blog/scaling-clickhouse",
  },
  {
    date: "2025-06-28",
    type: "certificate",
    title: "Earned AWS Solutions Architect",
    description: "Passed the SAA-C03 exam.",
    href: "/certifications",
  },
  {
    date: "2025-06-15",
    type: "hackathon",
    title: "1st place — AI Buildathon",
    description: "Built a multi-modal RAG assistant in 48 hours.",
  },
  {
    date: "2025-05-30",
    type: "milestone",
    title: "Atlas crossed 3.4K GitHub stars",
    description: "Open-source design system adoption milestone.",
    href: "/projects/atlas-design-system",
  },
  {
    date: "2025-05-12",
    type: "commit",
    title: "500th contribution this year",
    description: "Consistent open-source and product contributions.",
  },
];
