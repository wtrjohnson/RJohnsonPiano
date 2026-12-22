import { EventSchedule } from "@/components/events/event-schedule";
import { PageSections } from "@/components/page-sections";
import { PageShell } from "@/components/page-shell";
import { RichTextContent } from "@/components/rich-text-content";
import { getPageContent, getPublishedEvents, getPublishedPageSections, getPublishedTermNotes } from "@/lib/content";
import { isStudioTermName } from "@/lib/studio-terms";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Studio Calendar | Piano Studio of Rene Johnson",
  description: "Review upcoming studio dates for lessons, tuition deadlines, recitals, festivals, class lessons, and closures.",
  path: "/events"
});

export default async function EventsPage() {
  const [events, termNotes, copy, sections] = await Promise.all([
    getPublishedEvents(),
    getPublishedTermNotes(),
    getPageContent("events"),
    getPublishedPageSections("events")
  ]);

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
        termNotes={termNotes.flatMap((note) =>
          isStudioTermName(note.termName)
            ? [{ id: note.id, termName: note.termName, termYear: note.termYear, title: note.title, body: note.body }]
            : []
        )}
      />
      <PageSections sections={sections} />
    </>
  );
}
