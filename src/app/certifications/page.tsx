import type { Metadata } from "next";
import { BadgeCheck, ExternalLink } from "lucide-react";
import { Container } from "@/components/ui/container";
import { PageHeader } from "@/components/shared/page-header";
import { GlowCard } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Reveal } from "@/components/ui/reveal";
import { certifications } from "@/data/certifications";
import { formatMonthYear } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Certifications",
  description: "Verified professional credentials and certificates.",
};

export default function CertificationsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Credentials"
        title="Certifications"
        description="Verified, up-to-date credentials — each links to an official verification page."
      />

      <Container className="pb-10">
        <div className="grid gap-6 sm:grid-cols-2">
          {certifications.map((cert, i) => (
            <Reveal key={cert.credentialId} delay={i * 0.05}>
              <GlowCard className="h-full p-6">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <span className="grid h-11 w-11 place-items-center rounded-xl bg-success/15 text-success">
                      <BadgeCheck className="h-6 w-6" />
                    </span>
                    <div>
                      <h3 className="font-semibold leading-snug">{cert.title}</h3>
                      <p className="text-sm text-secondary">{cert.issuer}</p>
                    </div>
                  </div>
                </div>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {cert.skills.map((s) => (
                    <Badge key={s} tone="secondary">
                      {s}
                    </Badge>
                  ))}
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-border pt-4 text-sm">
                  <div className="text-muted">
                    <p>{formatMonthYear(`${cert.date}-01`)}</p>
                    <p className="text-xs">ID: {cert.credentialId}</p>
                  </div>
                  <a
                    href={cert.verifyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-medium text-secondary hover:text-foreground"
                  >
                    Verify <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              </GlowCard>
            </Reveal>
          ))}
        </div>
      </Container>
    </>
  );
}
