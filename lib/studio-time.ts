// The studio's calendar runs on Arlington, VA time. Every calendar date and time is read,
// entered and shown in this zone, whatever zone the server (UTC on Vercel) or visitor is in.
export const STUDIO_TIME_ZONE = "America/New_York";

type ZonedParts = { year: number; month: number; day: number; hour: number; minute: number; second: number };

const partsFormatter = new Intl.DateTimeFormat("en-US", {
  timeZone: STUDIO_TIME_ZONE,
  hourCycle: "h23",
  year: "numeric",
  month: "numeric",
  day: "numeric",
  hour: "numeric",
  minute: "numeric",
  second: "numeric"
});

/** Wall-clock parts of an instant in studio time. `month` is 0-based, like Date#getMonth. */
export function studioParts(value: Date | string): ZonedParts {
  const parts = Object.fromEntries(partsFormatter.formatToParts(new Date(value)).map((part) => [part.type, part.value]));
  return {
    year: Number(parts.year),
    month: Number(parts.month) - 1,
    day: Number(parts.day),
    hour: Number(parts.hour),
    minute: Number(parts.minute),
    second: Number(parts.second)
  };
}

/** The instant at a wall-clock time in studio time (handles daylight saving). `month` is 0-based. */
export function studioDate(year: number, month: number, day: number, hour = 0, minute = 0, second = 0) {
  const wallAsUtc = Date.UTC(year, month, day, hour, minute, second);
  // Guess the offset, then correct once in case the guess crossed a daylight-saving change.
  let instant = wallAsUtc - offsetAt(wallAsUtc);
  instant = wallAsUtc - offsetAt(instant);
  return new Date(instant);
}

function offsetAt(instant: number) {
  const p = studioParts(new Date(instant));
  return Date.UTC(p.year, p.month, p.day, p.hour, p.minute, p.second) - Math.floor(instant / 1000) * 1000;
}

/**
 * Reads a `datetime-local` value ("2027-01-09T12:30") as studio time. A value that already
 * carries a zone ("Z" or "+hh:mm") is taken as is.
 */
export function parseStudioDateTime(value: string) {
  const match = /^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})(?::(\d{2}))?$/.exec(value.trim());
  if (!match) return new Date(value);
  const [, year, month, day, hour, minute, second] = match.map(Number);
  return studioDate(year, month - 1, day, hour, minute, second || 0);
}

/** An instant as a `datetime-local` value in studio time. */
export function studioDateTimeInputValue(value?: Date | string | null) {
  if (!value) return "";
  const p = studioParts(value);
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${p.year}-${pad(p.month + 1)}-${pad(p.day)}T${pad(p.hour)}:${pad(p.minute)}`;
}

/** True when two instants fall on the same studio calendar day. */
export function isSameStudioDay(a: Date | string, b: Date | string) {
  const x = studioParts(a);
  const y = studioParts(b);
  return x.year === y.year && x.month === y.month && x.day === y.day;
}
