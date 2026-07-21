import type { CodingProfile } from "@/types";

export const codingProfiles: CodingProfile[] = [
  {
    platform: "GitHub",
    handle: "your-username",
    url: "https://github.com/your-username",
    accent: "#38bdf8",
    stats: [
      { label: "Repositories", value: 96 },
      { label: "Followers", value: "1.2K" },
      { label: "Stars", value: "5.8K" },
      { label: "Contributions", value: "2,340" },
    ],
  },
  {
    platform: "LeetCode",
    handle: "your-username",
    url: "https://leetcode.com/your-username",
    accent: "#f59e0b",
    stats: [
      { label: "Solved", value: 780 },
      { label: "Easy", value: 260 },
      { label: "Medium", value: 410 },
      { label: "Hard", value: 110 },
      { label: "Contest Rating", value: 2015 },
    ],
  },
  {
    platform: "CodeChef",
    handle: "your-username",
    url: "https://codechef.com/users/your-username",
    accent: "#8b5cf6",
    stats: [
      { label: "Stars", value: "5★" },
      { label: "Rating", value: 2010 },
      { label: "Global Rank", value: "#1,204" },
    ],
  },
  {
    platform: "HackerRank",
    handle: "your-username",
    url: "https://hackerrank.com/your-username",
    accent: "#34d399",
    stats: [
      { label: "Badges", value: 14 },
      { label: "Certificates", value: 6 },
      { label: "Gold", value: 5 },
    ],
  },
];

/** 20 weeks x 7 days of pseudo-random contribution intensities (0-4). */
export const contributionHeatmap: number[][] = Array.from({ length: 20 }, (_, w) =>
  Array.from({ length: 7 }, (_, d) => {
    const seed = (w * 7 + d) * 9301 + 49297;
    return Math.floor((((seed % 233280) / 233280) * 5));
  }),
);
