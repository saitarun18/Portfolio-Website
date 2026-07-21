import type { Metadata } from "next";
import { GitFork, ExternalLink } from "lucide-react";
import { Container } from "@/components/ui/container";
import { PageHeader } from "@/components/shared/page-header";
import { GlowCard } from "@/components/ui/card";
import { Reveal } from "@/components/ui/reveal";

export const metadata: Metadata = {
  title: "Open Source",
  description: "Open-source projects and contributions.",
};

export default function OpenSourcePage() {
  return (
    <>
      <PageHeader
        eyebrow="Community"
        title="Open source"
        description="Projects I maintain and contributions I've made to the ecosystem."
      />

      <Container className="pb-10">
        <Reveal>
          <GlowCard className="mx-auto flex max-w-xl flex-col items-center gap-4 p-10 text-center">
            <span className="grid h-14 w-14 place-items-center rounded-2xl bg-secondary/15 text-secondary">
              <GitFork className="h-7 w-7" />
            </span>
            <h3 className="text-xl font-semibold">Coming soon</h3>
            <p className="text-sm text-muted">
              I&apos;m curating my open-source projects and contributions — check back
              shortly. In the meantime, my latest work lives on GitHub.
            </p>
            <a
              href="https://github.com/saitarun18"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-card-2 px-4 py-2 text-sm font-medium transition-colors hover:text-secondary"
            >
              <GitFork className="h-4 w-4" /> View my GitHub{" "}
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </GlowCard>
        </Reveal>
      </Container>
    </>
  );
}
