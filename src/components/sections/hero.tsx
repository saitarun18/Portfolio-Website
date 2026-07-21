"use client";

import { motion } from "framer-motion";
import {
  ArrowRight,
  Download,
  Github,
  Linkedin,
  Twitter,
  MapPin,
} from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import { TypingText } from "@/components/ui/typing-text";
import { Container } from "@/components/ui/container";
import { siteConfig, socialLinks } from "@/config/site";

const socials = [
  { icon: Github, href: socialLinks.github, label: "GitHub" },
  { icon: Linkedin, href: socialLinks.linkedin, label: "LinkedIn" },
  { icon: Twitter, href: socialLinks.twitter, label: "Twitter" },
];

export function Hero() {
  return (
    <section className="relative flex min-h-screen items-center overflow-hidden pt-28">
      <Container className="grid items-center gap-12 lg:grid-cols-[1.15fr_0.85fr]">
        <div className="flex flex-col items-start gap-6">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 rounded-full border border-success/30 bg-success/10 px-3 py-1.5 text-xs font-medium text-success"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-success opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-success" />
            </span>
            Available for opportunities
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.05 }}
            className="text-balance text-4xl font-bold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl"
          >
            Hi, I&apos;m <span className="text-gradient">{siteConfig.name}</span>
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="text-2xl font-semibold text-muted sm:text-3xl"
          >
            <TypingText
              phrases={[
                "Software Engineer",
                "Data Engineer",
                "Backend Developer",
                "Data Pipeline Builder",
              ]}
              className="text-foreground"
            />
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.25 }}
            className="max-w-xl text-pretty text-base text-muted sm:text-lg"
          >
            {siteConfig.tagline} This is my professional command center — projects,
            experience, coding profiles and writing, all in one place.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.35 }}
            className="flex flex-wrap items-center gap-3"
          >
            <ButtonLink href="/projects" variant="glow" size="lg">
              View my work <ArrowRight className="h-4 w-4" />
            </ButtonLink>
            <ButtonLink href={siteConfig.resumeUrl} variant="secondary" size="lg">
              <Download className="h-4 w-4" /> Resume
            </ButtonLink>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.45 }}
            className="flex items-center gap-4 pt-2 text-muted"
          >
            <span className="inline-flex items-center gap-1.5 text-sm">
              <MapPin className="h-4 w-4" /> {siteConfig.location}
            </span>
            <span className="h-4 w-px bg-border" />
            <div className="flex gap-2">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="grid h-9 w-9 place-items-center rounded-lg border border-border bg-card/60 transition-colors hover:text-foreground"
                >
                  <s.icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </motion.div>
        </div>

        <HeroCard />
      </Container>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-muted lg:flex"
      >
        <span className="text-xs uppercase tracking-widest">Scroll</span>
        <span className="h-10 w-6 rounded-full border border-border p-1">
          <motion.span
            animate={{ y: [0, 12, 0] }}
            transition={{ repeat: Infinity, duration: 1.6 }}
            className="block h-2 w-full rounded-full bg-secondary"
          />
        </span>
      </motion.div>
    </section>
  );
}

function HeroCard() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.94, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.7, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
      className="relative mx-auto hidden w-full max-w-sm lg:block"
    >
      <div className="border-glow animate-float rounded-3xl border border-border bg-card/70 p-6 backdrop-blur-sm">
        <div className="flex items-center gap-2 pb-4">
          <span className="h-3 w-3 rounded-full bg-danger/70" />
          <span className="h-3 w-3 rounded-full bg-warning/70" />
          <span className="h-3 w-3 rounded-full bg-success/70" />
          <span className="ml-2 font-mono text-xs text-muted">~/whoami.ts</span>
        </div>
        <pre className="overflow-x-auto font-mono text-[13px] leading-relaxed text-muted">
          <code>
            <span className="text-accent">const</span>{" "}
            <span className="text-secondary">dev</span> = {"{"}
            {"\n"}  role: <span className="text-success">&quot;Full Stack&quot;</span>,
            {"\n"}  stack: [<span className="text-success">&quot;TS&quot;</span>,{" "}
            <span className="text-success">&quot;React&quot;</span>,{" "}
            <span className="text-success">&quot;Node&quot;</span>],
            {"\n"}  focus: <span className="text-success">&quot;great UX&quot;</span>,
            {"\n"}  openToWork: <span className="text-primary">true</span>,
            {"\n"}
            {"}"};
          </code>
        </pre>
      </div>
    </motion.div>
  );
}
