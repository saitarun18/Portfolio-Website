import type { Metadata } from "next";
import Link from "next/link";
import { Clock, ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/container";
import { PageHeader } from "@/components/shared/page-header";
import { GlowCard } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Reveal } from "@/components/ui/reveal";
import { blogPosts } from "@/data/blog";
import { formatMonthYear } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Blog",
  description: "Articles on engineering, performance, design systems and AI.",
};

export default function BlogPage() {
  return (
    <>
      <PageHeader
        eyebrow="Writing"
        title="Blog & notes"
        description="Deep-dives and short notes on what I'm learning and building."
      />

      <Container className="pb-10">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {blogPosts.map((post, i) => (
            <Reveal key={post.slug} delay={(i % 3) * 0.06}>
              <Link href={`/blog/${post.slug}`} className="block h-full">
                <GlowCard className="flex h-full flex-col p-6">
                  <div className="flex items-center gap-2 text-xs text-muted">
                    <span>{formatMonthYear(post.date)}</span>
                    <span>·</span>
                    <span className="inline-flex items-center gap-1">
                      <Clock className="h-3 w-3" /> {post.readingMinutes} min
                    </span>
                  </div>
                  <h3 className="mt-3 text-lg font-semibold leading-snug">
                    {post.title}
                  </h3>
                  <p className="mt-2 flex-1 text-sm text-muted">{post.excerpt}</p>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {post.tags.map((t) => (
                      <Badge key={t} tone="secondary">
                        {t}
                      </Badge>
                    ))}
                  </div>
                  <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-secondary">
                    Read article <ArrowUpRight className="h-4 w-4" />
                  </span>
                </GlowCard>
              </Link>
            </Reveal>
          ))}
        </div>
      </Container>
    </>
  );
}
