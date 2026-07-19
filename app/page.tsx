import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { RichTextContent } from "@/components/rich-text-content";
import { getTestimonials } from "@/lib/content";

const heroCards = [
  ["School-Aged Lessons", "Learn More", "/lessons"],
  ["Adult Lessons", "Learn More", "/lessons/adults"],
  ["What Families Say", "Read More", "#testimonials"]
];

const heroLab = {
  canvas: { w: 1436, h: 1064 },
  blue: "rgb(var(--studio-blue))",
  title: { x: 40, y: 178, w: 520, h: 124, font: 54, line: 1.03, weight: 900, ofWeight: 300 },
  copy: { x: 40, y: 328, w: 318, h: 145, font: 21, line: 1.35, weight: 500 },
  button1: { x: 40, y: 508, w: 229, h: 56, font: 25, radius: 38 },
  button2: { x: 40, y: 592, w: 164, h: 54, font: 25, radius: 36 },
  piano: { x: 500, y: 94, w: 850, h: 604, objectX: 50, objectY: 50 },
  badge: { x: 1208, y: 558, w: 140, h: 140 },
  band: { x: 0, y: 810, w: 1436, h: 254 },
  card1: { x: 355, y: 854, w: 214, h: 163, radius: 62, font: 22, buttonFont: 25 },
  card2: { x: 613, y: 854, w: 214, h: 163, radius: 62, font: 22, buttonFont: 25 },
  card3: { x: 873, y: 854, w: 214, h: 163, radius: 62, font: 22, buttonFont: 25 }
};

const badgeBacker = {
  x: heroLab.badge.x - 18,
  y: heroLab.badge.y - 22,
  w: heroLab.badge.w + 34,
  h: heroLab.badge.h + 30,
  radius: 44
};

type HeroRect = {
  x: number;
  y: number;
  w: number;
  h: number;
};

function scaledRect(rect: HeroRect) {
  return {
    left: `${(rect.x / heroLab.canvas.w) * 100}%`,
    top: `${(rect.y / heroLab.canvas.h) * 100}%`,
    width: `${(rect.w / heroLab.canvas.w) * 100}%`,
    height: `${(rect.h / heroLab.canvas.h) * 100}%`
  };
}

function scaledFont(px: number) {
  return `clamp(${Math.max(px * 0.72, 12)}px, ${(px / heroLab.canvas.w) * 100}vw, ${px}px)`;
}

