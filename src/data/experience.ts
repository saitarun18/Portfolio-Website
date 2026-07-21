import type { ExperienceItem, EducationItem } from "@/types";

export const experience: ExperienceItem[] = [
  {
    role: "Software Engineer — Data & ML Engineering",
    company: "MAQ Software (LinkedIn Supplier)",
    companyUrl: "https://maqsoftware.com",
    start: "Nov 2024",
    end: "Present",
    location: "Hyderabad, India",
    summary:
      "Data & ML platform engineer working as a LinkedIn supplier via MAQ Software, driving two company-wide migrations — 1,400+ real-time streaming jobs from Samza/YARN to Flink on Kubernetes, and an automated TensorFlow→PyTorch conversion pipeline scaling to 100+ customer models.",
    projects: [
      {
        name: "Samza → Flink Streaming Migration",
        highlights: [
          "Migrated 1,400+ streaming jobs from Samza on YARN + Kafka to Flink on Kubernetes, improving scalability and efficiency.",
          "Rewrote Samza jobs into Beam–Flink-compatible versions using AI agents, handling custom operators and complex windowing logic.",
          "Ran stateless and stateful migrations using Flink checkpointing and state backends to guarantee data consistency.",
          "Led deployment and validation across test and production fabrics with functional, latency and failure-recovery testing.",
          "Monitored post-migration job health in Grafana — validating watermarks, lags and operator-level metrics.",
        ],
      },
      {
        name: "TensorFlow → PyTorch Model Migration",
        highlights: [
          "Kicked off and scaled customer model migrations — collaborated with cross-functional teams and model owners to onboard, prioritize and initiate TensorFlow→PyTorch migration, replacing a manual one-at-a-time process with an automated pipeline scaling to 100+ models.",
          "Built end-to-end conversion automation — developed tooling/agents to auto-generate PyTorch training code from TensorFlow pipelines and orchestrate parallel conversions, plus automated publishing, compliance certification and evaluation.",
          "Validated automation end-to-end with GitHub Copilot — integrated the automation skills with GitHub Copilot to run conversion, evaluation and verification workflows, confirming generated code executed correctly end-to-end.",
        ],
      },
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
      "TensorFlow",
      "PyTorch",
      "GitHub Copilot",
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
  "ML model migration (TensorFlow → PyTorch)",
  "Automation & AI agents (GitHub Copilot)",
  "Large-scale pipeline migration",
  "Distributed systems on Kubernetes",
  "Observability & monitoring",
];

export const values = [
  { title: "Craft", detail: "Sweat the details — polish is a feature, not an afterthought." },
  { title: "Ownership", detail: "See problems through from discovery to production and beyond." },
  { title: "Clarity", detail: "Simple systems and clear writing beat clever complexity." },
  { title: "Growth", detail: "Learn relentlessly and lift the people around me." },
];
