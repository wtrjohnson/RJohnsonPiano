import Image from "next/image";
import Link from "next/link";
import { PageShell } from "@/components/page-shell";

const adultLessonDetails = [
  "Read music with confidence",
  "Build rhythm skills",
  "Develop technique that supports comfortable playing",
  "Practice sight-reading",
  "Study theory in practical, musical ways",
  "Choose repertoire that fits your goals",
  "Prepare music for informal adult gatherings when desired"
];

export default function AdultLessonsPage() {
  return (
    <>
      <PageShell eyebrow="Adult piano lessons" title="A thoughtful place to begin, return, or keep growing.">
        <p>
          Lessons may be in person or online and cover all aspects of music instruction from beginning to early advanced.
          Adults are welcome to participate in recitals, but it is not required.
        </p>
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
            <p className="text-sm font-black uppercase tracking-[0.12em] text-studioBlue">Adult Study</p>
            <h2 className="mt-3 text-3xl font-black leading-[1.08] sm:text-4xl">Lessons shaped around your goals, pace, and musical interests.</h2>
            <div className="mt-6 space-y-4 text-lg font-medium leading-8 text-black/74">
              <p>
                If piano study is a lifetime goal, a new hobby, or something challenging and different in your life, now
                is a great time to take lessons as an adult.
              </p>
              <p>
                Adult students gather about twice each year to play for and encourage each other. The gatherings include
                performances by students on themes chosen by the group, such as "Dreams" and "Music from Movies,"
                listening activities to recognize classical music, reports on composers, and usually some food.
              </p>
              <p>
                Early morning hours before work are available, as well as lesson times during the work or school day.
              </p>
            </div>
            <Link href="/contact" className="studio-button mt-7 rounded-t-[38px] px-5 py-3 text-xl">
              Ask about adult lessons
            </Link>
          </div>
        </div>
      </section>

      <section className="border-t-2 border-black bg-white">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:px-8">
          <div>
            <p className="text-sm font-black uppercase tracking-[0.12em] text-studioBlue">Private Lessons</p>
            <h2 className="mt-3 text-3xl font-black leading-[1.08]">What students work on each week</h2>
            <p className="mt-5 font-medium leading-8 text-black/72">
              Adult lessons are tailored to each student. Some adults want a steady weekly routine, while others prefer
              flexible or every-other-week lessons.
            </p>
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
    </>
  );
}
