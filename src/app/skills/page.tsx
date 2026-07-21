import type { Metadata } from "next";
import { Container } from "@/components/ui/container";
import { PageHeader } from "@/components/shared/page-header";
import { SkillBars } from "@/components/sections/skill-bars";

export const metadata: Metadata = {
  title: "Skills",
  description: "Interactive skill tree across frontend, backend, cloud and AI.",
};

export default function SkillsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Capabilities"
        title="Skills & expertise"
        description="A living map of what I work with — depth measured by years and projects shipped, not buzzwords."
      />
      <Container className="pb-10">
        <SkillBars />
      </Container>
    </>
  );
}
