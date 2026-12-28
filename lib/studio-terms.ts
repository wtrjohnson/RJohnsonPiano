// Studio terms shared by the public calendar and the admin Studio Calendar.

import { studioDate, studioParts } from "@/lib/studio-time";

export const studioTermNames = ["Winter Term", "Spring Term", "Summer Term", "Fall Term"] as const;
export type StudioTermName = (typeof studioTermNames)[number];

export type StudioTerm = {
  name: StudioTermName;
  year: number;
  label: string;
  // Calendar-year order: year * 10 + the term's index in studioTermNames.
  sortValue: number;
};

type TermEvent = { title: string; category: string; startAt: Date | string; endAt?: Date | string | null };

export function isStudioTermName(value: unknown): value is StudioTermName {
  return typeof value === "string" && (studioTermNames as readonly string[]).includes(value);
}

export function studioTerm(name: StudioTermName, year: number): StudioTerm {
  return { name, year, label: `${name} ${year}`, sortValue: year * 10 + studioTermNames.indexOf(name) };
}

export function getEventTerm(event: TermEvent): StudioTerm {
  const { year, month, day } = studioParts(event.startAt);
  return studioTerm(getExplicitTerm(event) ?? getTermFromDate(month, day), year);
}

function getExplicitTerm(event: TermEvent): StudioTermName | null {
  const searchable = `${event.title} ${event.category}`.toLowerCase();
  if (searchable.includes("summer")) return "Summer Term";
  if (searchable.includes("fall")) return "Fall Term";
  if (searchable.includes("winter")) return "Winter Term";
  if (searchable.includes("spring")) return "Spring Term";
  return null;
}

function getTermFromDate(month: number, day: number): StudioTermName {
  if (month >= 5 && month <= 7) return "Summer Term";
  if (month >= 8 && month <= 11) return "Fall Term";
  if (month <= 1 || (month === 2 && day <= 21)) return "Winter Term";
  return "Spring Term";
}

// Last moment of a term's season, matching getTermFromDate's boundaries.
function seasonEnd(term: StudioTerm) {
  const [month, day] = { "Winter Term": [2, 21], "Spring Term": [4, 31], "Summer Term": [7, 31], "Fall Term": [11, 31] }[term.name];
  return studioDate(term.year, month, day, 23, 59, 59);
}

/**
 * When a term is over: once its last event has ended, or, if it has no events yet,
 * once its season ends. Pass every published event, not a filtered list.
 */
export function termEndTime(term: StudioTerm, events: TermEvent[]) {
  let lastEnd: number | null = null;
  for (const event of events) {
    if (getEventTerm(event).label !== term.label) continue;
    const end = new Date(event.endAt ?? event.startAt).getTime();
    if (lastEnd === null || end > lastEnd) lastEnd = end;
  }
  return lastEnd ?? seasonEnd(term).getTime();
}