export default async function HomePage() {
  const testimonials = await getTestimonials();
  return (
    <>
      <section className="hidden w-full bg-white text-black lg:block">
        <div className="relative aspect-[1436/1064] w-full overflow-hidden bg-white">
          <h1
            className="absolute z-20 tracking-[0.01em]"
            style={{
              ...scaledRect(heroLab.title),
              fontSize: scaledFont(heroLab.title.font),
              lineHeight: heroLab.title.line,
              fontWeight: heroLab.title.weight
            }}
          >
            Piano Studio <span style={{ fontWeight: heroLab.title.ofWeight }}>of</span>
            <span className="block">Rene Johnson</span>
          </h1>

          <p
            className="absolute z-20"
            style={{
              ...scaledRect(heroLab.copy),
              fontSize: scaledFont(heroLab.copy.font),
              lineHeight: heroLab.copy.line,
              fontWeight: heroLab.copy.weight
            }}
          >
            Comprehensive piano instruction for school-age students and adults, with festivals, recitals, theory, technique,
            and musical growth woven into weekly lessons.
          </p>

          <Link
            href="/contact"
            className="absolute z-20 flex items-center bg-[var(--hero-button-blue)] px-[0.7%] text-white shadow-[inset_0_0_0_2px_var(--hero-button-blue)] transition hover:bg-white hover:text-studioBlue"
            style={{
              ...scaledRect(heroLab.button1),
              "--hero-button-blue": heroLab.blue,
              borderTopRightRadius: `${heroLab.button1.radius}px`,
              fontSize: scaledFont(heroLab.button1.font),
              lineHeight: 1
            } as CSSProperties & { "--hero-button-blue": string }}
          >
            Ask about Lessons
          </Link>

          <Link
            href="/about"
            className="absolute z-20 flex items-center bg-[var(--hero-button-blue)] px-[0.7%] text-white shadow-[inset_0_0_0_2px_var(--hero-button-blue)] transition hover:bg-white hover:text-studioBlue"
            style={{
              ...scaledRect(heroLab.button2),
              "--hero-button-blue": heroLab.blue,
              borderTopRightRadius: `${heroLab.button2.radius}px`,
              fontSize: scaledFont(heroLab.button2.font),
              lineHeight: 1
            } as CSSProperties & { "--hero-button-blue": string }}
          >
            About René
          </Link>

          <div className="absolute z-10 overflow-hidden" style={scaledRect(heroLab.piano)}>
            <Image
              src="/Piano photo.jpg"
              alt="Grand piano interior"
              fill
              priority
              sizes="984px"
              className="object-cover"
              style={{ objectPosition: `${heroLab.piano.objectX}% ${heroLab.piano.objectY}%` }}
            />
          </div>

          <div
            className="absolute z-20 bg-white"
            style={{
              ...scaledRect(badgeBacker),
              borderTopLeftRadius: `${badgeBacker.radius}px`
            }}
          >
            <div className="absolute" style={{ left: "10.3%", top: "12.9%", width: "80.5%", height: "82.4%" }}>
              <Image src="/Arlington-Best.png" alt="Best of Arlington 2025 top vote getter" fill sizes="10vw" />
            </div>
          </div>

          <div className="absolute z-0 border-t-2 border-black" style={{ ...scaledRect(heroLab.band), background: heroLab.blue }} />

          {heroCards.map(([title, cta, href], index) => {
            const card = [heroLab.card1, heroLab.card2, heroLab.card3][index];
            return (
              <Link
                key={title}
                href={href}
                className="group absolute z-20 flex flex-col items-center justify-end bg-white px-[1.9%] pb-[1.1%] text-center text-black"
                style={{
                  ...scaledRect(card),
                  borderTopLeftRadius: `${card.radius}px`,
                  borderTopRightRadius: `${card.radius}px`,
                  "--hero-card-blue": heroLab.blue
                } as CSSProperties & { "--hero-card-blue": string }}
              >
                <span style={{ fontSize: scaledFont(card.font), lineHeight: 1.08, fontWeight: 900 }}>{title}</span>
                <span
                  className="mt-[10%] bg-[var(--hero-card-blue)] px-[10%] pb-[4%] pt-[8%] text-white shadow-[inset_0_0_0_2px_var(--hero-card-blue)] transition group-hover:bg-white group-hover:text-studioBlue"
                  style={{
                    borderTopLeftRadius: "32px",
                    borderTopRightRadius: "32px",
                    fontSize: scaledFont(card.buttonFont),
                    lineHeight: 1
                  }}
                >
                  {cta}
                </span>
              </Link>
            );
          })}
        </div>
      </section>

      <section className="bg-white text-black lg:hidden">
        <div className="mx-auto max-w-[640px] px-5 pb-8 pt-36">
          <h1 className="mt-7 w-full max-w-[420px] text-[44px] font-black leading-[1.05] tracking-[0.01em]">
            Piano Studio <span className="font-light">of</span>
            <span className="block">Rene Johnson</span>
          </h1>
          <p className="mt-7 max-w-[292px] text-[20px] font-medium leading-[1.42]">
            Comprehensive piano instruction for school-age students and adults, with festivals, recitals, theory, technique,
            and musical growth woven into weekly lessons.
          </p>
          <div className="mt-5 flex flex-col items-start gap-4">
            <Link href="/contact" className="studio-button rounded-tr-[38px] px-3 py-3 text-[25px] font-medium">
              Ask about Lessons
            </Link>
            <Link href="/about" className="studio-button rounded-tr-[36px] px-3 py-3 text-[25px] font-medium">
              About René
            </Link>
          </div>

          <div className="relative mt-8">
            <div className="relative aspect-[2.2/1] w-full overflow-hidden">
              <Image
                src="/Piano photo.jpg"
                alt="Grand piano interior"
                fill
                priority
                sizes="100vw"
                className="object-cover"
                style={{ objectPosition: `${heroLab.piano.objectX}% ${heroLab.piano.objectY}%` }}
              />
            </div>
            <div className="absolute -bottom-2 right-0 h-[108px] w-[116px] rounded-tl-[34px] bg-white">
              <Image
                src="/Arlington-Best.png"
                alt="Best of Arlington 2025 top vote getter"
                fill
                sizes="96px"
                className="p-3"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="border-t-2 border-black bg-studioBlue py-11 lg:hidden">
        <div className="mx-auto grid max-w-[760px] gap-9 px-6 sm:grid-cols-3 sm:gap-11">
          {heroCards.map(([title, cta, href]) => (
            <Link
              key={title}
              href={href}
              className="group flex min-h-[164px] flex-col items-center justify-end rounded-t-[62px] bg-white px-7 pb-4 pt-8 text-center text-black"
            >
              <span className="text-[25px] font-black leading-[1.08] tracking-[0.01em]">{title}</span>
              <span className="mt-5 rounded-t-[32px] bg-studioBlue px-5 pb-2 pt-4 text-[25px] font-medium leading-none text-white shadow-[inset_0_0_0_2px_rgb(var(--studio-blue))] transition group-hover:bg-white group-hover:text-studioBlue">
                {cta}
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl">
            <h2 className="text-3xl font-black leading-[1.1]">A studio built around steady progress and musical confidence.</h2>
            <p className="mt-5 font-medium leading-8 text-black/72">
              Students read music from the beginning, build rhythm and technique through weekly assignments, practice
              sight-reading, improvise, study music from many eras, and perform in two to three recitals each year.
            </p>
            <p className="mt-4 font-medium leading-8 text-black/72">
              The studio participates regularly in Northern Virginia Music Teachers Association events, including theory,
              festivals, ensemble work, and recital opportunities.
            </p>
            <Link href="/lessons" className="studio-button mt-6 rounded-t-[30px] px-4 py-3">
              Lesson options
            </Link>
          </div>
        </div>
      </section>

      <section id="testimonials" className="scroll-mt-[110px] border-t-2 border-black bg-white py-16">
        <div className="mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">
          <p className="text-sm font-black uppercase tracking-[0.12em] text-studioBlue">What families say</p>
          <div className="mt-8 grid gap-8 md:grid-cols-3">
            {testimonials.slice(0, 3).map((testimonial) => (
              <figure
                key={testimonial.name}
                className="studio-offset-shadow flex min-h-[260px] flex-col justify-between rounded-t-[62px] border-2 border-studioBlue bg-white px-6 pb-5 pt-12 text-center text-black"
              >
                <blockquote className="text-sm font-semibold leading-7 text-black/74">
                  <RichTextContent html={testimonial.quote} />
                </blockquote>
                <figcaption className="mx-auto mt-6 w-fit rounded-t-[32px] bg-studioBlue px-5 pb-2 pt-4 text-base font-medium leading-none text-white">
                  {testimonial.name}
                  <span className="mt-1 block text-xs font-medium text-white/82">{testimonial.role}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
