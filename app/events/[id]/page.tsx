import Link from "next/link";
import { notFound } from "next/navigation";
import { PageShell } from "@/components/page-shell";
import { getPublishedEventById } from "@/lib/content";
import { formatDateTime } from "@/lib/format";

export default async function EventDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const event = await getPublishedEventById(Number(id));
  if (!event) notFound();
  const location = event.location?.trim();
  const endAt = "endAt" in event ? event.endAt : null;

  return (
    <>
      <PageShell eyebrow={event.category} title={event.title}>
        <p>{formatDateTime(event.startAt)}</p>
      </PageShell>
      <section className="mx-auto max-w-3xl px-4 py-14 sm:px-6 lg:px-8">
        <Link href="/events" className="text-sm font-black uppercase tracking-[0.12em] text-studioBlue">
          Back to Studio Calendar
        </Link>
        <p className="mt-6 font-medium leading-8 text-black/75">{event.description || "Details will be added soon."}</p>
        {location || endAt ? (
          <dl className="studio-card mt-8 grid gap-4 p-5 text-sm">
            {location ? (
              <div>
                <dt className="font-black">Location</dt>
                <dd className="mt-1 font-medium text-black/70">{location}</dd>
              </div>
            ) : null}
            {endAt ? (
              <div>
                <dt className="font-black">Ends</dt>
                <dd className="mt-1 font-medium text-black/70">{formatDateTime(endAt)}</dd>
              </div>
            ) : null}
          </dl>
        ) : null}
        {"externalUrl" in event && event.externalUrl ? (
          <Link href={event.externalUrl} className="studio-button mt-6 px-4 py-3">
            Event link
          </Link>
        ) : null}
        {location ? (
          <section className="mt-10 overflow-hidden rounded-tr-[56px] border-2 border-studioBlue">
            <iframe
              title={`Map for ${location}`}
              src={`https://www.google.com/maps?q=${encodeURIComponent(location)}&output=embed`}
              className="h-[320px] w-full"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </section>
        ) : null}
      </section>
    </>
  );
}
