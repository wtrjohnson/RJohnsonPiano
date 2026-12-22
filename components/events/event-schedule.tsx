"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { eventCategoryOptions } from "@/lib/event-options";
import { plainTextFromRichText } from "@/lib/rich-text";

type EventItem = {
  id?: number;
  fallbackId: number;
  title: string;
  startAt: string;
  endAt?: string | null;
  category: string;
  description?: string;
};

type StudioTermName = "Summer Term" | "Fall Term" | "Winter Term" | "Spring Term";

// Calendar-year order: a term's sort value is year * 10 + its index here.
const termOrder: StudioTermName[] = ["Winter Term", "Spring Term", "Summer Term", "Fall Term"];
const allEventsFilter = "All events";

export function EventSchedule({ events }: { events: EventItem[] }) {
  const [selectedCategory, setSelectedCategory] = useState(allEventsFilter);
  const [showPastEvents, setShowPastEvents] = useState(false);
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const refreshCurrentTime = () => setNow(new Date());
    const interval = window.setInterval(refreshCurrentTime, 60_000);
    return () => window.clearInterval(interval);
  }, []);

  const categories = useMemo(() => {
    const availableCategories = new Set(events.map((event) => event.category));
    const orderedCategories = eventCategoryOptions.filter((category) => availableCategories.has(category));
    const customCategories = Array.from(availableCategories).filter(
      (category) => !eventCategoryOptions.includes(category as (typeof eventCategoryOptions)[number])
    );
    return [allEventsFilter, ...orderedCategories, ...customCategories.sort()];
  }, [events]);
  const filteredEvents = useMemo(
    () => (selectedCategory === allEventsFilter ? events : events.filter((event) => event.category === selectedCategory)),
    [events, selectedCategory]
  );
  const { pastEvents: allPastEvents } = useMemo(() => splitEventsByDate(events, now), [events, now]);
  const { upcomingEvents, pastEvents } = useMemo(() => splitEventsByDate(filteredEvents, now), [filteredEvents, now]);
  const upcomingGroups = useMemo(() => groupEventsByTerm(upcomingEvents, "ascending"), [upcomingEvents]);
  const pastGroups = useMemo(() => groupEventsByTerm(pastEvents, "descending"), [pastEvents]);
  const hasPastEvents = allPastEvents.length > 0;

  return (
    <section className="bg-white">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:grid lg:grid-cols-[112px_minmax(0,64rem)] lg:gap-10 lg:px-8">
        {events.length ? (
          <>
            <aside className="mb-8 border-2 border-black bg-white p-3 lg:sticky lg:top-[94px] lg:mb-0 lg:self-start">
              <div>
                <p className="text-sm font-black uppercase tracking-[0.12em] text-studioBlue">Filter</p>
                <div className="mt-4 grid gap-2">
                  {categories.map((category) => (
                    <button
                      key={category}
                      type="button"
                      onClick={() => setSelectedCategory(category)}
                      className={`border-2 px-3 py-2 text-left text-sm font-black transition ${
                        selectedCategory === category
                          ? "border-studioBlue bg-studioBlue text-white"
                          : "border-black bg-white text-black hover:bg-studioBlue hover:text-white"
                      }`}
                    >
                      {category}
                    </button>
                  ))}
                </div>
                <p className="mt-4 text-sm font-semibold leading-6 text-black/58">
                  Showing {filteredEvents.length} of {events.length} events.
                </p>
              </div>
            </aside>

            <div className="grid gap-12">
              {upcomingGroups.length ? (
                <EventGroups groups={upcomingGroups} />
              ) : (
                <div className="border-2 border-black bg-white p-6">
                  <h2 className="text-2xl font-black">No upcoming events match that filter.</h2>
                  <p className="mt-3 text-lg font-medium leading-8 text-black/72">Please check back for future studio dates.</p>
                  {selectedCategory !== allEventsFilter ? (
                    <button type="button" onClick={() => setSelectedCategory(allEventsFilter)} className="mt-5 font-black text-studioBlue underline underline-offset-4">
                      Clear filters
                    </button>
                  ) : null}
                </div>
              )}

              {hasPastEvents ? (
                <section className="border-t-2 border-black pt-8">
                  <button
                    type="button"
                    aria-expanded={showPastEvents}
                    aria-controls="past-events"
                    onClick={() => setShowPastEvents((isOpen) => !isOpen)}
                    className="flex w-full items-center justify-between gap-4 text-left"
                  >
                    <span>
                      <span className="block text-sm font-black uppercase tracking-[0.12em] text-studioBlue">Calendar archive</span>
                      <span className="mt-2 block text-2xl font-black">{showPastEvents ? "Hide past events" : `View past events (${pastEvents.length})`}</span>
                    </span>
                    <span aria-hidden="true" className="text-3xl font-black text-studioBlue">{showPastEvents ? "−" : "+"}</span>
                  </button>

                  {showPastEvents ? (
                    <div id="past-events" className="mt-8">
                      <header className="border-b-2 border-black pb-4">
                        <p className="text-sm font-black uppercase tracking-[0.12em] text-studioBlue">Calendar archive</p>
                        <h2 className="mt-2 text-3xl font-black leading-[1.08]">Past events</h2>
                      </header>
                      <div className="mt-6">
                        {pastGroups.length ? (
                          <EventGroups groups={pastGroups} />
                        ) : (
                          <p className="font-medium leading-7 text-black/72">No past events match that filter.</p>
                        )}
                      </div>
                    </div>
                  ) : null}
                </section>
              ) : null}
            </div>
          </>
        ) : (
          <div className="border-2 border-black bg-white p-6">
            <h2 className="text-2xl font-black">No studio dates are posted yet.</h2>
            <p className="mt-3 text-lg font-medium leading-8 text-black/72">Please check back for upcoming term dates.</p>
          </div>
        )}
      </div>
    </section>
  );
}

