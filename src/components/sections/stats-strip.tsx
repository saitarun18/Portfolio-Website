"use client";

import { motion } from "framer-motion";
import { Container } from "@/components/ui/container";
import { AnimatedCounter } from "@/components/ui/animated-counter";
import { heroStats } from "@/data/stats";

export function StatsStrip() {
  return (
    <section className="relative py-16">
      <Container>
        <div className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-3 lg:grid-cols-6">
          {heroStats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
              className="group flex flex-col items-center gap-1 bg-card/80 p-6 text-center transition-colors hover:bg-card-2"
            >
              {stat.icon && (
                <stat.icon className="mb-1 h-5 w-5 text-secondary transition-transform group-hover:scale-110" />
              )}
              <span className="text-2xl font-bold tracking-tight sm:text-3xl">
                <AnimatedCounter value={stat.value} suffix={stat.suffix} />
              </span>
              <span className="text-xs text-muted">{stat.label}</span>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}
