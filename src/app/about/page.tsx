import type { Metadata } from "next";
import { Target, Eye, GraduationCap, Briefcase, Sparkles } from "lucide-react";
import { Container } from "@/components/ui/container";
import { PageHeader } from "@/components/shared/page-header";
import { GlowCard, Card } from "@/components/ui/card";
import { Reveal } from "@/components/ui/reveal";
import { Badge } from "@/components/ui/badge";
import { experience, education, coreStrengths, values } from "@/data/experience";

export const metadata: Metadata = {
  title: "About",
  description: "Biography, mission, values, education and career journey.",
};

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="About"
        title="The story behind the code"
        description="Engineer, builder and lifelong learner focused on crafting premium, human-centered software."
      />

      <Container className="space-y-20 pb-10">
        {/* Bio + mission/vision */}
        <div className="grid gap-6 lg:grid-cols-3">
          <Reveal className="lg:col-span-2">
            <GlowCard className="h-full p-8">
              <h3 className="text-xl font-semibold">Biography</h3>
              <div className="mt-4 space-y-4 text-muted">
                <p>
                  I&apos;m a software engineer specializing in data &amp; ML platform
                  engineering. Working as a LinkedIn supplier via MAQ Software, I
                  migrate large-scale real-time systems and build automation that
                  turns manual, one-off processes into pipelines that scale — most
                  recently moving 1,400+ streaming jobs from Samza to Flink on
                  Kubernetes and automating TensorFlow→PyTorch migration across 100+
                  models.
                </p>
                <p>
                  I hold a B.Tech in Computer Science from IIIT Dharwad, co-authored
                  a published meta-analysis in the Journal of Child Protection and
                  Practice (Elsevier), and enjoy competitive programming. I care about
                  reliable data pipelines, observability, and the automation that lets
                  teams ship faster with confidence.
                </p>
              </div>
            </GlowCard>
          </Reveal>

          <div className="grid gap-6">
            <Reveal delay={0.05}>
              <Card className="p-6">
                <Target className="h-6 w-6 text-secondary" />
                <h4 className="mt-3 font-semibold">Mission</h4>
                <p className="mt-1.5 text-sm text-muted">
                  Build software that respects people&apos;s time and elevates their
                  work.
                </p>
              </Card>
            </Reveal>
            <Reveal delay={0.1}>
              <Card className="p-6">
                <Eye className="h-6 w-6 text-accent" />
                <h4 className="mt-3 font-semibold">Vision</h4>
                <p className="mt-1.5 text-sm text-muted">
                  A career of shipping products that are as delightful as they are
                  dependable.
                </p>
              </Card>
            </Reveal>
          </div>
        </div>

        {/* Core strengths */}
        <div>
          <h3 className="mb-6 flex items-center gap-2 text-xl font-semibold">
            <Sparkles className="h-5 w-5 text-secondary" /> Core strengths
          </h3>
          <div className="flex flex-wrap gap-2.5">
            {coreStrengths.map((s) => (
              <Badge key={s} tone="secondary" className="px-4 py-2 text-sm">
                {s}
              </Badge>
            ))}
          </div>
        </div>

        {/* Values */}
        <div>
          <h3 className="mb-6 text-xl font-semibold">What I value</h3>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v, i) => (
              <Reveal key={v.title} delay={i * 0.05}>
                <Card className="h-full p-6">
                  <span className="text-sm font-semibold text-secondary">
                    0{i + 1}
                  </span>
                  <h4 className="mt-2 font-semibold">{v.title}</h4>
                  <p className="mt-1.5 text-sm text-muted">{v.detail}</p>
                </Card>
              </Reveal>
            ))}
          </div>
        </div>

        {/* Experience timeline */}
        <div className="grid gap-10 lg:grid-cols-2">
          <div>
            <h3 className="mb-6 flex items-center gap-2 text-xl font-semibold">
              <Briefcase className="h-5 w-5 text-secondary" /> Experience
            </h3>
            <div className="relative space-y-6 border-l border-border pl-6">
              {experience.map((job) => (
                <Reveal key={`${job.company}-${job.start}`}>
                  <div className="relative">
                    <span className="absolute -left-[27px] top-1.5 h-3 w-3 rounded-full border-2 border-background bg-secondary" />
                    <p className="text-xs text-muted">
                      {job.start} — {job.end} · {job.location}
                    </p>
                    <h4 className="mt-1 font-semibold">
                      {job.role} · <span className="text-secondary">{job.company}</span>
                    </h4>
                    <p className="mt-1 text-sm text-muted">{job.summary}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          <div>
            <h3 className="mb-6 flex items-center gap-2 text-xl font-semibold">
              <GraduationCap className="h-5 w-5 text-accent" /> Education
            </h3>
            <div className="relative space-y-6 border-l border-border pl-6">
              {education.map((ed) => (
                <Reveal key={ed.school}>
                  <div className="relative">
                    <span className="absolute -left-[27px] top-1.5 h-3 w-3 rounded-full border-2 border-background bg-accent" />
                    <p className="text-xs text-muted">
                      {ed.start} — {ed.end}
                    </p>
                    <h4 className="mt-1 font-semibold">{ed.school}</h4>
                    <p className="text-sm text-secondary">{ed.degree}</p>
                    <p className="mt-1 text-sm text-muted">{ed.detail}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </>
  );
}
