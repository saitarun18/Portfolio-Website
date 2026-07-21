import type { Metadata } from "next";
import { GitFork, Star, GitPullRequest, ExternalLink } from "lucide-react";
import { Container } from "@/components/ui/container";
import { PageHeader } from "@/components/shared/page-header";
import { GlowCard } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Reveal } from "@/components/ui/reveal";

export const metadata: Metadata = {
  title: "Open Source",
  description: "Open-source projects and contributions.",
};

const contributions = [
  {
    repo: "your-username/atlas",
    role: "Author & maintainer",
    description: "Accessible, themeable React component library with 60+ primitives.",
    stars: "3.4K",
    prs: 420,
    language: "TypeScript",
    url: "https://github.com/your-username/atlas",
  },
  {
    repo: "vercel/next.js",
    role: "Contributor",
    description: "Fixed an App Router edge-case in streaming metadata resolution.",
    stars: "128K",
    prs: 3,
    language: "TypeScript",
    url: "https://github.com/vercel/next.js",
  },
  {
    repo: "prisma/prisma",
    role: "Contributor",
    description: "Improved error messages for connection pooling under load.",
    stars: "40K",
    prs: 2,
    language: "TypeScript",
    url: "https://github.com/prisma/prisma",
  },
  {
    repo: "your-username/forge-ci",
    role: "Author",
    description: "Distributed CI runner with content-addressed caching.",
    stars: "820",
    prs: 96,
    language: "Go",
    url: "https://github.com/your-username/forge-ci",
  },
];

export default function OpenSourcePage() {
  return (
    <>
      <PageHeader
        eyebrow="Community"
        title="Open source"
        description="Projects I maintain and contributions I've made to the ecosystem."
      />

      <Container className="pb-10">
        <div className="grid gap-6 md:grid-cols-2">
          {contributions.map((c, i) => (
            <Reveal key={c.repo} delay={(i % 2) * 0.06}>
              <GlowCard className="h-full p-6">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <span className="grid h-11 w-11 place-items-center rounded-xl bg-secondary/15 text-secondary">
                      <GitFork className="h-5 w-5" />
                    </span>
                    <div>
                      <a
                        href={c.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-semibold hover:text-secondary"
                      >
                        {c.repo} <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                      <p className="text-xs text-secondary">{c.role}</p>
                    </div>
                  </div>
                  <Badge>{c.language}</Badge>
                </div>

                <p className="mt-4 text-sm text-muted">{c.description}</p>

                <div className="mt-5 flex items-center gap-4 border-t border-border pt-4 text-sm text-muted">
                  <span className="inline-flex items-center gap-1.5">
                    <Star className="h-4 w-4 text-warning" /> {c.stars}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <GitPullRequest className="h-4 w-4 text-accent" /> {c.prs} PRs
                  </span>
                </div>
              </GlowCard>
            </Reveal>
          ))}
        </div>
      </Container>
    </>
  );
}
