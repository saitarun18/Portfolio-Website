import type { Metadata } from "next";
import { ExternalLink, BadgeCheck } from "lucide-react";
import { Container } from "@/components/ui/container";
import { PageHeader } from "@/components/shared/page-header";
import { GlowCard } from "@/components/ui/card";
import { Reveal } from "@/components/ui/reveal";
import { codingProfiles } from "@/data/coding-profiles";

export const metadata: Metadata = {
  title: "Coding Profiles",
  description: "My verified profiles across GitHub, LeetCode, CodeChef, Codeforces and HackerRank.",
};

export default function CodingProfilesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Proof of work"
        title="Coding profiles"
        description="Verified links to my open-source and competitive-programming footprint across platforms."
      />

      <Container className="pb-10">
        <div className="grid gap-6 md:grid-cols-2">
          {codingProfiles.map((profile, i) => (
            <Reveal key={profile.platform} delay={i * 0.05}>
              <a
                href={profile.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group block h-full focus:outline-none"
              >
                <GlowCard className="flex h-full flex-col p-6">
                  <div className="flex items-start justify-between gap-3">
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
                    <span
                      className="inline-flex items-center gap-1 rounded-full border border-border bg-card-2/60 px-2.5 py-1 text-[11px] text-muted"
                      style={{ color: profile.accent }}
                    >
                      <BadgeCheck className="h-3.5 w-3.5" /> Verified
                    </span>
                  </div>

                  <p className="mt-4 text-sm text-muted">{profile.note}</p>

                  <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-secondary transition-colors group-hover:text-foreground">
                    View profile <ExternalLink className="h-4 w-4" />
                  </span>
                </GlowCard>
              </a>
            </Reveal>
          ))}
        </div>
      </Container>
    </>
  );
}
