import type { Metadata } from "next";
import { Download, Mail, MapPin, Globe } from "lucide-react";
import { Container } from "@/components/ui/container";
import { PageHeader } from "@/components/shared/page-header";
import { Card } from "@/components/ui/card";
import { ButtonLink } from "@/components/ui/button";
import { experience, education, coreStrengths } from "@/data/experience";
import { skillGroups } from "@/data/skills";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Resume",
  description: "Interactive resume with downloadable PDF.",
};

export default function ResumePage() {
  return (
    <>
      <PageHeader
        eyebrow="CV"
        title="Interactive resume"
        description="The concise version — download the PDF or browse below."
      >
        <ButtonLink href={siteConfig.resumeUrl} variant="glow">
          <Download className="h-4 w-4" /> Download PDF
        </ButtonLink>
      </PageHeader>

      <Container className="pb-10">
        <Card className="p-6 sm:p-10">
          {/* Header */}
          <div className="flex flex-col gap-2 border-b border-border pb-6">
            <h2 className="text-2xl font-bold">{siteConfig.name}</h2>
            <p className="text-secondary">{siteConfig.role}</p>
            <div className="mt-1 flex flex-wrap gap-4 text-sm text-muted">
              <span className="inline-flex items-center gap-1.5">
                <Mail className="h-4 w-4" /> {siteConfig.email}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-4 w-4" /> {siteConfig.location}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Globe className="h-4 w-4" /> {siteConfig.url.replace(/^https?:\/\//, "")}
              </span>
            </div>
          </div>

          <div className="grid gap-10 pt-8 lg:grid-cols-[2fr_1fr]">
            <div className="space-y-8">
              <ResumeSection title="Experience">
                <div className="space-y-6">
                  {experience.map((job) => (
                    <div key={`${job.company}-${job.start}`}>
                      <div className="flex items-baseline justify-between gap-3">
                        <h4 className="font-semibold">
                          {job.role} · <span className="text-secondary">{job.company}</span>
                        </h4>
                        <span className="whitespace-nowrap text-xs text-muted">
                          {job.start} — {job.end}
                        </span>
                      </div>
                      <ul className="mt-2 space-y-1.5">
                        {job.projects
                          ? job.projects.map((project) => (
                              <li key={project.name} className="text-sm">
                                <p className="font-medium text-foreground">{project.name}</p>
                                <ul className="mt-1 space-y-1.5">
                                  {project.highlights.map((h) => (
                                    <li key={h} className="flex gap-2 text-sm text-muted">
                                      <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-secondary" />
                                      {h}
                                    </li>
                                  ))}
                                </ul>
                              </li>
                            ))
                          : job.highlights?.map((h) => (
                              <li key={h} className="flex gap-2 text-sm text-muted">
                                <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-secondary" />
                                {h}
                              </li>
                            ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </ResumeSection>

              <ResumeSection title="Education">
                {education.map((ed) => (
                  <div key={ed.school} className="flex items-baseline justify-between gap-3">
                    <div>
                      <h4 className="font-semibold">{ed.school}</h4>
                      <p className="text-sm text-secondary">{ed.degree}</p>
                    </div>
                    <span className="whitespace-nowrap text-xs text-muted">
                      {ed.start} — {ed.end}
                    </span>
                  </div>
                ))}
              </ResumeSection>
            </div>

            <div className="space-y-8">
              <ResumeSection title="Core strengths">
                <ul className="space-y-1.5 text-sm text-muted">
                  {coreStrengths.map((s) => (
                    <li key={s}>• {s}</li>
                  ))}
                </ul>
              </ResumeSection>

              <ResumeSection title="Top skills">
                <div className="flex flex-wrap gap-1.5">
                  {skillGroups.flatMap((g) => g.skills.slice(0, 2)).map((s) => (
                    <span
                      key={s.name}
                      className="rounded-md border border-border bg-card-2 px-2 py-0.5 text-xs text-muted"
                    >
                      {s.name}
                    </span>
                  ))}
                </div>
              </ResumeSection>
            </div>
          </div>
        </Card>
      </Container>
    </>
  );
}

function ResumeSection({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section>
      <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-secondary">
        {title}
      </h3>
      {children}
    </section>
  );
}
