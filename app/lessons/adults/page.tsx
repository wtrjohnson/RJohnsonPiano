import Image from "next/image";
import Link from "next/link";
import { PageShell } from "@/components/page-shell";
import { PageSections } from "@/components/page-sections";
import { RichTextContent } from "@/components/rich-text-content";
import { getPageContent, getPublishedPageSections } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Adult Piano Lessons in Arlington, VA | Piano Studio of Rene Johnson",
  description: "Adult piano lessons for beginners, returning students, and advancing musicians in a supportive Arlington studio.",
  path: "/lessons/adults",
  image: "/Piano photo.jpg"
});

export default async function AdultLessonsPage() {
  const copy = await getPageContent("adultLessons");
  const sections = await getPublishedPageSections("adultLessons");
  const adultLessonDetails = listItems(copy.privateItems);

  return (
    <>
      <PageShell eyebrow={copy.pageEyebrow} title={copy.pageTitle}>
        <RichTextContent html={copy.pageIntro} />
      </PageShell>

      <section className="bg-white">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:px-8">
          <div className="relative overflow-hidden rounded-t-[64px] border-2 border-studioBlue">
            <Image
              src="/Piano photo.jpg"
              alt="Grand piano interior"
              width={1200}
              height={785}
              className="h-full min-h-[420px] w-full object-cover"
              priority
            />
          </div>
          <div className="flex flex-col justify-center">
            <p className="text-sm font-black uppercase tracking-[0.12em] text-studioBlue">{copy.studyEyebrow}</p>
            <h2 className="mt-3 text-3xl font-black leading-[1.08] sm:text-4xl">{copy.studyTitle}</h2>
            <Link href="/contact" className="studio-button mt-7 rounded-t-[38px] px-5 py-3 text-xl">
              {copy.studyCta}
            </Link>
          </div>
        </div>
      </section>

      <section className="border-t-2 border-black bg-white">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:px-8">
          <div>
            <p className="text-sm font-black uppercase tracking-[0.12em] text-studioBlue">{copy.privateEyebrow}</p>
            <h2 className="mt-3 text-3xl font-black leading-[1.08]">{copy.privateTitle}</h2>
            <RichTextContent html={copy.privateBody} className="mt-5 font-medium leading-8 text-black/72" />
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {adultLessonDetails.map((item) => (
              <div key={item} className="border-l-4 border-studioBlue bg-white py-2 pl-4 text-base font-semibold leading-7 text-black/78">
                {item}
              </div>
            ))}
          </div>
        </div>
      </section>

      <PageSections sections={sections} />
    </>
  );
}

function listItems(value?: string) {
  return (value ?? "")
    .split(/\r?\n/)
    .map((item) => item.trim())
    .filter(Boolean);
}
