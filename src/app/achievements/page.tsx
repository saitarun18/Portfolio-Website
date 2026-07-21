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
  { icon: Trophy, title: "Global Rank 58 — CSS Battle", detail: "Ranked 58 out of 250,000 developers worldwide (August 2022).", accent: "var(--warning)" },
  { icon: Medal, title: "2nd place — Linux, Bash & Git Workshop", detail: "IEEE Computer Society, Summer Tech Fest 2022 at IIIT Dharwad.", accent: "var(--secondary)" },
  { icon: Star, title: "3★ on CodeChef", detail: "Achieved a 3-star competitive-programming rating.", accent: "var(--accent)" },
  { icon: Award, title: "Google Cloud Facilitator Program", detail: "Earned Google goodies for completing program milestones.", accent: "var(--primary)" },
  { icon: Medal, title: "6× Stakeholder Shout-outs", detail: "Recognized six times for on-time milestone delivery at work.", accent: "var(--success)" },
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
