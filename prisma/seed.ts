import { PrismaClient } from "@prisma/client";
import { projects } from "../src/data/projects";
import { blogPosts } from "../src/data/blog";
import { certifications } from "../src/data/certifications";
import { timeline } from "../src/data/timeline";

const db = new PrismaClient();

async function main() {
  console.log("🌱 Seeding database…");

  for (const p of projects) {
    await db.project.upsert({
      where: { slug: p.slug },
      update: {},
      create: {
        slug: p.slug,
        title: p.title,
        tagline: p.tagline,
        description: p.description,
        category: p.category,
        featured: p.featured,
        year: p.year,
        cover: p.cover,
        demoUrl: p.demoUrl,
        repoUrl: p.repoUrl,
        stack: p.stack,
        tags: p.tags,
        problem: p.problem,
        solution: p.solution,
        architecture: p.architecture,
        challenges: p.challenges,
        features: p.features,
      },
    });
  }

  for (const post of blogPosts) {
    await db.post.upsert({
      where: { slug: post.slug },
      update: {},
      create: {
        slug: post.slug,
        title: post.title,
        excerpt: post.excerpt,
        content: post.content,
        cover: post.cover,
        tags: post.tags,
        readingMinutes: post.readingMinutes,
        publishedAt: new Date(post.date),
      },
    });
  }

  for (const cert of certifications) {
    await db.certification.create({
      data: {
        title: cert.title,
        issuer: cert.issuer,
        credentialId: cert.credentialId,
        verifyUrl: cert.verifyUrl,
        skills: cert.skills,
        issuedAt: new Date(`${cert.date}-01`),
      },
    });
  }

  for (const event of timeline) {
    await db.timelineEvent.create({
      data: {
        type: event.type,
        title: event.title,
        description: event.description,
        href: event.href,
        occurredAt: new Date(event.date),
      },
    });
  }

  console.log("✅ Seed complete.");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await db.$disconnect();
  });
