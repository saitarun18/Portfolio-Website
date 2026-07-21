import type { Availability } from "@/types";

/**
 * Central site configuration. Edit this single file to rebrand the whole site.
 */
export const siteConfig = {
  name: "Your Name",
  role: "Full Stack Developer",
  tagline: "Building premium digital products end-to-end.",
  description:
    "The centralized professional dashboard of Your Name — projects, experience, coding profiles, writing and live activity, in one premium developer ecosystem.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  ogImage: "/og.png",
  location: "Remote / Worldwide",
  availability: "available" as Availability,
  email: "you@example.com",
  resumeUrl: "/resume.pdf",
  calendarUrl: "https://cal.com/your-handle",
  keywords: [
    "Full Stack Developer",
    "React",
    "Next.js",
    "TypeScript",
    "Node.js",
    "Portfolio",
    "Software Engineer",
  ],
  authorTwitter: "@yourhandle",
} as const;

export const socialLinks = {
  github: "https://github.com/your-username",
  linkedin: "https://linkedin.com/in/your-username",
  twitter: "https://twitter.com/yourhandle",
  discord: "https://discord.com/users/yourid",
  email: "mailto:you@example.com",
} as const;

export type SocialPlatform = keyof typeof socialLinks;
