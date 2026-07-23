import { LeadForm } from "@/components/lead-form";
import { PageSections } from "@/components/page-sections";
import { getPageContent, getPublishedPageSections } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Contact Rene Johnson | Piano Lessons in Arlington, VA",
  description: "Contact the Piano Studio of Rene Johnson about private piano lessons, availability, tuition, and studio questions.",
  path: "/contact"
});

export default async function ContactPage() {
  const copy = await getPageContent("contact");
  const sections = await getPublishedPageSections("contact");

  return (
    <>
      <section className="bg-white">
        <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6 lg:px-8">
          <header className="border-b-2 border-black pb-8">
            <h1 className="text-4xl font-black leading-[1.08] tracking-[0.01em] text-black sm:text-5xl">{copy.pageTitle}</h1>
          </header>
          <LeadForm />
        </div>
      </section>
      <PageSections sections={sections} />
    </>
  );
}
