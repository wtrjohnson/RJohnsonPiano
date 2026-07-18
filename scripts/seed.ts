import { drizzle } from "drizzle-orm/neon-http";
import { neon } from "@neondatabase/serverless";
import { loadEnvConfig } from "@next/env";
import {
  blogPosts,
  events,
  policySections,
  resources,
  testimonials,
  tuitionSettings
} from "../db/schema";
import {
  seedBlogPosts,
  seedEvents,
  seedPolicies,
  seedResources,
  seedTestimonials,
  seedTuitionSettings
} from "../lib/seed-data";

loadEnvConfig(process.cwd());

async function main() {
  if (!process.env.DATABASE_URL) {
    throw new Error("DATABASE_URL is required to seed Neon.");
  }
  const db = drizzle(neon(process.env.DATABASE_URL));
  await db.insert(blogPosts).values(seedBlogPosts).onConflictDoNothing();
  await db.insert(events).values(seedEvents).onConflictDoNothing();
  await db.insert(policySections).values(seedPolicies).onConflictDoNothing();
  await db.insert(resources).values(seedResources).onConflictDoNothing();
  await db.insert(testimonials).values(seedTestimonials).onConflictDoNothing();
  await db.insert(tuitionSettings).values(seedTuitionSettings).onConflictDoNothing();
  console.log("Seeded piano studio content.");
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
