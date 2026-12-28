"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { eventCategoryOptions } from "@/lib/event-options";
import { plainTextFromRichText } from "@/lib/rich-text";
import { RichTextContent } from "@/components/rich-text-content";
import { getEventTerm, studioTerm, termEndTime, type StudioTerm, type StudioTermName } from "@/lib/studio-terms";
import { isSameStudioDay, STUDIO_TIME_ZONE, studioParts } from "@/lib/studio-time";

type EventItem = {
  id?: number;
  fallbackId: number;
  title: string;
  startAt: string;
  endAt?: string | null;
  category: string;
  description?: string;
};

export type TermNoteItem = {
  id: number;
  termName: StudioTermName;
  termYear: number;
  title: string;
  body: string;
};

type TermGroup = { term: StudioTerm; notes: TermNoteItem[]; events: EventItem[] };
const allEventsFilter = "All events";

export function EventSchedule({ events, termNotes = [] }: { events: EventItem[]; termNotes?: TermNoteItem[] }) {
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
  // A note stays with the upcoming terms until its term is over (judged on all events, not the filter).
  const { upcomingNotes, pastNotes } = useMemo(() => splitNotesByTerm(termNotes, events, now), [termNotes, events, now]);
  const upcomingGroups = useMemo(() => groupEventsByTerm(upcomingEvents, upcomingNotes, "ascending"), [upcomingEvents, upcomingNotes]);
  const pastGroups = useMemo(() => groupEventsByTerm(pastEvents, pastNotes, "descending"), [pastEvents, pastNotes]);
  const hasPastEvents = allPastEvents.length > 0 || pastNotes.length > 0;

  return (
    <section className="bg-white">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:grid lg:grid-cols-[112px_minmax(0,64rem)] lg:gap-10 lg:px-8">
        {events.length || termNotes.length ? (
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
      {groups.map(({ term, notes, events: termEvents }) => (
        <section key={term.label} className="scroll-mt-[112px]">
          <div className="sticky top-[94px] z-20 border-b-2 border-black bg-white pb-4 pt-3">
            <p className="text-sm font-black uppercase tracking-[0.12em] text-studioBlue">Studio Term</p>
            <h2 className="mt-2 text-3xl font-black leading-[1.08]">{term.label}</h2>
          </div>
          {notes.length ? (
            <div className="mt-5 grid gap-2">
              {notes.map((note) => (
                <TermNote key={note.id} note={note} />
              ))}
            </div>
          ) : null}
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

function TermNote({ note }: { note: TermNoteItem }) {
  return (
    <details className="group border border-black/15 bg-white">
      <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-4 py-3 transition hover:bg-black/[0.025] [&::-webkit-details-marker]:hidden">
        <span>
          <span className="block text-xs font-bold uppercase tracking-[0.12em] text-black/50">Term information</span>
          <span className="mt-0.5 block text-lg font-bold leading-tight">{note.title}</span>
        </span>
        <span aria-hidden="true" className="text-2xl font-bold text-black/40 group-open:hidden">+</span>
        <span aria-hidden="true" className="hidden text-2xl font-bold text-black/40 group-open:inline">−</span>
      </summary>
      {note.body ? <RichTextContent html={note.body} className="border-t border-black/10 px-4 py-3 font-medium leading-7 text-black/80" /> : null}
    </details>
  );
}

function EventRow({ event, href }: { event: EventItem; href: string }) {
  const startAt = new Date(event.startAt);
  const endAt = event.endAt ? new Date(event.endAt) : null;
  const showEndDate = endAt && !isSameStudioDay(endAt, startAt);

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
      <p className="mt-3 text-5xl font-black leading-none">{studioParts(date).day}</p>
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

function splitNotesByTerm(notes: TermNoteItem[], events: EventItem[], now: Date) {
  const upcomingNotes: TermNoteItem[] = [];
  const pastNotes: TermNoteItem[] = [];
  for (const note of notes) {
    const over = termEndTime(studioTerm(note.termName, note.termYear), events) < now.getTime();
    (over ? pastNotes : upcomingNotes).push(note);
  }
  return { upcomingNotes, pastNotes };
}

function groupEventsByTerm(events: EventItem[], notes: TermNoteItem[], direction: "ascending" | "descending") {
  const grouped = new Map<string, TermGroup>();
  const groupFor = (term: StudioTerm) => {
    const group = grouped.get(term.label) ?? { term, notes: [], events: [] };
    grouped.set(term.label, group);
    return group;
  };

  const multiplier = direction === "ascending" ? 1 : -1;
  for (const event of [...events].sort((a, b) => multiplier * (new Date(a.startAt).getTime() - new Date(b.startAt).getTime()))) {
    groupFor(getEventTerm(event)).events.push(event);
  }
  // Notes arrive already in their admin-set order.
  for (const note of notes) {
    groupFor(studioTerm(note.termName, note.termYear)).notes.push(note);
  }

  return Array.from(grouped.values()).sort((a, b) => multiplier * (a.term.sortValue - b.term.sortValue));
}

function monthLabel(date: Date) {
  return new Intl.DateTimeFormat("en-US", { timeZone: STUDIO_TIME_ZONE, month: "short" }).format(date);
}

function timeLabel(date: Date) {
  return new Intl.DateTimeFormat("en-US", { timeZone: STUDIO_TIME_ZONE, hour: "numeric", minute: "2-digit" }).format(date);
}

function dateLabel(date: Date) {
  return new Intl.DateTimeFormat("en-US", { timeZone: STUDIO_TIME_ZONE, month: "short", day: "numeric", year: "numeric" }).format(date);
}
