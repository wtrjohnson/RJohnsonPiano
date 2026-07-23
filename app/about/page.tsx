import Image from "next/image";
import { pageMetadata } from "@/lib/seo";
import { PageSections } from "@/components/page-sections";
import { RichTextContent } from "@/components/rich-text-content";
import { getPageContent, getPublishedPageSections } from "@/lib/content";
import { safeImageSrc } from "@/lib/safe-url";

export const metadata = pageMetadata({
  title: "About Rene Johnson | Piano Studio of Rene Johnson",
  description: "Learn about Rene Johnson, a nationally certified piano teacher serving school-age and adult students in Arlington, Virginia.",
  path: "/about",
  image: "/rene-johnson.jpg"
});

export default async function AboutPage() {
  const copy = await getPageContent("about");
  const sections = await getPublishedPageSections("about");
  const backgroundGroups = [
    {
      title: copy.certificationTitle,
      items: listItems(copy.certificationItems)
    },
    {
      title: copy.membershipsTitle,
      items: listItems(copy.membershipsItems)
    },
    {
      title: copy.communityTitle,
      items: listItems(copy.communityItems)
    }
  ];

  return (
    <>
      <section className="bg-white">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:px-8">
          <div className="relative overflow-hidden rounded-t-[72px] bg-white">
            <Image
              src={imageSrc(copy.aboutImageUrl, "/rene-johnson.jpg")}
              alt={copy.aboutImageAlt}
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
                src={imageSrc(copy.studioImageUrl, "/piano-2.webp")}
                alt={copy.studioImageAlt}
                width={1200}
                height={800}
                className="aspect-[4/3] w-full object-cover"
              />
            </div>
            <div className="relative overflow-hidden rounded-t-[56px]">
              <Image
                src={imageSrc(copy.certificateImageUrl, "/Certificate.webp")}
                alt={copy.certificateImageAlt}
                width={1200}
                height={760}
                className="aspect-[4/3] w-full object-cover"
              />
            </div>
          </div>
          <div>
            <p className="text-sm font-black uppercase tracking-[0.12em] text-studioBlue">{copy.resumeEyebrow}</p>
            <div className="mt-9 space-y-10">
              <ResumeSection title={copy.leadershipTitle}>
                <BulletList items={listItems(copy.leadershipItems)} />
              </ResumeSection>
              <ResumeSection title={copy.presentationsTitle}>
                <BulletList items={listItems(copy.presentationsItems)} />
              </ResumeSection>
              <ResumeSection title={copy.publicationsTitle}>
                <RichTextContent html={copy.publicationsBody} className="text-base font-medium leading-7 text-black/72" />
              </ResumeSection>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t-2 border-black bg-white">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 lg:grid-cols-[0.75fr_1.25fr] lg:px-8">
          <div>
            <p className="text-sm font-black uppercase tracking-[0.12em] text-studioBlue">{copy.beyondEyebrow}</p>
            <h2 className="mt-3 text-3xl font-black leading-[1.08]">{copy.beyondTitle}</h2>
          </div>
          <div className="text-lg font-medium leading-8 text-black/74">
            <RichTextContent html={copy.beyondBody} />
          </div>
        </div>
      </section>
      <PageSections sections={sections} />
    </>
  );
}

function listItems(value?: string | null) {
  return (value ?? "")
    .split(/\r?\n/)
    .map((item) => item.trim())
    .filter(Boolean);
}

function imageSrc(value: string | undefined, fallback: string) {
  return safeImageSrc(value) || fallback;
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
