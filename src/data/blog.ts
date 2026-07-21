import type { BlogPost } from "@/types";

export const blogPosts: BlogPost[] = [
  {
    slug: "scaling-clickhouse",
    title: "Scaling ClickHouse for Product Analytics",
    excerpt:
      "How we kept dashboards interactive over billions of rows using materialized views and tiered storage.",
    date: "2025-07-10",
    tags: ["Databases", "Analytics", "Performance"],
    cover: "/images/blog/clickhouse.svg",
    readingMinutes: 8,
    content:
      "Product analytics workloads are brutal: high-cardinality events, unpredictable queries and a demand for sub-second dashboards. In this article we walk through the architecture that let us serve 12M events per day...\n\nWe start with the ingestion contract, move through incremental materialized views, and finish with a hot/cold tiering strategy that keeps costs flat as data grows.",
  },
  {
    slug: "type-safe-fullstack",
    title: "A Type-Safe Full-Stack with Next.js & tRPC",
    excerpt:
      "Eliminating an entire class of bugs by sharing types from database to UI — no codegen required.",
    date: "2025-06-02",
    tags: ["TypeScript", "Next.js", "DX"],
    cover: "/images/blog/typesafe.svg",
    readingMinutes: 6,
    content:
      "End-to-end type safety is one of the highest-leverage investments a team can make. Here's how we wired Prisma, tRPC and the App Router so a schema change surfaces as a compile error in the UI...",
  },
  {
    slug: "shaders-for-web-devs",
    title: "Shaders for Web Developers",
    excerpt: "A gentle, practical introduction to GLSL for building performant 3D web experiences.",
    date: "2025-04-21",
    tags: ["WebGL", "Three.js", "Creative"],
    cover: "/images/blog/shaders.svg",
    readingMinutes: 10,
    content:
      "Shaders feel like magic until they don't. This post demystifies the vertex and fragment pipeline with small, runnable examples you can drop into React Three Fiber...",
  },
];

export const getPost = (slug: string) => blogPosts.find((p) => p.slug === slug);
