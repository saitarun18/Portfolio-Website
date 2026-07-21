import { ArrowRight, Calendar } from "lucide-react";
import { Container } from "@/components/ui/container";
import { ButtonLink } from "@/components/ui/button";
import { siteConfig } from "@/config/site";

export function CtaSection() {
  return (
    <section className="relative py-20">
      <Container>
        <div className="border-glow relative overflow-hidden rounded-3xl border border-border bg-card/70 px-6 py-16 text-center backdrop-blur-sm sm:px-16">
          <div className="pointer-events-none absolute inset-0 bg-grid opacity-30" />
          <div className="pointer-events-none absolute -top-20 left-1/2 h-64 w-64 -translate-x-1/2 rounded-full bg-accent/20 blur-[100px]" />
          <div className="relative mx-auto max-w-2xl space-y-6">
            <h2 className="text-balance text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">
              Let&apos;s build something{" "}
              <span className="text-gradient">exceptional</span> together
            </h2>
            <p className="text-pretty text-muted sm:text-lg">
              Whether you&apos;re hiring, collaborating, or just want to talk shop —
              my inbox is always open.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3">
              <ButtonLink href="/contact" variant="glow" size="lg">
                Get in touch <ArrowRight className="h-4 w-4" />
              </ButtonLink>
              <ButtonLink href={siteConfig.calendarUrl} variant="secondary" size="lg">
                <Calendar className="h-4 w-4" /> Book a call
              </ButtonLink>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
