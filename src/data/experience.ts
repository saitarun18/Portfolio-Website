import type { ExperienceItem, EducationItem } from "@/types";

export const experience: ExperienceItem[] = [
  {
    role: "Software Engineer — Data Engineering",
    company: "MAQ Software (LinkedIn Supplier)",
    companyUrl: "https://maqsoftware.com",
    start: "Nov 2024",
    end: "Present",
    location: "Hyderabad, India",
    summary:
      "Data engineer working as a LinkedIn supplier via MAQ Software, leading the migration of 1,400+ real-time streaming jobs from Samza/YARN to Flink on Kubernetes.",
    highlights: [
      "Migrated 1,400+ streaming jobs from Samza on YARN + Kafka to Flink on Kubernetes, improving scalability and efficiency.",
      "Rewrote Samza jobs into Beam–Flink-compatible versions using AI agents, handling custom operators and complex windowing logic.",
      "Ran stateless and stateful migrations using Flink checkpointing and state backends to guarantee data consistency.",
      "Led deployment and validation across test and production fabrics with functional, latency and failure-recovery testing.",
      "Monitored post-migration job health in Grafana — validating watermarks, lags and operator-level metrics.",
      "Managed Git source control and tracked dependencies in JIRA, coordinating across internal teams.",
    ],
    stack: [
      "Java",
      "Python",
      "Apache Flink",
      "Apache Beam",
      "Apache Samza",
      "Apache Kafka",
      "Kubernetes",
      "YARN",
      "Azure Data Factory",
      "SQL",
      "Kusto",
      "Grafana",
      "Prometheus",
    ],
  },
];

export const education: EducationItem[] = [
  {
    school: "Indian Institute of Information Technology, Dharwad",
    degree: "B.Tech, Computer Science & Engineering",
    start: "2020",
    end: "2024",
    detail: "Grade A",
  },
  {
    school: "Sri Chaitanya Junior College (Raman Bhavan)",
    degree: "Class XII — MPC (Maths, Physics, Chemistry), BIE AP",
    start: "2018",
    end: "2020",
    detail: "Grade A",
  },
  {
    school: "Sri Chaitanya School",
    degree: "Class X — BSE, AP",
    start: "2017",
    end: "2018",
    detail: "Grade A",
  },
];

export const coreStrengths = [
  "Stream processing (Flink, Beam, Samza)",
  "Large-scale pipeline migration",
  "Distributed systems on Kubernetes",
  "Data consistency & state management",
  "Observability & monitoring",
  "End-to-end ownership",
];

export const values = [
  { title: "Craft", detail: "Sweat the details — polish is a feature, not an afterthought." },
  { title: "Ownership", detail: "See problems through from discovery to production and beyond." },
  { title: "Clarity", detail: "Simple systems and clear writing beat clever complexity." },
  { title: "Growth", detail: "Learn relentlessly and lift the people around me." },
];
