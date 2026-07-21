import type { Metadata } from "next";
import { FlaskConical, FileText, ExternalLink } from "lucide-react";
import { Container } from "@/components/ui/container";
import { PageHeader } from "@/components/shared/page-header";
import { GlowCard } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Reveal } from "@/components/ui/reveal";

export const metadata: Metadata = {
  title: "Research",
  description: "Papers, experiments and technical write-ups.",
};

const research = [
  {
    title: "Meta-analysis on Children's Cognitive Development & Financial Healthcare",
    venue: "Journal of Child Protection and Practice · Elsevier · 2024",
    abstract:
      "A systematic literature review and meta-analysis of public-health studies (PubMed, Web of Science) using Review Manager, with meta-regression and Egger regression performed in Python. The analysis revealed a significant improvement in children's cognitive and physical abilities. Published by Elsevier on behalf of the International Society for Prevention of Child Abuse and Neglect (Ref. CHIPRO 100110). Guided by Dr. Ramesh Athe.",
    tags: ["Meta-analysis", "Public Health", "Python", "Machine Learning"],
    url: "https://www.researchgate.net/publication/389132072_Meta_analysis_approach_on_social_protection_of_children%27s_cognitive_development_and_Finance_Health_Care_through_randomized_controlled_trials",
  },
];

export default function ResearchPage() {
  return (
    <>
      <PageHeader
        eyebrow="Exploration"
        title="Research & experiments"
        description="Where I push past the day-to-day — papers, prototypes and technical deep-dives."
      />

      <Container className="pb-10">
        <div className="space-y-6">
          {research.map((item, i) => (
            <Reveal key={item.title} delay={i * 0.05}>
              <GlowCard className="p-6 sm:p-8">
                <div className="flex items-start gap-4">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-accent/15 text-accent">
                    <FlaskConical className="h-5 w-5" />
                  </span>
                  <div className="flex-1">
                    <p className="text-xs text-muted">{item.venue}</p>
                    <h3 className="mt-1 text-lg font-semibold">{item.title}</h3>
                    <p className="mt-2 text-sm text-muted">{item.abstract}</p>
                    <div className="mt-4 flex flex-wrap items-center gap-2">
                      {item.tags.map((t) => (
                        <Badge key={t} tone="accent">
                          {t}
                        </Badge>
                      ))}
                      <a
                        href={item.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="ml-auto inline-flex items-center gap-1 text-sm font-medium text-secondary hover:text-foreground"
                      >
                        <FileText className="h-4 w-4" /> Read <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    </div>
                  </div>
                </div>
              </GlowCard>
            </Reveal>
          ))}
        </div>
      </Container>
    </>
  );
}