function EventGroups({ groups }: { groups: ReturnType<typeof groupEventsByTerm> }) {
  return (
    <div className="grid gap-12">
      {groups.map(({ term, events: termEvents }) => (
        <section key={term.label} className="scroll-mt-[112px]">
          <div className="sticky top-[94px] z-20 border-b-2 border-black bg-white pb-4 pt-3">
            <p className="text-sm font-black uppercase tracking-[0.12em] text-studioBlue">Studio Term</p>
            <h2 className="mt-2 text-3xl font-black leading-[1.08]">{term.label}</h2>
          </div>
          <div className="divide-y-2 divide-black/12">
            {termEvents.map((event) => (
              <EventRow key={`${event.title}-${event.startAt}`} event={event} href={`/events/${event.id ?? event.fallbackId}`} />
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}

function EventRow({ event, href }: { event: EventItem; href: string }) {
  const startAt = new Date(event.startAt);
  const endAt = event.endAt ? new Date(event.endAt) : null;
  const showEndDate = endAt && endAt.toDateString() !== startAt.toDateString();

  return (
    <article className="grid gap-5 py-7 transition hover:bg-black/[0.025] sm:grid-cols-[150px_1fr]">
      <DateCard date={startAt} />
      <div className="border-l-4 border-studioBlue pl-4">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
          <h3 className="text-2xl font-black leading-tight">{event.title}</h3>
          <p className="text-xs font-black uppercase tracking-[0.12em] text-black/48">{event.category}</p>
        </div>
        {event.description ? <p className="mt-3 font-medium leading-7 text-black/70">{plainTextFromRichText(event.description)}</p> : null}
        {showEndDate ? <p className="mt-3 text-sm font-semibold text-black/58">Through {dateLabel(endAt)}</p> : null}
        <Link href={href} className="mt-4 inline-flex text-sm font-black uppercase tracking-[0.12em] text-black/48 hover:text-studioBlue">
          View details
        </Link>
      </div>
    </article>
  );
}

function DateCard({ date }: { date: Date }) {
  return (
    <div className="flex min-h-[132px] w-[112px] flex-col items-center justify-center rounded-tr-[42px] border-2 border-studioBlue bg-studioBlue px-3 py-4 text-center text-white shadow-[4px_4px_0_rgba(0,0,0,0.14)]">
      <p className="text-lg font-black uppercase leading-none tracking-[0.08em]">{monthLabel(date)}</p>
      <p className="mt-3 text-5xl font-black leading-none">{date.getDate()}</p>
      <div className="mx-auto mt-3 h-px w-full bg-white/40" />
      <p className="mt-3 text-sm font-black leading-none">{timeLabel(date)}</p>
    </div>
  );
}

function splitEventsByDate(events: EventItem[], now: Date) {
  return events.reduce<{ upcomingEvents: EventItem[]; pastEvents: EventItem[] }>(
    (groups, event) => {
      const effectiveEndAt = new Date(event.endAt ?? event.startAt);
      if (effectiveEndAt.getTime() < now.getTime()) groups.pastEvents.push(event);
      else groups.upcomingEvents.push(event);
      return groups;
    },
    { upcomingEvents: [], pastEvents: [] }
  );
}

function groupEventsByTerm(events: EventItem[], direction: "ascending" | "descending") {
  const grouped = new Map<string, { term: StudioTerm; events: EventItem[] }>();

  const multiplier = direction === "ascending" ? 1 : -1;
  for (const event of [...events].sort((a, b) => multiplier * (new Date(a.startAt).getTime() - new Date(b.startAt).getTime()))) {
    const term = getStudioTerm(event);
    const group = grouped.get(term.label) ?? { term, events: [] };
    group.events.push(event);
    grouped.set(term.label, group);
  }

  return Array.from(grouped.values()).sort((a, b) => multiplier * (a.term.sortValue - b.term.sortValue));
}

type StudioTerm = {
  name: StudioTermName;
  year: number;
  label: string;
  sortValue: number;
};

function getStudioTerm(event: EventItem): StudioTerm {
  const date = new Date(event.startAt);
  const explicitTerm = getExplicitTerm(event);
  const name = explicitTerm ?? getTermFromDate(date);
  const year = date.getFullYear();
  const termIndex = termOrder.indexOf(name);

  return {
    name,
    year,
    label: `${name} ${year}`,
    sortValue: year * 10 + (termIndex === -1 ? termOrder.length : termIndex)
  };
}

function getExplicitTerm(event: EventItem): StudioTermName | null {
  const searchable = `${event.title} ${event.category}`.toLowerCase();
  if (searchable.includes("summer")) return "Summer Term";
  if (searchable.includes("fall")) return "Fall Term";
  if (searchable.includes("winter")) return "Winter Term";
  if (searchable.includes("spring")) return "Spring Term";
  return null;
}

function getTermFromDate(date: Date): StudioTermName {
  const month = date.getMonth();
  const day = date.getDate();

  if (month >= 5 && month <= 7) return "Summer Term";
  if (month >= 8 && month <= 11) return "Fall Term";
  if (month <= 1 || (month === 2 && day <= 21)) return "Winter Term";
  return "Spring Term";
}

function monthLabel(date: Date) {
  return new Intl.DateTimeFormat("en-US", { month: "short" }).format(date);
}

function timeLabel(date: Date) {
  return new Intl.DateTimeFormat("en-US", { hour: "numeric", minute: "2-digit" }).format(date);
}

function dateLabel(date: Date) {
  return new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric", year: "numeric" }).format(date);
}
