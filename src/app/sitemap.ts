import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";
import { navItems } from "@/constants/navigation";
import { projects } from "@/data/projects";
import { blogPosts } from "@/data/blog";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteConfig.url.replace(/\/$/, "");
  const now = new Date();

  const routes = navItems
    .filter((i) => i.href !== "/dashboard")
    .map((i) => ({
      url: `${base}${i.href}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: i.href === "/" ? 1 : 0.7,
    }));

  const projectRoutes = projects.map((p) => ({
    url: `${base}/projects/${p.slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  const postRoutes = blogPosts.map((p) => ({
    url: `${base}/blog/${p.slug}`,
    lastModified: new Date(p.date),
    changeFrequency: "yearly" as const,
    priority: 0.5,
  }));

  return [...routes, ...projectRoutes, ...postRoutes];
}
