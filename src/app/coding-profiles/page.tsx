import type { Metadata } from "next";
import { ExternalLink, Activity } from "lucide-react";
import { Container } from "@/components/ui/container";
import { PageHeader } from "@/components/shared/page-header";
import { GlowCard, Card } from "@/components/ui/card";
import { Reveal } from "@/components/ui/reveal";
import { ContributionHeatmap } from "@/components/shared/contribution-heatmap";
import { codingProfiles } from "@/data/coding-profiles";

export const metadata: Metadata = {
  title: "Coding Profiles",
  description: "Aggregated stats across GitHub, LeetCode, CodeChef and HackerRank.",
};

export default function CodingProfilesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Proof of work"
        title="Coding profiles dashboard"
        description="A unified view of my competitive programming and open-source footprint across platforms."
      />

      <Container className="space-y-8 pb-10">
        <div className="grid gap-6 md:grid-cols-2">
          {codingProfiles.map((profile, i) => (
            <Reveal key={profile.platform} delay={i * 0.05}>
              <GlowCard className="h-full p-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <span
                      className="grid h-11 w-11 place-items-center rounded-xl font-bold"
                      style={{
                        background: `color-mix(in oklab, ${profile.accent} 18%, transparent)`,
                        color: profile.accent,
                      }}
                    >
                      {profile.platform[0]}
                    </span>
                    <div>
                      <h3 className="font-semibold">{profile.platform}</h3>
                      <p className="text-xs text-muted">@{profile.handle}</p>
                    </div>
                  </div>
                  <a
                    href={profile.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Open ${profile.platform}`}
                    className="grid h-9 w-9 place-items-center rounded-lg border border-border text-muted hover:text-foreground"
                  >
                    <ExternalLink className="h-4 w-4" />
                  </a>
                </div>

                <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3">
                  {profile.stats.map((stat) => (
                    <div
                      key={stat.label}
                      className="rounded-xl border border-border bg-card-2/60 p-3 text-center"
                    >
                      <p className="text-lg font-bold" style={{ color: profile.accent }}>
                        {stat.value}
                      </p>
                      <p className="text-[11px] text-muted">{stat.label}</p>
                    </div>
                  ))}
                </div>
              </GlowCard>
            </Reveal>
          ))}
        </div>

        <Reveal>
          <Card className="p-6">
            <h3 className="mb-4 flex items-center gap-2 font-semibold">
              <Activity className="h-5 w-5 text-secondary" /> Contribution activity
            </h3>
            <ContributionHeatmap />
          </Card>
        </Reveal>
      </Container>
    </>
  );
}
