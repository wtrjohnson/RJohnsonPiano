import Link from "next/link";
import { PageShell } from "@/components/page-shell";
import { getResources } from "@/lib/content";

export default async function ResourcesPage() {
  const resources = await getResources();
  return (
    <>
      <PageShell eyebrow="Theory resources" title="Useful links and materials for current students." />
      <section className="mx-auto grid max-w-5xl gap-4 px-4 py-14 sm:px-6 md:grid-cols-2 lg:px-8">
        {resources.map((resource) => (
          <Link key={resource.title} href={resource.url} className="studio-card block p-5 transition hover:-translate-y-1">
            <p className="text-sm font-black text-studioBlue">{resource.category}</p>
            <h2 className="mt-2 text-xl font-black">{resource.title}</h2>
            <p className="mt-3 font-medium leading-7 text-black/70">{resource.description}</p>
          </Link>
        ))}
      </section>
    </>
  );
}
