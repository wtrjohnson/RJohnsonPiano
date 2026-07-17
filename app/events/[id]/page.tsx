import Link from "next/link";
import { notFound } from "next/navigation";
import { PageShell } from "@/components/page-shell";
import { getPublishedEventById } from "@/lib/content";
import { formatDateTime } from "@/lib/format";

export default async function EventDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const event = await getPublishedEventById(Number(id));
  if (!event) notFound();
  return (
    <>
      <PageShell eyebrow={event.category} title={event.title}>
        <p>{formatDateTime(event.startAt)}</p>
      </PageShell>
      <section className="mx-auto max-w-3xl px-4 py-14 sm:px-6 lg:px-8">
        <p className="font-medium leading-8 text-black/75">{event.description || "Details will be added soon."}</p>
        <dl className="studio-card mt-8 grid gap-4 p-5 text-sm">
          <div>
            <dt className="font-black">Location</dt>
            <dd className="mt-1 font-medium text-black/70">{event.location}</dd>
          </div>
          {"endAt" in event && event.endAt ? (
            <div>
              <dt className="font-black">Ends</dt>
              <dd className="mt-1 font-medium text-black/70">{formatDateTime(event.endAt)}</dd>
            </div>
          ) : null}
        </dl>
        {"externalUrl" in event && event.externalUrl ? (
          <Link href={event.externalUrl} className="studio-button mt-6 px-4 py-3">
            Event link
          </Link>
        ) : null}
      </section>
    </>
  );
}
