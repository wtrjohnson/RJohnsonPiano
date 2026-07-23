import Link from "next/link";
import { Pencil, Plus, RotateCcw } from "lucide-react";
import { deletePageSection, resetPageContent, savePageContent, savePageSection } from "@/app/actions/admin";
import { TextArea, TextInput } from "@/components/admin/admin-form";
import { FormSaveStatus } from "@/components/admin/form-save-status";
import { PageContentFields } from "@/components/admin/page-content-fields";
import { Checkbox, EditorActions, EditorHeader, PreviewNotice, getIndexParam } from "@/components/admin/admin-editor";
import { RichTextEditor } from "@/components/admin/rich-text-editor";
import { requireAdmin } from "@/lib/auth";
import { getAllPageSections, getPageContent } from "@/lib/content";
import { hasDatabase } from "@/lib/env";
import { getPageContentDefinition, pageContentDefinitions, pageSectionTypes } from "@/lib/page-content";

export default async function AdminPagesPage({
  searchParams
}: {
  searchParams?: Promise<{ page?: string; section?: string; sectionIndex?: string; newSection?: string }>;
}) {
  await requireAdmin();
  const params = searchParams ? await searchParams : {};
  const selectedPage = params.page ?? pageContentDefinitions[0].key;
  const definition = getPageContentDefinition(selectedPage) ?? pageContentDefinitions[0];
  const values = await getPageContent(definition.key);
  const sections = await getAllPageSections(definition.key);
  const canSave = hasDatabase();
  const sectionId = Number(params.section);
  const sectionIndex = getIndexParam(params.sectionIndex);
  const editingSection = Number.isFinite(sectionId) && sectionId > 0 ? sections.find((section) => section.id === sectionId) : sectionIndex !== null ? sections[sectionIndex] : undefined;

  if (params.newSection || editingSection) {
    return <PageSectionEditor pageKey={definition.key} section={editingSection} canSave={canSave} />;
  }

  return (
    <section className="bg-white">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
        <header className="border-b-2 border-black pb-8">
          <p className="text-sm font-black uppercase tracking-[0.12em] text-studioBlue">Admin editing mode</p>
          <h1 className="mt-2 text-4xl font-black leading-[1.08] tracking-[0.01em] text-black sm:text-5xl">Page Text</h1>
          <p className="mt-4 max-w-3xl font-medium leading-8 text-black/70">
            Edit the page copy, then add optional sections below the designed page content. Blank fields fall back to the site default.
          </p>
        </header>

        <div className="grid gap-8 py-8 lg:grid-cols-[260px_1fr]">
          <aside className="lg:sticky lg:top-[118px] lg:self-start">
            <nav className="grid gap-2 border-2 border-black bg-white p-3" aria-label="Editable pages">
              {pageContentDefinitions.map((page) => (
                <Link
                  key={page.key}
                  href={`/admin/pages?page=${page.key}`}
                  className={`border-2 px-3 py-3 text-sm font-black transition ${
                    page.key === definition.key ? "border-studioBlue bg-studioBlue text-white" : "border-black bg-white text-black hover:bg-studioBlue hover:text-white"
                  }`}
                >
                  {page.label}
                </Link>
              ))}
            </nav>
          </aside>

          <div>
            <div className="flex flex-col gap-4 border-b-2 border-black pb-6 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-sm font-black uppercase tracking-[0.12em] text-studioBlue">Editing</p>
                <h2 className="mt-2 text-3xl font-black leading-tight">{definition.label}</h2>
              </div>
              <Link href={definition.path} className="studio-button w-fit rounded-tr-[30px] px-4 py-3 text-sm">
                Preview page
              </Link>
            </div>

            <form action={savePageContent} className="grid gap-8 py-8">
              <input type="hidden" name="pageKey" value={definition.key} />
              <PreviewNotice canSave={canSave} />
              <PageContentFields fields={definition.fields} values={values} />
              <div className="flex flex-col gap-3 border-t-2 border-black pt-6 sm:flex-row sm:items-center sm:justify-between">
                {canSave ? (
                  <button className="studio-button w-fit rounded-tr-[30px] px-4 py-3 text-sm">Save page text</button>
                ) : (
                  <button disabled className="w-fit border-2 border-black/30 bg-black/8 px-4 py-3 text-sm font-black text-black/45">
                    Connect database to save
                  </button>
                )}
                {canSave ? (
                  <button
                    formAction={resetPageContent}
                    name="pageKey"
                    value={definition.key}
                    className="inline-flex w-fit items-center gap-2 border-2 border-red-700 bg-white px-4 py-3 text-sm font-black text-red-700 transition hover:bg-red-700 hover:text-white"
                  >
                    <RotateCcw size={16} />
                    Reset this page
                  </button>
                ) : null}
                <FormSaveStatus canSave={canSave} saveLabel="Save page text" />
              </div>
            </form>

            <section className="border-t-2 border-black py-8">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <p className="text-sm font-black uppercase tracking-[0.12em] text-studioBlue">Flexible sections</p>
                  <h2 className="mt-2 text-3xl font-black leading-tight">Additional page sections</h2>
                  <p className="mt-2 max-w-2xl font-medium leading-7 text-black/65">
                    Add text, image, list, or call-to-action sections that appear below this page's main designed content.
                  </p>
                </div>
                <Link href={`/admin/pages?page=${definition.key}&newSection=1`} className="studio-button w-fit gap-2 rounded-t-[30px] px-4 py-3 text-sm">
                  <Plus size={16} />
                  Add section
                </Link>
              </div>

              <div className="mt-6 divide-y-2 divide-black/12">
                {sections.length ? (
                  sections.map((section, index) => (
                    <article key={section.id ?? `${section.title}-${index}`} className="grid gap-4 py-6 sm:grid-cols-[1fr_auto]">
                      <div>
                        <p className="text-xs font-black uppercase tracking-[0.12em] text-studioBlue">
                          {section.sectionType} · Order {section.sortOrder} {section.isPublished ? "" : "· Draft"}
                        </p>
                        <h3 className="mt-2 text-2xl font-black">{section.title}</h3>
                        {section.eyebrow ? <p className="mt-1 text-sm font-bold text-black/58">{section.eyebrow}</p> : null}
                      </div>
                      <Link
                        href={`/admin/pages?page=${definition.key}&section=${section.id ?? ""}&sectionIndex=${index}`}
                        className="studio-button h-fit w-fit gap-2 rounded-t-[30px] px-4 py-3 text-sm"
                      >
                        <Pencil size={16} />
                        Edit
                      </Link>
                    </article>
                  ))
                ) : (
                  <p className="py-8 font-medium leading-7 text-black/62">No extra sections yet.</p>
                )}
              </div>
            </section>
          </div>
        </div>
      </div>
    </section>
  );
}

