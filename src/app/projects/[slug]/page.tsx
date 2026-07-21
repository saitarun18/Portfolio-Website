import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  Github,
  ExternalLink,
  Target,
  Lightbulb,
  Network,
  TriangleAlert,
  Check,
} from "lucide-react";
import { Container } from "@/components/ui/container";
import { GlowCard, Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ButtonLink } from "@/components/ui/button";
import { projects, getProject } from "@/data/projects";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return { title: "Project not found" };
  return {
    title: project.title,
    description: project.description,
    openGraph: { title: project.title, description: project.description },
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  return (
    <Container className="pt-32 pb-10 sm:pt-36">
      <Link
        href="/projects"
        className="inline-flex items-center gap-1.5 text-sm text-muted transition-colors hover:text-foreground"
      >
        <ArrowLeft className="h-4 w-4" /> All projects
      </Link>

      {/* Hero */}
      <div className="mt-6 flex flex-col gap-4">
        <div className="flex flex-wrap items-center gap-2">
          <Badge tone="secondary">{project.category}</Badge>
          <span className="text-sm text-muted">{project.year}</span>
        </div>
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
          {project.title}
        </h1>
        <p className="max-w-2xl text-lg text-muted">{project.tagline}</p>
        <div className="flex flex-wrap gap-3 pt-2">
          {project.demoUrl && (
            <ButtonLink href={project.demoUrl} variant="glow">
              <ExternalLink className="h-4 w-4" /> Live demo
            </ButtonLink>
          )}
          {project.repoUrl && (
            <ButtonLink href={project.repoUrl} variant="secondary">
              <Github className="h-4 w-4" /> Source code
            </ButtonLink>
          )}
        </div>
      </div>

      {/* Cover */}
      <div className="relative mt-10 aspect-[16/10] overflow-hidden rounded-3xl border border-border bg-gradient-to-br from-card-2 to-card sm:aspect-video lg:aspect-[21/9]">
        <div
          className="absolute inset-0 opacity-70"
          style={{
            background:
              "radial-gradient(120% 120% at 0% 0%, color-mix(in oklab, var(--secondary) 25%, transparent), transparent 45%), radial-gradient(120% 120% at 100% 100%, color-mix(in oklab, var(--accent) 25%, transparent), transparent 45%)",
          }}
        />
        <div className="absolute inset-0 grid place-items-center px-4">
          <span className="text-balance text-center text-3xl font-bold tracking-tight sm:text-5xl lg:text-7xl">
            {project.title}
          </span>
        </div>
      </div>

      {/* Metrics */}
      <div className="mt-8 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-3">
        {project.metrics.map((m) => (
          <div key={m.label} className="bg-card/80 p-6 text-center">
            <p className="text-2xl font-bold text-gradient">{m.value}</p>
            <p className="mt-1 text-xs text-muted">{m.label}</p>
          </div>
        ))}
      </div>

      {/* Body */}
      <div className="mt-12 grid gap-8 lg:grid-cols-3">
        <div className="space-y-8 lg:col-span-2">
          <Section icon={Target} title="Problem" accent="var(--secondary)">
            <p className="text-muted">{project.problem}</p>
          </Section>
          <Section icon={Lightbulb} title="Solution" accent="var(--accent)">
            <p className="text-muted">{project.solution}</p>
          </Section>
          <Section icon={Network} title="Architecture" accent="var(--primary)">
            <Card className="p-5 font-mono text-sm text-muted">
              {project.architecture}
            </Card>
          </Section>
          <Section icon={TriangleAlert} title="Key challenges" accent="var(--warning)">
            <ul className="space-y-2">
              {project.challenges.map((c) => (
                <li key={c} className="flex gap-2.5 text-muted">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-warning" />
                  {c}
                </li>
              ))}
            </ul>
          </Section>
        </div>

        {/* Sidebar */}
        <aside className="space-y-6">
          <GlowCard className="p-6">
            <h3 className="font-semibold">Tech stack</h3>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-md border border-border bg-card-2 px-2 py-1 text-xs text-muted"
                >
                  {tech}
                </span>
              ))}
            </div>
          </GlowCard>

          <GlowCard className="p-6">
            <h3 className="font-semibold">Highlights</h3>
            <ul className="mt-3 space-y-2">
              {project.features.map((f) => (
                <li key={f} className="flex gap-2 text-sm text-muted">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-success" />
                  {f}
                </li>
              ))}
            </ul>
          </GlowCard>
        </aside>
      </div>
    </Container>
  );
}

function Section({
  icon: Icon,
  title,
  accent,
  children,
}: {
  icon: React.ElementType;
  title: string;
  accent: string;
  children: React.ReactNode;
}) {
  return (
    <section>
      <h2 className="mb-3 flex items-center gap-2 text-xl font-semibold">
        <Icon className="h-5 w-5" style={{ color: accent }} />
        {title}
      </h2>
      {children}
    </section>
  );
}
