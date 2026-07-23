import Link from "next/link";
import { PageShell } from "@/components/page-shell";
import { RichTextContent } from "@/components/rich-text-content";
import { getResources } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Theory Resources | Piano Studio of Rene Johnson",
  description: "Useful theory links, student learning resources, and practice materials for current piano students.",
  path: "/resources"
});

export default async function ResourcesPage() {
  const resources = (await getResources()).filter((resource) => resource.title !== "NVMTA Event Overview");
  return (
    <>
      <PageShell eyebrow="Theory resources" title="Useful links and materials for current students." />
      <section className="mx-auto grid max-w-5xl gap-4 px-4 py-14 sm:px-6 md:grid-cols-2 lg:px-8">
        {resources.map((resource) => {
          const resourceUrl = resource.url?.trim();
          return (
            <article key={resource.title} className="studio-card block p-5">
              <p className="text-sm font-black text-studioBlue">{resource.category}</p>
              <h2 className="mt-2 text-xl font-black">{resource.title}</h2>
              <RichTextContent html={resource.description} className="mt-3 font-medium leading-7 text-black/70" />
              {resourceUrl ? (
                <Link href={resourceUrl} className="studio-button mt-5 rounded-tr-[30px] px-4 py-3 text-sm">
                  Open resource
                </Link>
              ) : null}
            </article>
          );
        })}
      </section>
    </>
  );
}
