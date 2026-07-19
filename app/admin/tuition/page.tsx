import Link from "next/link";
import { Pencil } from "lucide-react";
import { deleteTuition, saveTuition, saveTuitionPricing } from "@/app/actions/admin";
import { TextInput } from "@/components/admin/admin-form";
import { Checkbox, EditorActions, EditorHeader, PreviewNotice, getIndexParam } from "@/components/admin/admin-editor";
import { RichTextEditor } from "@/components/admin/rich-text-editor";
import { TuitionPricingEditor } from "@/components/admin/tuition-pricing-editor";
import { getNumericParam, itemId } from "@/components/admin/visual-editor";
import { RichTextContent } from "@/components/rich-text-content";
import { requireAdmin } from "@/lib/auth";
import { getAllTuitionSettings, getTuitionPricingConfig } from "@/lib/content";
import { hasDatabase } from "@/lib/env";
import { currency } from "@/lib/format";

export default async function AdminTuitionPage({ searchParams }: { searchParams?: Promise<{ edit?: string; editIndex?: string; new?: string }> }) {
  await requireAdmin();
  const params = searchParams ? await searchParams : {};
  const [terms, pricingConfig] = await Promise.all([getAllTuitionSettings(), getTuitionPricingConfig()]);
  const editId = getNumericParam(params.edit);
  const editIndex = getIndexParam(params.editIndex);
  const editing = editId ? terms.find((term) => itemId(term) === editId) : editIndex !== null ? terms[editIndex] : undefined;
  const databaseReady = hasDatabase();

  if (params.new || editing) {
    return <TuitionEditor term={editing} canSave={databaseReady} />;
  }

  return (
    <section className="bg-white">
      <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
        <header className="border-b-2 border-black pb-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-sm font-black uppercase tracking-[0.12em] text-studioBlue">Admin editing mode</p>
              <h1 className="mt-2 text-4xl font-black leading-[1.08] tracking-[0.01em] text-black sm:text-5xl">Tuition Settings</h1>
            </div>
            <Link href="/admin/tuition?new=1" className="studio-button w-fit rounded-t-[30px] px-4 py-3 text-sm">
              Add new
            </Link>
          </div>
        </header>

        <TuitionPricingEditor config={pricingConfig} action={saveTuitionPricing} canSave={databaseReady} />

        <section className="border-t-2 border-black pt-8">
          <p className="text-sm font-black uppercase tracking-[0.12em] text-studioBlue">Legacy term settings</p>
          <p className="mt-2 max-w-3xl text-sm font-semibold leading-6 text-black/58">
            These settings still control payment instructions and late fees. The calculator options above control visible tuition prices.
          </p>
        </section>

        <div className="divide-y-2 divide-black/12">
          {terms.map((term, index) => {
            const id = itemId(term);
            const editHref = id ? `/admin/tuition?edit=${id}` : `/admin/tuition?editIndex=${index}`;
            return (
              <article key={term.termName} className="grid gap-5 py-8 transition hover:bg-black/[0.025] sm:grid-cols-[1fr_auto]">
                <div>
                  <p className="text-sm font-black text-studioBlue">
                    Due {term.dueDateLabel} {term.isActive === false ? "· Inactive" : ""}
                  </p>
                  <h2 className="mt-2 text-2xl font-black leading-tight">{term.termName}</h2>
                  <dl className="mt-5 grid max-w-xl grid-cols-3 gap-3 text-sm">
                    {(["30", "45", "60"] as const).map((length) => (
                      <div key={length} className="border-2 border-studioBlue p-3 text-center">
                        <dt className="font-black">{length} min</dt>
                        <dd className="mt-1 font-semibold text-black/70">{currency.format(Number(term.lessonRates?.[length] ?? 0))}</dd>
                      </div>
                    ))}
                  </dl>
                  <RichTextContent html={term.paymentInstructions} className="mt-5 max-w-3xl text-sm font-medium leading-7 text-black/72" />
                  <p className="mt-4 text-sm font-semibold text-black/60">
                    Festival fee {currency.format(Number(term.festivalFee))} · Late fee {currency.format(Number(term.lateFee))} · Book fee preset{" "}
                    {currency.format(Number(term.bookFeePreset))}
                  </p>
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

function TuitionEditor({ term, canSave }: { term?: any; canSave: boolean }) {
  const id = itemId(term);

  return (
    <section className="bg-white">
      <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
        <EditorHeader backHref="/admin/tuition" eyebrow="Edit tuition term" title={term ? term.termName : "New tuition term"} />

        <form action={saveTuition} className="grid gap-8 py-8">
          {id ? <input type="hidden" name="id" value={id} /> : null}
          <PreviewNotice canSave={canSave} />

          <div className="grid gap-5 md:grid-cols-2">
            <TextInput name="termName" label="Term name" defaultValue={term?.termName} />
            <TextInput name="dueDateLabel" label="Due date label" defaultValue={term?.dueDateLabel} />
          </div>
          <div className="grid gap-5 md:grid-cols-3">
            <TextInput name="rate30" label="30-minute rate" type="number" defaultValue={term?.lessonRates?.["30"] ?? 0} />
            <TextInput name="rate45" label="45-minute rate" type="number" defaultValue={term?.lessonRates?.["45"] ?? 0} />
            <TextInput name="rate60" label="60-minute rate" type="number" defaultValue={term?.lessonRates?.["60"] ?? 0} />
          </div>
          <div className="grid gap-5 md:grid-cols-3">
            <TextInput name="festivalFee" label="Festival fee" type="number" defaultValue={term?.festivalFee ?? 0} />
            <TextInput name="lateFee" label="Late fee" type="number" defaultValue={term?.lateFee ?? 20} />
            <TextInput name="bookFeePreset" label="Book fee preset" type="number" defaultValue={term?.bookFeePreset ?? 0} />
          </div>
          <RichTextEditor name="paymentInstructions" label="Payment instructions" defaultValue={term?.paymentInstructions} minHeight="min-h-[260px]" />
          <Checkbox name="isActive" label="Active" defaultChecked={term?.isActive ?? true} />

          <EditorActions
            canSave={canSave}
            isEditing={Boolean(id)}
            deleteAction={deleteTuition}
            deleteId={id}
            saveLabel={term ? "Update term" : "Create term"}
            deleteLabel="Delete term"
          />
        </form>
      </div>
    </section>
  );
}
