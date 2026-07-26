import Image from "next/image";
import Link from "next/link";
import { PageShell } from "@/components/page-shell";
import { PageSections } from "@/components/page-sections";
import { RichTextContent } from "@/components/rich-text-content";
import { getPageContent, getPublishedPageSections } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Piano Lessons in Arlington, VA | Piano Studio of Rene Johnson",
  description: "Private piano lessons for school-age students with theory, sight-reading, technique, recitals, festivals, and class lessons in Arlington, Virginia.",
  path: "/lessons",
  image: "/students.webp"
});

export default async function LessonsPage() {
  const copy = await getPageContent("lessons");
  const sections = await getPublishedPageSections("lessons");
  const privateLessonDetails = listItems(copy.privateItems);
  const recitals = pairedListItems(copy.recitalItems);
  const festivals = pairedListItems(copy.festivalItems);

  return (
    <>
      <PageShell eyebrow={copy.pageEyebrow} title={copy.pageTitle}>
        <RichTextContent html={copy.pageIntro} />
      </PageShell>

      <section className="bg-white">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 lg:grid-cols-[1.1fr_0.9fr] lg:px-8">
          <div className="relative overflow-hidden rounded-t-[76px] border-2 border-studioBlue">
            <Image
              src="/students.webp"
              alt="Rene Johnson with school-age piano students"
              width={1085}
              height={785}
              className="aspect-[4/3] h-full w-full object-cover"
              priority
            />
          </div>
          <div className="grid content-center gap-6">
            <LessonPath title={copy.heroCardTitle} cta={copy.heroCardCta} href="/contact" body={copy.heroCardBody} />
          </div>
        </div>
      </section>

      <section id="school-age-students" className="scroll-mt-[110px] border-y-2 border-black bg-studioBlue py-14 text-white">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-sm font-black uppercase tracking-[0.12em]">{copy.studyEyebrow}</p>
            <h2 className="mt-3 text-3xl font-black leading-[1.08] sm:text-4xl">
              {copy.studyTitle}
            </h2>
            <RichTextContent html={copy.studyBody} className="mt-5 text-lg font-medium leading-8 text-white/88" />
          </div>
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:px-8">
          <div>
            <p className="text-sm font-black uppercase tracking-[0.12em] text-studioBlue">{copy.privateEyebrow}</p>
            <h2 className="mt-3 text-3xl font-black leading-[1.08]">{copy.privateTitle}</h2>
            <RichTextContent html={copy.privateBody} className="mt-5 font-medium leading-8 text-black/72" />
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {privateLessonDetails.map((item) => (
              <div key={item} className="border-l-4 border-studioBlue bg-white py-2 pl-4 text-base font-semibold leading-7 text-black/78">
                {item}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t-2 border-black bg-white">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 lg:grid-cols-[1.1fr_0.9fr] lg:px-8">
          <div className="grid gap-10">
            <InfoSection title={copy.classLessonsTitle}>
              <RichTextContent html={copy.classLessonsBody} />
            </InfoSection>
            <InfoSection title={copy.recitalsTitle}>
              <RichTextContent html={copy.recitalsBody} />
              <div className="mt-5 grid gap-3">
                {recitals.map(([term, text]) => (
                  <div key={term} className="grid gap-1 border-l-4 border-studioBlue pl-4">
                    <h3 className="font-black">{term}</h3>
                    <p>{text}</p>
                  </div>
                ))}
              </div>
            </InfoSection>
          </div>
          <div className="relative overflow-hidden rounded-t-[64px] border-2 border-studioBlue">
            <Image
              src="/studio-lesson-materials.jpg"
              alt="Piano studio with lesson materials"
              width={1200}
              height={800}
              className="h-full min-h-[520px] w-full object-cover"
            />
          </div>
        </div>
      </section>

      <section className="border-y-2 border-black bg-studioBlue py-14 text-white">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-3xl">
              <p className="text-sm font-black uppercase tracking-[0.12em]">{copy.festivalsEyebrow}</p>
              <h2 className="mt-3 text-3xl font-black leading-[1.08]">{copy.festivalsTitle}</h2>
            </div>
          </div>
          <div className="mt-8 grid gap-x-8 gap-y-6 md:grid-cols-2">
            {festivals.map(([title, body]) => (
              <article key={title} className="border-t-2 border-white pt-4">
                <p className="font-medium leading-7 text-white/84">
                  <strong className="font-black text-white">{title}</strong> {body}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <PageSections sections={sections} />
    </>
  );
}

function LessonPath({
  title,
  cta,
  href,
  body
}: {
  title: string;
  cta: string;
  href: string;
  body: string;
}) {
  return (
    <article className="rounded-t-[56px] border-2 border-studioBlue bg-white p-6">
      <h2 className="text-2xl font-black">{title}</h2>
      <RichTextContent html={body} className="mt-4 font-medium leading-7 text-black/72" />
      <Link href={href} className="studio-button mt-5 rounded-t-[32px] px-4 py-3">
        {cta}
      </Link>
    </article>
  );
}

function InfoSection({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section>
      <h2 className="text-3xl font-black leading-[1.08]">{title}</h2>
      <div className="mt-5 space-y-4 text-base font-medium leading-8 text-black/72">{children}</div>
    </section>
  );
}

function listItems(value?: string) {
  return (value ?? "")
    .split(/\r?\n/)
    .map((item) => item.trim())
    .filter(Boolean);
}

function pairedListItems(value?: string) {
  return listItems(value).map((item) => {
    const [title, ...bodyParts] = item.split("|");
    return [title.trim(), bodyParts.join("|").trim()] as const;
  });
}
