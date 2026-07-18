import { EventSchedule } from "@/components/events/event-schedule";
import { PageShell } from "@/components/page-shell";
import { getPublishedEvents } from "@/lib/content";

export default async function EventsPage() {
  const events = await getPublishedEvents();

  return (
    <>
      <PageShell eyebrow="Studio dates" title="Important dates organized by studio term.">
        <p>Use this list to review upcoming lessons, tuition dates, recitals, festivals, and other studio events.</p>
      </PageShell>

      <EventSchedule
        events={events.map((event, index) => ({
          id: "id" in event ? event.id : undefined,
          fallbackId: index + 1,
          title: event.title,
          startAt: new Date(event.startAt).toISOString(),
          endAt: event.endAt ? new Date(event.endAt).toISOString() : null,
          category: event.category,
          description: event.description
        }))}
      />
    </>
  );
}
