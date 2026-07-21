import type { ExperienceItem, EducationItem } from "@/types";

export const experience: ExperienceItem[] = [
  {
    role: "Senior Full Stack Engineer",
    company: "Vertex Labs",
    companyUrl: "https://example.com",
    start: "2023",
    end: "Present",
    location: "Remote",
    summary:
      "Lead engineer for a analytics SaaS, owning architecture, performance and a team of four.",
    highlights: [
      "Cut dashboard p95 latency by 60% via query materialization and edge caching",
      "Led migration to a type-safe tRPC + Next.js App Router stack",
      "Mentored 4 engineers and established the review & testing culture",
    ],
    stack: ["Next.js", "TypeScript", "PostgreSQL", "ClickHouse", "AWS"],
  },
  {
    role: "Full Stack Engineer",
    company: "Nimbus Software",
    companyUrl: "https://example.com",
    start: "2021",
    end: "2023",
    location: "Bengaluru, IN",
    summary:
      "Built customer-facing features and internal tooling for a fintech platform serving 500K users.",
    highlights: [
      "Shipped a design system adopted across 6 product teams",
      "Reduced bundle size by 42% and improved Lighthouse to 98",
      "Introduced end-to-end testing with Playwright",
    ],
    stack: ["React", "Node.js", "GraphQL", "MongoDB", "Docker"],
  },
  {
    role: "Software Engineer",
    company: "Bytewave",
    start: "2020",
    end: "2021",
    location: "Remote",
    summary: "Delivered MERN applications for early-stage startups from prototype to production.",
    highlights: [
      "Launched 8 client products end-to-end",
      "Automated deployments with GitHub Actions",
    ],
    stack: ["MongoDB", "Express", "React", "Node.js"],
  },
];

export const education: EducationItem[] = [
  {
    school: "Indian Institute of Information Technology",
    degree: "B.Tech, Computer Science",
    start: "2018",
    end: "2022",
    detail: "Graduated with distinction. Focus on systems, algorithms and web engineering.",
  },
];

export const coreStrengths = [
  "System design & architecture",
  "Performance optimization",
  "Design systems & DX",
  "Mentorship & code review",
  "Product thinking",
  "End-to-end ownership",
];

export const values = [
  { title: "Craft", detail: "Sweat the details — polish is a feature, not an afterthought." },
  { title: "Ownership", detail: "See problems through from discovery to production and beyond." },
  { title: "Clarity", detail: "Simple systems and clear writing beat clever complexity." },
  { title: "Growth", detail: "Learn relentlessly and lift the people around me." },
];
