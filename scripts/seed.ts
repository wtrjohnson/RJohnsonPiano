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
  await seedIfEmpty(db, blogPosts, seedBlogPosts);
  await seedIfEmpty(db, events, seedEvents);
  await seedIfEmpty(db, policySections, seedPolicies);
  await seedIfEmpty(db, resources, seedResources);
  await seedIfEmpty(db, testimonials, seedTestimonials);
  await seedIfEmpty(db, tuitionSettings, seedTuitionSettings);
  console.log("Seeded piano studio content.");
}

async function seedIfEmpty(database: ReturnType<typeof drizzle>, table: any, values: any[]) {
  const existing = await database.select().from(table).limit(1);
  if (existing.length === 0) {
    await database.insert(table).values(values).onConflictDoNothing();
  }
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
