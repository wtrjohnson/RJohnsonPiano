import { neon } from "@neondatabase/serverless";
import { loadEnvConfig } from "@next/env";
import { eq } from "drizzle-orm";
import { drizzle } from "drizzle-orm/neon-http";
import { events } from "../db/schema";
import { seedEvents } from "../lib/seed-data";

loadEnvConfig(process.cwd());

async function main() {
  if (!process.env.DATABASE_URL) {
    throw new Error("DATABASE_URL is required to import events.");
  }

  const db = drizzle(neon(process.env.DATABASE_URL));
  let inserted = 0;
  let updated = 0;

  for (const importedEvent of seedEvents) {
    const [existing] = await db.select().from(events).where(eq(events.startAt, importedEvent.startAt)).limit(1);
    const values = {
      ...importedEvent,
      updatedAt: new Date()
    };

    if (existing) {
      await db.update(events).set(values).where(eq(events.id, existing.id));
      updated += 1;
    } else {
      await db.insert(events).values(values);
      inserted += 1;
    }
  }

  console.log(`Imported original website events. Inserted: ${inserted}. Updated: ${updated}.`);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
