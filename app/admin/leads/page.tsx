import { deleteLead, updateLeadStatus } from "@/app/actions/admin";
import { UndoableDeleteButton } from "@/components/admin/undoable-delete-button";
import { requireAdmin } from "@/lib/auth";
import { getLeads } from "@/lib/content";
import { formatDateTime } from "@/lib/format";

const statuses = ["new", "contacted", "waitlist", "enrolled", "archived"];

export default async function AdminLeadsPage() {
  await requireAdmin();
  const leads = await getLeads();
  return (
    <section>
      <header className="border-b-2 border-black pb-6">
        <p className="text-sm font-black uppercase tracking-[0.12em] text-studioBlue">Admin inbox</p>
        <h1 className="mt-2 text-4xl font-black leading-[1.08] tracking-[0.01em] text-black sm:text-5xl">Leads</h1>
        <p className="mt-4 max-w-3xl font-medium leading-8 text-black/65">
          Review contact form submissions, update their status, and remove leads that no longer need to be kept.
        </p>
      </header>

      <div className="mt-6 grid min-w-0 gap-5">
        {leads.length === 0 ? <p className="rounded-lg bg-white p-5 text-black/65">No leads yet.</p> : null}
        {leads.map((lead) => {
          const content = normalizeLead(lead);

          return (
            <article key={lead.id} className="min-w-0 overflow-hidden rounded-lg border border-black/10 bg-white p-5 shadow-sm">
              <div className="grid min-w-0 gap-5 lg:grid-cols-[1fr_auto]">
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-3">
                    <h2 className="min-w-0 break-words text-2xl font-black leading-tight">{lead.studentName}</h2>
                    <span className="rounded-full bg-studioBlue/10 px-3 py-1 text-xs font-black uppercase tracking-[0.12em] text-studioBlue">
                      {lead.status}
                    </span>
                  </div>
                  <p className="mt-1 text-sm font-semibold text-black/55">{formatDateTime(lead.createdAt)}</p>
                </div>

                <div className="flex flex-wrap items-start gap-2">
                  <form action={updateLeadStatus} className="flex gap-2">
                    <input type="hidden" name="id" value={lead.id} />
                    <select name="status" defaultValue={lead.status} className="border-2 border-black bg-white px-3 py-2 text-sm font-bold">
                      {statuses.map((status) => (
                        <option key={status} value={status}>
                          {status}
                        </option>
                      ))}
                    </select>
                    <button className="studio-button px-3 py-2 text-sm">Update</button>
                  </form>
                  <form action={deleteLead}>
                    <input type="hidden" name="id" value={lead.id} />
                    <UndoableDeleteButton
                      label="Delete"
                      pendingMessage="Lead will be deleted."
                      className="inline-flex items-center gap-2 border-2 border-red-700 bg-white px-3 py-2 text-sm font-black text-red-700 transition hover:bg-red-700 hover:text-white"
                      iconSize={15}
                    />
                  </form>
                </div>
              </div>

              <dl className="mt-5 grid min-w-0 gap-3 text-sm md:grid-cols-2 xl:grid-cols-3">
                {content.details.map(([label, value]) => (
                  <div key={label} className="min-w-0 rounded-md bg-[#f4f5f8] p-3">
                    <dt className="text-xs font-black uppercase tracking-[0.12em] text-studioBlue">{label}</dt>
                    <dd className="mt-1 min-w-0 whitespace-pre-wrap break-words font-semibold leading-6 text-black/72">{value || "N/A"}</dd>
                  </div>
                ))}
              </dl>

              <div className="mt-5 grid min-w-0 gap-4 lg:grid-cols-[1.2fr_0.8fr]">
                <section className="min-w-0 rounded-md border-2 border-black/10 p-4">
                  <h3 className="text-sm font-black uppercase tracking-[0.12em] text-studioBlue">Custom message</h3>
                  <p className="mt-3 min-w-0 whitespace-pre-wrap break-words leading-7 text-black/72">{content.message || "No custom message provided."}</p>
                </section>

                <section className="min-w-0 rounded-md bg-mist p-4">
                  <h3 className="text-sm font-black uppercase tracking-[0.12em] text-studioBlue">Additional details</h3>
                  {content.notes.length ? (
                    <dl className="mt-3 grid gap-3 text-sm">
                      {content.notes.map(([label, value]) => (
                        <div key={`${label}-${value}`} className="min-w-0">
                          <dt className="font-black text-black">{label}</dt>
                          <dd className="mt-1 whitespace-pre-wrap break-words leading-6 text-black/70">{value}</dd>
                        </div>
                      ))}
                    </dl>
                  ) : (
                    <p className="mt-3 text-sm font-medium text-black/58">No extra details provided.</p>
                  )}
                </section>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}

type Lead = Awaited<ReturnType<typeof getLeads>>[number];

function normalizeLead(lead: Lead) {
  const parsedMessage = parseLabeledText(lead.message);
  const parsedNotes = parseLabeledText(lead.schedulingNotes ?? "");
  const message = parsedMessage.message ?? lead.message;
  const detailMap = new Map<string, string>([...parsedMessage.details, ...parsedNotes.details]);

  const details: [string, string][] = [
    ["Email", lead.email],
    ["Phone", lead.phone || ""],
    ["Subject", lead.lessonInterest],
    ["Who lessons are for", lead.parentName || detailMap.get("Who lessons are for") || ""],
    ["Age/adult note", lead.ageOrGrade || detailMap.get("Child age/adult note") || ""],
    ["Experience", cleanExperience(lead.experienceLevel, detailMap.get("Experience"))]
  ];

  const noteCandidates: [string, string][] = [
    ["How they heard about Rene", detailMap.get("How they heard about Rene") ?? ""],
    ["Piano/keyboard access", detailMap.get("Piano/keyboard access") ?? ""],
    ["Goals", detailMap.get("Goals") ?? ""]
  ];
  const notes = noteCandidates.filter(([, value]) => Boolean(value));

  return { details, notes, message };
}

function cleanExperience(value: string, parsedExperience?: string) {
  if (parsedExperience) return parsedExperience;
  return value === "Contact form" ? "" : value;
}

function parseLabeledText(value: string) {
  const details: [string, string][] = [];
  let message: string | undefined;

  for (const block of value.split(/\n{2,}/).map((part) => part.trim()).filter(Boolean)) {
    const match = block.match(/^([^:\n]+):\s*([\s\S]*)$/);
    if (!match) continue;
    const label = match[1].trim();
    const content = match[2].trim();
    if (label === "Message") message = content;
    else details.push([label, content]);
  }

  return { details, message };
}
