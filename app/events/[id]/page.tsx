import Link from "next/link";
import { notFound } from "next/navigation";
import { RichTextContent } from "@/components/rich-text-content";
import { getPublishedEventById } from "@/lib/content";
import { studioEventLocation } from "@/lib/event-options";
import { formatDateTime } from "@/lib/format";
import { STUDIO_TIME_ZONE, studioParts } from "@/lib/studio-time";
import { plainTextFromRichText } from "@/lib/rich-text";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const event = await getPublishedEventById(Number(id));
  if (!event) {
    return pageMetadata({
      title: "Studio Event | Piano Studio of Rene Johnson",
      description: "Studio calendar details for piano lessons, recitals, festivals, and events.",
      path: `/events/${id}`
    });
  }

  const description =
    plainTextFromRichText(event.description) ||
    `${event.category} event on the Piano Studio of Rene Johnson calendar.`;

  return pageMetadata({
    title: `${event.title} | Studio Calendar`,
    description,
    path: `/events/${id}`
  });
}

export default async function EventDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const event = await getPublishedEventById(Number(id));
  if (!event) notFound();

  const startAt = new Date(event.startAt);
  const endAt = "endAt" in event && event.endAt ? new Date(event.endAt) : addHours(startAt, 1);
  const location = event.location?.trim();
  const mapQuery = getMapQuery(location);
  const googleCalendarUrl = getGoogleCalendarUrl({
    title: event.title,
    description: plainTextFromRichText(event.description),
    location: mapQuery,
    startAt,
    endAt
  });
  const icsUrl = getIcsUrl({
    title: event.title,
    description: plainTextFromRichText(event.description),
    location: mapQuery,
    startAt,
    endAt
  });

  return (
    <section className="bg-white">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        <Link href="/events" className="text-sm font-black uppercase tracking-[0.12em] text-studioBlue">
          Back to Studio Calendar
        </Link>

        <header className="mt-8 border-b-2 border-black pb-8">
          <p className="text-sm font-black uppercase tracking-[0.12em] text-studioBlue">{event.category}</p>
          <h1 className="mt-3 max-w-4xl text-4xl font-black leading-[1.08] tracking-[0.01em] text-black sm:text-5xl">{event.title}</h1>
        </header>

        <div className="grid gap-12 py-10 lg:grid-cols-[minmax(0,1fr)_420px] lg:items-start">
          <div>
            <div className="grid gap-5 border-b-2 border-black/12 pb-8 sm:grid-cols-[128px_1fr]">
              <DatePanel date={startAt} />
              <div>
                <dl className="grid gap-4 text-base">
                  <div>
                    <dt className="text-sm font-black uppercase tracking-[0.12em] text-black/48">Starts</dt>
                    <dd className="mt-1 text-xl font-black text-black">{formatDateTime(startAt)}</dd>
                  </div>
                  {"endAt" in event && event.endAt ? (
                    <div>
                      <dt className="text-sm font-black uppercase tracking-[0.12em] text-black/48">Ends</dt>
                      <dd className="mt-1 font-semibold text-black/70">{formatDateTime(event.endAt)}</dd>
                    </div>
                  ) : null}
                </dl>

                <div className="mt-6 flex flex-wrap gap-3">
                  <Link href={googleCalendarUrl} target="_blank" rel="noreferrer" className="studio-button rounded-tr-[30px] px-4 py-3 text-sm">
                    Add to Google Calendar
                  </Link>
                  <a href={icsUrl} download={`${slugForFile(event.title)}.ics`} className="border-2 border-studioBlue bg-white px-4 py-3 text-sm font-black text-studioBlue transition hover:bg-studioBlue hover:text-white">
                    Download .ics
                  </a>
                </div>
              </div>
            </div>

            <div className="pt-8">
              <h2 className="text-2xl font-black leading-tight">Details</h2>
              {event.description ? (
                <RichTextContent html={event.description} className="mt-4 font-medium leading-8 text-black/75" />
              ) : (
                <p className="mt-4 font-medium leading-8 text-black/75">Details will be added soon.</p>
              )}
              {"externalUrl" in event && event.externalUrl ? (
                <Link href={event.externalUrl} className="studio-button mt-7 rounded-tr-[30px] px-4 py-3">
                  Event link
                </Link>
              ) : null}
            </div>
          </div>

          <aside className="border-t-2 border-studioBlue pt-6 lg:border-l-2 lg:border-t-0 lg:pl-8 lg:pt-0">
            <p className="text-sm font-black uppercase tracking-[0.12em] text-studioBlue">Location</p>
            {location ? (
              <>
                <h2 className="mt-3 text-2xl font-black leading-tight">{location}</h2>
                {mapQuery !== location ? <p className="mt-2 font-semibold leading-7 text-black/64">{mapQuery}</p> : null}
                <Link href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(mapQuery)}`} target="_blank" rel="noreferrer" className="mt-5 inline-flex text-sm font-black uppercase tracking-[0.12em] text-studioBlue">
                  Open map
                </Link>
              </>
            ) : (
              <p className="mt-3 font-medium leading-7 text-black/70">Location details will be added soon.</p>
            )}
          </aside>
        </div>
      </div>
    </section>
  );
}

function DatePanel({ date }: { date: Date }) {
  return (
    <div className="flex min-h-[148px] w-[128px] flex-col items-center justify-center rounded-tr-[48px] border-2 border-studioBlue bg-studioBlue px-4 py-5 text-center text-white shadow-[4px_4px_0_rgba(0,0,0,0.14)]">
      <p className="text-lg font-black uppercase leading-none tracking-[0.08em]">{monthLabel(date)}</p>
      <p className="mt-3 text-6xl font-black leading-none">{studioParts(date).day}</p>
      <div className="mx-auto mt-3 h-px w-full bg-white/40" />
      <p className="mt-3 text-sm font-black leading-none">{timeLabel(date)}</p>
    </div>
  );
}

function addHours(date: Date, hours: number) {
  return new Date(date.getTime() + hours * 60 * 60 * 1000);
}

function getMapQuery(location?: string) {
  if (!location) return "";
  if (location.toLowerCase() === "piano studio of rene johnson") return studioEventLocation.address;
  return location;
}

function getGoogleCalendarUrl({
  title,
  description,
  location,
  startAt,
  endAt
}: {
  title: string;
  description?: string;
  location?: string;
  startAt: Date;
  endAt: Date;
}) {
  const params = new URLSearchParams({
    action: "TEMPLATE",
    text: title,
    dates: `${calendarDate(startAt)}/${calendarDate(endAt)}`,
    details: description ?? "",
    location: location ?? ""
  });
  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

function getIcsUrl({
  title,
  description,
  location,
  startAt,
  endAt
}: {
  title: string;
  description?: string;
  location?: string;
  startAt: Date;
  endAt: Date;
}) {
  const body = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Piano Studio of Rene Johnson//Studio Event//EN",
    "BEGIN:VEVENT",
    `UID:${calendarDate(startAt)}-${slugForFile(title)}@renej.us`,
    `DTSTAMP:${calendarDate(new Date())}`,
    `DTSTART:${calendarDate(startAt)}`,
    `DTEND:${calendarDate(endAt)}`,
    `SUMMARY:${escapeIcs(title)}`,
    `DESCRIPTION:${escapeIcs(description ?? "")}`,
    `LOCATION:${escapeIcs(location ?? "")}`,
    "END:VEVENT",
    "END:VCALENDAR"
  ].join("\r\n");

  return `data:text/calendar;charset=utf-8,${encodeURIComponent(body)}`;
}

function calendarDate(date: Date) {
  return date.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
}

function escapeIcs(value: string) {
  return value.replace(/\\/g, "\\\\").replace(/;/g, "\\;").replace(/,/g, "\\,").replace(/\n/g, "\\n");
}

function slugForFile(value: string) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)+/g, "");
}

function monthLabel(date: Date) {
  return new Intl.DateTimeFormat("en-US", { timeZone: STUDIO_TIME_ZONE, month: "short" }).format(date);
}

function timeLabel(date: Date) {
  return new Intl.DateTimeFormat("en-US", { timeZone: STUDIO_TIME_ZONE, hour: "numeric", minute: "2-digit" }).format(date);
}
