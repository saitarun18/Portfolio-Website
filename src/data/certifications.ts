import type { Certification } from "@/types";

export const certifications: Certification[] = [
  {
    title: "AWS Certified Solutions Architect – Associate",
    issuer: "Amazon Web Services",
    date: "2024-06",
    credentialId: "AWS-SAA-2024-XXXX",
    verifyUrl: "https://www.credly.com/",
    skills: ["AWS", "Cloud Architecture", "Networking"],
  },
  {
    title: "Professional Cloud Developer",
    issuer: "Google Cloud",
    date: "2023-11",
    credentialId: "GCP-PCD-2023-XXXX",
    verifyUrl: "https://www.credential.net/",
    skills: ["GCP", "Kubernetes", "CI/CD"],
  },
  {
    title: "Meta Front-End Developer",
    issuer: "Meta",
    date: "2023-03",
    credentialId: "META-FE-2023-XXXX",
    verifyUrl: "https://coursera.org/verify/",
    skills: ["React", "JavaScript", "UX"],
  },
  {
    title: "MongoDB Associate Developer",
    issuer: "MongoDB University",
    date: "2022-09",
    credentialId: "MDB-DEV-2022-XXXX",
    verifyUrl: "https://university.mongodb.com/",
    skills: ["MongoDB", "Aggregation", "Data Modeling"],
  },
];
