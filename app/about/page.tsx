import Image from "next/image";
import Link from "next/link";
import { PageShell } from "@/components/page-shell";
import { getTestimonials } from "@/lib/content";

const credentials = [
  "Nationally Certified Teacher of Music, Permanent Professional, MTNA",
  "Organist, Colleague Certified, American Guild of Organists",
  "Member of Northern Virginia Music Teachers Association (NVMTA)",
  "Member of Virginia Music Teachers Association (VMTA)",
  "Member of Music Teachers National Association (MTNA)",
  "Member of Virginia Federation of Music Clubs (VFMC)"
];

const leadership = [
  "2022-2025 VMTA Recording Secretary",
  "2019-2020 NVMTA Nomination Committee Chair",
  "2018-2021 Webmaster for NVMTA; 2021-present regular contributor to the NVMTA blog",
  "2018 Liaison with Amadeus Orchestra to coordinate NVMTA Student Winners Performance of Concerto Competitions",
  "2013-2022 Led development of NVMTA's scheduling system (mtfest) from its inception, and continues as a liaison for resolving technical issues, updating, and maintaining the site",
  "2017-2019 President of NVMTA; chaired committee to create the new nvmta.org website",
  "2016 Member-at-Large for NVMTA Executive Board",
  '2013 Honored by NVMTA as "Most Valuable Member" for work on mtfest',
  "2008-2017 Theory Mastery Co-Chair for NVMTA",
  "Prior to 2000 Achievement Awards Competition: Piano, Co-Chair"
];

const presentations = [
  "Teaching Music Theory in Fun Ways with Virtual Lessons",
  "Rediscovered Intermediate Level Music by Albert Rozin (1907-1987), presented at VMTA State Conference 2024",
  "Creating Camaraderie with Adult Students, to be presented at the National MTNA Conference 2025"
];

const publications = [
  {
    text: '2005 "My Road to Certification" in American Music Teacher magazine. Rene shared her experience certifying with a non-traditional approach and encouraged other teachers to seek certification with MTNA.'
  },
  {
    text: 'October 2022 in The American Organist Magazine, "Potomac Organ Institute Models a Scholarship Program to Recruit Pianists."'
  },
  {
    text: 'Spring 2024 Canadian Music Teacher\'s Magazine, "Tapping into Curiosity, How Titles Can Ignite Learning," focused on the repertoire of Albert Rozin (1907-1987).'
  },
  {
    text: 'Fall 2024, Virginia Music Teachers Association Newsletter, Pedagogy Corner, "Albert Rozin," p. 18-19.',
    href: "https://vmta-music.org/newsletter/"
  },
  {
    text: "Member of production team for the albertrozin.com website, 2022-2024.",
    href: "https://www.albertrozin.com/contributors"
  }
];

const additionalWork = [
  "MusicLink Teacher for over 10 years",
  "Accompanist for instrumentalists and vocalists, including Solo and Ensemble Festival",
  "Church choir accompanist from 1997-2018 and 2022-present",
  "Church children's music leader 2019-2020",
  "Church organist 2000-present, SP Certification with AGO",
  "B.S. in Medical Technology from Brigham Young University"
];

const backgroundGroups = [
  {
    title: "Certification",
    items: credentials.slice(0, 2)
  },
  {
    title: "Professional Memberships",
    items: credentials.slice(2)
  },
  {
    title: "Education and Community Music",
    items: additionalWork
  }
];

