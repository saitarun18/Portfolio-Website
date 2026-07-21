import type { LucideIcon } from "lucide-react";
import {
  Home,
  User,
  FolderGit2,
  Briefcase,
  Layers,
  Trophy,
  Terminal,
  GitFork,
  BadgeCheck,
  GitBranch,
  Map,
  FlaskConical,
  PenLine,
  FileText,
  Mail,
  LayoutDashboard,
} from "lucide-react";

export interface NavItem {
  label: string;
  href: string;
  icon: LucideIcon;
  description: string;
  group: "Main" | "Work" | "Growth" | "Connect";
}

/** Primary navigation shown in the navbar (subset) and command palette (all). */
export const navItems: NavItem[] = [
  { label: "Home", href: "/", icon: Home, description: "Landing & highlights", group: "Main" },
  { label: "About", href: "/about", icon: User, description: "Bio, mission & journey", group: "Main" },
  { label: "Projects", href: "/projects", icon: FolderGit2, description: "Case studies & demos", group: "Work" },
  { label: "Experience", href: "/experience", icon: Briefcase, description: "Roles & impact", group: "Work" },
  { label: "Skills", href: "/skills", icon: Layers, description: "Interactive skill tree", group: "Work" },
  { label: "Achievements", href: "/achievements", icon: Trophy, description: "Awards & wins", group: "Work" },
  { label: "Coding Profiles", href: "/coding-profiles", icon: Terminal, description: "GitHub, LeetCode & more", group: "Growth" },
  { label: "Open Source", href: "/open-source", icon: GitFork, description: "Contributions", group: "Growth" },
  { label: "Certifications", href: "/certifications", icon: BadgeCheck, description: "Verified credentials", group: "Growth" },
  { label: "Timeline", href: "/timeline", icon: GitBranch, description: "Career activity feed", group: "Growth" },
  { label: "Roadmap", href: "/roadmap", icon: Map, description: "Learning plan", group: "Growth" },
  { label: "Research", href: "/research", icon: FlaskConical, description: "Papers & experiments", group: "Growth" },
  { label: "Blog", href: "/blog", icon: PenLine, description: "Articles & notes", group: "Growth" },
  { label: "Resume", href: "/resume", icon: FileText, description: "Interactive CV", group: "Connect" },
  { label: "Contact", href: "/contact", icon: Mail, description: "Get in touch", group: "Connect" },
  { label: "Dashboard", href: "/dashboard", icon: LayoutDashboard, description: "Private admin panel", group: "Connect" },
];

/** Compact set rendered in the top navbar. */
export const primaryNav = navItems.filter((i) =>
  ["/", "/about", "/projects", "/experience", "/skills", "/coding-profiles", "/blog", "/contact"].includes(i.href),
);
