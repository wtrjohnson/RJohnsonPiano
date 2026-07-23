import Link from "next/link";
import { deleteResource, saveResource } from "@/app/actions/admin";
import { SaveButton, TextInput } from "@/components/admin/admin-form";
import { FormSaveStatus } from "@/components/admin/form-save-status";
import { RichTextEditor } from "@/components/admin/rich-text-editor";
import { AdminDrawer, EditableRegion, VisualAdminPage, getNumericParam, itemId } from "@/components/admin/visual-editor";
import { RichTextContent } from "@/components/rich-text-content";
import { requireAdmin } from "@/lib/auth";
import { getAllResources } from "@/lib/content";

export default async function AdminResourcesPage({ searchParams }: { searchParams?: Promise<{ edit?: string; new?: string }> }) {
  await requireAdmin();
  const params = searchParams ? await searchParams : {};
  const resources = await getAllResources();
  const editId = getNumericParam(params.edit);
  const editing = editId ? resources.find((resource) => itemId(resource) === editId) : undefined;
  const drawer = params.new || editing ? (
    <AdminDrawer title={editing ? `Edit ${editing.title}` : "New resource"} closeHref="/admin/resources">
      <ResourceForm resource={editing} />
    </AdminDrawer>
  ) : null;

  return (
    <VisualAdminPage
      title="Theory resources"
      description="Edit the resource links and categories that appear on the public Theory Resources page."
      addHref="/admin/resources?new=1"
      drawer={drawer}
    >
      <section className="bg-white p-4 sm:p-8">
        <div className="mb-8">
          <p className="text-sm font-black uppercase tracking-[0.12em] text-studioBlue">Theory resources</p>
          <h2 className="max-w-3xl text-4xl font-black leading-[1.08]">Helpful links and materials for student learning.</h2>
        </div>
        <div className="grid gap-5 md:grid-cols-2">
          {resources.map((resource) => {
            const id = itemId(resource);
            const resourceUrl = resource.url?.trim();
            return (
              <EditableRegion
                key={resource.title}
                title={resource.title}
                editHref={id ? `/admin/resources?edit=${id}` : undefined}
                deleteAction={deleteResource}
                deleteId={id}
              >
                <article className="studio-card h-full p-5">
                  <p className="text-sm font-black text-studioBlue">
                    {resource.category} {resource.isPublished === false ? "· Draft" : ""}
                  </p>
                  <h3 className="mt-2 text-2xl font-black">{resource.title}</h3>
                  <RichTextContent html={resource.description} className="mt-3 font-medium leading-7 text-black/70" />
                  {resourceUrl ? (
                    <Link href={resourceUrl} className="mt-5 inline-flex font-semibold text-studioBlue">
                      Resource link
                    </Link>
                  ) : null}
                </article>
              </EditableRegion>
            );
          })}
        </div>
      </section>
    </VisualAdminPage>
  );
}

function ResourceForm({ resource }: { resource?: any }) {
  return (
    <form action={saveResource} className="grid gap-4">
      {resource?.id ? <input type="hidden" name="id" value={resource.id} /> : null}
      <div className="grid gap-4 md:grid-cols-2">
        <TextInput name="title" label="Title" defaultValue={resource?.title} />
        <TextInput name="category" label="Category" defaultValue={resource?.category ?? "Theory"} />
      </div>
      <TextInput name="url" label="URL" defaultValue={resource?.url} required={false} />
      <RichTextEditor name="description" label="Description" defaultValue={resource?.description} minHeight="min-h-[220px]" />
      <TextInput name="sortOrder" label="Order" type="number" defaultValue={resource?.sortOrder ?? 0} />
      <label className="flex items-center gap-2 text-sm font-medium">
        <input type="checkbox" name="isPublished" defaultChecked={resource?.isPublished ?? true} value="true" />
        Published
      </label>
      <SaveButton label={resource ? "Update resource" : "Create resource"} />
      <FormSaveStatus canSave={true} saveLabel={resource ? "Update resource" : "Create resource"} />
    </form>
  );
}
