import type { Metadata } from "next";
import { Mail, MapPin, Calendar, Github, Linkedin, Twitter, MessageCircle } from "lucide-react";
import { Container } from "@/components/ui/container";
import { PageHeader } from "@/components/shared/page-header";
import { GlowCard, Card } from "@/components/ui/card";
import { ContactForm } from "@/components/shared/contact-form";
import { siteConfig, socialLinks } from "@/config/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch — hiring, collaboration or just to say hi.",
};

const channels = [
  { icon: Mail, label: "Email", value: siteConfig.email, href: socialLinks.email },
  { icon: Github, label: "GitHub", value: "@your-username", href: socialLinks.github },
  { icon: Linkedin, label: "LinkedIn", value: "in/your-username", href: socialLinks.linkedin },
  { icon: Twitter, label: "Twitter", value: siteConfig.authorTwitter, href: socialLinks.twitter },
  { icon: MessageCircle, label: "Discord", value: "your-handle", href: socialLinks.discord },
];

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title="Let's talk"
        description="Have a role, a project, or an idea? Drop a message — I usually reply within a day."
      />

      <Container className="pb-10">
        <div className="grid gap-6 lg:grid-cols-[1.3fr_1fr]">
          <GlowCard className="p-6 sm:p-8">
            <ContactForm />
          </GlowCard>

          <div className="space-y-6">
            <Card className="p-6">
              <h3 className="font-semibold">Reach me directly</h3>
              <div className="mt-4 space-y-1">
                {channels.map((c) => (
                  <a
                    key={c.label}
                    href={c.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 rounded-xl px-3 py-2.5 transition-colors hover:bg-card-2"
                  >
                    <span className="grid h-9 w-9 place-items-center rounded-lg border border-border text-secondary">
                      <c.icon className="h-4 w-4" />
                    </span>
                    <span className="flex flex-col">
                      <span className="text-sm font-medium">{c.label}</span>
                      <span className="text-xs text-muted">{c.value}</span>
                    </span>
                  </a>
                ))}
              </div>
            </Card>

            <Card className="p-6">
              <h3 className="font-semibold">Details</h3>
              <div className="mt-3 space-y-2.5 text-sm text-muted">
                <p className="flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-secondary" /> {siteConfig.location}
                </p>
                <p className="flex items-center gap-2">
                  <Calendar className="h-4 w-4 text-secondary" />
                  <a href={siteConfig.calendarUrl} className="hover:text-foreground">
                    Book a 30-min intro call
                  </a>
                </p>
                <p className="flex items-center gap-2">
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-success opacity-75" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-success" />
                  </span>
                  Currently available for opportunities
                </p>
              </div>
            </Card>
          </div>
        </div>
      </Container>
    </>
  );
}