export default async function AboutPage() {
  const testimonials = await getTestimonials();
  return (
    <>
      <PageShell eyebrow="About Rene" title="A nationally certified teacher with a joyful, complete approach to music learning.">
        <p>
          Rene Johnson, NCTM, teaches students to build musical literacy, technical confidence, expressive playing, and
          disciplined practice habits through weekly lessons and studio performance opportunities.
        </p>
      </PageShell>

      <section className="bg-white">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:px-8">
          <div className="relative overflow-hidden rounded-t-[72px] bg-white">
            <Image
              src="/Studio.jpg_files/20240124_ReneJohnson_0007_web_square.jpg"
              alt="Rene Johnson"
              width={900}
              height={900}
              className="aspect-square h-full w-full object-cover"
              priority
            />
          </div>
          <div className="flex flex-col justify-center">
            <p className="text-sm font-black uppercase tracking-[0.12em] text-studioBlue">My Philosophy</p>
            <h2 className="mt-3 text-3xl font-black leading-[1.08] sm:text-4xl">
              Music should spark imagination, confidence, and lifelong joy.
            </h2>
            <div className="mt-6 space-y-4 text-lg font-medium leading-8 text-black/74">
              <p>
                I want my students to love music and find joy in creating and sharing music with others throughout their
                lives.
              </p>
              <p>
                I hope that music will be something that sparks their imagination as they create different sounds and tell
                stories through their music. I hope to instill that enjoyment with each student.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y-2 border-black bg-mist">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-sm font-black uppercase tracking-[0.12em] text-studioBlue">Professional Background</p>
            <h2 className="mt-3 text-3xl font-black leading-[1.08] sm:text-4xl">Training, certification, and service in the music community.</h2>
            <p className="mt-5 text-lg font-medium leading-8 text-black/72">
              Rene brings nationally recognized certification, active professional membership, and years of service to
              students, families, teachers, churches, and local music organizations.
            </p>
          </div>
          <div className="mt-10 grid gap-8 border-t-2 border-studioBlue/35 pt-8 lg:grid-cols-3">
            {backgroundGroups.map((group) => (
              <section key={group.title}>
                <h3 className="text-xl font-black">{group.title}</h3>
                <BulletList items={group.items} className="mt-4" />
              </section>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto grid max-w-6xl gap-12 px-4 py-16 sm:px-6 lg:grid-cols-[0.78fr_1.22fr] lg:px-8">
          <div className="space-y-5">
            <div className="relative overflow-hidden rounded-t-[56px]">
              <Image
                src="/Studio.jpg_files/_DSC2627.jpg"
                alt="Piano studio with lesson materials"
                width={1200}
                height={800}
                className="aspect-[4/3] w-full object-cover"
              />
            </div>
            <div className="relative overflow-hidden rounded-t-[56px]">
              <Image
                src="/Studio.jpg_files/_DSC2624.jpg"
                alt="Framed MTNA certification"
                width={1200}
                height={760}
                className="aspect-[4/3] w-full object-cover"
              />
            </div>
          </div>
          <div>
            <p className="text-sm font-black uppercase tracking-[0.12em] text-studioBlue">Leadership and Writing</p>
            <h2 className="mt-3 text-3xl font-black leading-[1.08] sm:text-4xl">A long record of helping music teachers, students, and programs grow.</h2>
            <div className="mt-9 space-y-10">
              <ResumeSection title="Leadership and Service">
                <BulletList items={leadership} />
              </ResumeSection>
              <ResumeSection title="Presentations">
                <BulletList items={presentations} />
              </ResumeSection>
              <ResumeSection title="Publications and Projects">
                <ul className="space-y-3 text-base font-medium leading-7 text-black/72">
                  {publications.map((item) => (
                    <li key={item.text}>
                      {item.href ? (
                        <Link href={item.href} className="font-semibold text-studioBlue underline underline-offset-4">
                          {item.text}
                        </Link>
                      ) : (
                        item.text
                      )}
                    </li>
                  ))}
                </ul>
              </ResumeSection>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t-2 border-black bg-white">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 lg:grid-cols-[0.75fr_1.25fr] lg:px-8">
          <div>
            <p className="text-sm font-black uppercase tracking-[0.12em] text-studioBlue">Beyond the Studio</p>
            <h2 className="mt-3 text-3xl font-black leading-[1.08]">Music, curiosity, and a full life outside the lesson room.</h2>
          </div>
          <div className="text-lg font-medium leading-8 text-black/74">
            <p>
              In addition to music, Rene's personal interests include backpacking, including DIY backpacking sewing
              projects, hiking, biking, travel, Spanish conversation, beginning Chinese, science fairs, reading, and the
              activities of her four sons.
            </p>
            <p className="mt-5">
              Learn more about MusicLink at{" "}
              <Link href="https://www.musiclinkfoundation.org/" className="font-semibold text-studioBlue underline underline-offset-4">
                musiclinkfoundation.org
              </Link>
              .
            </p>
          </div>
        </div>
      </section>

      <section className="border-t-2 border-black bg-mist">
        <div className="mx-auto max-w-5xl px-4 py-14 sm:px-6 lg:px-8">
          <p className="text-sm font-black uppercase tracking-[0.12em] text-studioBlue">Testimonials</p>
          <h2 className="mt-3 text-3xl font-black leading-[1.08]">What families notice.</h2>
          <div className="mt-8 grid gap-8 md:grid-cols-2">
            {testimonials.slice(0, 4).map((testimonial) => (
              <figure key={testimonial.name} className="border-t-2 border-studioBlue pt-5">
                <blockquote className="text-lg font-medium leading-8 text-black/75">"{testimonial.quote}"</blockquote>
                <figcaption className="mt-5 font-black">
                  {testimonial.name}
                  <span className="block text-sm font-medium text-black/62">{testimonial.role}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

function ResumeSection({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="border-t-2 border-studioBlue/35 pt-6">
      <h2 className="text-2xl font-black">{title}</h2>
      <div className="mt-5">{children}</div>
    </section>
  );
}

function BulletList({ items, className = "" }: { items: string[]; className?: string }) {
  return (
    <ul className={`space-y-3 text-base font-medium leading-7 text-black/72 ${className}`}>
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}
