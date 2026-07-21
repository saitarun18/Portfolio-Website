import type { Metadata } from "next";
import {
  FolderGit2,
  PenLine,
  BadgeCheck,
  Eye,
  Download,
  TrendingUp,
  Users,
  Settings,
  Plus,
} from "lucide-react";
import { Container } from "@/components/ui/container";
import { PageHeader } from "@/components/shared/page-header";
import { GlowCard, Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { projects } from "@/data/projects";
import { blogPosts } from "@/data/blog";
import { certifications } from "@/data/certifications";
import { timeline } from "@/data/timeline";

export const metadata: Metadata = {
  title: "Dashboard",
  description: "Private admin dashboard.",
  robots: { index: false, follow: false },
};

const kpis = [
  { icon: Eye, label: "Profile views", value: "12,480", delta: "+18%" },
  { icon: Download, label: "Resume downloads", value: "342", delta: "+9%" },
  { icon: Users, label: "Unique visitors", value: "8,120", delta: "+12%" },
  { icon: TrendingUp, label: "Avg. session", value: "2m 41s", delta: "+4%" },
];

const manage = [
  { icon: FolderGit2, label: "Projects", count: projects.length, href: "/projects" },
  { icon: PenLine, label: "Blog posts", count: blogPosts.length, href: "/blog" },
  { icon: BadgeCheck, label: "Certifications", count: certifications.length, href: "/certifications" },
];

export default function DashboardPage() {
  return (
    <>
      <PageHeader
        eyebrow="Admin"
        title="Dashboard"
        description="Private control center — manage content and monitor live analytics. (Gate this route with Auth.js in production.)"
      >
        <Badge tone="warning">Protected route · demo view</Badge>
      </PageHeader>

      <Container className="space-y-8 pb-10">
        {/* KPIs */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {kpis.map((kpi) => (
            <GlowCard key={kpi.label} className="p-5">
              <div className="flex items-center justify-between">
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-secondary/15 text-secondary">
                  <kpi.icon className="h-5 w-5" />
                </span>
                <Badge tone="success">{kpi.delta}</Badge>
              </div>
              <p className="mt-4 text-2xl font-bold">{kpi.value}</p>
              <p className="text-xs text-muted">{kpi.label}</p>
            </GlowCard>
          ))}
        </div>

        <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
          {/* Manage content */}
          <Card className="p-6">
            <div className="mb-4 flex items-center justify-between">
              <h3 className="font-semibold">Manage content</h3>
              <Settings className="h-4 w-4 text-muted" />
            </div>
            <div className="space-y-2">
              {manage.map((m) => (
                <div
                  key={m.label}
                  className="flex items-center justify-between rounded-xl border border-border bg-card-2/50 p-4"
                >
                  <div className="flex items-center gap-3">
                    <span className="grid h-10 w-10 place-items-center rounded-lg bg-card text-secondary">
                      <m.icon className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="text-sm font-medium">{m.label}</p>
                      <p className="text-xs text-muted">{m.count} items</p>
                    </div>
                  </div>
                  <button className="inline-flex items-center gap-1 rounded-lg border border-border px-3 py-1.5 text-xs text-muted transition-colors hover:text-foreground">
                    <Plus className="h-3.5 w-3.5" /> New
                  </button>
                </div>
              ))}
            </div>
          </Card>

          {/* Recent activity */}
          <Card className="p-6">
            <h3 className="mb-4 font-semibold">Recent activity</h3>
            <div className="space-y-4">
              {timeline.slice(0, 5).map((event, i) => (
                <div key={i} className="flex items-start gap-3">
                  <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-secondary" />
                  <div>
                    <p className="text-sm">{event.title}</p>
                    <p className="text-xs text-muted">{event.date}</p>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </Container>
    </>
  );
}
