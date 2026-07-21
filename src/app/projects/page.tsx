import type { Metadata } from "next";
import { Container } from "@/components/ui/container";
import { PageHeader } from "@/components/shared/page-header";
import { ProjectsExplorer } from "@/components/sections/projects-explorer";

export const metadata: Metadata = {
  title: "Projects",
  description: "Case studies and demos across web, mobile, AI and systems.",
};

export default function ProjectsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Portfolio"
        title="Things I've built"
        description="Filter by category or search to explore case studies, live demos and source."
      />
      <Container className="pb-10">
        <ProjectsExplorer />
      </Container>
    </>
  );
}
