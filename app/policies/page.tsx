import { PageSections } from "@/components/page-sections";
import { RichTextContent } from "@/components/rich-text-content";
import { getPageContent, getPolicies, getPublishedPageSections } from "@/lib/content";

export default async function PoliciesPage() {
  const [policies, copy, sections] = await Promise.all([getPolicies(), getPageContent("policies"), getPublishedPageSections("policies")]);
  return (
    <>
      <section className="bg-white">
        <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6 lg:px-8">
          <header className="border-b-2 border-black pb-8">
            <h1 className="text-4xl font-black leading-[1.08] tracking-[0.01em] text-black sm:text-5xl">{copy.pageTitle}</h1>
          </header>
          <div className="divide-y-2 divide-black/12">
            {policies.map((policy) => (
              <article key={policy.title} className="grid gap-3 py-8 sm:grid-cols-[64px_1fr] sm:gap-6">
                <p className="text-sm font-black tabular-nums leading-7 text-studioBlue">{String(policy.sortOrder).padStart(2, "0")}</p>
                <div>
                  <h2 className="text-2xl font-black leading-tight">{policy.title}</h2>
                  <RichTextContent html={policy.body} className="mt-3 text-lg font-medium leading-8 text-black/74" />
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
      <PageSections sections={sections} />
    </>
  );
}
