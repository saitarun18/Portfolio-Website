import { Container } from "@/components/ui/container";

const stack = [
  "TypeScript", "React", "Next.js", "Node.js", "Go", "Python",
  "PostgreSQL", "Redis", "GraphQL", "Docker", "Kubernetes", "AWS",
  "Tailwind CSS", "Framer Motion", "Three.js", "Prisma",
];

export function TechMarquee() {
  return (
    <section className="relative py-12">
      <Container>
        <p className="mb-6 text-center text-sm uppercase tracking-[0.2em] text-muted">
          Tools I build with every day
        </p>
      </Container>

      <div className="relative overflow-hidden [mask-image:linear-gradient(to_right,transparent,#000_12%,#000_88%,transparent)]">
        <div className="animate-marquee flex w-max gap-4">
          {[...stack, ...stack].map((tech, i) => (
            <span
              key={`${tech}-${i}`}
              className="whitespace-nowrap rounded-xl border border-border bg-card/60 px-5 py-2.5 text-sm font-medium text-muted"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
