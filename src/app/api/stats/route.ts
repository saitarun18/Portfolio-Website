import { NextResponse } from "next/server";
import { heroStats } from "@/data/stats";
import { projects } from "@/data/projects";
import { blogPosts } from "@/data/blog";
import { certifications } from "@/data/certifications";

export const runtime = "nodejs";
export const revalidate = 600;

export async function GET() {
  return NextResponse.json({
    highlights: heroStats.map(({ label, value, suffix }) => ({
      label,
      value,
      suffix: suffix ?? "",
    })),
    totals: {
      projects: projects.length,
      featuredProjects: projects.filter((p) => p.featured).length,
      posts: blogPosts.length,
      certifications: certifications.length,
    },
    updatedAt: new Date().toISOString(),
  });
}
