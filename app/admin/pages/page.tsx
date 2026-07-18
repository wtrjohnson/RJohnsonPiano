import Link from "next/link";
import { RotateCcw } from "lucide-react";
import { resetPageContent, savePageContent } from "@/app/actions/admin";
import { PageContentFields } from "@/components/admin/page-content-fields";
import { PreviewNotice } from "@/components/admin/admin-editor";
import { requireAdmin } from "@/lib/auth";
import { getPageContent } from "@/lib/content";
import { hasDatabase } from "@/lib/env";
import { getPageContentDefinition, pageContentDefinitions } from "@/lib/page-content";

export default async function AdminPagesPage({ searchParams }: { searchParams?: Promise<{ page?: string }> }) {
  await requireAdmin();
  const params = searchParams ? await searchParams : {};
  const selectedPage = params.page ?? pageContentDefinitions[0].key;
  const definition = getPageContentDefinition(selectedPage) ?? pageContentDefinitions[0];
  const values = await getPageContent(definition.key);
  const canSave = hasDatabase();

  return (
    <section className="bg-white">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
        <header className="border-b-2 border-black pb-8">
          <p className="text-sm font-black uppercase tracking-[0.12em] text-studioBlue">Admin editing mode</p>
          <h1 className="mt-2 text-4xl font-black leading-[1.08] tracking-[0.01em] text-black sm:text-5xl">Page Text</h1>
          <p className="mt-4 max-w-3xl font-medium leading-8 text-black/70">
            Edit layout-safe page copy with character limits. Blank fields fall back to the site default.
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
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