function PageSectionEditor({ pageKey, section, canSave }: { pageKey: string; section?: any; canSave: boolean }) {
  return (
    <section className="bg-white">
      <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
        <EditorHeader
          backHref={`/admin/pages?page=${pageKey}`}
          eyebrow="Flexible page section"
          title={section ? section.title : "New section"}
        />

        <form action={savePageSection} className="grid gap-8 py-8">
          {section?.id ? <input type="hidden" name="id" value={section.id} /> : null}
          <input type="hidden" name="pageKey" value={pageKey} />
          <PreviewNotice canSave={canSave} />

          <label className="grid gap-1 text-sm font-medium">
            Section type
            <select
              name="sectionType"
              defaultValue={section?.sectionType ?? "text"}
              className="border-2 border-black bg-white px-4 py-3 text-base font-semibold text-black outline-none focus:border-studioBlue"
            >
              {pageSectionTypes.map((type) => (
                <option key={type.value} value={type.value}>
                  {type.label}
                </option>
              ))}
            </select>
          </label>

          <div className="grid gap-5 md:grid-cols-2">
            <TextInput name="eyebrow" label="Small label" defaultValue={section?.eyebrow} required={false} />
            <TextInput name="title" label="Title" defaultValue={section?.title} />
          </div>
          <RichTextEditor name="body" label="Body" defaultValue={section?.body} minHeight="min-h-[260px]" />
          <TextArea
            name="listItems"
            label="List items"
            defaultValue={section?.listItems}
            rows={5}
            required={false}
          />
          <div className="grid gap-5 md:grid-cols-2">
            <TextInput name="imageUrl" label="Image URL" defaultValue={section?.imageUrl} required={false} />
            <TextInput name="imageAlt" label="Image alt text" defaultValue={section?.imageAlt} required={false} />
          </div>
          <div className="grid gap-5 md:grid-cols-3">
            <TextInput name="ctaLabel" label="Button label" defaultValue={section?.ctaLabel} required={false} />
            <TextInput name="ctaHref" label="Button link" defaultValue={section?.ctaHref} required={false} />
            <TextInput name="sortOrder" label="Order" type="number" defaultValue={section?.sortOrder ?? 0} />
          </div>
          <Checkbox name="isPublished" label="Published" defaultChecked={section?.isPublished ?? true} />

          <EditorActions
            canSave={canSave}
            isEditing={Boolean(section?.id)}
            deleteAction={deletePageSection}
            deleteId={section?.id ?? null}
            saveLabel={section ? "Update section" : "Create section"}
            deleteLabel="Delete section"
          />
        </form>
      </div>
    </section>
  );
}
