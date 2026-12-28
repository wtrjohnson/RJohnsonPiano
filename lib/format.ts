import { STUDIO_TIME_ZONE } from "@/lib/studio-time";

export const currency = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD"
});

export const dateFormatter = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
  year: "numeric"
});

// Times are always shown in studio time, so the server (UTC) and every visitor's browser agree.
export function formatDateTime(value: Date | string) {
  return new Intl.DateTimeFormat("en-US", {
    timeZone: STUDIO_TIME_ZONE,
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit"
  }).format(new Date(value));
}

export function slugify(input: string) {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)+/g, "");
}
