// One-off repair for events saved through the admin form before times were read as studio time.
// That form's "3:00 PM" was stored as 3:00 PM UTC (10/11 AM Eastern). Imported/seeded events were
// stored correctly, so only some rows are wrong, and this script changes nothing unless told which.
//
//   npx tsx scripts/fix-event-times.ts            list every event, read both ways
//   npx tsx scripts/fix-event-times.ts 12 15 18   shift those event ids to the time the admin typed

import { neon } from "@neondatabase/serverless";
import { loadEnvConfig } from "@next/env";
import { asc, eq } from "drizzle-orm";
import { drizzle } from "drizzle-orm/neon-http";
import { events } from "../db/schema";
import { formatDateTime } from "../lib/format";
import { studioDate } from "../lib/studio-time";

loadEnvConfig(process.cwd());

// The UTC wall-clock time an old admin save stored, re-read as the studio time it meant.
function asTyped(value: Date) {
  return studioDate(
    value.getUTCFullYear(),
    value.getUTCMonth(),
    value.getUTCDate(),
    value.getUTCHours(),
    value.getUTCMinutes(),
    value.getUTCSeconds()
  );
}

async function main() {
  if (!process.env.DATABASE_URL) throw new Error("DATABASE_URL is required.");
  const db = drizzle(neon(process.env.DATABASE_URL));
  const ids = process.argv.slice(2).map(Number).filter(Number.isInteger);
  const rows = await db.select().from(events).orderBy(asc(events.startAt));

  if (!ids.length) {
    console.log("id | title | shown now (Eastern) | if typed in the old admin form");
    for (const row of rows) {
      console.log(`${row.id} | ${row.title} | ${formatDateTime(row.startAt)} | ${formatDateTime(asTyped(row.startAt))}`);
    }
    console.log("\nRe-run with the ids whose right-hand time is the correct one.");
    return;
  }

  for (const id of ids) {
    const row = rows.find((candidate) => candidate.id === id);
    if (!row) {
      console.log(`No event ${id}; skipped.`);
      continue;
    }
    const startAt = asTyped(row.startAt);
    const endAt = row.endAt ? asTyped(row.endAt) : null;
    await db.update(events).set({ startAt, endAt, updatedAt: new Date() }).where(eq(events.id, id));
    console.log(`${id} ${row.title}: ${formatDateTime(row.startAt)} -> ${formatDateTime(startAt)}`);
  }
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
