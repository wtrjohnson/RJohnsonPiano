import Link from "next/link";
import { Pencil } from "lucide-react";
import { deletePolicy, savePolicy } from "@/app/actions/admin";
import { TextInput } from "@/components/admin/admin-form";
import { EditorActions, EditorHeader, PreviewNotice, getIndexParam } from "@/components/admin/admin-editor";
import { RichTextEditor } from "@/components/admin/rich-text-editor";
import { getNumericParam, itemId } from "@/components/admin/visual-editor";
import { RichTextContent } from "@/components/rich-text-content";
import { requireAdmin } from "@/lib/auth";
import { getPolicies } from "@/lib/content";
import { hasDatabase } from "@/lib/env";

export default async function AdminPoliciesPage({ searchParams }: { searchParams?: Promise<{ edit?: string; editIndex?: string; new?: string }> }) {
  await requireAdmin();
  const params = searchParams ? await searchParams : {};
  const policies = await getPolicies();
  const editId = getNumericParam(params.edit);
  const editIndex = getIndexParam(params.editIndex);
  const editing = editId ? policies.find((policy) => itemId(policy) === editId) : editIndex !== null ? policies[editIndex] : undefined;
  const databaseReady = hasDatabase();

  if (params.new || editing) {
    return <PolicyEditor policy={editing} canSave={databaseReady} />;
  }

  return (
    <section className="bg-white">
      <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
        <header className="border-b-2 border-black pb-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-sm font-black uppercase tracking-[0.12em] text-studioBlue">Admin editing mode</p>
              <h1 className="mt-2 text-4xl font-black leading-[1.08] tracking-[0.01em] text-black sm:text-5xl">Studio Policies</h1>
            </div>
            <Link href="/admin/policies?new=1" className="studio-button w-fit rounded-t-[30px] px-4 py-3 text-sm">
              Add new
            </Link>
          </div>
        </header>

        <div className="divide-y-2 divide-black/12">
          {policies.map((policy, index) => {
            const id = itemId(policy);
            const editHref = id ? `/admin/policies?edit=${id}` : `/admin/policies?editIndex=${index}`;
            return (
              <article key={policy.title} className="grid gap-5 py-8 transition hover:bg-black/[0.025] sm:grid-cols-[1fr_auto]">
                <div>
                  <p className="text-xs font-black uppercase tracking-[0.12em] text-studioBlue">Order {policy.sortOrder}</p>
                  <h2 className="mt-2 text-2xl font-black leading-tight">{policy.title}</h2>
                  <RichTextContent html={policy.body} className="mt-4 max-w-3xl font-medium leading-7 text-black/70" />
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

function PolicyEditor({ policy, canSave }: { policy?: any; canSave: boolean }) {
  const id = itemId(policy);

  return (
    <section className="bg-white">
      <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
        <EditorHeader backHref="/admin/policies" eyebrow="Edit policy section" title={policy ? policy.title : "New policy section"} />

        <form action={savePolicy} className="grid gap-8 py-8">
          {id ? <input type="hidden" name="id" value={id} /> : null}
          <PreviewNotice canSave={canSave} />

          <div className="grid gap-5 md:grid-cols-[1fr_160px]">
            <TextInput name="title" label="Title" defaultValue={policy?.title} />
            <TextInput name="sortOrder" label="Order" type="number" defaultValue={policy?.sortOrder ?? 0} />
          </div>
          <RichTextEditor name="body" label="Policy text" defaultValue={policy?.body} />

          <EditorActions
            canSave={canSave}
            isEditing={Boolean(id)}
            deleteAction={deletePolicy}
            deleteId={id}
            saveLabel={policy ? "Update policy" : "Create policy"}
            deleteLabel="Delete policy"
          />
        </form>
      </div>
    </section>
  );
}
