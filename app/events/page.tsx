import { EventSchedule } from "@/components/events/event-schedule";
import { PageShell } from "@/components/page-shell";
import { RichTextContent } from "@/components/rich-text-content";
import { getPageContent, getPublishedEvents } from "@/lib/content";

export default async function EventsPage() {
  const [events, copy] = await Promise.all([getPublishedEvents(), getPageContent("events")]);

  return (
    <>
      <PageShell eyebrow={copy.pageEyebrow} title={copy.pageTitle}>
        <RichTextContent html={copy.pageIntro} />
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
