import Link from "next/link";
import { Github, Linkedin, Twitter, Mail, ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/container";
import { navItems } from "@/constants/navigation";
import { siteConfig, socialLinks } from "@/config/site";

const socials = [
  { icon: Github, href: socialLinks.github, label: "GitHub" },
  { icon: Linkedin, href: socialLinks.linkedin, label: "LinkedIn" },
  { icon: Twitter, href: socialLinks.twitter, label: "Twitter" },
  { icon: Mail, href: socialLinks.email, label: "Email" },
];

export function Footer() {
  return (
    <footer className="relative mt-24 border-t border-border">
      <Container className="py-16">
        <div className="grid gap-12 md:grid-cols-[1.4fr_1fr_1fr]">
          <div className="space-y-4">
            <Link href="/" className="flex items-center gap-2">
              <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-secondary to-accent text-white">
                <span className="text-[13px] font-bold tracking-tight">ST</span>
              </span>
              <span className="font-semibold">
                saitarun<span className="text-gradient">.dev</span>
              </span>
            </Link>
            <p className="max-w-sm text-sm text-muted">{siteConfig.description}</p>
            <div className="flex gap-2 pt-2">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="grid h-10 w-10 place-items-center rounded-xl border border-border bg-card/60 text-muted transition-colors hover:text-foreground"
                >
                  <s.icon className="h-[18px] w-[18px]" />
                </a>
              ))}
            </div>
          </div>

          <nav className="space-y-3">
            <p className="text-sm font-semibold">Explore</p>
            <ul className="grid gap-2 text-sm text-muted">
              {navItems.slice(0, 8).map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="transition-colors hover:text-foreground">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="space-y-3">
            <p className="text-sm font-semibold">Get in touch</p>
            <p className="text-sm text-muted">
              Have a role or project in mind? I&apos;m {siteConfig.availability === "unavailable" ? "not currently available" : "open to opportunities"}.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-1 text-sm font-medium text-secondary hover:text-foreground"
            >
              Start a conversation <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-border pt-6 text-xs text-muted sm:flex-row">
          <p>© {new Date().getFullYear()} {siteConfig.name}. All rights reserved.</p>
          <p>Built with Next.js, TypeScript & Tailwind CSS.</p>
        </div>
      </Container>
    </footer>
  );
}
