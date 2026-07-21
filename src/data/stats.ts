import type { Stat } from "@/types";
import { Calendar, FolderGit2, GitCommitHorizontal, Star, Code2, Award } from "lucide-react";

export const heroStats: Stat[] = [
  { label: "Years Experience", value: 5, suffix: "+", icon: Calendar },
  { label: "Projects Shipped", value: 42, suffix: "+", icon: FolderGit2 },
  { label: "Commits", value: 8400, suffix: "+", icon: GitCommitHorizontal },
  { label: "Repositories", value: 96, icon: Star },
  { label: "Problems Solved", value: 780, suffix: "+", icon: Code2 },
  { label: "Certificates", value: 18, icon: Award },
];
