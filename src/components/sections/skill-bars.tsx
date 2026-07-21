"use client";

import { motion } from "framer-motion";
import { GlowCard } from "@/components/ui/card";
import { skillGroups } from "@/data/skills";

export function SkillBars() {
  return (
    <div className="grid gap-6 md:grid-cols-2">
      {skillGroups.map((group, gi) => (
        <motion.div
          key={group.domain}
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.5, delay: (gi % 2) * 0.08 }}
        >
          <GlowCard className="h-full p-6">
            <div className="mb-5 flex items-center gap-3">
              <span
                className="grid h-10 w-10 place-items-center rounded-xl"
                style={{
                  background: `color-mix(in oklab, ${group.accent} 18%, transparent)`,
                  color: group.accent,
                }}
              >
                <group.icon className="h-5 w-5" />
              </span>
              <h3 className="font-semibold">{group.domain}</h3>
            </div>

            <div className="space-y-4">
              {group.skills.map((skill) => (
                <div key={skill.name}>
                  <div className="mb-1.5 flex items-center justify-between text-sm">
                    <span>{skill.name}</span>
                    <span className="text-xs text-muted">
                      {skill.years}y · {skill.projects} projects
                    </span>
                  </div>
                  <div className="h-2 overflow-hidden rounded-full bg-card-2">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.level}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
                      className="h-full rounded-full"
                      style={{
                        background: `linear-gradient(90deg, ${group.accent}, color-mix(in oklab, ${group.accent} 40%, var(--primary)))`,
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </GlowCard>
        </motion.div>
      ))}
    </div>
  );
}
