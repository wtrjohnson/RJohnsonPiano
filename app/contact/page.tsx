import { LeadForm } from "@/components/lead-form";
import { getPageContent } from "@/lib/content";

export default async function ContactPage() {
  const copy = await getPageContent("contact");

  return (
    <section className="bg-white">
      <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6 lg:px-8">
        <header className="border-b-2 border-black pb-8">
          <h1 className="text-4xl font-black leading-[1.08] tracking-[0.01em] text-black sm:text-5xl">{copy.pageTitle}</h1>
        </header>
        <LeadForm />
      </div>
    </section>
  );
}
