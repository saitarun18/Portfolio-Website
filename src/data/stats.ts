import type { Stat } from "@/types";
import {
  Calendar,
  Rocket,
  GitCommitHorizontal,
  GitPullRequest,
  FolderGit2,
  Award,
} from "lucide-react";
import { certifications } from "./certifications";

export const heroStats: Stat[] = [
  { label: "Years Coding", value: 4, suffix: "+", icon: Calendar },
  { label: "Projects Built", value: 13, suffix: "+", icon: Rocket },
  { label: "Commits", value: 730, suffix: "+", icon: GitCommitHorizontal },
  { label: "Pull Requests", value: 300, suffix: "+", icon: GitPullRequest },
  { label: "Repos Managed", value: 200, suffix: "+", icon: FolderGit2 },
  { label: "Certifications", value: certifications.length, icon: Award },
];
