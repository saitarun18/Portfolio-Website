import type { Metadata } from "next";
import { Trophy, Medal, Star, Award } from "lucide-react";
import { Container } from "@/components/ui/container";
import { PageHeader } from "@/components/shared/page-header";
import { GlowCard } from "@/components/ui/card";
import { Reveal } from "@/components/ui/reveal";

export const metadata: Metadata = {
  title: "Achievements",
  description: "Awards, wins and recognition.",
};

const achievements = [
  { icon: Trophy, title: "1st place — AI Buildathon 2025", detail: "Built a multi-modal RAG assistant in 48 hours, beating 120+ teams.", accent: "var(--warning)" },
  { icon: Medal, title: "Top 1% — LeetCode Global", detail: "Contest rating of 2015 across 40+ rated contests.", accent: "var(--secondary)" },
  { icon: Star, title: "3.4K+ GitHub stars", detail: "Open-source design system adopted by teams worldwide.", accent: "var(--accent)" },
  { icon: Award, title: "Awwwards Honorable Mention", detail: "Recognized for a WebGL portfolio experience.", accent: "var(--primary)" },
  { icon: Trophy, title: "Employee of the Quarter", detail: "For leading a critical performance initiative.", accent: "var(--success)" },
  { icon: Medal, title: "Speaker — Regional JS Meetup", detail: "Talk on type-safe full-stack architecture.", accent: "var(--secondary)" },
];

export default function AchievementsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Recognition"
        title="Achievements & wins"
        description="Moments of recognition from competitions, community and work."
      />

      <Container className="pb-10">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {achievements.map((a, i) => (
            <Reveal key={a.title} delay={(i % 3) * 0.06}>
              <GlowCard className="h-full p-6">
                <span
                  className="grid h-12 w-12 place-items-center rounded-xl"
                  style={{ background: `color-mix(in oklab, ${a.accent} 18%, transparent)`, color: a.accent }}
                >
                  <a.icon className="h-6 w-6" />
                </span>
                <h3 className="mt-4 font-semibold">{a.title}</h3>
                <p className="mt-1.5 text-sm text-muted">{a.detail}</p>
              </GlowCard>
            </Reveal>
          ))}
        </div>
      </Container>
    </>
  );
}
