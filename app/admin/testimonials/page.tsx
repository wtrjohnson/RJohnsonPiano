import Link from "next/link";
import { Pencil } from "lucide-react";
import { deleteTestimonial, saveTestimonial } from "@/app/actions/admin";
import { TextInput } from "@/components/admin/admin-form";
import { Checkbox, EditorActions, EditorHeader, PreviewNotice, getIndexParam } from "@/components/admin/admin-editor";
import { RichTextEditor } from "@/components/admin/rich-text-editor";
import { getNumericParam, itemId } from "@/components/admin/visual-editor";
import { RichTextContent } from "@/components/rich-text-content";
import { requireAdmin } from "@/lib/auth";
import { getAllTestimonials } from "@/lib/content";
import { hasDatabase } from "@/lib/env";

export default async function AdminTestimonialsPage({ searchParams }: { searchParams?: Promise<{ edit?: string; editIndex?: string; new?: string }> }) {
  await requireAdmin();
  const params = searchParams ? await searchParams : {};
  const testimonials = await getAllTestimonials();
  const editId = getNumericParam(params.edit);
  const editIndex = getIndexParam(params.editIndex);
  const editing = editId
    ? testimonials.find((testimonial) => itemId(testimonial) === editId)
    : editIndex !== null
      ? testimonials[editIndex]
      : undefined;
  const databaseReady = hasDatabase();

  if (params.new || editing) {
    return <TestimonialEditor testimonial={editing} canSave={databaseReady} />;
  }

  return (
    <section className="bg-white">
      <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
        <header className="border-b-2 border-black pb-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-sm font-black uppercase tracking-[0.12em] text-studioBlue">Admin editing mode</p>
              <h1 className="mt-2 text-4xl font-black leading-[1.08] tracking-[0.01em] text-black sm:text-5xl">Testimonials</h1>
            </div>
            <Link href="/admin/testimonials?new=1" className="studio-button w-fit rounded-t-[30px] px-4 py-3 text-sm">
              Add new
            </Link>
          </div>
        </header>

        <div className="divide-y-2 divide-black/12">
          {testimonials.map((testimonial, index) => {
            const id = itemId(testimonial);
            const editHref = id ? `/admin/testimonials?edit=${id}` : `/admin/testimonials?editIndex=${index}`;
            return (
              <article key={testimonial.name} className="grid gap-5 py-8 transition hover:bg-black/[0.025] sm:grid-cols-[1fr_auto]">
                <figure>
                  <blockquote className="max-w-3xl text-xl font-medium leading-8 text-black/75">
                    <RichTextContent html={testimonial.quote} />
                  </blockquote>
                  <figcaption className="mt-4 font-black">
                    {testimonial.name}
                    <span className="block text-sm font-medium text-black/62">
                      {testimonial.role} {testimonial.isPublished === false ? "· Draft" : ""}
                    </span>
                  </figcaption>
                </figure>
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

function TestimonialEditor({ testimonial, canSave }: { testimonial?: any; canSave: boolean }) {
  const id = itemId(testimonial);

  return (
    <section className="bg-white">
      <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
        <EditorHeader backHref="/admin/testimonials" eyebrow="Edit testimonial" title={testimonial ? testimonial.name : "New testimonial"} />

        <form action={saveTestimonial} className="grid gap-8 py-8">
          {id ? <input type="hidden" name="id" value={id} /> : null}
          <PreviewNotice canSave={canSave} />

          <div className="grid gap-5 md:grid-cols-2">
            <TextInput name="name" label="Name" defaultValue={testimonial?.name} />
            <TextInput name="role" label="Role" defaultValue={testimonial?.role} />
          </div>
          <RichTextEditor name="quote" label="Quote" defaultValue={testimonial?.quote} minHeight="min-h-[240px]" />
          <TextInput name="sortOrder" label="Order" type="number" defaultValue={testimonial?.sortOrder ?? 0} />
          <Checkbox name="isPublished" label="Published" defaultChecked={testimonial?.isPublished ?? true} />

          <EditorActions
            canSave={canSave}
            isEditing={Boolean(id)}
            deleteAction={deleteTestimonial}
            deleteId={id}
            saveLabel={testimonial ? "Update testimonial" : "Create testimonial"}
            deleteLabel="Delete testimonial"
          />
        </form>
      </div>
    </section>
  );
}
