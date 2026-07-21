import type { Metadata } from "next";
import { ExternalLink } from "lucide-react";
import { Container } from "@/components/ui/container";
import { PageHeader } from "@/components/shared/page-header";
import { GlowCard } from "@/components/ui/card";
import { Reveal } from "@/components/ui/reveal";
import { experience } from "@/data/experience";

export const metadata: Metadata = {
  title: "Experience",
  description: "Roles, impact and the stacks I've shipped with.",
};

export default function ExperiencePage() {
  return (
    <>
      <PageHeader
        eyebrow="Career"
        title="Experience & impact"
        description="Where I've worked, what I owned, and the outcomes I drove."
      />

      <Container className="pb-10">
        <div className="space-y-6">
          {experience.map((job, i) => (
            <Reveal key={`${job.company}-${job.start}`} delay={i * 0.05}>
              <GlowCard className="p-6 sm:p-8">
                <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <h3 className="text-lg font-semibold">
                      {job.role}
                      {job.companyUrl ? (
                        <a
                          href={job.companyUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="ml-2 inline-flex items-center gap-1 text-secondary hover:text-foreground"
                        >
                          {job.company} <ExternalLink className="h-3.5 w-3.5" />
                        </a>
                      ) : (
                        <span className="ml-2 text-secondary">{job.company}</span>
                      )}
                    </h3>
                    <p className="text-sm text-muted">{job.location}</p>
                  </div>
                  <span className="rounded-full border border-border bg-card-2 px-3 py-1 text-xs text-muted">
                    {job.start} — {job.end}
                  </span>
                </div>

                <p className="mt-4 text-muted">{job.summary}</p>

                {job.projects ? (
                  <div className="mt-5 space-y-5">
                    {job.projects.map((project) => (
                      <div key={project.name}>
                        <h4 className="text-sm font-semibold text-foreground">
                          {project.name}
                        </h4>
                        <ul className="mt-2 space-y-2">
                          {project.highlights.map((h) => (
                            <li key={h} className="flex gap-2.5 text-sm text-muted">
                              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-secondary" />
                              {h}
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                ) : (
                  <ul className="mt-4 space-y-2">
                    {job.highlights?.map((h) => (
                      <li key={h} className="flex gap-2.5 text-sm text-muted">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-secondary" />
                        {h}
                      </li>
                    ))}
                  </ul>
                )}

                <div className="mt-5 flex flex-wrap gap-1.5">
                  {job.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-border bg-card-2 px-2 py-0.5 text-[11px] text-muted"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </GlowCard>
            </Reveal>
          ))}
        </div>
      </Container>
    </>
  );
}
