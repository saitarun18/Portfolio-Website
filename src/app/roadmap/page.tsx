import type { Metadata } from "next";
import { CheckCircle2, CircleDot, Circle } from "lucide-react";
import { Container } from "@/components/ui/container";
import { PageHeader } from "@/components/shared/page-header";
import { Card } from "@/components/ui/card";
import { Reveal } from "@/components/ui/reveal";
import { roadmap, roadmapTracks } from "@/data/roadmap";
import type { RoadmapItem } from "@/types";

export const metadata: Metadata = {
  title: "Roadmap",
  description: "My learning roadmap across frontend, backend, cloud, AI and more.",
};

const statusConfig: Record<
  RoadmapItem["status"],
  { icon: React.ElementType; label: string; className: string }
> = {
  completed: { icon: CheckCircle2, label: "Completed", className: "text-success" },
  current: { icon: CircleDot, label: "In progress", className: "text-secondary" },
  planned: { icon: Circle, label: "Planned", className: "text-muted" },
};

export default function RoadmapPage() {
  return (
    <>
      <PageHeader
        eyebrow="Growth"
        title="Learning roadmap"
        description="How I'm deliberately leveling up — what's done, what's in flight, and what's next."
      />

      <Container className="pb-10">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {roadmapTracks.map((track, ti) => {
            const items = roadmap.filter((r) => r.track === track);
            if (items.length === 0) return null;
            return (
              <Reveal key={track} delay={ti * 0.05}>
                <Card className="h-full p-6">
                  <h3 className="mb-4 font-semibold">{track}</h3>
                  <ul className="space-y-3">
                    {items.map((item) => {
                      const cfg = statusConfig[item.status];
                      return (
                        <li key={item.title} className="flex items-start gap-2.5">
                          <cfg.icon className={`mt-0.5 h-4 w-4 shrink-0 ${cfg.className}`} />
                          <div>
                            <p className="text-sm">{item.title}</p>
                            <p className={`text-xs ${cfg.className}`}>{cfg.label}</p>
                          </div>
                        </li>
                      );
                    })}
                  </ul>
                </Card>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </>
  );
}
