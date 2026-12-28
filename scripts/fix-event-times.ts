// One-off repair for events saved through the admin form before times were read as studio time.
// That form's "3:00 PM" was stored as 3:00 PM UTC (10/11 AM Eastern). Events imported from the
// original site were stored correctly, so only some rows are wrong. Nothing is written without --apply.
//
// By hand, with the ids you choose:
//   npx tsx scripts/fix-event-times.ts                   list every event, read both ways
//   npx tsx scripts/fix-event-times.ts 12 15 --apply     shift those events to the time the admin typed
//
// Automatically:
//   npx tsx scripts/fix-event-times.ts --auto --before "2026-12-29T15:00"
//   npx tsx scripts/fix-event-times.ts --auto --before "2026-12-29T15:00" --apply
//
// --auto works field by field. A start or end time that still equals a time from the imported list
// (lib/seed-data.ts) was never retyped, so it is right; any other was typed into the old form, so it
// is shifted. --before is when the fix went live (Eastern time unless it has a zone): rows saved at or
// after it were saved by the fixed form, or already repaired by this script, and are left alone. That
// makes running it twice safe.

import { neon } from "@neondatabase/serverless";
import { loadEnvConfig } from "@next/env";
import { asc, eq } from "drizzle-orm";
import { drizzle } from "drizzle-orm/neon-http";
import { events } from "../db/schema";
import { formatDateTime } from "../lib/format";
import { seedEvents } from "../lib/seed-data";
import { parseStudioDateTime, studioDate } from "../lib/studio-time";

loadEnvConfig(process.cwd());

type EventRow = typeof events.$inferSelect;
type Repair = { row: EventRow; startAt: Date; endAt: Date | null };

// The UTC wall-clock time an old admin save stored, re-read as the studio time it meant.
export function asTyped(value: Date) {
  return studioDate(
    value.getUTCFullYear(),
    value.getUTCMonth(),
    value.getUTCDate(),
    value.getUTCHours(),
    value.getUTCMinutes(),
    value.getUTCSeconds()
  );
}

function readArgs(argv: string[]) {
  const apply = argv.includes("--apply");
  const auto = argv.includes("--auto");
  const beforeIndex = argv.indexOf("--before");
  const beforeValue = beforeIndex >= 0 ? argv[beforeIndex + 1] : undefined;
  const before = beforeValue ? parseStudioDateTime(beforeValue) : null;
  if (before && Number.isNaN(before.getTime())) throw new Error(`Could not read --before "${beforeValue}".`);
  const ids = argv.filter((arg, index) => /^\d+$/.test(arg) && index !== beforeIndex + 1).map(Number);
  return { apply, auto, before, ids };
}

export function autoRepairs(rows: EventRow[], before: Date) {
  const importedTimes = new Set(seedEvents.flatMap((event) => [event.startAt.getTime(), event.endAt.getTime()]));
  const isImported = (value: Date) => importedTimes.has(value.getTime());
  const repairs: Repair[] = [];
  const skipped: EventRow[] = [];

  for (const row of rows) {
    if (row.updatedAt.getTime() >= before.getTime()) {
      skipped.push(row);
      continue;
    }
    const startAt = isImported(row.startAt) ? row.startAt : asTyped(row.startAt);
    const endAt = row.endAt && !isImported(row.endAt) ? asTyped(row.endAt) : row.endAt;
    if (startAt !== row.startAt || endAt !== row.endAt) repairs.push({ row, startAt, endAt });
  }
  return { repairs, skipped };
}

function describe({ row, startAt, endAt }: Repair) {
  const end = row.endAt && endAt !== row.endAt ? `; ends ${formatDateTime(row.endAt)} -> ${formatDateTime(endAt!)}` : "";
  const start = startAt !== row.startAt ? `starts ${formatDateTime(row.startAt)} -> ${formatDateTime(startAt)}` : "start unchanged";
  return `${row.id} ${row.title}: ${start}${end}`;
}

async function main() {
  if (!process.env.DATABASE_URL) throw new Error("DATABASE_URL is required.");
  const { apply, auto, before, ids } = readArgs(process.argv.slice(2));
  const db = drizzle(neon(process.env.DATABASE_URL));
  const rows = await db.select().from(events).orderBy(asc(events.startAt));

  let repairs: Repair[];
  if (auto) {
    if (!before) throw new Error('--auto needs --before "<when the fix went live>", e.g. --before "2026-12-29T15:00".');
    const result = autoRepairs(rows, before);
    repairs = result.repairs;
    console.log(`${rows.length} events. Saved since ${formatDateTime(before)} and left alone: ${result.skipped.length}.`);
    console.log(`Already right (times match the imported list): ${rows.length - result.skipped.length - repairs.length}.`);
  } else if (ids.length) {
    repairs = ids.flatMap((id) => {
      const row = rows.find((candidate) => candidate.id === id);
      if (!row) console.log(`No event ${id}; skipped.`);
      return row ? [{ row, startAt: asTyped(row.startAt), endAt: row.endAt ? asTyped(row.endAt) : null }] : [];
    });
  } else {
    console.log("id | title | shown now (Eastern) | if typed in the old admin form");
    for (const row of rows) {
      console.log(`${row.id} | ${row.title} | ${formatDateTime(row.startAt)} | ${formatDateTime(asTyped(row.startAt))}`);
    }
    console.log("\nRe-run with the ids whose right-hand time is correct, or with --auto.");
    return;
  }

  console.log(`\n${apply ? "Fixing" : "Would fix"} ${repairs.length} event(s):`);
  for (const repair of repairs) {
    console.log(`  ${describe(repair)}`);
    if (apply) {
      await db
        .update(events)
        .set({ startAt: repair.startAt, endAt: repair.endAt, updatedAt: new Date() })
        .where(eq(events.id, repair.row.id));
    }
  }
  if (!apply && repairs.length) console.log("\nNothing was changed. Add --apply to save these.");
}

if (process.argv[1]?.endsWith("fix-event-times.ts")) main().catch((error) => {
  console.error(error);
  process.exit(1);
});
