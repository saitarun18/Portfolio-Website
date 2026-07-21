import type { Availability } from "@/types";

/**
 * Central site configuration. Edit this single file to rebrand the whole site.
 */
export const siteConfig = {
  name: "Sai Tarun Parasa",
  role: "Software Engineer & Data Engineer",
  tagline: "5 years building software, 2 years turning data into real-world products.",
  description:
    "The professional home of Sai Tarun Parasa — a Software & Data Engineer building scalable applications and data platforms. Projects, experience, coding profiles, writing and live activity in one place.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  ogImage: "/og.png",
  location: "Hyderabad, India",
  availability: "available" as Availability,
  email: "saitarunparasa096@gmail.com",
  resumeUrl: "/images/SaiTarunParasaResume.pdf",
  // No dedicated scheduling link yet — falls back to LinkedIn. Replace with a Cal.com/Calendly URL when ready.
  calendarUrl: "https://www.linkedin.com/in/sai-tarun-parasa-b37164216/",
  keywords: [
    "Sai Tarun Parasa",
    "Software Engineer",
    "Data Engineer",
    "Python",
    "SQL",
    "Data Pipelines",
    "ETL",
    "Backend Development",
  ],
  authorTwitter: "@saitarunparasa",
} as const;

export const socialLinks = {
  github: "https://github.com/saitarun18",
  linkedin: "https://www.linkedin.com/in/sai-tarun-parasa-b37164216/",
  twitter: "https://x.com/saitarunparasa",
  email: "mailto:saitarunparasa096@gmail.com",
} as const;

export type SocialPlatform = keyof typeof socialLinks;
