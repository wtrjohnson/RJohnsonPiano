import Link from "next/link";
import { PageSections } from "@/components/page-sections";
import { getPageContent, getPublishedPageSections } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Tuition and Payment Calculators | Piano Studio of Rene Johnson",
  description: "Choose tuition and payment calculators for school-age lessons, adult lessons, and festival registration payments.",
  path: "/tuition"
});

const tuitionOptions = [
  ["School-Aged Student Tuition", "/tuition/school-age-students"],
  ["Festival Payments", "/tuition/festival-payments"],
  ["Adult Tuition", "/tuition/adult-students"]
];

export default async function TuitionPage() {
  const [copy, sections] = await Promise.all([getPageContent("tuition"), getPublishedPageSections("tuition")]);

  return (
    <>
      <section className="bg-white">
        <div className="mx-auto max-w-5xl px-4 py-14 sm:px-6 lg:px-8">
          <header className="border-b-2 border-black pb-8">
            <p className="text-sm font-black uppercase tracking-[0.12em] text-studioBlue">{copy.pageEyebrow}</p>
            <h1 className="mt-2 text-4xl font-black leading-[1.08] tracking-[0.01em] text-black sm:text-5xl">{copy.pageTitle}</h1>
          </header>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {tuitionOptions.map(([title, href]) => (
              <Link key={href} href={href} className="group flex min-h-[180px] flex-col justify-between rounded-tr-[52px] border-2 border-studioBlue bg-white p-6 text-black transition hover:bg-studioBlue hover:text-white">
                <h2 className="text-2xl font-black leading-tight">{title}</h2>
                <span className="mt-8 text-sm font-black uppercase tracking-[0.12em]">Open calculator</span>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <PageSections sections={sections} />
    </>
  );
}
