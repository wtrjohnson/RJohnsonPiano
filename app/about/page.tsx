import Image from "next/image";
import Link from "next/link";
import { PageSections } from "@/components/page-sections";
import { RichTextContent } from "@/components/rich-text-content";
import { getPageContent, getPublishedPageSections } from "@/lib/content";

const credentials = [
  "Nationally Certified Teacher of Music, Permanent Professional, MTNA",
  "Organist, Colleague Certified, American Guild of Organists",
  "Member of Northern Virginia Music Teachers Association (NVMTA)",
  "Member of Virginia Music Teachers Association (VMTA)",
  "Member of Music Teachers National Association (MTNA)",
  "Member of Virginia Federation of Music Clubs (VFMC)"
];

const leadership = [
  "2026-present VMTA State Certification Chair",
  "2025-present NVMTA Social Events Coordinator",
  "2018-2021 Webmaster for NVMTA; 2021-present regular contributor to the NVMTA blog",
  "2022-2025 VMTA Recording Secretary",
  "2013-2022 Led development of NVMTA's scheduling system (mtfest) from its inception, and served as a liaison for resolving technical issues, updating, and maintaining the site",
  "2019-2020 NVMTA Nomination Committee Chair",
  "2018 Liaison with Amadeus Orchestra to coordinate NVMTA Student Winners Performance of Concerto Competitions",
  "2017-2019 President of NVMTA; chaired committee to create the new nvmta.org website",
  "2016 Member-at-Large for NVMTA Executive Board",
  '2013 Honored by NVMTA as "Most Valuable Member" for work on mtfest',
  "2008-2017 Theory Mastery Co-Chair for NVMTA",
  "Prior to 2000 Achievement Awards Competition: Piano, Co-Chair"
];

const presentations = [
  '"Engage, Inspire, Connect: Building a Vibrant Local Music Teachers\' Association," MTNA National Conference 2026 Chicago',
  "Creating Camaraderie with Adult Students, to be presented at the National MTNA Conference 2025",
  '"Policies That Shape Success!" VMTA State Conference 2025 at George Mason University',
  "Rediscovered Intermediate Level Music by Albert Rozin (1907-1987), presented at VMTA State Conference 2024",
  "NVMTA General Meeting Presentation 2020: Teaching Music Theory in Fun Ways with Virtual Lessons"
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
  "Accompanist for instrumentalists and vocalists",
  "Church choir accompanist from 1997-2018 and 2022-present",
  "Church children's music leader 2019-2020",
  "Church organist 2000-present, Service Player and Colleague Certification with AGO",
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
  const copy = await getPageContent("about");
  const sections = await getPublishedPageSections("about");

  return (
    <>
      <section className="bg-white">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:px-8">
          <div className="relative overflow-hidden rounded-t-[72px] bg-white">
            <Image
              src="/rene-johnson.jpg"
              alt="Rene Johnson"
              width={900}
              height={900}
              className="aspect-square h-full w-full object-cover"
              priority
            />
          </div>
          <div className="flex flex-col justify-center">
            <p className="text-sm font-black uppercase tracking-[0.12em] text-studioBlue">{copy.philosophyEyebrow}</p>
            <h2 className="mt-3 text-3xl font-black leading-[1.08] sm:text-4xl">{copy.philosophyTitle}</h2>
            <RichTextContent html={copy.philosophyBody} className="mt-6 space-y-4 text-lg font-medium leading-8 text-black/74" />
          </div>
        </div>
      </section>

      <section className="border-y-2 border-black bg-mist">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-sm font-black uppercase tracking-[0.12em] text-studioBlue">{copy.backgroundEyebrow}</p>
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
                src="/piano-2.webp"
                alt="Piano studio with lesson materials"
                width={1200}
                height={800}
                className="aspect-[4/3] w-full object-cover"
              />
            </div>
            <div className="relative overflow-hidden rounded-t-[56px]">
              <Image
                src="/Certificate.webp"
                alt="Framed MTNA certification"
                width={1200}
                height={760}
                className="aspect-[4/3] w-full object-cover"
              />
            </div>
          </div>
          <div>
            <p className="text-sm font-black uppercase tracking-[0.12em] text-studioBlue">Leadership and Writing</p>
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
              projects, hiking, biking, travel, Spanish conversation, playing the organ, science fairs, and reading.
            </p>
          </div>
        </div>
      </section>
      <PageSections sections={sections} />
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
