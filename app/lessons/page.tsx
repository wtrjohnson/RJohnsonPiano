import Image from "next/image";
import Link from "next/link";
import { PageShell } from "@/components/page-shell";
import { PageSections } from "@/components/page-sections";
import { getPageContent, getPublishedPageSections } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Piano Lessons in Arlington, VA | Piano Studio of Rene Johnson",
  description: "Private piano lessons for school-age students with theory, sight-reading, technique, recitals, festivals, and class lessons in Arlington, Virginia.",
  path: "/lessons",
  image: "/students.webp"
});

const privateLessonDetails = [
  "Read music from the very start",
  "Build rhythm skills",
  "Review technique and theory through weekly assignments",
  "Practice sight-reading at every lesson",
  "Improvise using sight-reading, technique, and theory skills",
  "Learn music from all eras",
  "Explore collaboration and composition",
  "Prepare for upcoming performances and festivals"
];

const festivals = [
  ["Fall Festival (optional)", "emphasizes Contemporary music. I usually register the top 10 best prepared students for this event."],
  ["Theory Mastery Day", "has graded tests up to level 12. These are provided from VMTA and required for all of my students except for primer level."],
  ["Bach/Baroque Festival/Competition", "is for music by Bach or other composers who lived from 1600-1750. This is an option usually after at least three years of piano study and by invitation."],
  ["Composition Contests", "One of the NVMTA Composition contest winners is chosen each year to have their piece orchestrated by the McLean Symphony. There are also some $$ prizes. I also encourage students to participate in the PTA Reflections Contest."],
  ["Sonata Festival", "is sponsored by NVMTA and is held in the Spring. I usually register the top 10 best prepared students for this event. (optional)"]
];

const recitals = [
  ["Fall", "Late October or early November for all private lesson students, usually with one contemporary and one historical memorized piece."],
  ["Winter", "For students participating in Bach/Baroque Festival/Competition or preparing music by Bach or another Baroque composer."],
  ["Spring", "Late spring recital for all private lesson students with varied repertoire."]
];

export default async function LessonsPage() {
  const copy = await getPageContent("lessons");
  const sections = await getPublishedPageSections("lessons");

  return (
    <>
      <PageShell eyebrow={copy.pageEyebrow} title={copy.pageTitle} />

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
            <LessonPath
              title="School-Age Lessons"
              cta="Ask about lessons"
              href="/contact"
            >
              Weekly private lessons for school-age students, with 30-minute lessons for ages 8 and under, plus 45- and
              60-minute options. Students also participate in class lessons, recitals, and NVMTA events throughout the
              year, including 3-5 class lessons and 2-3 recitals.
            </LessonPath>
          </div>
        </div>
      </section>

      <section id="school-age-students" className="scroll-mt-[110px] border-y-2 border-black bg-studioBlue py-14 text-white">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-sm font-black uppercase tracking-[0.12em]">School-Age Study</p>
            <h2 className="mt-3 text-3xl font-black leading-[1.08] sm:text-4xl">
              Weekly lessons are supported by group learning, festivals, and recitals.
            </h2>
            <p className="mt-5 text-lg font-medium leading-8 text-white/88">
              School-age students meet weekly with Rene for instruction on all aspects of music. They are grouped by age
              and ability for class lessons 3-5 times each year and perform in two to three recitals annually.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:px-8">
          <div>
            <p className="text-sm font-black uppercase tracking-[0.12em] text-studioBlue">Private Lessons</p>
            <h2 className="mt-3 text-3xl font-black leading-[1.08]">What students work on each week</h2>
            <p className="mt-5 font-medium leading-8 text-black/72">
              Piano lessons cover all aspects of learning to play the piano. Students develop a practical foundation
              while learning music that helps them grow technically, creatively, and expressively.
            </p>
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
            <InfoSection title="Class Lessons">
              <p>
                Class lessons give students a chance to make friends, share music, play games, practice performing for a
                friendly audience, learn music history, prepare for theory exams, listen to professional recordings, and
                build skills that support their private study.
              </p>
              <p>
                Classes are formed with age and ability in mind and meet on Saturday afternoons 3-5 times during
                the school year.
              </p>
            </InfoSection>
            <InfoSection title="Recitals">
              <p>
                Students in Rene’s studio participate in two to three recitals each year. All students are expected to
                participate.
              </p>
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
              <p className="text-sm font-black uppercase tracking-[0.12em]">Festivals</p>
              <h2 className="mt-3 text-3xl font-black leading-[1.08]">NVMTA events help students prepare, perform, and grow.</h2>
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
  children
}: {
  title: string;
  cta: string;
  href: string;
  children: React.ReactNode;
}) {
  return (
    <article className="rounded-t-[56px] border-2 border-studioBlue bg-white p-6">
      <h2 className="text-2xl font-black">{title}</h2>
      <p className="mt-4 font-medium leading-7 text-black/72">{children}</p>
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
