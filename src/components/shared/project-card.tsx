"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, Github, ExternalLink } from "lucide-react";
import { GlowCard } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import type { Project } from "@/types";

export function ProjectCard({ project, index = 0 }: { project: Project; index?: number }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, delay: (index % 3) * 0.08 }}
    >
      <GlowCard className="flex h-full flex-col">
        <div className="flex h-full flex-col">
          <div className="relative aspect-[16/10] overflow-hidden rounded-t-2xl border-b border-border bg-gradient-to-br from-card-2 to-card">
          <div
            className="absolute inset-0 opacity-60"
            style={{
              background:
                "radial-gradient(120% 120% at 0% 0%, color-mix(in oklab, var(--secondary) 22%, transparent), transparent 45%), radial-gradient(120% 120% at 100% 100%, color-mix(in oklab, var(--accent) 22%, transparent), transparent 45%)",
            }}
          />
          <div className="absolute inset-0 grid place-items-center px-6">
            <span className="text-balance text-center text-2xl font-bold tracking-tight text-foreground/80 sm:text-3xl lg:text-4xl">
              {project.title}
            </span>
          </div>
          <div className="absolute left-3 top-3 flex gap-2">
            <Badge tone="secondary">{project.category}</Badge>
            {project.featured && <Badge tone="accent">Featured</Badge>}
          </div>
        </div>

        <div className="flex flex-1 flex-col gap-4 p-6">
          <div className="space-y-1.5">
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-lg font-semibold">{project.title}</h3>
              <span className="text-xs text-muted">{project.year}</span>
            </div>
            <p className="text-sm text-muted">{project.tagline}</p>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {project.stack.slice(0, 4).map((tech) => (
              <span
                key={tech}
                className="rounded-md border border-border bg-card-2 px-2 py-0.5 text-[11px] text-muted"
              >
                {tech}
              </span>
            ))}
            {project.stack.length > 4 && (
              <span className="rounded-md px-2 py-0.5 text-[11px] text-muted">
                +{project.stack.length - 4}
              </span>
            )}
          </div>

          <div className="mt-auto flex items-center justify-between border-t border-border pt-4">
            <Link
              href={`/projects/${project.slug}`}
              className="inline-flex items-center gap-1 text-sm font-medium text-secondary hover:text-foreground"
            >
              Case study <ArrowUpRight className="h-4 w-4" />
            </Link>
            <div className="flex gap-1.5">
              {project.repoUrl && (
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Repository"
                  className="grid h-8 w-8 place-items-center rounded-lg border border-border text-muted hover:text-foreground"
                >
                  <Github className="h-4 w-4" />
                </a>
              )}
              {project.demoUrl && (
                <a
                  href={project.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Live demo"
                  className="grid h-8 w-8 place-items-center rounded-lg border border-border text-muted hover:text-foreground"
                >
                  <ExternalLink className="h-4 w-4" />
                </a>
              )}
            </div>
          </div>
        </div>
        </div>
      </GlowCard>
    </motion.article>
  );
}
