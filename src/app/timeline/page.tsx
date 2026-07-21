import type { Metadata } from "next";
import Link from "next/link";
import {
  GitCommitHorizontal,
  Rocket,
  PenLine,
  BadgeCheck,
  Trophy,
  Flag,
  ArrowUpRight,
} from "lucide-react";
import { Container } from "@/components/ui/container";
import { PageHeader } from "@/components/shared/page-header";
import { Reveal } from "@/components/ui/reveal";
import { timeline } from "@/data/timeline";
import type { TimelineEvent } from "@/types";
import { formatMonthYear } from "@/lib/utils";

const iconMap: Record<TimelineEvent["type"], React.ElementType> = {
  commit: GitCommitHorizontal,
  project: Rocket,
  blog: PenLine,
  certificate: BadgeCheck,
  hackathon: Trophy,
  milestone: Flag,
};

const colorMap: Record<TimelineEvent["type"], string> = {
  commit: "var(--secondary)",
  project: "var(--primary)",
  blog: "var(--accent)",
  certificate: "var(--success)",
  hackathon: "var(--warning)",
  milestone: "var(--secondary)",
};

export const metadata: Metadata = {
  title: "Timeline",
  description: "A live feed of commits, launches, posts and milestones.",
};

export default function TimelinePage() {
  return (
    <>
      <PageHeader
        eyebrow="Activity"
        title="Live activity feed"
        description="Everything I'm shipping — commits, launches, writing, wins and milestones in one stream."
      />

      <Container className="pb-10">
        <div className="relative space-y-6 border-l border-border pl-8">
          {timeline.map((event, i) => {
            const Icon = iconMap[event.type];
            const color = colorMap[event.type];
            return (
              <Reveal key={`${event.title}-${i}`} delay={i * 0.04}>
                <div className="relative">
                  <span
                    className="absolute -left-[42px] grid h-7 w-7 place-items-center rounded-full border-2 border-background"
                    style={{ background: `color-mix(in oklab, ${color} 20%, var(--card))`, color }}
                  >
                    <Icon className="h-3.5 w-3.5" />
                  </span>
                  <div className="rounded-2xl border border-border bg-card/60 p-5">
                    <div className="flex items-center justify-between gap-3">
                      <span className="text-xs uppercase tracking-wider" style={{ color }}>
                        {event.type}
                      </span>
                      <span className="text-xs text-muted">
                        {formatMonthYear(event.date)}
                      </span>
                    </div>
                    <h3 className="mt-1.5 font-semibold">
                      {event.href ? (
                        <Link
                          href={event.href}
                          className="inline-flex items-center gap-1 hover:text-secondary"
                        >
                          {event.title} <ArrowUpRight className="h-4 w-4" />
                        </Link>
                      ) : (
                        event.title
                      )}
                    </h3>
                    <p className="mt-1 text-sm text-muted">{event.description}</p>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </>
  );
}
