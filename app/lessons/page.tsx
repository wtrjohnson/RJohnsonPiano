import Image from "next/image";
import Link from "next/link";
import { PageShell } from "@/components/page-shell";

const privateLessonDetails = [
  "Read music from the very start",
  "Build rhythm and pulse",
  "Review technique and theory through weekly assignments",
  "Practice sight-reading at every lesson",
  "Improvise using sight-reading, technique, and theory skills",
  "Learn music from all eras",
  "Explore collaboration and composition"
];

const festivals = [
  ["Fall Festival", "Contemporary music. Rene usually registers the top 10 best prepared students."],
  ["Theory Mastery Day", "VMTA graded theory tests up to level 12. Required for all students except primer level."],
  ["Piano Ensemble Festival", "Duets and trios. Optional."],
  ["Piano Concertos", "Concertos played on two pianos, available in the studio."],
  ["Bach/Baroque Festival", "Music by Bach or other 1600-1750 composers. Usually by invitation after several years of study."],
  ["Composition Contests", "Students may enter NVMTA composition events and PTA Reflections."],
  ["Sonata Festival", "A spring NVMTA event. Rene usually registers the top 10 best prepared students. Optional."]
];

const recitals = [
  ["Fall", "Late October or early November for all private lesson students, usually with one contemporary and one historical memorized piece."],
  ["Winter", "For students participating in Bach/Baroque or preparing music by Bach or another Baroque composer."],
  ["Spring", "Late spring recital for all private lesson students with varied repertoire."]
];

export default function LessonsPage() {
  return (
    <>
      <PageShell eyebrow="Piano lessons" title="Lessons shaped around steady growth, confidence, and musical joy.">
        <p>
          Students work with Rene on the full craft of musicianship: reading, rhythm, technique, theory, sight-reading,
          improvisation, collaboration, composition, and expressive repertoire.
        </p>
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
            <LessonPath
              title="School-Age Lessons"
              cta="Ask about lessons"
              href="/contact"
            >
              Weekly private lessons for school-age students, with 30-minute lessons for ages 8 and under, plus 45- and
              60-minute options. Students also participate in class lessons, recitals, and NVMTA events throughout the
              year.
            </LessonPath>
            <LessonPath
              title="Adult Lessons"
              cta="Adult lesson options"
              href="#adult-lessons"
            >
              In-person or online lessons for adults, from beginning through early advanced study. Lessons are tailored
              to each adult student’s goals, schedule, pace, and musical interests.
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
              and ability for class lessons about six times each year and perform in two to three recitals annually.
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
                Classes are formed with age and ability in mind and meet on Saturday afternoons five to six times during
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
              src="/Studio.jpg_files/_DSC2627.jpg"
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
            <Link href="https://www.nvmta.org/event-overview/" className="inline-flex rounded-t-[30px] bg-white px-4 py-3 font-semibold leading-none text-studioBlue">
              NVMTA Event Overview
            </Link>
          </div>
          <div className="mt-8 grid gap-x-8 gap-y-6 md:grid-cols-2">
            {festivals.map(([title, body]) => (
              <article key={title} className="border-t-2 border-white pt-4">
                <h3 className="text-xl font-black">{title}</h3>
                <p className="mt-2 font-medium leading-7 text-white/84">{body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="adult-lessons" className="bg-white">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:px-8">
          <div className="relative overflow-hidden rounded-t-[64px] border-2 border-studioBlue">
            <Image
              src="/Piano photo.jpg"
              alt="Grand piano interior"
              width={1200}
              height={785}
              className="h-full min-h-[420px] w-full object-cover"
            />
          </div>
          <div className="flex flex-col justify-center">
            <p className="text-sm font-black uppercase tracking-[0.12em] text-studioBlue">Adult Piano Lessons</p>
            <h2 className="mt-3 text-3xl font-black leading-[1.08] sm:text-4xl">A thoughtful place to begin, return, or keep growing.</h2>
            <div className="mt-6 space-y-4 text-lg font-medium leading-8 text-black/74">
              <p>
                If piano study is a lifetime goal, a new hobby, or something challenging and different in your life, now
                is a great time to take lessons as an adult.
              </p>
              <p>
                Lessons may be in person or online and cover all aspects of music instruction from beginning to early
                advanced. Adults are welcome to participate in recitals, but it is not required.
              </p>
              <p>
                Adult students gather about twice each year to play for and encourage each other. Early morning hours
                before work are available, as well as lesson times during the work or school day.
              </p>
            </div>
            <Link href="/contact" className="studio-button mt-7 rounded-t-[38px] px-5 py-3 text-xl">
              Ask about adult lessons
            </Link>
          </div>
        </div>
      </section>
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
