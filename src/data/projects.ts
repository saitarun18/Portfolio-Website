import type { Project } from "@/types";

export const projects: Project[] = [
  {
    slug: "nebula-analytics",
    title: "Nebula Analytics",
    tagline: "Real-time product analytics at scale",
    description:
      "A self-serve analytics platform processing millions of events per day with sub-second dashboards.",
    category: "Web",
    featured: true,
    year: 2025,
    cover: "/images/projects/nebula.svg",
    gallery: ["/images/projects/nebula.svg"],
    demoUrl: "https://example.com/nebula",
    repoUrl: "https://github.com/your-username/nebula-analytics",
    stack: ["Next.js", "TypeScript", "PostgreSQL", "ClickHouse", "Redis", "tRPC"],
    tags: ["SaaS", "Analytics", "Real-time"],
    metrics: [
      { label: "Events / day", value: "12M" },
      { label: "p95 latency", value: "180ms" },
      { label: "Uptime", value: "99.98%" },
    ],
    problem:
      "Teams lacked an affordable, privacy-first way to explore product usage without heavyweight setup.",
    solution:
      "Built a columnar event pipeline with incremental materialized views and a drag-and-drop query builder.",
    challenges: [
      "Keeping dashboards interactive over billions of rows",
      "Designing a schema-flexible ingestion contract",
      "Cost-efficient hot/cold storage tiering",
    ],
    features: [
      "Drag-and-drop funnel & retention builder",
      "Live event stream with anomaly flags",
      "Role-based workspaces and sharing",
      "Exportable, embeddable dashboards",
    ],
    architecture:
      "Edge ingestion → Kafka → ClickHouse (hot) + S3 (cold) → tRPC API → Next.js dashboards with React Query caching.",
  },
  {
    slug: "aurora-ai",
    title: "Aurora AI",
    tagline: "Multi-modal RAG assistant",
    description:
      "A retrieval-augmented assistant that answers across documents, code and images with cited sources.",
    category: "AI/ML",
    featured: true,
    year: 2025,
    cover: "/images/projects/aurora.svg",
    gallery: ["/images/projects/aurora.svg"],
    demoUrl: "https://example.com/aurora",
    repoUrl: "https://github.com/your-username/aurora-ai",
    stack: ["Next.js", "Python", "FastAPI", "pgvector", "LangGraph", "OpenAI"],
    tags: ["AI", "RAG", "Vector Search"],
    metrics: [
      { label: "Answer accuracy", value: "94%" },
      { label: "Docs indexed", value: "1.2M" },
      { label: "Median latency", value: "1.1s" },
    ],
    problem:
      "Knowledge was fragmented across wikis, PDFs and repos, making retrieval slow and unreliable.",
    solution:
      "Implemented a hybrid semantic + keyword retriever with a re-ranking layer and grounded citations.",
    challenges: [
      "Reducing hallucination with strict grounding",
      "Chunking strategy across mixed media",
      "Streaming responses with tool calls",
    ],
    features: [
      "Cited, grounded answers",
      "Code-aware retrieval",
      "Conversation memory",
      "Feedback-driven re-ranking",
    ],
    architecture:
      "Ingestion workers → embeddings (pgvector) → hybrid retriever → LangGraph agent → streamed Next.js UI.",
  },
  {
    slug: "pulse-mobile",
    title: "Pulse",
    tagline: "Habit tracking, reimagined",
    description:
      "A delightful cross-platform habit tracker with streaks, insights and offline-first sync.",
    category: "Mobile",
    featured: true,
    year: 2024,
    cover: "/images/projects/pulse.svg",
    gallery: ["/images/projects/pulse.svg"],
    demoUrl: "https://example.com/pulse",
    repoUrl: "https://github.com/your-username/pulse",
    stack: ["React Native", "Expo", "TypeScript", "SQLite", "Zustand"],
    tags: ["Mobile", "Offline-first", "Health"],
    metrics: [
      { label: "App Store rating", value: "4.8" },
      { label: "Installs", value: "25K+" },
      { label: "D30 retention", value: "38%" },
    ],
    problem: "Existing habit apps were cluttered and broke without connectivity.",
    solution:
      "Designed an offline-first architecture with conflict-free sync and a focused, gesture-driven UX.",
    challenges: [
      "Conflict-free replicated sync",
      "Battery-friendly reminders",
      "Buttery 60fps animations",
    ],
    features: ["Streaks & insights", "Offline-first sync", "Widgets", "Adaptive reminders"],
    architecture: "Local SQLite → CRDT sync engine → serverless API → push notifications.",
  },
  {
    slug: "forge-ci",
    title: "Forge CI",
    tagline: "Blazing-fast pipeline runner",
    description:
      "A distributed CI runner with content-addressed caching that cut build times by 70%.",
    category: "Systems",
    featured: false,
    year: 2024,
    cover: "/images/projects/forge.svg",
    gallery: ["/images/projects/forge.svg"],
    repoUrl: "https://github.com/your-username/forge-ci",
    stack: ["Go", "gRPC", "Redis", "Docker", "Kubernetes"],
    tags: ["DevOps", "Distributed Systems"],
    metrics: [
      { label: "Build speedup", value: "70%" },
      { label: "Cache hit rate", value: "88%" },
      { label: "Concurrent jobs", value: "500+" },
    ],
    problem: "Monorepo CI was slow and re-ran unchanged work on every push.",
    solution:
      "Built content-addressed caching and a DAG scheduler that only rebuilds affected targets.",
    challenges: ["Deterministic hashing", "Distributed cache invalidation", "Fair scheduling"],
    features: ["Remote cache", "Affected-target detection", "Live logs", "Autoscaling workers"],
    architecture: "CLI → scheduler (DAG) → worker pool (K8s) → content-addressed cache (Redis + S3).",
  },
  {
    slug: "atlas-design-system",
    title: "Atlas Design System",
    tagline: "Accessible, themeable component library",
    description:
      "An open-source React component library with 60+ accessible, themeable primitives.",
    category: "Open Source",
    featured: false,
    year: 2023,
    cover: "/images/projects/atlas.svg",
    gallery: ["/images/projects/atlas.svg"],
    demoUrl: "https://example.com/atlas",
    repoUrl: "https://github.com/your-username/atlas",
    stack: ["React", "TypeScript", "Radix UI", "Tailwind CSS", "Storybook"],
    tags: ["Open Source", "Design System", "Accessibility"],
    metrics: [
      { label: "GitHub stars", value: "3.4K" },
      { label: "Weekly downloads", value: "40K" },
      { label: "Components", value: "60+" },
    ],
    problem: "Teams kept rebuilding the same inaccessible components.",
    solution: "Shipped a WCAG-AA compliant, themeable library with strong TypeScript ergonomics.",
    challenges: ["Zero-runtime theming", "Full keyboard support", "Tree-shakeable exports"],
    features: ["60+ primitives", "Dark/light theming", "RTL support", "Comprehensive docs"],
    architecture: "Radix primitives + Tailwind tokens → compiled types → Storybook docs → npm.",
  },
  {
    slug: "quantum-portfolio",
    title: "Quantum Portfolio",
    tagline: "3D interactive developer portfolio",
    description:
      "An immersive WebGL portfolio experience with physics-based interactions and shaders.",
    category: "Web",
    featured: false,
    year: 2023,
    cover: "/images/projects/quantum.svg",
    gallery: ["/images/projects/quantum.svg"],
    demoUrl: "https://example.com/quantum",
    repoUrl: "https://github.com/your-username/quantum-portfolio",
    stack: ["Next.js", "Three.js", "React Three Fiber", "GLSL", "Framer Motion"],
    tags: ["WebGL", "3D", "Creative"],
    metrics: [
      { label: "Awwwards", value: "Honorable" },
      { label: "Lighthouse", value: "97" },
      { label: "FPS", value: "60" },
    ],
    problem: "Standard portfolios felt generic and forgettable.",
    solution: "Crafted a performant 3D scene with custom shaders and scroll-driven storytelling.",
    challenges: ["Shader performance on mobile", "Accessible fallbacks", "Scroll choreography"],
    features: ["Custom GLSL shaders", "Scroll-driven scenes", "Reduced-motion fallback"],
    architecture: "R3F scene graph + GLSL shaders → post-processing → Lenis scroll orchestration.",
  },
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
export const projectCategories = ["All", "Web", "Mobile", "AI/ML", "Systems", "Open Source"] as const;
