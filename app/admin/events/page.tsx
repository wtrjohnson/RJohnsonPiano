import Link from "next/link";
import { Pencil } from "lucide-react";
import { deleteEvent, deleteTermNote, saveEvent, saveTermNote } from "@/app/actions/admin";
import { SelectInput, TextInput } from "@/components/admin/admin-form";
import { Checkbox, EditorActions, EditorHeader, PreviewNotice, getIndexParam } from "@/components/admin/admin-editor";
import { LocationPresetInput } from "@/components/admin/location-preset-input";
import { RichTextEditor } from "@/components/admin/rich-text-editor";
import { getNumericParam, itemId } from "@/components/admin/visual-editor";
import { RichTextContent } from "@/components/rich-text-content";
import { eventCategoryOptions } from "@/lib/event-options";
import { requireAdmin } from "@/lib/auth";
import { getAllEvents, getAllTermNotes } from "@/lib/content";
import { hasDatabase } from "@/lib/env";
import { formatDateTime } from "@/lib/format";
import { studioDateTimeInputValue } from "@/lib/studio-time";
import { isStudioTermName, studioTerm, studioTermNames, termEndTime } from "@/lib/studio-terms";

export default async function AdminEventsPage({
  searchParams
}: {
  searchParams?: Promise<{ edit?: string; editIndex?: string; new?: string; tab?: string; editNote?: string; newNote?: string }>;
}) {
  await requireAdmin();
  const params = searchParams ? await searchParams : {};
  const [events, termNotes] = await Promise.all([getAllEvents(), getAllTermNotes()]);
  const editId = getNumericParam(params.edit);
  const editIndex = getIndexParam(params.editIndex);
  const editing = editId ? events.find((event) => itemId(event) === editId) : editIndex !== null ? events[editIndex] : undefined;
  const databaseReady = hasDatabase();
  const tab: EventTab = params.tab === "past" ? "past" : "upcoming";

  if (params.new || editing) {
    return <EventEditor event={editing} canSave={databaseReady} returnTab={tab} />;
  }

  const editNoteId = getNumericParam(params.editNote);
  const editingNote = editNoteId ? termNotes.find((note) => note.id === editNoteId) : undefined;
  if (params.newNote || editingNote) {
    return <TermNoteEditor note={editingNote} canSave={databaseReady} returnTab={tab} />;
  }

  // Keep each event's index in the full list: editIndex links (no database) point into it.
  const now = Date.now();
  const indexed = events.map((event, index) => ({ event, index }));
  const pastEvents = indexed
    .filter(({ event }) => isPastEvent(event, now))
    .sort((a, b) => new Date(b.event.startAt).getTime() - new Date(a.event.startAt).getTime());
  const upcomingEvents = indexed.filter(({ event }) => !isPastEvent(event, now));
  const visibleEvents = tab === "past" ? pastEvents : upcomingEvents;

  // A term note belongs to Upcoming until its term is over (last published event ended, or season over).
  const publishedEvents = events.filter((event) => event.isPublished !== false);
  const notesWithTerm = termNotes.flatMap((note) => {
    if (!isStudioTermName(note.termName)) return [];
    const term = studioTerm(note.termName, note.termYear);
    return [{ note, term, isPast: termEndTime(term, publishedEvents) < now }];
  });
  const visibleNotes = notesWithTerm
    .filter(({ isPast }) => isPast === (tab === "past"))
    .sort((a, b) => (tab === "past" ? -1 : 1) * (a.term.sortValue - b.term.sortValue) || a.note.sortOrder - b.note.sortOrder);
  const tabQuery = tab === "past" ? "&tab=past" : "";

  return (
    <section className="bg-white">
      <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
        <header className="border-b-2 border-black pb-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-sm font-black uppercase tracking-[0.12em] text-studioBlue">Admin editing mode</p>
              <h1 className="mt-2 text-4xl font-black leading-[1.08] tracking-[0.01em] text-black sm:text-5xl">Studio Calendar</h1>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link href={`/admin/events?new=1${tabQuery}`} className="studio-button w-fit rounded-t-[30px] px-4 py-3 text-sm">
                Add event
              </Link>
              <Link href={`/admin/events?newNote=1${tabQuery}`} className="studio-button w-fit rounded-t-[30px] px-4 py-3 text-sm">
                Add term note
              </Link>
            </div>
          </div>
        </header>

        <nav aria-label="Calendar events" className="flex gap-3 border-b-2 border-black/12 py-5">
          <EventTabLink href="/admin/events" label="Upcoming" count={upcomingEvents.length} active={tab === "upcoming"} />
          <EventTabLink href="/admin/events?tab=past" label="Past" count={pastEvents.length} active={tab === "past"} />
        </nav>

        {visibleNotes.length ? (
          <div className="grid gap-2 border-b-2 border-black/12 py-5">
            {visibleNotes.map(({ note, term }) => (
              <article key={note.id} className="flex flex-col gap-3 border border-black/15 px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.12em] text-black/50">
                    Term note · {term.label}
                    {note.isPublished === false ? " · Draft" : ""}
                  </p>
                  <h2 className="mt-0.5 text-lg font-bold leading-tight">{note.title}</h2>
                </div>
                <Link href={`/admin/events?editNote=${note.id}${tabQuery}`} className="studio-button h-fit w-fit gap-2 rounded-t-[30px] px-4 py-3 text-sm">
                  <Pencil size={16} />
                  Edit
                </Link>
              </article>
            ))}
          </div>
        ) : null}

        {visibleEvents.length === 0 ? (
          <div className="py-12">
            <h2 className="text-2xl font-black">{tab === "past" ? "No past events yet." : "No upcoming events."}</h2>
            {tab === "upcoming" ? <p className="mt-2 font-medium text-black/60">Use Add event to schedule one.</p> : null}
          </div>
        ) : null}

        <div className="divide-y-2 divide-black/12">
          {visibleEvents.map(({ event, index }) => {
            const id = itemId(event);
            const editHref = (id ? `/admin/events?edit=${id}` : `/admin/events?editIndex=${index}`) + tabQuery;
            return (
              <article key={`${event.title}-${event.startAt}`} className="grid gap-5 py-8 transition hover:bg-black/[0.025] sm:grid-cols-[1fr_auto]">
                <div className="grid gap-3 border-l-4 border-studioBlue pl-4 sm:grid-cols-[190px_1fr]">
                  <p className="text-sm font-black text-studioBlue">{formatDateTime(event.startAt)}</p>
                  <div>
                    <h2 className="text-2xl font-black leading-tight">{event.title}</h2>
                    <p className="mt-1 text-sm font-semibold text-black/60">
                      {event.category} {event.isPublished === false ? "· Draft" : ""}
                    </p>
                    <RichTextContent html={event.description} className="mt-2 line-clamp-3 font-medium leading-7 text-black/70" />
                    <Link href={`/events/${id ?? index + 1}`} className="mt-4 inline-flex text-sm font-black uppercase tracking-[0.12em] text-black/48 hover:text-studioBlue">
                      Public view
                    </Link>
                  </div>
                </div>
                <Link href={editHref} className="studio-button h-fit w-fit gap-2 rounded-t-[30px] px-4 py-3 text-sm">
                  <Pencil size={16} />
                  Edit
                </Link>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

type EventTab = "upcoming" | "past";

// Same rule as the public calendar: an event is past once its end (or start, if no end) has passed.
function isPastEvent(event: { startAt: Date | string; endAt?: Date | string | null }, now: number) {
  return new Date(event.endAt ?? event.startAt).getTime() < now;
}

function EventTabLink({ href, label, count, active }: { href: string; label: string; count: number; active: boolean }) {
  return (
    <Link
      href={href}
      aria-current={active ? "page" : undefined}
      className={
        active
          ? "studio-button rounded-t-[30px] px-4 py-2 text-sm"
          : "rounded-t-[30px] border-2 border-black/20 px-4 py-2 text-sm font-black text-black/60 transition hover:border-studioBlue hover:text-studioBlue"
      }
    >
      {label} ({count})
    </Link>
  );
}

function EventEditor({ event, canSave, returnTab }: { event?: any; canSave: boolean; returnTab: EventTab }) {
  const id = itemId(event);
  const backHref = returnTab === "past" ? "/admin/events?tab=past" : "/admin/events";

  return (
    <section className="bg-white">
      <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
        <EditorHeader backHref={backHref} eyebrow="Edit calendar event" title={event ? event.title : "New calendar event"} />

        <form action={saveEvent} className="grid gap-8 py-8">
          {id ? <input type="hidden" name="id" value={id} /> : null}
          <input type="hidden" name="returnTab" value={returnTab} />
          <PreviewNotice canSave={canSave} />

          <div className="grid gap-5 md:grid-cols-2">
            <TextInput name="title" label="Title" defaultValue={event?.title} />
            <SelectInput name="category" label="Category" defaultValue={event?.category ?? "Studio"} options={eventCategoryOptions} />
          </div>
          <RichTextEditor name="description" label="Description" defaultValue={event?.description} minHeight="min-h-[240px]" />
          <LocationPresetInput defaultValue={event?.location ?? ""} />
          <div className="grid gap-5 md:grid-cols-2">
            <TextInput name="startAt" label="Starts (Eastern time)" type="datetime-local" defaultValue={dateTimeValue(event?.startAt)} />
            <TextInput name="endAt" label="Ends (Eastern time)" type="datetime-local" defaultValue={dateTimeValue(event?.endAt)} required={false} />
          </div>
          <TextInput name="externalUrl" label="External URL" defaultValue={event?.externalUrl} required={false} />
          <Checkbox name="isPublished" label="Published" defaultChecked={event?.isPublished ?? true} />

          <EditorActions canSave={canSave} isEditing={Boolean(id)} deleteAction={deleteEvent} deleteId={id} saveLabel={event ? "Update event" : "Create event"} />
        </form>
      </div>
    </section>
  );
}

function TermNoteEditor({ note, canSave, returnTab }: { note?: any; canSave: boolean; returnTab: EventTab }) {
  const id: number | null = note?.id ?? null;
  const backHref = returnTab === "past" ? "/admin/events?tab=past" : "/admin/events";
  const thisYear = new Date().getFullYear();
  const years = Array.from(new Set([thisYear - 1, thisYear, thisYear + 1, thisYear + 2, ...(note ? [note.termYear] : [])]))
    .sort()
    .map(String);
  const nextYear = new Date().getMonth() >= 9 ? thisYear + 1 : thisYear;

  return (
    <section className="bg-white">
      <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
        <EditorHeader backHref={backHref} eyebrow="Edit term note" title={note ? note.title : "New term note"} />

        <form action={saveTermNote} className="grid gap-8 py-8">
          {id ? <input type="hidden" name="id" value={id} /> : null}
          <input type="hidden" name="returnTab" value={returnTab} />
          <PreviewNotice canSave={canSave} />
          <p className="font-medium leading-7 text-black/70">
            Term notes have no date. They stay pinned, collapsed, above that term&apos;s events on the public calendar until the term&apos;s last event is over.
          </p>

          <div className="grid gap-5 md:grid-cols-3">
            <SelectInput name="termName" label="Term" defaultValue={note?.termName ?? "Winter Term"} options={studioTermNames} />
            <SelectInput name="termYear" label="Year" defaultValue={String(note?.termYear ?? nextYear)} options={years} />
            <TextInput name="sortOrder" label="Order (lower shows first)" type="number" defaultValue={note?.sortOrder ?? 0} />
          </div>
          <TextInput name="title" label="Title" defaultValue={note?.title} />
          <RichTextEditor name="body" label="Details" defaultValue={note?.body} minHeight="min-h-[320px]" />
          <Checkbox name="isPublished" label="Published" defaultChecked={note?.isPublished ?? true} />

          <EditorActions canSave={canSave} isEditing={Boolean(id)} deleteAction={deleteTermNote} deleteId={id} saveLabel={note ? "Update term note" : "Create term note"} />
        </form>
      </div>
    </section>
  );
}

function dateTimeValue(value?: Date | string | null) {
  return studioDateTimeInputValue(value);
}
