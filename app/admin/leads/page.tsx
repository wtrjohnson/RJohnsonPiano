import { updateLeadStatus } from "@/app/actions/admin";
import { requireAdmin } from "@/lib/auth";
import { getLeads } from "@/lib/content";
import { formatDateTime } from "@/lib/format";

const statuses = ["new", "contacted", "waitlist", "enrolled", "archived"];

export default async function AdminLeadsPage() {
  await requireAdmin();
  const leads = await getLeads();
  return (
    <>
      <h1 className="text-3xl font-semibold">Leads</h1>
      <div className="mt-6 grid gap-4">
        {leads.length === 0 ? <p className="rounded-lg bg-white p-5 text-ink/65">No leads yet.</p> : null}
        {leads.map((lead) => (
          <article key={lead.id} className="rounded-lg border border-ink/10 bg-white p-5 shadow-sm">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <h2 className="text-xl font-semibold">{lead.studentName}</h2>
                <p className="mt-1 text-sm text-ink/65">{formatDateTime(lead.createdAt)}</p>
              </div>
              <form action={updateLeadStatus} className="flex gap-2">
                <input type="hidden" name="id" value={lead.id} />
                <select name="status" defaultValue={lead.status} className="rounded-md border border-ink/15 px-3 py-2 text-sm">
                  {statuses.map((status) => (
                    <option key={status} value={status}>
                      {status}
                    </option>
                  ))}
                </select>
                <button className="rounded-md bg-moss px-3 py-2 text-sm font-semibold text-white">Update</button>
              </form>
            </div>
            <dl className="mt-4 grid gap-2 text-sm text-ink/70 md:grid-cols-2">
              <div><dt className="font-semibold text-ink">Parent</dt><dd>{lead.parentName || "N/A"}</dd></div>
              <div><dt className="font-semibold text-ink">Email</dt><dd>{lead.email}</dd></div>
              <div><dt className="font-semibold text-ink">Phone</dt><dd>{lead.phone || "N/A"}</dd></div>
              <div><dt className="font-semibold text-ink">Age/grade</dt><dd>{lead.ageOrGrade || "N/A"}</dd></div>
              <div><dt className="font-semibold text-ink">Interest</dt><dd>{lead.lessonInterest}</dd></div>
              <div><dt className="font-semibold text-ink">Experience</dt><dd>{lead.experienceLevel}</dd></div>
            </dl>
            <p className="mt-4 leading-7 text-ink/72">{lead.message}</p>
            {lead.schedulingNotes ? <p className="mt-3 rounded-md bg-mist p-3 text-sm text-ink/70">{lead.schedulingNotes}</p> : null}
          </article>
        ))}
      </div>
    </>
  );
}
