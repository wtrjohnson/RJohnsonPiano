import Link from "next/link";
import { PageShell } from "@/components/page-shell";
import { getPublishedEvents, getUpcomingEvents } from "@/lib/content";
import { formatDateTime } from "@/lib/format";

const weekdays = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

type EventItem = {
  id?: number;
  title: string;
  startAt: Date | string;
  endAt?: Date | string | null;
  category: string;
  description?: string;
};

export default async function EventsPage({
  searchParams
}: {
  searchParams?: Promise<{ month?: string }>;
}) {
  const params = searchParams ? await searchParams : {};
  const selectedMonth = getSelectedMonth(params.month);
  const [events, upcoming] = await Promise.all([getPublishedEvents(), getUpcomingEvents(6)]);
  const calendarDays = getCalendarDays(selectedMonth);
  const eventsByDay = groupEventsByDay(events);
  const previousMonth = addMonths(selectedMonth, -1);
  const nextMonth = addMonths(selectedMonth, 1);

  return (
    <>
      <PageShell eyebrow="Studio calendar" title="Important dates for lessons, recitals, tuition, and festivals.">
        <p>Use the month view to scan upcoming studio dates, then open any event for details.</p>
      </PageShell>

      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-sm font-black uppercase tracking-[0.12em] text-studioBlue">Month View</p>
              <h2 className="mt-2 text-3xl font-black leading-[1.08]">{monthLabel(selectedMonth)}</h2>
            </div>
            <div className="flex gap-3">
              <MonthLink date={previousMonth}>Previous</MonthLink>
              <MonthLink date={new Date()}>Today</MonthLink>
              <MonthLink date={nextMonth}>Next</MonthLink>
            </div>
          </div>

          <div className="mt-8 overflow-hidden border-2 border-black bg-white">
            <div className="hidden grid-cols-7 border-b-2 border-black bg-studioBlue text-white md:grid">
              {weekdays.map((day) => (
                <div key={day} className="px-3 py-3 text-sm font-black uppercase tracking-[0.08em]">
                  {day}
                </div>
              ))}
            </div>
            <div className="grid gap-0 md:grid-cols-7">
              {calendarDays.map((date) => {
                const key = dateKey(date);
                const dayEvents = eventsByDay.get(key) ?? [];
                const isCurrentMonth = date.getMonth() === selectedMonth.getMonth();
                const isToday = key === dateKey(new Date());

                return (
                  <div
                    key={key}
                    className={`min-h-[148px] border-b-2 border-black p-3 md:border-r-2 ${
                      isCurrentMonth ? "bg-white" : "bg-black/[0.035]"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <p className={`text-sm font-black ${isCurrentMonth ? "text-black" : "text-black/35"}`}>
                        <span className="md:hidden">{weekdays[date.getDay()]} </span>
                        {date.getDate()}
                      </p>
                      {isToday ? (
                        <span className="rounded-t-[16px] bg-studioBlue px-2 pb-1 pt-2 text-xs font-black leading-none text-white">
                          Today
                        </span>
                      ) : null}
                    </div>

                    <div className="mt-3 space-y-2">
                      {dayEvents.map((event, index) => (
                        <Link
                          key={`${event.title}-${event.startAt}`}
                          href={`/events/${event.id ?? index + 1}`}
                          className="block rounded-t-[18px] bg-studioBlue px-3 pb-2 pt-3 text-xs font-semibold leading-5 text-white transition hover:opacity-85"
                        >
                          <span className="block truncate">{event.title}</span>
                          <span className="block font-medium text-white/80">{event.category}</span>
                        </Link>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <section className="border-t-2 border-black bg-white">
        <div className="mx-auto max-w-5xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-sm font-black uppercase tracking-[0.12em] text-studioBlue">Coming Up</p>
              <h2 className="mt-2 text-3xl font-black leading-[1.08]">Upcoming studio dates</h2>
            </div>
          </div>
          <div className="mt-8 grid gap-4">
            {upcoming.map((event, index) => (
              <EventRow key={`${event.title}-${event.startAt}`} event={event} href={`/events/${"id" in event ? event.id : index + 1}`} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

function MonthLink({ date, children }: { date: Date; children: React.ReactNode }) {
  return (
    <Link href={`/events?month=${monthParam(date)}`} className="studio-button-small inline-flex rounded-t-[28px] bg-studioBlue text-sm font-semibold leading-none text-white">
      {children}
    </Link>
  );
}

function EventRow({ event, href }: { event: EventItem; href: string }) {
  return (
    <Link href={href} className="grid gap-3 border-l-4 border-studioBlue bg-white py-2 pl-4 transition hover:translate-x-1 sm:grid-cols-[180px_1fr]">
      <p className="text-sm font-black text-studioBlue">{formatDateTime(event.startAt)}</p>
      <div>
        <h3 className="text-xl font-black">{event.title}</h3>
        <p className="mt-1 text-sm font-semibold text-black/60">{event.category}</p>
        {event.description ? <p className="mt-2 font-medium leading-7 text-black/70">{event.description}</p> : null}
      </div>
    </Link>
  );
}

function getSelectedMonth(month?: string) {
  if (month && /^\d{4}-\d{2}$/.test(month)) {
    const [year, monthIndex] = month.split("-").map(Number);
    return new Date(year, monthIndex - 1, 1);
  }

  const today = new Date();
  return new Date(today.getFullYear(), today.getMonth(), 1);
}

function getCalendarDays(month: Date) {
  const start = new Date(month.getFullYear(), month.getMonth(), 1);
  start.setDate(start.getDate() - start.getDay());

  return Array.from({ length: 42 }, (_, index) => {
    const date = new Date(start);
    date.setDate(start.getDate() + index);
    return date;
  });
}

function groupEventsByDay(events: EventItem[]) {
  const grouped = new Map<string, EventItem[]>();

  for (const event of events) {
    const key = dateKey(new Date(event.startAt));
    grouped.set(key, [...(grouped.get(key) ?? []), event]);
  }

  return grouped;
}

function addMonths(date: Date, amount: number) {
  return new Date(date.getFullYear(), date.getMonth() + amount, 1);
}

function monthLabel(date: Date) {
  return new Intl.DateTimeFormat("en-US", { month: "long", year: "numeric" }).format(date);
}

function monthParam(date: Date) {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}`;
}

function dateKey(date: Date) {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
}
