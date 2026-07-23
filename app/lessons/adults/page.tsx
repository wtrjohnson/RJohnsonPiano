import Image from "next/image";
import Link from "next/link";
import { PageShell } from "@/components/page-shell";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Adult Piano Lessons in Arlington, VA | Piano Studio of Rene Johnson",
  description: "Adult piano lessons for beginners, returning students, and advancing musicians in a supportive Arlington studio.",
  path: "/lessons/adults",
  image: "/Piano photo.jpg"
});

const adultLessonDetails = [
  "Read music with confidence",
  "Build rhythm skills",
  "Develop technique that supports comfortable playing",
  "Practice sight-reading",
  "Study theory in practical, musical ways",
  "Choose repertoire that fits your goals",
  "Prepare music for informal adult gatherings"
];

export default function AdultLessonsPage() {
  return (
    <>
      <PageShell eyebrow="Adult piano lessons" title="A thoughtful place to begin, return, or keep growing.">
        <p>
          If this is a lifetime goal of yours or you want a new hobby or something challenging or different in your life,
          now is a great time to take lessons as an adult. We will cover all aspects of music instruction from beginning
          to early advanced and it will be personalized to you. Adults are welcome to participate in recitals, but it is
          not required. All of the adults in the studio gather about twice a year to play for and encourage each other.
          Themes are chosen by the students and then we develop a program.
        </p>
        <p>
          Early morning hours before work are available or lesson times during the work or school day. Much research is
          available about the cognitive benefits of music study—-and of course, there is much joy in making music!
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
