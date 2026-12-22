import Link from "next/link";
import { Pencil } from "lucide-react";
import { deleteEvent, saveEvent } from "@/app/actions/admin";
import { SelectInput, TextInput } from "@/components/admin/admin-form";
import { Checkbox, EditorActions, EditorHeader, PreviewNotice, getIndexParam } from "@/components/admin/admin-editor";
import { LocationPresetInput } from "@/components/admin/location-preset-input";
import { RichTextEditor } from "@/components/admin/rich-text-editor";
import { getNumericParam, itemId } from "@/components/admin/visual-editor";
import { RichTextContent } from "@/components/rich-text-content";
import { eventCategoryOptions } from "@/lib/event-options";
import { requireAdmin } from "@/lib/auth";
import { getAllEvents } from "@/lib/content";
import { hasDatabase } from "@/lib/env";
import { formatDateTime } from "@/lib/format";

export default async function AdminEventsPage({ searchParams }: { searchParams?: Promise<{ edit?: string; editIndex?: string; new?: string; tab?: string }> }) {
  await requireAdmin();
  const params = searchParams ? await searchParams : {};
  const events = await getAllEvents();
  const editId = getNumericParam(params.edit);
  const editIndex = getIndexParam(params.editIndex);
  const editing = editId ? events.find((event) => itemId(event) === editId) : editIndex !== null ? events[editIndex] : undefined;
  const databaseReady = hasDatabase();
  const tab: EventTab = params.tab === "past" ? "past" : "upcoming";

  if (params.new || editing) {
    return <EventEditor event={editing} canSave={databaseReady} returnTab={tab} />;
  }

  // Keep each event's index in the full list: editIndex links (no database) point into it.
  const now = Date.now();
  const indexed = events.map((event, index) => ({ event, index }));
  const pastEvents = indexed
    .filter(({ event }) => isPastEvent(event, now))
    .sort((a, b) => new Date(b.event.startAt).getTime() - new Date(a.event.startAt).getTime());
  const upcomingEvents = indexed.filter(({ event }) => !isPastEvent(event, now));
  const visibleEvents = tab === "past" ? pastEvents : upcomingEvents;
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
            <Link href={`/admin/events?new=1${tabQuery}`} className="studio-button w-fit rounded-t-[30px] px-4 py-3 text-sm">
              Add new
            </Link>
          </div>
        </header>

        <nav aria-label="Calendar events" className="flex gap-3 border-b-2 border-black/12 py-5">
          <EventTabLink href="/admin/events" label="Upcoming" count={upcomingEvents.length} active={tab === "upcoming"} />
          <EventTabLink href="/admin/events?tab=past" label="Past" count={pastEvents.length} active={tab === "past"} />
        </nav>

        {visibleEvents.length === 0 ? (
          <div className="py-12">
            <h2 className="text-2xl font-black">{tab === "past" ? "No past events yet." : "No upcoming events."}</h2>
            {tab === "upcoming" ? <p className="mt-2 font-medium text-black/60">Use Add new to schedule one.</p> : null}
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
            <TextInput name="startAt" label="Starts" type="datetime-local" defaultValue={dateTimeValue(event?.startAt)} />
            <TextInput name="endAt" label="Ends" type="datetime-local" defaultValue={dateTimeValue(event?.endAt)} required={false} />
          </div>
          <TextInput name="externalUrl" label="External URL" defaultValue={event?.externalUrl} required={false} />
          <Checkbox name="isPublished" label="Published" defaultChecked={event?.isPublished ?? true} />

          <EditorActions canSave={canSave} isEditing={Boolean(id)} deleteAction={deleteEvent} deleteId={id} saveLabel={event ? "Update event" : "Create event"} />
        </form>
      </div>
    </section>
  );
}

function dateTimeValue(value?: Date | string | null) {
  return value ? new Date(value).toISOString().slice(0, 16) : "";
}
