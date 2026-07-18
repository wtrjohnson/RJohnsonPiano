import Link from "next/link";
import { PageShell } from "@/components/page-shell";
import { getPublishedEvents } from "@/lib/content";

type EventItem = {
  id?: number;
  title: string;
  startAt: Date | string;
  endAt?: Date | string | null;
  category: string;
  description?: string;
};

type GroupedEventItem = EventItem & {
  fallbackId: number;
};

const termOrder = ["Summer Term", "Fall Term", "Winter Term", "Spring Term"] as const;

export default async function EventsPage() {
  const events = await getPublishedEvents();
  const groupedEvents = groupEventsByTerm(events);

  return (
    <>
      <PageShell eyebrow="Studio dates" title="Important dates organized by studio term.">
        <p>Use this list to review upcoming lessons, tuition dates, recitals, festivals, and other studio events.</p>
      </PageShell>

      <section className="bg-white">
        <div className="mx-auto max-w-5xl px-4 py-14 sm:px-6 lg:px-8">
          {groupedEvents.length ? (
            <div className="grid gap-12">
              {groupedEvents.map(({ term, events: termEvents }) => (
                <section key={term}>
                  <div className="border-b-2 border-black pb-4">
                    <p className="text-sm font-black uppercase tracking-[0.12em] text-studioBlue">Studio Term</p>
                    <h2 className="mt-2 text-3xl font-black leading-[1.08]">{term}</h2>
                  </div>
                  <div className="divide-y-2 divide-black/12">
                    {termEvents.map((event) => (
                      <EventRow key={`${event.title}-${event.startAt}`} event={event} href={`/events/${event.id ?? event.fallbackId}`} />
                    ))}
                  </div>
                </section>
              ))}
            </div>
          ) : (
            <div className="border-2 border-black bg-white p-6">
              <h2 className="text-2xl font-black">No studio dates are posted yet.</h2>
              <p className="mt-3 text-lg font-medium leading-8 text-black/72">Please check back for upcoming term dates.</p>
            </div>
          )}
        </div>
      </section>
    </>
  );
}

function EventRow({ event, href }: { event: EventItem; href: string }) {
  const startAt = new Date(event.startAt);
  const endAt = event.endAt ? new Date(event.endAt) : null;
  const showEndDate = endAt && endAt.toDateString() !== startAt.toDateString();

  return (
    <Link href={href} className="grid gap-5 py-7 transition hover:bg-black/[0.025] sm:grid-cols-[150px_1fr]">
      <div className="w-[112px] bg-black/[0.08] px-3 py-4 text-center text-black">
        <p className="text-xl font-medium uppercase leading-none">{monthLabel(startAt)}</p>
        <p className="mt-4 text-5xl font-light leading-none">{startAt.getDate()}</p>
        <div className="mx-auto mt-3 h-px w-full bg-black/14" />
        <p className="mt-3 text-base font-medium leading-none">{timeLabel(startAt)}</p>
      </div>
      <div className="border-l-4 border-studioBlue pl-4">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
          <h3 className="text-2xl font-black leading-tight">{event.title}</h3>
          <p className="text-xs font-black uppercase tracking-[0.12em] text-black/48">{event.category}</p>
        </div>
        {event.description ? <p className="mt-3 font-medium leading-7 text-black/70">{event.description}</p> : null}
        {showEndDate ? <p className="mt-3 text-sm font-semibold text-black/58">Through {dateLabel(endAt)}</p> : null}
        <p className="mt-4 text-sm font-black uppercase tracking-[0.12em] text-black/48">View details</p>
      </div>
    </Link>
  );
}

function groupEventsByTerm(events: EventItem[]) {
  const grouped = new Map<string, GroupedEventItem[]>();

  for (const event of events
    .map((event, index) => ({ ...event, fallbackId: index + 1 }))
    .sort((a, b) => new Date(a.startAt).getTime() - new Date(b.startAt).getTime())) {
    const term = getStudioTerm(event);
    grouped.set(term, [...(grouped.get(term) ?? []), event]);
  }

  return Array.from(grouped.entries())
    .map(([term, termEvents]) => ({ term, events: termEvents }))
    .sort((a, b) => getTermSortValue(a.term, a.events[0]) - getTermSortValue(b.term, b.events[0]));
}

function getStudioTerm(event: EventItem) {
  const title = event.title.toLowerCase();
  const category = event.category.toLowerCase();
  const date = new Date(event.startAt);
  const month = date.getMonth();
  const day = date.getDate();

  if (title.includes("summer") || category.includes("summer")) return "Summer Term";
  if (title.includes("fall") || category.includes("fall")) return "Fall Term";
  if (title.includes("winter") || category.includes("winter")) return "Winter Term";
  if (title.includes("spring") || category.includes("spring")) return "Spring Term";

  if (month >= 5 && month <= 7) return "Summer Term";
  if (month >= 8 && month <= 11) return "Fall Term";
  if (month <= 1 || (month === 2 && day <= 21)) return "Winter Term";
  return "Spring Term";
}

function getTermSortValue(term: string, firstEvent?: EventItem) {
  const firstDate = firstEvent ? new Date(firstEvent.startAt) : new Date();
  const academicYear = firstDate.getMonth() >= 5 ? firstDate.getFullYear() : firstDate.getFullYear() - 1;
  const termIndex = termOrder.indexOf(term as (typeof termOrder)[number]);
  return academicYear * 10 + (termIndex === -1 ? termOrder.length : termIndex);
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
