import Link from "next/link";
import { RichTextContent } from "@/components/rich-text-content";

type PageSection = {
  id?: number;
  sectionType: "text" | "imageText" | "cta" | "list";
  eyebrow: string;
  title: string;
  body: string;
  listItems: string;
  imageUrl: string;
  imageAlt: string;
  ctaLabel: string;
  ctaHref: string;
};

export function PageSections({ sections }: { sections: PageSection[] }) {
  if (!sections.length) return null;

  return (
    <div className="border-t-2 border-black bg-white">
      {sections.map((section) => (
        <PageSectionBlock key={section.id ?? section.title} section={section} />
      ))}
    </div>
  );
}

function PageSectionBlock({ section }: { section: PageSection }) {
  if (section.sectionType === "cta") {
    return (
      <section className="border-b-2 border-black bg-studioBlue py-14 text-white">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 sm:px-6 lg:flex-row lg:items-end lg:justify-between lg:px-8">
          <SectionHeading section={section} inverted />
          <SectionButton section={section} inverted />
        </div>
      </section>
    );
  }

  if (section.sectionType === "imageText") {
    return (
      <section className="border-b-2 border-black bg-white">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:px-8">
          {section.imageUrl ? (
            <div className="overflow-hidden rounded-t-[56px] border-2 border-studioBlue">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={section.imageUrl}
                alt={section.imageAlt || section.title}
                loading="lazy"
                decoding="async"
                className="aspect-[4/3] h-full w-full object-cover"
              />
            </div>
          ) : null}
          <div className="flex flex-col justify-center">
            <SectionHeading section={section} />
            <SectionBody section={section} />
            <SectionButton section={section} />
          </div>
        </div>
      </section>
    );
  }

  if (section.sectionType === "list") {
    const items = section.listItems.split(/\r?\n/).map((item) => item.trim()).filter(Boolean);
    return (
      <section className="border-b-2 border-black bg-mist py-14">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <SectionHeading section={section} />
          <SectionBody section={section} />
          {items.length ? (
            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              {items.map((item) => (
                <div key={item} className="border-l-4 border-studioBlue bg-white py-2 pl-4 text-base font-semibold leading-7 text-black/78">
                  {item}
                </div>
              ))}
            </div>
          ) : null}
          <SectionButton section={section} />
        </div>
      </section>
    );
  }

  return (
    <section className="border-b-2 border-black bg-white py-14">
      <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
        <SectionHeading section={section} />
        <SectionBody section={section} centered />
        <SectionButton section={section} />
      </div>
    </section>
  );
}

function SectionHeading({ section, inverted = false }: { section: PageSection; inverted?: boolean }) {
  return (
    <div className="max-w-3xl">
      {section.eyebrow ? (
        <p className={`text-sm font-black uppercase tracking-[0.12em] ${inverted ? "text-white/86" : "text-studioBlue"}`}>
          {section.eyebrow}
        </p>
      ) : null}
      <h2 className="mt-3 text-3xl font-black leading-[1.08] sm:text-4xl">{section.title}</h2>
    </div>
  );
}

function SectionBody({ section, centered = false }: { section: PageSection; centered?: boolean }) {
  if (!section.body) return null;
  return (
    <RichTextContent
      html={section.body}
      className={`mt-5 space-y-4 text-lg font-medium leading-8 text-black/72 ${centered ? "mx-auto max-w-3xl" : ""}`}
    />
  );
}

function SectionButton({ section, inverted = false }: { section: PageSection; inverted?: boolean }) {
  if (!section.ctaLabel || !section.ctaHref) return null;
  return (
    <Link
      href={section.ctaHref}
      className={`studio-button mt-6 w-fit rounded-t-[30px] px-4 py-3 ${inverted ? "bg-white text-studioBlue shadow-[inset_0_0_0_2px_white] hover:bg-studioBlue hover:text-white" : ""}`}
    >
      {section.ctaLabel}
    </Link>
  );
}
